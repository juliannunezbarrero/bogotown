export const medidas = { ancho: 52.1, fondo: 33.6, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x14704a, VERDE2 = 0x2f9a4c, AMARILLO = 0xd9a93c, BLANCO = 0xe4e5e2, GRIS = 0xa9adaf,
        OSCURO = 0x24272b, AZUL = 0x1f3f8c, PLATA = 0xb9bdc0, VIDRIO = 0x2c3a44, MADERA = 0x6b2f26, TEJA = 0x5a3a32;

  // vertical prism over a convex quadrilateral [x,z]
  const prisma = (q, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', colTecho);
  };

  // ---------- FORECOURT CANOPY (rounded corners, green and yellow fascia) ----------
  const cx0 = 20.3, cx1 = 48.9, cz0 = 4.1, cz1 = 12.3, r = 1.2;
  const perfil = [];
  for (let k = 0; k <= 4; k++) {
    const a = k * Math.PI / 8;
    perfil.push([cx0 + r - r * Math.cos(a), r - r * Math.sin(a)]);
  }
  for (let k = 4; k >= 0; k--) {
    const a = k * Math.PI / 8;
    perfil.push([cx1 - r + r * Math.cos(a), r - r * Math.sin(a)]);
  }
  const franja = (y0, y1, mat, col) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      cuad([a[0], y0, cz0 + a[1]], [b[0], y0, cz0 + b[1]], [b[0], y1, cz0 + b[1]], [a[0], y1, cz0 + a[1]], mat, col);
      cuad([b[0], y0, cz1 - b[1]], [a[0], y0, cz1 - a[1]], [a[0], y1, cz1 - a[1]], [b[0], y1, cz1 - b[1]], mat, col);
    }
    for (const p of [perfil[0], perfil[perfil.length - 1]]) {
      cuad([p[0], y0, cz0 + p[1]], [p[0], y0, cz1 - p[1]], [p[0], y1, cz1 - p[1]], [p[0], y1, cz0 + p[1]], mat, col);
    }
  };
  const tapa = (y, mat, col) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      cuad([a[0], y, cz0 + a[1]], [b[0], y, cz0 + b[1]], [b[0], y, cz1 - b[1]], [a[0], y, cz1 - a[1]], mat, col);
    }
  };
  franja(4.95, 5.05, 'metal', 0xcfd2cf);
  franja(5.05, 5.68, 'liso', VERDE);
  franja(5.68, 6.0, 'liso', AMARILLO);
  tapa(4.95, 'liso', 0xc6c3bb);
  tapa(5.9, 'metal', 0x9a9d9c);
  // roof ribs and central gutter
  for (let x = 23; x < 48; x += 3) caja(x, x + 0.08, 5.88, 5.97, cz0 + 0.3, cz1 - 0.3, 'metal', 0x8b8f90);
  caja(cx0 + 1.3, cx1 - 1.3, 5.88, 5.99, 8.0, 8.3, 'metal', 0x777b7d);
  // soffit lights
  for (let i = 0; i < 8; i++) {
    const x = 22.8 + i * 3.35;
    for (const z of [5.9, 10.4]) caja(x - 0.3, x + 0.3, 4.9, 4.97, z - 0.3, z + 0.3, 'liso', 0xf4f4ea);
  }

  // ---------- STRUCTURAL LINKS BETWEEN VOLUMES ----------
  // steel brackets tying the canopy to the workshop roof
  for (const x of [25.0, 33.0, 42.0]) {
    caja(x - 0.08, x + 0.08, 4.88, 5.04, 11.6, 13.05, 'metal', PLATA);
    caja(x - 0.08, x + 0.08, 3.88, 5.04, 12.87, 13.05, 'metal', PLATA);
  }
  // short posts tying the canopy to the store roof
  for (const z of [6.0, 10.0]) caja(20.32, 20.48, 3.5, 5.0, z, z + 0.16, 'metal', PLATA);
  // white boundary wall between the store and the blue awning annex
  caja(8.58, 13.34, 0, 2.2, 11.05, 11.15, 'liso', BLANCO);
  caja(13.24, 13.34, 0, 2.2, 10.4, 11.15, 'liso', BLANCO);
  // boundary wall between the workshop row and the restaurant pavilion
  caja(43.4, 44.55, 0, 2.3, 14.62, 14.78, 'concreto', 0x8c8f90);
  // planter in front of the store, holding the car wash sign
  caja(16.7, 19.6, 0, 0.3, 1.4, 3.25, 'concreto', 0xb0aea6);
  caja(16.8, 19.5, 0.25, 0.42, 1.56, 3.08, 'liso', 0x6f7f3a);
  // yellow kerb joining the price sign to the last pump island
  caja(47.2, 47.5, 0, 0.15, 4.6, 7.5, 'concreto', AMARILLO);

  // ---------- COLUMNS, ISLANDS AND PUMPS ----------
  const columna = (cx, cz, rad, y0, y1) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + rad * Math.cos(a), za = cz + rad * Math.sin(a), xb = cx + rad * Math.cos(b), zb = cz + rad * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', PLATA);
    }
  };
  for (const x of [25.0, 31.8, 38.6, 45.4]) {
    caja(x - 2.1, x + 2.1, 0, 0.18, 7.4, 9.0, 'concreto', 0xb0aea6);
    caja(x - 2.12, x - 1.95, 0, 0.2, 7.38, 9.02, 'liso', AMARILLO);
    caja(x + 1.95, x + 2.12, 0, 0.2, 7.38, 9.02, 'liso', AMARILLO);
    columna(x, 8.2, 0.35, 0.1, 4.97);
    for (const s of [-1, 1]) {
      const c = x + s * 1.0;
      caja(c - 0.45, c + 0.45, 0.15, 1.25, 7.8, 8.6, 'metal', 0x6d7276);
      caja(c - 0.45, c + 0.45, 1.25, 1.95, 7.85, 8.55, 'liso', BLANCO);
      caja(c - 0.48, c + 0.48, 1.95, 2.25, 7.8, 8.6, 'liso', VERDE);
      pano('frente', c - 0.3, c + 0.3, 1.4, 1.8, 7.83, 'vidrio', 0x1c2228);
      pano('fondo', c - 0.3, c + 0.3, 1.4, 1.8, 8.57, 'vidrio', 0x1c2228);
      for (const h of [-0.25, 0, 0.25]) {
        caja(c + h - 0.05, c + h + 0.05, 0.7, 1.15, 7.7, 7.82, 'liso', OSCURO);
        caja(c + h - 0.05, c + h + 0.05, 0.7, 1.15, 8.58, 8.7, 'liso', OSCURO);
      }
    }
    // green information panel at the end of each island
    caja(x + 1.55, x + 1.95, 0.15, 2.6, 7.75, 8.65, 'liso', VERDE2);
    pano('frente', x + 1.58, x + 1.92, 1.5, 2.3, 7.73, 'liso', BLANCO);
    pano('der', 7.9, 8.5, 1.4, 2.2, x + 1.97, 'liso', BLANCO);
  }

  // ---------- CONVENIENCE STORE (left, white frame and blue band) ----------
  // Retiro del costado de la tienda para dejar libre la salida de la estación.
  const tx0 = 13.14, tx1 = 20.5, tz0 = 3.2, tz1 = 10.5;
  caja(tx0, tx1, 0, 3.6, tz0, tz1, 'liso', 0xd3d5d4);
  caja(tx0 - 0.05, tx1 + 0.05, 3.5, 3.75, tz0 - 0.08, tz0 + 0.15, 'metal', BLANCO);
  caja(tx0 - 0.05, tx0 + 0.15, 3.5, 3.75, tz0, tz1, 'metal', BLANCO);
  caja(tx1 - 0.15, tx1 + 0.05, 3.5, 3.75, tz0, tz1, 'metal', BLANCO);
  caja(tx0, tx1, 3.5, 3.75, tz1 - 0.15, tz1, 'metal', BLANCO);
  techo(tx0 + 0.15, tx1 - 0.15, tz0 + 0.15, tz1 - 0.15, 3.62, 'concreto', 0x8f918f);
  caja(tx0 - 0.16, tx1, 2.65, 3.35, tz0 - 0.14, tz0 + 0.05, 'liso', AZUL);
  aviso('frente', 13.0, 16.4, 2.72, 3.28, tz0 - 0.17, 'Spacio 1', { fondo: AZUL, tinta: 0xf5d23a });
  aviso('frente', 16.8, 20.3, 2.72, 3.28, tz0 - 0.17, 'TU ESPACIO A TU CONVENIENCIA', { fondo: AZUL, tinta: 0xffffff });
  caja(tx0 - 0.03, tx0 + 0.6, 0, 3.5, tz0 - 0.1, tz0 + 0.1, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const a = 13.8 + i * 1.66;
    ventana('frente', a, a + 1.56, 0.2, 2.6, tz0, { vidrio: VIDRIO, marco: 0xc9cccd, nx: 2, ny: 1 });
    if (i !== 2) {
      pano('frente', a + 0.15, a + 0.82, 0.35, 1.15, tz0 - 0.08, 'liso', i % 2 ? 0xc2342f : 0xeeeeea);
      pano('frente', a + .92, a + 1.48, 0.35, 1.15, tz0 - 0.08, 'liso', i % 2 ? 0xeeeeea : 0xc2342f);
    }
  }
  // side facing the pumps
  caja(tx1 - 0.05, tx1 + 0.12, 2.65, 3.35, 4.8, tz1, 'liso', AZUL);
  aviso('der', 5.4, 9.8, 2.72, 3.28, tx1 + 0.15, 'Spacio 1', { fondo: AZUL, tinta: 0xffffff });
  ventana('der', 4.9, 6.6, 0.2, 2.6, tx1, { vidrio: VIDRIO, marco: 0xc9cccd, nx: 2 });
  ventana('der', 6.8, 8.6, 0.05, 2.6, tx1, { vidrio: 0x34444f, marco: 0xe0e2e2, nx: 2 });
  ventana('der', 8.8, 10.3, 0.2, 2.6, tx1, { vidrio: VIDRIO, marco: 0xc9cccd, nx: 2 });
  // left side and back
  ventana('izq', 3.9, 6.1, 0.4, 2.6, tx0, { vidrio: VIDRIO, marco: 0xc9cccd, nx: 2 });
  ventana('izq', 6.4, 8.6, 0.4, 2.6, tx0, { vidrio: VIDRIO, marco: 0xc9cccd, nx: 2 });
  pano('izq', 9.1, 10.0, 0.05, 2.2, tx0 - 0.02, 'metal', 0x7d8285);
  pano('fondo', 13.45, 14.45, 0.05, 2.2, tz1 + 0.02, 'metal', 0x7d8285);
  ventana('fondo', 15.5, 17.5, 1.7, 2.5, tz1, { vidrio: VIDRIO, marco: 0xc9cccd, nx: 2 });
  // rooftop equipment
  caja(14.0, 15.3, 3.6, 4.4, 7.6, 8.8, 'metal', 0xb4b8b9);
  caja(16.6, 17.7, 3.6, 4.25, 7.8, 8.8, 'metal', 0xa2a6a8);

  // black vertical car wash sign
  caja(19.0, 19.65, 0, 3.6, 1.35, 1.55, 'liso', OSCURO);
  const letras = 'AUTOLAVADO';
  for (let i = 0; i < letras.length; i++) {
    const y = 3.2 - i * 0.29;
    aviso('frente', 19.14, 19.51, y, y + 0.28, 1.32, letras[i], { fondo: OSCURO, tinta: 0xffffff });
  }

  // ---------- BLUE AWNING ANNEX (far left) ----------
  const an = [[0.6, 4.3], [6.4, 5.3], [8.6, 10.9], [4.2, 13.5]];
  const centro = [4.95, 8.5];
  for (let i = 0; i < 4; i++) {
    const a = an[i], b = an[(i + 1) % 4];
    caja(a[0] - 0.06, a[0] + 0.06, 0, 2.3, a[1] - 0.06, a[1] + 0.06, 'metal', BLANCO);
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    caja(mx - 0.05, mx + 0.05, 0, 2.3, mz - 0.05, mz + 0.05, 'metal', BLANCO);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 0.9, b[1]], [a[0], 0.9, a[1]], 'liso', BLANCO);
    cuad([a[0], 0.9, a[1]], [b[0], 0.9, b[1]], [b[0], 2.2, b[1]], [a[0], 2.2, a[1]], 'vidrio', 0x6f8592);
    cuad([a[0], 2.15, a[1]], [b[0], 2.15, b[1]], [b[0], 2.5, b[1]], [a[0], 2.5, a[1]], 'liso', 0x1d4fa5);
    const ta = [centro[0] + (a[0] - centro[0]) * 0.12, centro[1] + (a[1] - centro[1]) * 0.12];
    const tb = [centro[0] + (b[0] - centro[0]) * 0.12, centro[1] + (b[1] - centro[1]) * 0.12];
    cuad([a[0], 2.5, a[1]], [b[0], 2.5, b[1]], [tb[0], 3.3, tb[1]], [ta[0], 3.3, ta[1]], 'liso', 0x2459b5);
  }
  const cap = an.map(a => [centro[0] + (a[0] - centro[0]) * 0.12, 3.3, centro[1] + (a[1] - centro[1]) * 0.12]);
  cuad(cap[0], cap[1], cap[2], cap[3], 'liso', 0x2459b5);

  // ---------- WORKSHOP ROW BEHIND THE PUMPS ----------
  const sx0 = 23.9, sx1 = 43.5, sz = 12.8, szb = 15.1;
  caja(sx0, sx1, 0, 3.9, 14.4, szb, 'concreto', 0x8c8f90);
  caja(sx0, sx1, 2.85, 3.9, sz, 14.45, 'liso', 0x55595c);
  caja(sx0, sx1, 3.85, 4.05, sz - 0.05, sz + 0.12, 'metal', GRIS);
  caja(sx0, sx1, 3.85, 4.05, szb - 0.15, szb, 'metal', GRIS);
  techo(sx0, sx1, sz + 0.12, szb - 0.15, 3.93, 'concreto', 0x85888a);
  const ejes = [23.9, 28.4, 32.8, 38.1, 43.5];
  for (let i = 0; i < ejes.length; i++) {
    const a = Math.max(sx0, ejes[i] - 0.18), b = Math.min(sx1, ejes[i] + 0.18);
    caja(a, b, 0, 2.9, sz, 14.45, 'liso', i < 3 ? 0xd0d2d1 : 0x4a4e52);
  }
  for (let i = 0; i < 4; i++) {
    const a = ejes[i] + 0.2, b = ejes[i + 1] - 0.2, m = (a + b) / 2;
    pano('frente', a, b, 0, 2.85, 14.37, 'liso', i === 1 ? 0x1d2023 : 0x34393d);
    if (i === 1) {
      ventana('frente', a + 0.05, b - 0.05, 0.1, 2.8, 13.1, { vidrio: 0x202a32, marco: 0x15181a, nx: 4 });
    } else {
      ventana('frente', a + 0.2, m - 0.1, 0.9, 2.5, 14.36, { vidrio: VIDRIO, marco: PLATA, nx: 2 });
      // tool cabinets and tyre shelving
      caja(m + 0.1, b - 0.2, 0, 1.1, 13.9, 14.42, 'liso', i === 0 ? 0xc33a30 : 0x2a55a0);
      caja(m + 0.1, b - 0.2, 1.5, 1.6, 13.95, 14.42, 'metal', PLATA);
      caja(m + 0.1, b - 0.2, 2.1, 2.2, 13.95, 14.42, 'metal', PLATA);
    }
  }
  const letrero = (a, b, texto, fondo, tinta) => {
    caja(a, b, 2.95, 3.7, sz - 0.15, sz + 0.05, 'liso', fondo);
    aviso('frente', a + 0.1, b - 0.1, 3.0, 3.65, sz - 0.18, texto, { fondo, tinta });
  };
  letrero(24.0, 28.3, 'Lubricación', VERDE, 0xffffff);
  letrero(28.5, 32.7, 'AUTOSTRADA', 0x1b1d20, 0xffffff);
  letrero(32.9, 36.2, 'Serviteca', VERDE2, 0xffffff);
  letrero(36.25, 43.4, 'Alineación   Frenos', VERDE, 0xffffff);
  caja(29.4, 31.8, 3.9, 4.6, 13.0, 13.2, 'liso', AZUL);
  aviso('frente', 29.5, 31.7, 3.98, 4.54, 12.97, 'autostrada', { fondo: AZUL, tinta: 0xffffff });
  for (const x of [34.5, 40.2]) caja(x, x + 1.1, 3.9, 4.6, 13.6, 14.5, 'metal', 0xa8acad);
  // back face
  for (let i = 0; i < 5; i++) {
    const a = 27.0 + i * 3.2;
    ventana('fondo', a, a + 1.8, 2.1, 3.0, szb, { vidrio: VIDRIO, marco: PLATA, nx: 2 });
  }

  // ---------- OBLIQUE REAR WING (car wash and store rooms) ----------
  const ala = [[15.6, 12.4], [24.0, 12.8], [29.3, 26.8], [22.6, 29.5]];
  prisma(ala, 0, 4.3, 'concreto', 0xc4c5c1, 0x8a8c8b);
  const enPared = (p, q, t0, t1, y0, y1, d, mat, col) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * d, nz = -dx / L * d;
    const A = [p[0] + dx * t0 + nx, p[1] + dz * t0 + nz], B = [p[0] + dx * t1 + nx, p[1] + dz * t1 + nz];
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  };
  for (let i = 0; i < 4; i++) enPared(ala[i], ala[(i + 1) % 4], 0, 1, 3.95, 4.3, 0.04, 'liso', VERDE);
  for (let i = 0; i < 3; i++) {
    const t = 0.3 + i * 0.22;
    enPared(ala[1], ala[2], t, t + 0.18, 0, 3.1, 0.03, 'metal', 0x6b7074);
    enPared(ala[1], ala[2], t + 0.01, t + 0.17, 2.2, 2.8, 0.05, 'vidrio', VIDRIO);
  }
  for (let i = 0; i < 5; i++) {
    const t = 0.08 + i * 0.18;
    enPared(ala[3], ala[0], t, t + 0.11, 2.1, 3.1, 0.03, 'metal', PLATA);
    enPared(ala[3], ala[0], t + 0.005, t + 0.105, 2.17, 3.03, 0.05, 'vidrio', VIDRIO);
  }
  enPared(ala[2], ala[3], 0.15, 0.45, 0, 2.8, 0.03, 'metal', 0x6b7074);
  enPared(ala[2], ala[3], 0.6, 0.85, 1.6, 2.7, 0.04, 'vidrio', VIDRIO);
  caja(21.5, 23.0, 4.25, 5.0, 18.5, 19.8, 'metal', 0xa8acad);

  // ---------- RED TIMBER RESTAURANT PAVILION ----------
  const hx0 = 44.5, hx1 = 49.6, hz0 = 13.1, hz1 = 20.8;
  caja(hx0, hx1, 0, 2.5, hz0, hz1, 'liso', MADERA);
  for (let i = 0; i < 4; i++) {
    const a = hx0 + 0.15 + i * 1.22;
    ventana('frente', a, a + 1.12, i === 1 ? 0.05 : 0.9, 2.25, hz0, { vidrio: 0x3a342f, marco: 0x4a1e18, nx: 2, ny: 2 });
  }
  for (let i = 0; i < 5; i++) {
    const a = hz0 + 0.2 + i * 1.5;
    ventana('der', a, a + 1.3, 0.9, 2.25, hx1, { vidrio: 0x3a342f, marco: 0x4a1e18, nx: 2, ny: 2 });
    ventana('izq', a, a + 1.3, 0.9, 2.25, hx0, { vidrio: 0x3a342f, marco: 0x4a1e18, nx: 2, ny: 2 });
  }
  const ex0 = hx0 - 0.3, ex1 = hx1 + 0.3, ez0 = hz0 - 0.4, ez1 = hz1 + 0.1, hm = (hx0 + hx1) / 2;
  const r0 = [hm, 3.6, hz0 + 2.2], r1 = [hm, 3.6, hz1 - 2.2];
  const s0 = [hm + 0.1, 3.6, hz0 + 2.2], s1 = [hm + 0.1, 3.6, hz1 - 2.2];
  cuad([ex0, 2.4, ez0], [ex1, 2.4, ez0], s0, r0, 'liso', TEJA);
  cuad([ex1, 2.4, ez0], [ex1, 2.4, ez1], s1, s0, 'liso', 0x64423a);
  cuad([ex1, 2.4, ez1], [ex0, 2.4, ez1], r1, s1, 'liso', TEJA);
  cuad([ex0, 2.4, ez1], [ex0, 2.4, ez0], r0, r1, 'liso', 0x64423a);
  caja(hm - 0.05, hm + 0.15, 3.53, 3.68, hz0 + 2.2, hz1 - 2.2, 'liso', 0x4a2d27);

  // ---------- REAR RIGHT STORE WING ----------
  const dep = [[44.7, 20.9], [50.3, 20.9], [51.7, 33.2], [46.1, 33.2]];
  prisma(dep, 0, 3.3, 'concreto', 0xc9c8c2, 0x8a8c8b);
  for (let i = 0; i < 4; i++) enPared(dep[i], dep[(i + 1) % 4], 0, 1, 3.05, 3.3, 0.04, 'metal', 0x6f7477);
  for (let i = 0; i < 4; i++) {
    const t = 0.08 + i * 0.23;
    enPared(dep[1], dep[2], t, t + 0.14, 1.2, 2.4, 0.04, 'vidrio', VIDRIO);
    enPared(dep[3], dep[0], t, t + 0.14, 1.2, 2.4, 0.04, 'vidrio', VIDRIO);
  }
  enPared(dep[2], dep[3], 0.3, 0.7, 0, 2.6, 0.04, 'metal', 0x6b7074);

  // ---------- FUEL PRICE SIGN ----------
  const px0 = 47.2, px1 = 48.6, pz = 4.3;
  caja(px0, px1, 0, 2.9, pz, pz + 0.4, 'liso', 0xd5d7d3);
  caja(px0 + 0.1, px1 - 0.1, 2.65, 2.82, pz - 0.04, pz + 0.1, 'liso', AMARILLO);
  const precios = [['Diesel', '11.190'], ['Corriente', '16.390'], ['Super', '0.590']];
  for (let i = 0; i < 3; i++) {
    const y = 1.95 - i * 0.72;
    aviso('frente', px0 + 0.1, px1 - 0.1, y + 0.42, y + 0.65, pz - 0.03, precios[i][0], { fondo: VERDE, tinta: 0xffffff });
    aviso('frente', px0 + 0.1, px1 - 0.1, y, y + 0.42, pz - 0.03, precios[i][1], { fondo: 0x0d2a1c, tinta: 0x6dff6a });
  }
}
