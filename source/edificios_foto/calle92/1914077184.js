export const medidas = { ancho: 17.0, fondo: 34.8, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbfa3, CREMA2 = 0xb9a988, BLANCO = 0xdedacd, LOSA = 0x77756d;
  const VERDE = 0x17362d, MARMOL = 0x4f6d62, MARMOL2 = 0x8a9d92, VIDRIO = 0x8b949a, OSCURO = 0x39454a;
  const MADERA = 0xb48f60, MADERA2 = 0x98744a, HIERRO = 0x1d1f20, PIEDRA = 0xb3a98f;
  const Y1 = 3.4, Y2 = 3.85, Y3 = 6.6, Y4 = 7.0;

  // ---------- ground floor ----------
  caja(0, 14.6, 0, Y1, 3.6, 34.5, 'liso', CREMA);
  caja(3.8, 14.6, 0, Y1, 2.0, 3.7, 'liso', CREMA);
  caja(3.8, 6.2, 0, Y1, 0.5, 2.1, 'liso', CREMA);
  caja(6.1, 10.4, 0, Y1, 1.3, 2.1, 'liso', CREMA);
  caja(14.5, 16.5, 0, Y1, 8.7, 26.2, 'liso', CREMA);

  // ---------- slab bands and roof slab, stepped like the lot ----------
  const losa = (y0, y1, mat, col, r) => {
    caja(0, 3.6, y0, y1, 1.5 + r, 34.6 - r, mat, col);
    caja(3.6 + r, 10.6 - r, y0, y1, r, 34.6 - r, mat, col);
    caja(10.6 - r, 15.2 - r, y0, y1, 1.5 + r, 34.6 - r, mat, col);
    caja(15.2 - r, 17.0 - r, y0, y1, 8.35 + r, 26.45 - r, mat, col);
  };
  losa(Y1, Y2, 'liso', BLANCO, 0);
  losa(Y3 - 0.12, Y3, 'liso', CREMA2, 0.14);
  losa(Y3, Y4, 'concreto', LOSA, 0);
  techo(0.3, 15.0, 2.0, 34.3, Y4 + 0.02, 'concreto', 0x8a8579);

  // ---------- upper floor ----------
  caja(0, 3.8, Y2, Y3, 1.9, 34.5, 'liso', CREMA);
  caja(3.7, 10.5, Y2, Y3, 0.4, 34.5, 'liso', CREMA);
  caja(10.4, 14.9, Y2, Y3, 2.6, 34.5, 'liso', CREMA);
  caja(13.4, 15.1, Y2, Y3, 1.8, 5.7, 'liso', CREMA);
  caja(14.8, 16.6, Y2, Y3, 8.7, 26.2, 'liso', CREMA);

  // left section, two upper windows
  ventana('frente', 0.25, 1.55, 4.55, 6.4, 1.9, {vidrio: VIDRIO, marco: VERDE, nx: 2, ny: 1});
  ventana('frente', 1.85, 3.5, 4.55, 6.4, 1.9, {vidrio: VIDRIO, marco: VERDE, nx: 2, ny: 1});
  pano('frente', 0.25, 1.55, 3.95, 4.55, 1.88, 'liso', MARMOL);
  pano('frente', 1.85, 3.5, 3.95, 4.55, 1.88, 'liso', MARMOL);

  // central projecting block: blank wall + large window
  for (let i = 1; i < 5; i++) {
    pano('frente', 3.75, 6.75, Y2 + i * 0.53, Y2 + i * 0.53 + 0.015, 0.39, 'liso', CREMA2);
  }
  const marcoBloque = (a0, a1) => {
    caja(a0, a1, Y2, Y3 - 0.1, 0.25, 0.42, 'liso', CREMA2);
  };
  marcoBloque(6.75, 6.93);
  marcoBloque(10.32, 10.5);
  caja(6.93, 10.32, 6.4, Y3 - 0.1, 0.25, 0.42, 'liso', CREMA2);
  pano('frente', 6.93, 10.32, Y2, 4.5, 0.36, 'liso', MARMOL);
  ventana('frente', 6.95, 8.15, 4.5, 6.4, 0.4, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, nx: 1, ny: 1});
  ventana('frente', 8.15, 10.3, 4.5, 6.4, 0.4, {vidrio: 0xa3a8ac, marco: VERDE, grosor: 0.1});
  caja(7.0, 8.1, 5.72, 5.8, 0.3, 0.4, 'metal', VERDE);
  caja(7.0, 8.1, 4.92, 5.0, 0.3, 0.4, 'metal', VERDE);

  // balcony: side door, timber panelling
  ventana('der', 1.55, 2.4, Y2, 6.2, 10.5, {vidrio: OSCURO, marco: VERDE, grosor: 0.1});
  pano('frente', 10.55, 13.4, Y2, Y3 - 0.1, 2.58, 'liso', MADERA);
  rejilla(10.6, 13.4, Y2, 6.48, 4, 3, (a0, a1, y0, y1, i, j) => {
    const z = 2.565, n = 4, w = a1 - a0, h = y1 - y0, dir = (i + j) % 2;
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = t0 + 0.11;
      const xa = t => dir ? a0 + w * t : a1 - w * t;
      const xb = dir ? a1 : a0;
      const col = k % 2 ? MADERA2 : 0xc6a474;
      // parallel diagonal planks clipped to the cell
      cuad([xa(t0), y0, z], [xa(t1), y0, z], [xb, y0 + h * (1 - t1), z], [xb, y0 + h * (1 - t0), z], 'liso', col);
      if (k > 0) {
        const xc = dir ? a0 : a1;
        cuad([xc, y0 + h * t0, z], [xc, y0 + h * t1, z], [xa(1 - t1), y1, z], [xa(1 - t0), y1, z], 'liso', col);
      }
    }
  });
  for (let i = 0; i <= 4; i++) {
    const x = 10.6 + i * 0.68;
    caja(x, x + 0.09, Y2, 6.5, 2.5, 2.62, 'liso', 0xd2c7ae);
  }
  for (let j = 1; j < 3; j++) {
    const y = Y2 + j * 0.877;
    caja(10.5, 13.4, y - 0.05, y + 0.05, 2.49, 2.62, 'liso', 0xd2c7ae);
  }
  // wrought iron railing with scrolls
  baranda('frente', 10.6, 12.95, Y2, 1.62, {alto: 0.95, color: HIERRO, cada: 0.58});
  baranda('der', 1.62, 2.6, Y2, 12.95, {alto: 0.95, color: HIERRO, cada: 0.49});
  for (let i = 0; i < 4; i++) {
    const a = 10.62 + i * 0.58, z = 1.62, y = Y2 + 0.05;
    const pts = [[0, 0], [0.24, 0.16], [0.3, 0.4], [0.16, 0.56], [0.28, 0.76], [0.58, 0.88]];
    for (let k = 0; k < pts.length - 1; k++) {
      const p = pts[k], q = pts[k + 1];
      cuad([a + p[0], y + p[1], z], [a + q[0], y + q[1], z], [a + q[0], y + q[1] + 0.035, z], [a + p[0], y + p[1] + 0.035, z], 'metal', HIERRO);
    }
  }

  // corner bay, glazed on both streets
  pano('frente', 13.45, 15.1, Y2, 4.45, 1.78, 'liso', MARMOL);
  pano('der', 1.8, 5.7, Y2, 4.45, 15.12, 'liso', MARMOL);
  ventana('frente', 13.75, 15.05, 4.45, 6.45, 1.8, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, nx: 2});
  ventana('der', 1.85, 3.1, 4.45, 6.45, 15.1, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, ny: 2});
  ventana('der', 3.1, 4.5, 4.45, 6.45, 15.1, {vidrio: OSCURO, marco: VERDE, grosor: 0.1});
  ventana('der', 4.5, 5.65, 4.45, 6.45, 15.1, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, ny: 2});
  // ribbed pale brick between the bays
  for (let i = 0; i < 13; i++) {
    const y = 3.95 + i * 0.2;
    pano('der', 5.72, 8.68, y, y + 0.03, 14.915, 'liso', CREMA2);
  }
  ventana('der', 6.5, 7.6, 4.9, 6.2, 14.9, {vidrio: OSCURO, marco: BLANCO, nx: 2});

  // ---------- ground floor front details ----------
  ventana('frente', 6.35, 9.4, 0.45, 3.2, 1.3, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, nx: 4});
  caja(6.4, 9.35, 2.55, 2.63, 1.22, 1.31, 'metal', VERDE);
  // ribbed brick pier
  for (let i = 0; i < 24; i++) {
    const y = 0.15 + i * 0.135;
    pano('frente', 9.48, 10.4, y, y + 0.03, 1.285, 'liso', CREMA2);
  }
  // green marble panel with veins
  caja(10.55, 13.05, 0.3, 3.3, 1.92, 2.05, 'liso', MARMOL2);
  rejilla(10.55, 13.05, 0.3, 3.3, 5, 5, (a0, a1, y0, y1, i, j) => {
    const s = ((i * 3 + j * 5) % 4) * 0.06, z = 1.905;
    cuad([a0 + 0.03, y0 + s, z], [a0 + 0.17, y0 + s, z], [a1 - 0.02, y1 - 0.08, z], [a1 - 0.12, y1 - 0.03, z], 'liso', MARMOL);
    cuad([a0 + 0.03, y1 - 0.18, z], [a0 + 0.08, y1 - 0.1, z], [a0 + 0.36, y0 + 0.2 + s, z], [a0 + 0.29, y0 + 0.16 + s, z], 'liso', 0xb7c2b8);
  });
  caja(13.05, 13.2, 0, Y1, 1.88, 2.05, 'liso', CREMA);
  ventana('frente', 13.25, 14.55, 0.45, 3.25, 2.0, {vidrio: OSCURO, marco: VERDE, grosor: 0.1, nx: 2});
  ventana('der', 2.05, 5.2, 0.45, 3.25, 14.6, {vidrio: OSCURO, marco: VERDE, grosor: 0.1, nx: 3});
  pano('der', 5.4, 6.8, 0, Y1, 14.62, 'liso', MARMOL);
  ventana('der', 7.1, 8.3, 0.1, 2.7, 14.6, {vidrio: OSCURO, marco: VERDE, grosor: 0.12, nx: 2});

  // ---------- recessed entrance with stair, left ----------
  caja(0, 1.1, 0, 1.44, 1.9, 3.65, 'concreto', PIEDRA);
  for (let i = 0; i < 8; i++) {
    const x0 = 1.1 + i * 0.3;
    caja(x0, x0 + 0.3, 0, 1.44 - (i + 1) * 0.16, 2.0, 3.65, 'concreto', i % 2 ? PIEDRA : 0xa59b80);
  }
  ventana('frente', 0.12, 1.05, 1.44, 3.3, 3.6, {vidrio: OSCURO, marco: VERDE, grosor: 0.1});
  ventana('frente', 1.5, 3.5, 1.8, 3.2, 3.6, {vidrio: OSCURO, marco: VERDE, nx: 3});
  const barandal = 0x2c6b50;
  for (let k = 1; k <= 2; k++) {
    const h = k * 0.45;
    cuad([1.1, 1.44 + h, 2.03], [3.45, 0.18 + h, 2.03], [3.45, 0.24 + h, 2.03], [1.1, 1.5 + h, 2.03], 'metal', barandal);
  }
  for (let i = 0; i < 8; i++) {
    const x = 1.23 + i * 0.3, base = 1.44 - (i + 1) * 0.16;
    caja(x, x + 0.04, base, 2.3 - (x - 1.1) * 0.536, 2.01, 2.05, 'metal', barandal);
  }
  baranda('frente', 0.05, 1.1, 1.44, 1.95, {alto: 0.9, color: barandal, cada: 0.25});
  caja(0, 0.18, 0, Y1, 1.75, 3.7, 'liso', CREMA);

  // ---------- right wing on the side street ----------
  pano('frente', 15.15, 16.55, Y2, 4.45, 8.68, 'liso', MARMOL);
  ventana('frente', 15.2, 16.55, 4.45, 6.45, 8.7, {vidrio: VIDRIO, marco: VERDE, grosor: 0.1, nx: 2});
  ventana('frente', 14.9, 16.3, 0.5, 3.1, 8.7, {vidrio: OSCURO, marco: VERDE, nx: 2});
  for (let i = 0; i < 4; i++) {
    const z0 = 8.75 + i * 4.45, z1 = z0 + 2.9;
    caja(16.5, 16.85, Y2, Y3, z0, z1, 'liso', CREMA);
    pano('der', z0, z1, Y2, 4.45, 16.87, 'liso', MARMOL);
    ventana('der', z0 + 0.05, z1 - 0.05, 4.45, 6.45, 16.85, {vidrio: i % 2 ? OSCURO : VIDRIO, marco: VERDE, grosor: 0.1, nx: 3});
    if (i === 1) {
      ventana('der', z0 + 0.5, z1 - 0.5, 0.05, 2.7, 16.5, {vidrio: OSCURO, marco: VERDE, grosor: 0.12, nx: 2});
    } else {
      ventana('der', z0 + 0.1, z1 - 0.1, 0.6, 3.1, 16.5, {vidrio: OSCURO, marco: VERDE, grosor: 0.1, nx: 3});
    }
    if (i < 3) pano('der', z1 + 0.3, z1 + 1.25, 0, Y1, 16.52, 'liso', i % 2 ? CREMA2 : MARMOL2);
  }
  for (let i = 0; i < 2; i++) {
    const z0 = 27.4 + i * 3.5;
    ventana('der', z0, z0 + 2.2, 4.5, 6.3, 14.9, {vidrio: VIDRIO, marco: VERDE, nx: 2});
    ventana('der', z0, z0 + 2.2, 0.8, 3.0, 14.6, {vidrio: OSCURO, marco: VERDE, nx: 2});
  }

  // ---------- back (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const x0 = 0.9 + i * 3.5;
    ventana('fondo', x0, x0 + 2.2, 4.6, 6.3, 34.5, {vidrio: VIDRIO, marco: VERDE, nx: 2});
    ventana('fondo', x0, x0 + 2.2, i === 2 ? 0.05 : 0.9, 2.9, 34.5, {vidrio: OSCURO, marco: VERDE, nx: 2});
  }

  // ---------- roof: set-back volume and terrace ----------
  caja(4.0, 9.0, Y4, 9.1, 13, 22, 'concreto', 0xaaa498);
  caja(3.9, 9.1, 9.1, 9.25, 12.9, 22.1, 'concreto', LOSA);
  ventana('frente', 5.0, 6.8, 7.7, 8.8, 13, {vidrio: OSCURO, marco: BLANCO, nx: 2});
  ventana('der', 20.4, 21.6, Y4, 8.8, 9.0, {vidrio: OSCURO, marco: VERDE});
  caja(9.0, 14.6, Y4, 7.9, 13, 20, 'liso', 0xc9c4b7);
  inclinado(9.0, 14.6, 7.9, 13.05, 8.7, 14.4, 'vidrio', 0xaebbb8);
  for (let i = 0; i <= 8; i++) {
    const x = 9.0 + i * 0.69;
    cuad([x, 7.92, 13.03], [x + 0.07, 7.92, 13.03], [x + 0.07, 8.72, 14.38], [x, 8.72, 14.38], 'metal', BLANCO);
    caja(x, x + 0.06, 7.9, 8.7, 14.36, 14.42, 'metal', BLANCO);
  }
  caja(9.0, 14.6, 8.68, 8.76, 14.34, 14.44, 'metal', 0x4a5a54);
  baranda('der', 14.4, 20, 7.9, 14.55, {alto: 0.85, color: 0x4a5a54, cada: 0.5});
  baranda('fondo', 9.0, 14.6, 7.9, 19.95, {alto: 0.85, color: 0x4a5a54, cada: 0.5});
  // chimney, floodlights and antenna near the corner
  caja(1.6, 2.6, Y4, 7.8, 9, 10, 'ladrillo', 0xa8684a);
  caja(1.5, 2.7, 7.8, 7.9, 8.9, 10.1, 'concreto', LOSA);
  for (let i = 0; i < 2; i++) {
    const x = 13.6 + i * 0.6;
    caja(x, x + 0.05, Y4, 7.5, 1.9, 1.95, 'metal', HIERRO);
    caja(x - 0.12, x + 0.17, 7.45, 7.62, 1.75, 2.0, 'metal', HIERRO);
  }
  caja(14.2, 14.24, Y4, 9.4, 7.0, 7.04, 'metal', 0x8b8f90);
  caja(13.95, 14.49, 9.0, 9.03, 7.0, 7.04, 'metal', 0x8b8f90);
}
