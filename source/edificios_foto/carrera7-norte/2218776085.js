export const medidas = { ancho: 16.8, fondo: 26.1, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a42, BR2 = 0x84492f, CON = 0xa59f92, WH = 0xd3d8da, BLUE = 0x2f5c9c;
  const ROOF = 0x9b9c96, RIB = 0x7f817c, FR = 0xb4b8b0, GL = 0x59666b, DK = 0x4a4b49;

  // ---------- main volumes ----------
  caja(5, 16.6, 0, 4, 0, 10.4, 'ladrillo', BR);
  caja(0.3, 15.1, 0, 4, 10.4, 25.8, 'ladrillo', BR);
  caja(15.1, 16.6, 0, 4, 10.4, 19.8, 'ladrillo', BR);

  // front hall: walls rising towards the street under a shed roof
  const hf = z => 4 + 0.7 * (10.4 - z) / 10.4;
  pano('frente', 5, 16.6, 4, 4.7, 0, 'ladrillo', BR);
  for (const x of [5, 16.6]) {
    cuad([x, 4, 0], [x, 4, 10.4], [x, 4.01, 10.4], [x, 4.7, 0], 'ladrillo', BR);
  }
  // rear hall: low gable, ridge parallel to the street
  const hr = z => z <= 18 ? 4 + 1.2 * (z - 10.4) / 7.6 : 5.2 - 1.2 * (z - 18) / 7.8;
  cuad([0.3, 4, 10.4], [0.3, 4, 18], [0.3, 5.2, 18], [0.3, 4.01, 10.4], 'ladrillo', BR);
  cuad([0.3, 4, 18], [0.3, 4, 25.8], [0.3, 4.01, 25.8], [0.3, 5.2, 18], 'ladrillo', BR);
  cuad([16.6, 4, 10.4], [16.6, 4, 18], [16.6, 5.2, 18], [16.6, 4.01, 10.4], 'ladrillo', BR);
  cuad([16.6, 4, 18], [16.6, 4, 19.8], [16.6, hr(19.8), 19.8], [16.6, 5.2, 18], 'ladrillo', BR);
  cuad([15.1, 4, 19.8], [15.1, 4, 25.8], [15.1, 4.01, 25.8], [15.1, hr(19.8), 19.8], 'ladrillo', BR);
  pano('fondo', 15.1, 16.6, 4, hr(19.8), 19.8, 'ladrillo', BR);

  // ---------- roofs ----------
  const e = 0.05;
  inclinado(4.82, 16.78, hf(-0.5) + e, -0.5, hf(10.4) + e, 10.4, 'metal', ROOF);
  inclinado(0.05, 16.78, hr(10.05) + e, 10.05, 5.2 + e, 18, 'metal', ROOF);
  inclinado(0.05, 15.38, 5.2 + e, 18, hr(26) + e, 26, 'metal', ROOF);
  inclinado(15.38, 16.78, 5.2 + e, 18, hr(19.95) + e, 19.95, 'metal', ROOF);
  // corrugation ribs
  for (let i = 0; i < 27; i++) {
    const x = 5.0 + i * 0.44;
    inclinado(x, x + 0.13, hf(-0.5) + e + 0.02, -0.5, hf(10.4) + e + 0.02, 10.4, 'metal', RIB);
  }
  for (let i = 0; i < 38; i++) {
    const x = 0.2 + i * 0.44;
    const zb = x > 15.2 ? 19.95 : 26;
    inclinado(x, x + 0.13, hr(10.05) + e + 0.02, 10.05, 5.2 + e + 0.02, 18, 'metal', RIB);
    inclinado(x, x + 0.13, 5.2 + e + 0.02, 18, hr(zb) + e + 0.02, zb, 'metal', RIB);
  }
  caja(0.05, 16.78, 5.18, 5.32, 17.85, 18.15, 'metal', RIB);

  // front eave: soffit, fascia and rafters
  cuad([4.82, 4.66, -0.5], [16.78, 4.66, -0.5], [16.78, 4.66, 0.02], [4.82, 4.66, 0.02], 'liso', 0x77736b);
  caja(4.82, 16.78, 4.62, 4.84, -0.56, -0.44, 'metal', DK);
  for (let i = 0; i < 9; i++) {
    const x = 5.05 + i * 1.42;
    caja(x, x + 0.1, 4.5, 4.68, -0.46, 0.03, 'metal', DK);
  }
  // sloped side trims
  for (const x of [4.83, 16.77]) {
    cuad([x, hf(-0.5) - 0.12, -0.5], [x, hf(10.4) - 0.12, 10.4], [x, hf(10.4) + 0.07, 10.4], [x, hf(-0.5) + 0.07, -0.5], 'metal', DK);
  }
  // left wing and rear gutters
  caja(0.05, 4.98, 3.86, 4.02, 10.05, 10.42, 'metal', 0x8b8d89);
  caja(0.05, 15.38, 3.86, 4.02, 25.78, 26, 'metal', 0x8b8d89);

  // ---------- main facade ----------
  caja(5, 16.6, 0, 0.35, -0.06, 0.02, 'concreto', CON);
  caja(5, 16.6, 4.02, 4.24, -0.05, 0.02, 'concreto', CON);
  const vitral = (a0, a1, n) => {
    caja(a0 - 0.08, a1 + 0.08, 0.72, 0.86, -0.12, 0.02, 'concreto', CON);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', a0 + i * w, a0 + (i + 1) * w, 0.86, 4.02, 0,
        {vidrio: GL, marco: FR, grosor: 0.07, saliente: 0.05, nx: 3, ny: 6});
    }
  };
  vitral(6.9, 11.75, 3);
  vitral(13.45, 16.15, 2);
  // brick piers
  for (const [a, b] of [[5, 5.4], [6.4, 6.8], [11.9, 12.3], [12.9, 13.3], [16.27, 16.6]]) {
    caja(a, b, 0.35, 4.02, -0.09, 0.02, 'ladrillo', BR2);
  }
  // downpipe
  caja(16.4, 16.5, 0, 4.66, -0.19, -0.08, 'metal', 0xc9cbc7);

  // ---------- left side of the front hall ----------
  caja(4.94, 5.02, 0, 0.35, 0, 10.4, 'concreto', CON);
  caja(4.92, 5.02, 2.1, 3.5, 0.6, 3.8, 'metal', 0xd5dde0);
  aviso('izq', 0.66, 3.74, 2.16, 3.44, 4.9, 'COLEGIO', {fondo: 0x68aeca, tinta: 0x173c63});
  caja(4.93, 5.02, 0, 2.45, 4.7, 6.5, 'metal', 0x3f5f50);
  caja(4.91, 5.0, 0.05, 2.38, 5.57, 5.63, 'metal', 0x26392f);
  caja(4.85, 5.02, 2.45, 2.62, 4.5, 6.7, 'concreto', CON);
  ventana('izq', 7.3, 9.6, 1.1, 2.9, 5, {vidrio: GL, marco: FR, nx: 4, ny: 3});

  // ---------- set-back left wing: white plaster, blue base ----------
  caja(0.3, 5, 0, 3.9, 10.34, 10.42, 'liso', WH);
  caja(0.3, 5, 0, 0.85, 10.29, 10.36, 'liso', BLUE);
  ventana('frente', 0.85, 2.9, 1.1, 2.7, 10.34, {vidrio: 0x34464f, marco: BLUE, nx: 2, ny: 2});
  for (let i = 0; i < 11; i++) {
    const x = 0.95 + i * 0.183;
    caja(x, x + 0.03, 1.1, 2.7, 10.25, 10.35, 'metal', 0x3a5f8e);
  }
  caja(3.45, 4.45, 0, 2.3, 10.26, 10.36, 'metal', BLUE);
  caja(3.35, 4.55, 2.3, 2.42, 10.18, 10.36, 'concreto', CON);

  // left side of the wing
  caja(0.24, 0.32, 0, 3.98, 10.34, 14.5, 'liso', WH);
  caja(0.19, 0.26, 0, 0.85, 10.34, 14.5, 'liso', BLUE);
  ventana('izq', 11.5, 13.3, 1.2, 2.7, 0.24, {vidrio: GL, marco: BLUE, nx: 3, ny: 2});
  caja(0.23, 0.32, 0, 0.35, 14.5, 25.8, 'concreto', CON);
  for (let i = 0; i < 3; i++) {
    const z = 15.2 + i * 3.6;
    ventana('izq', z, z + 2.6, 1.2, 3.4, 0.3, {vidrio: GL, marco: FR, nx: 4, ny: 4});
    caja(0.2, 0.32, 1.08, 1.2, z - 0.08, z + 2.68, 'concreto', CON);
  }

  // ---------- right side ----------
  caja(16.58, 16.67, 0, 0.35, 0, 19.8, 'concreto', CON);
  caja(16.58, 16.65, 3.8, 4, 0, 19.8, 'concreto', CON);
  for (let i = 0; i < 5; i++) {
    const z = 0.9 + i * 3.8;
    ventana('der', z, z + 2.7, 1.3, 3.5, 16.6, {vidrio: GL, marco: FR, nx: 4, ny: 4});
    caja(16.58, 16.7, 1.18, 1.3, z - 0.08, z + 2.78, 'concreto', CON);
  }
  caja(15.08, 15.17, 0, 0.35, 19.8, 25.8, 'concreto', CON);
  ventana('der', 21.3, 24.2, 1.3, 3.3, 15.1, {vidrio: GL, marco: FR, nx: 4, ny: 3});

  // ---------- back ----------
  caja(0.3, 15.1, 0, 0.35, 25.78, 25.87, 'concreto', CON);
  for (let i = 0; i < 4; i++) {
    if (i === 2) continue;
    const x = 1 + i * 3.6;
    ventana('fondo', x, x + 2.6, 1.3, 3.3, 25.8, {vidrio: GL, marco: FR, nx: 4, ny: 3});
    caja(x - 0.08, x + 2.68, 1.18, 1.3, 25.78, 25.9, 'concreto', CON);
  }
  caja(8.6, 10.2, 0, 2.4, 25.78, 25.9, 'metal', 0x3f5f50);
  caja(8.4, 10.4, 2.4, 2.56, 25.78, 25.98, 'concreto', CON);
}
