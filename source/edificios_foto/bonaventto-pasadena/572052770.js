export const medidas = { ancho: 9.0, fondo: 23.6, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e4, BEIGE = 0xcdbfa8, GRIS = 0x5d646e, NEGRO = 0x2b2d31;
  const VID = 0x23282e, MARCO = 0xf2f2f0;
  const TEJAS = [0xb5694c, 0xa65a40, 0xc07a5c, 0x9c5540, 0xb87055];

  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const up = (p, h) => [p[0], p[1] + h, p[2]];
  // Clay tile slope: eave e0-e1, top edge t0-t1, n raised rolls
  function teja(e0, e1, t0, t1, n) {
    cuad(e0, e1, t1, t0, 'liso', 0x8a4a37);
    for (let i = 0; i < n; i++) {
      const a = (i + 0.08) / n, m = (i + 0.5) / n, b = (i + 0.92) / n;
      const c = TEJAS[(i * 7 + (i % 3)) % TEJAS.length];
      const em = up(mix(e0, e1, m), 0.075), tm = up(mix(t0, t1, m), 0.075);
      cuad(mix(e0, e1, a), em, tm, mix(t0, t1, a), 'liso', c);
      cuad(em, mix(e0, e1, b), mix(t0, t1, b), tm, 'liso', c);
    }
  }

  // ---------- Volumes ----------
  caja(0, 6.7, 0, 5.1, 4.1, 17, 'liso', BLANCO);          // two-storey body
  caja(6.7, 9, 0, 3.9, 4.5, 17, 'liso', BEIGE);           // lower right body
  caja(5.05, 9, 0, 2.7, 0.05, 4.5, 'liso', BLANCO);       // projecting front volume
  caja(0, 9, 0, 3.0, 17, 23.35, 'liso', BLANCO);          // rear single storey

  // ---------- Upper roof ----------
  caja(0, 6.85, 4.93, 5.15, 3.62, 4.12, 'liso', GRIS);
  caja(0, 6.7, 4.95, 5.15, 16.95, 17.4, 'liso', GRIS);
  teja([0, 5.16, 3.55], [6.85, 5.16, 3.55], [6.85, 6.2, 10.5], [0, 6.2, 10.5].slice(), 1);
  teja([0, 5.17, 3.55], [6.85, 5.17, 3.55], [0, 6.21, 10.5], [6.85, 6.21, 10.5], 30);
  teja([0, 5.17, 17.45], [6.85, 5.17, 17.45], [0, 6.21, 10.5], [6.85, 6.21, 10.5], 30);
  caja(0, 6.85, 6.14, 6.32, 10.4, 10.6, 'liso', 0xa65a40);
  for (const x of [0.02, 6.7]) {
    cuad([x, 5.08, 4.1], [x, 5.08, 17], [x, 6.18, 10.5], [x, 5.66, 7.3], 'liso', BLANCO);
  }

  // ---------- Right body: roof falling to the right ----------
  cuad([6.7, 3.88, 4.5], [9, 3.88, 4.5], [9, 3.92, 4.5], [6.7, 5.0, 4.5], 'liso', BEIGE);
  cuad([6.7, 3.88, 17], [9, 3.88, 17], [9, 3.92, 17], [6.7, 5.0, 17], 'liso', BEIGE);
  teja([9, 3.93, 4.35], [9, 3.93, 17.1], [6.7, 5.02, 4.35], [6.7, 5.02, 17.1], 48);

  // Chimney with small tiled cap
  caja(7.75, 8.3, 4.0, 5.45, 6.4, 6.95, 'liso', 0xeceae6);
  pano('frente', 7.86, 7.98, 5.12, 5.36, 6.39, 'liso', 0x2a2522);
  pano('frente', 8.07, 8.19, 5.12, 5.36, 6.39, 'liso', 0x2a2522);
  pano('izq', 6.56, 6.79, 5.12, 5.36, 7.74, 'liso', 0x2a2522);
  caja(7.68, 8.37, 5.43, 5.5, 6.33, 7.02, 'liso', 0xa65a40);
  teja([7.66, 5.5, 6.3], [8.39, 5.5, 6.3], [7.66, 5.74, 6.675], [8.39, 5.74, 6.675], 4);
  teja([7.66, 5.5, 7.05], [8.39, 5.5, 7.05], [7.66, 5.74, 6.675], [8.39, 5.74, 6.675], 4);

  // Black water tank behind the front slope
  caja(0.35, 1.45, 5.75, 6.95, 8.65, 9.35, 'liso', 0x1d1f22);
  caja(0.55, 1.25, 5.75, 6.95, 8.45, 9.55, 'liso', 0x1d1f22);
  caja(0.45, 1.35, 5.75, 7.02, 8.55, 9.45, 'liso', 0x24262a);
  caja(0.7, 1.1, 7.0, 7.12, 8.8, 9.2, 'liso', 0x1d1f22);

  // ---------- Lower eave over the set-back facade ----------
  caja(0, 4.7, 2.58, 2.82, 3.2, 4.12, 'liso', GRIS);
  teja([0, 2.84, 3.1], [4.75, 2.84, 3.1], [0, 3.4, 4.1], [4.95, 3.4, 4.1], 22);
  cuad([0.01, 2.8, 3.2], [0.01, 2.8, 4.1], [0.01, 3.38, 4.1], [0.01, 3.1, 3.6], 'liso', BLANCO);

  // ---------- Hipped roof of the projecting volume ----------
  caja(4.6, 9, 2.58, 2.86, -0.4, 4.12, 'liso', GRIS);
  teja([4.52, 2.88, -0.48], [9, 2.88, -0.48], [6, 3.76, 3], [9, 3.76, 3], 21);
  teja([4.52, 2.88, -0.48], [4.52, 2.88, 4.1], [6, 3.76, 3], [6, 3.76, 4.1], 18);
  techo(6, 9, 3, 4.5, 3.76, 'liso', 0xa65a40);
  cuad([8.99, 2.8, -0.4], [8.99, 2.8, 4.5], [8.99, 3.76, 4.5], [8.99, 3.76, 3], 'liso', GRIS);
  // hip ridge tiles
  cuad([4.45, 2.93, -0.38], [4.62, 2.93, -0.52], [6.08, 3.86, 2.95], [5.92, 3.86, 3.05], 'liso', 0xc07a5c);

  // ---------- Upper windows ----------
  function ventanaAlta(a0, a1) {
    ventana('frente', a0, a1, 3.88, 4.78, 4.1, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07 });
    caja(a0 + 0.17, a0 + 0.22, 3.92, 4.74, 4.03, 4.11, 'liso', MARCO);
    caja(a1 - 0.22, a1 - 0.17, 3.92, 4.74, 4.03, 4.11, 'liso', MARCO);
  }
  ventanaAlta(0.4, 2.65);
  ventanaAlta(4.2, 5.7);

  // ---------- Ground floor, set-back facade ----------
  ventana('frente', 0.15, 2.8, 0.25, 2.45, 4.1, { vidrio: 0x1c2024, marco: MARCO, grosor: 0.08, nx: 3, ny: 1 });
  for (let i = 1; i < 5; i++) {
    caja(0.2, 2.75, 0.25 + i * 0.44, 0.28 + i * 0.44, 4.04, 4.11, 'metal', NEGRO);
  }
  caja(3.35, 4.65, 0, 2.4, 4.03, 4.12, 'liso', 0x33302f);
  ventana('frente', 3.45, 3.95, 0.3, 2.25, 4.03, { vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.03 });
  caja(4.08, 4.12, 0.9, 1.3, 3.97, 4.04, 'metal', 0xb8b8b8);
  aviso('frente', 2.93, 3.23, 1.75, 1.93, 4.07, '45-10', { fondo: 0xe9e7e4, tinta: 0x222222 });
  caja(2.0, 2.2, 2.45, 2.59, 3.7, 3.9, 'metal', NEGRO);

  // ---------- Projecting volume details ----------
  ventana('frente', 6.35, 7.4, 2.12, 2.5, 0.05, { vidrio: VID, marco: 0x77736c, grosor: 0.05, saliente: 0.04, nx: 2 });
  caja(5.02, 9, 0, 0.18, 0.01, 0.06, 'liso', 0x8c8d8f);
  caja(5.01, 5.06, 0, 0.9, 0.05, 4.1, 'liso', 0x85878b);
  caja(5.35, 5.5, 1.1, 1.22, 0.01, 0.06, 'liso', 0xd8e4ec);

  // ---------- Rear ----------
  caja(0, 9, 3.0, 3.12, 16.98, 23.4, 'concreto', 0x9d9890);
  ventana('fondo', 0.8, 3.4, 0.2, 2.3, 23.35, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 5.2, 7.8, 0.9, 2.3, 23.35, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 0.8, 2.8, 3.75, 4.75, 17, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 4.0, 5.8, 3.75, 4.75, 17, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- Dark slatted front enclosure ----------
  const zf = -0.9, hf = 2.45;
  const postes = [0, 1.75, 3.65, 7.35, 8.92];
  for (const x of postes) caja(x, x + 0.08, 0, hf, zf, zf + 0.1, 'metal', NEGRO);
  caja(5.45, 5.7, 0, hf, zf - 0.03, zf + 0.12, 'metal', NEGRO);
  caja(0, 9, hf - 0.03, hf + 0.05, zf - 0.03, zf + 0.12, 'metal', 0x3a3d42);
  for (let i = 0; i < 14; i++) {
    const y = 0.12 + i * 0.167;
    caja(0, 9, y, y + 0.06, zf - 0.03, zf + 0.02, 'metal', 0x3a3d42);
    caja(0, 0.04, y, y + 0.06, zf, 4.12, 'metal', 0x3a3d42);
    caja(8.95, 8.99, y, y + 0.06, zf, 0.07, 'metal', 0x3a3d42);
  }
  caja(0, 0.08, 0, hf, 1.5, 1.58, 'metal', NEGRO);
  caja(0, 0.06, hf - 0.03, hf + 0.05, zf, 4.12, 'metal', 0x3a3d42);
  caja(8.93, 8.99, hf - 0.03, hf + 0.05, zf, 0.07, 'metal', 0x3a3d42);
  // gate lock and number plate
  caja(7.3, 7.46, 1.0, 1.25, zf - 0.06, zf + 0.02, 'metal', 0x9a9a98);
  caja(7.62, 8.0, 2.18, 2.36, zf - 0.05, zf + 0.0, 'liso', 0x3f6b66);
  aviso('frente', 7.62, 8.0, 2.18, 2.36, zf - 0.06, '45-10', { fondo: 0x3f6b66, tinta: 0xffffff });
}
