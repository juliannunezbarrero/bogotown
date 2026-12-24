export const medidas = { ancho: 8.0, fondo: 42.8, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.0, D = 42.8;
  const GRIS = 0x5f6163, GRISTECHO = 0x77797a, ROJO = 0xd8292f, ROJOOSC = 0xb51f27;
  const COL = 0x8d9193, SOFITO = 0x85888a, BLANCO = 0xe4e4e1, OSCURO = 0x2b2d30;
  const AMAR = 0xf6b52e, NARANJA = 0xee6a25, BORDILLO = 0xa3a19a;
  const Y0 = 4.65, Y1 = 5.2, Y2 = 5.98, C = 1.25, N = 5;

  // ---------- canopy: rounded outline, red band, sloped grey fascia ----------
  function contorno(r){
    const pts = [];
    for (let i = 0; i <= N; i++){
      const t = (Math.PI / 2) * (1 - i / N);
      pts.push([C - r * Math.cos(t), C - r * Math.sin(t)]);
    }
    for (let i = 0; i <= N; i++){
      const t = (Math.PI / 2) * (i / N);
      pts.push([C - r * Math.cos(t), D - C + r * Math.sin(t)]);
    }
    return pts;
  }
  function faja(ra, ya, rb, yb, mat, color){
    const a = contorno(ra), b = contorno(rb), n = a.length;
    for (let i = 0; i < n - 1; i++){
      cuad([a[i][0], ya, a[i][1]], [a[i+1][0], ya, a[i+1][1]],
           [b[i+1][0], yb, b[i+1][1]], [b[i][0], yb, b[i][1]], mat, color);
      cuad([W - a[i][0], ya, a[i][1]], [W - a[i+1][0], ya, a[i+1][1]],
           [W - b[i+1][0], yb, b[i+1][1]], [W - b[i][0], yb, b[i][1]], mat, color);
    }
    for (const k of [0, n - 1]){
      cuad([a[k][0], ya, a[k][1]], [W - a[k][0], ya, a[k][1]],
           [W - b[k][0], yb, b[k][1]], [b[k][0], yb, b[k][1]], mat, color);
    }
  }
  function tapa(r, y, mat, color){
    const a = contorno(r);
    for (let i = 0; i < a.length - 1; i++){
      cuad([a[i][0], y, a[i][1]], [W - a[i][0], y, a[i][1]],
           [W - a[i+1][0], y, a[i+1][1]], [a[i+1][0], y, a[i+1][1]], mat, color);
    }
  }
  const RE = 1.23, RR = 0.93, RT = 0.5;
  tapa(RR, Y0, 'liso', SOFITO);
  faja(RR, Y0, RR, Y1, 'liso', ROJO);
  faja(RR, Y1, RE, Y1, 'liso', GRIS);
  faja(RE, Y1, RE, Y1 + 0.1, 'liso', GRIS);
  faja(RE, Y1 + 0.1, RT, Y2, 'liso', GRIS);
  tapa(RT, Y2, 'metal', GRISTECHO);

  // logo disc, on a plane facing front or back
  function disco(cx, cy, r, z, color){
    const c = r * 0.924, s = r * 0.383;
    cuad([cx - s, cy - c, z], [cx + s, cy - c, z], [cx + c, cy - s, z], [cx - c, cy - s, z], 'liso', color);
    cuad([cx - c, cy - s, z], [cx + c, cy - s, z], [cx + c, cy + s, z], [cx - c, cy + s, z], 'liso', color);
    cuad([cx - c, cy + s, z], [cx + c, cy + s, z], [cx + s, cy + c, z], [cx - s, cy + c, z], 'liso', color);
  }

  // red "terpel" pill on the front and rear fascia
  for (const f of [0, 1]){
    const q = z => f ? D - z : z;
    const cara = f ? 'fondo' : 'frente';
    const za = Math.min(q(0.06), q(0.62)), zb = Math.max(q(0.06), q(0.62));
    caja(2.7, 5.7, 5.3, 5.88, za, zb, 'liso', ROJO);
    for (const s of [-1, 1]){
      const xa = s < 0 ? 2.7 : 5.7, xm = xa + s * 0.4, xb = xa + s * 0.65;
      cuad([xa, 5.3, q(0.06)], [xm, 5.4, q(0.06)], [xm, 5.78, q(0.06)], [xa, 5.88, q(0.06)], 'liso', ROJO);
      cuad([xm, 5.4, q(0.06)], [xb, 5.55, q(0.06)], [xb, 5.65, q(0.06)], [xm, 5.78, q(0.06)], 'liso', ROJO);
      cuad([xa, 5.88, q(0.06)], [xm, 5.78, q(0.06)], [xm, 5.78, q(0.52)], [xa, 5.88, q(0.62)], 'liso', ROJOOSC);
      cuad([xm, 5.78, q(0.06)], [xb, 5.65, q(0.06)], [xb, 5.65, q(0.4)], [xm, 5.78, q(0.52)], 'liso', ROJOOSC);
      cuad([xa, 5.3, q(0.06)], [xm, 5.4, q(0.06)], [xm, 5.4, q(0.2)], [xa, 5.3, q(0.1)], 'liso', ROJOOSC);
    }
    const dx = f ? 5.2 : 3.2;
    disco(dx, 5.59, 0.23, q(0.045), NARANJA);
    disco(dx + (f ? -0.03 : 0.03), 5.58, 0.15, q(0.03), AMAR);
    aviso(cara, f ? 2.9 : 3.5, f ? 4.9 : 5.5, 5.34, 5.84, q(0.04), 'terpel', {fondo: ROJO, tinta: 0xffffff});
  }

  // ---------- columns, wing signs, islands and dispensers ----------
  const filas = [2.7, 9.9, 17.1, 24.3, 31.5, 38.7];
  const CASETA = 2;

  function ala(lado, zc){
    const X = x => lado ? W - x : x;
    const zf = zc - 0.4, zb = zc - 0.22;
    const P = [[0.75, 3.15], [1.95, 3.05], [1.95, 4.1], [0.3, 4.1]];
    for (const z of [zf, zb]){
      cuad(...P.map(p => [X(p[0]), p[1], z]), 'liso', BLANCO);
    }
    for (let i = 0; i < 4; i++){
      const a = P[i], b = P[(i + 1) % 4];
      cuad([X(a[0]), a[1], zf], [X(b[0]), b[1], zf], [X(b[0]), b[1], zb], [X(a[0]), a[1], zb], 'liso', 0xc3c4c2);
    }
    // red swoosh joining the sign with the column
    const zr = zf - 0.015;
    cuad([X(1.72), 3.07, zr], [X(2.4), 2.65, zr], [X(2.4), 3.6, zr], [X(1.88), 3.6, zr], 'liso', ROJO);
    cuad([X(1.88), 3.6, zr], [X(2.4), 3.6, zr], [X(2.4), 4.64, zr], [X(1.95), 4.1, zr], 'liso', ROJO);
    cuad([X(2.4), 2.65, zr], [X(2.4), 4.64, zr], [X(2.4), 4.64, zc - 0.3], [X(2.4), 2.65, zc - 0.3], 'liso', ROJOOSC);
    // lettering, front and back
    const l0 = lado ? W - 1.42 : 0.96, l1 = lado ? W - 0.72 : 1.7;
    const dcx = lado ? W - 1.57 : 0.78;
    disco(dcx, 3.65, 0.15, zf - 0.012, ROJO);
    disco(dcx + 0.02, 3.64, 0.09, zf - 0.022, AMAR);
    aviso('frente', l0, l1, 3.45, 3.85, zf - 0.012, 'terpel', {fondo: BLANCO, tinta: ROJO});
    aviso('fondo', X(lado ? 0.8 : 1.7) < X(lado ? 1.7 : 0.8) ? X(lado ? 0.8 : 1.7) : X(lado ? 1.7 : 0.8),
          X(lado ? 0.8 : 1.7) < X(lado ? 1.7 : 0.8) ? X(lado ? 1.7 : 0.8) : X(lado ? 0.8 : 1.7),
          3.45, 3.85, zb + 0.012, 'terpel', {fondo: BLANCO, tinta: ROJO});
  }

  function surtidor(cx, z0){
    const x0 = cx - 0.45, x1 = cx + 0.45, z1 = z0 + 0.65;
    caja(x0, x1, 0.15, 1.05, z0, z1, 'metal', 0xb9bcbd);
    caja(x0, x1, 1.05, 1.85, z0, z1, 'liso', OSCURO);
    caja(x0, x0 + 0.1, 1.85, 2.2, z0 + 0.15, z1 - 0.15, 'metal', COL);
    caja(x1 - 0.1, x1, 1.85, 2.2, z0 + 0.15, z1 - 0.15, 'metal', COL);
    caja(x0 - 0.1, x1 + 0.1, 2.2, 2.5, z0 + 0.08, z1 - 0.08, 'liso', ROJO);
    aviso('frente', x0 - 0.05, x1 + 0.05, 2.23, 2.47, z0 + 0.065, 'rumbo', {fondo: ROJO, tinta: 0xffffff});
    aviso('fondo', x0 - 0.05, x1 + 0.05, 2.23, 2.47, z1 - 0.065, 'rumbo', {fondo: ROJO, tinta: 0xffffff});
    ventana('frente', x0 + 0.12, x1 - 0.12, 1.2, 1.72, z0, {vidrio: 0x3d4c55, marco: 0xc9cccd, grosor: 0.05, saliente: 0.03});
    ventana('fondo', x0 + 0.12, x1 - 0.12, 1.2, 1.72, z1, {vidrio: 0x3d4c55, marco: 0xc9cccd, grosor: 0.05, saliente: 0.03});
    pano('frente', x0 + 0.08, x1 - 0.08, 0.3, 0.9, z0 - 0.01, 'liso', ROJO);
    pano('fondo', x0 + 0.08, x1 - 0.08, 0.3, 0.9, z1 + 0.01, 'liso', ROJO);
    // hoses and nozzles on both sides
    for (let k = 0; k < 3; k++){
      const zz = z0 + 0.1 + k * 0.18;
      const c = [0x222222, 0x2f8a4a, 0xd9a92a][k];
      caja(x0 - 0.07, x0, 0.75, 1.5, zz, zz + 0.07, 'liso', c);
      caja(x1, x1 + 0.07, 0.75, 1.5, zz, zz + 0.07, 'liso', c);
    }
  }

  filas.forEach((zc, i) => {
    for (const lado of [0, 1]){
      const cx = lado ? W - 2.15 : 2.15;
      caja(cx - 0.7, cx + 0.7, 0, 0.15, zc - 0.85, zc + 3.1, 'concreto', BORDILLO);
      pano('frente', cx - 0.7, cx + 0.7, 0.02, 0.14, zc - 0.86, 'liso', 0xd9b233);
      caja(cx - 0.25, cx + 0.25, 0.1, Y0 + 0.05, zc - 0.35, zc + 0.35, 'metal', COL);
      caja(cx - 0.31, cx + 0.31, 0.15, 0.5, zc - 0.41, zc + 0.41, 'metal', 0x6d7173);
      ala(lado, zc);
      if (i !== CASETA) surtidor(cx, zc + 1.35);
      // guard posts at the island head
      for (const s of [-0.5, 0.5]){
        caja(cx + s - 0.05, cx + s + 0.05, 0.1, 0.95, zc - 0.75, zc - 0.65, 'liso', 0xd8c22e);
        caja(cx + s - 0.055, cx + s + 0.055, 0.45, 0.65, zc - 0.755, zc - 0.645, 'liso', 0x2b2b2b);
      }
    }
    // soffit joints and light fittings
    caja(0.4, W - 0.4, Y0 - 0.03, Y0 + 0.02, zc - 0.04, zc + 0.04, 'metal', 0x6f7274);
    for (const dz of [1.8, 4.6]){
      if (zc + dz > D - 1.4) continue;
      for (const lx of [1.0, 4.0, 7.0]){
        caja(lx - 0.25, lx + 0.25, Y0 - 0.06, Y0 + 0.02, zc + dz - 0.25, zc + dz + 0.25, 'liso', 0xf0f0ea);
      }
    }
  });

  // ---------- small glazed attendant booth between the columns ----------
  const zk = filas[CASETA] - 0.15, zk2 = zk + 3.1;
  caja(2.38, 5.62, 0, 2.8, zk, zk2, 'liso', 0xb7babb);
  caja(2.3, 5.7, 2.8, 3.0, zk - 0.12, zk2 + 0.1, 'liso', ROJO);
  ventana('frente', 2.55, 4.4, 0.85, 2.35, zk, {vidrio: 0x5b7078, marco: 0xd5d7d7, nx: 2});
  ventana('frente', 4.55, 5.45, 0.08, 2.35, zk, {vidrio: 0x5b7078, marco: 0xd5d7d7, ny: 2});
  aviso('frente', 2.6, 5.4, 2.42, 2.76, zk - 0.02, 'terpel', {fondo: ROJO, tinta: 0xffffff});
  ventana('fondo', 2.7, 5.3, 0.95, 2.3, zk2, {vidrio: 0x5b7078, marco: 0xd5d7d7, nx: 3});
  ventana('izq', zk + 0.8, zk2 - 0.3, 0.95, 2.3, 2.38, {vidrio: 0x5b7078, marco: 0xd5d7d7, nx: 2});
  ventana('der', zk + 0.8, zk2 - 0.3, 0.95, 2.3, 5.62, {vidrio: 0x5b7078, marco: 0xd5d7d7, nx: 2});
}
