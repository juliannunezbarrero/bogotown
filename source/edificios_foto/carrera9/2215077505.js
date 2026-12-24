export const medidas = { ancho: 10.5, fondo: 42.1, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85888b, OSC = 0x3b3c40, LADO = 0x8b8c8b, BLANCO = 0xdcdedd;
  const NEGRO = 0x222326, PORTON = 0xb4b7b9, CLARO = 0xb3b7bc;
  const zf = -0.7;   // plane of the projecting upper floors
  const zb = 20;     // end of the three-storey volume

  // ---------- massing ----------
  caja(0.1, 10.4, 0, 4.0, 0, zb, 'concreto', LADO);
  caja(0.1, 10.4, 4.0, 9.75, zf, zb, 'concreto', LADO);
  pano('frente', 0.5, 9.9, 4.3, 9.75, zf - 0.01, 'liso', GRIS);

  // dark frame around the upper facade
  caja(0, 0.72, 3.95, 10.1, -0.8, 0.15, 'liso', OSC);
  caja(9.75, 10.5, 3.95, 10.1, -0.8, 0.15, 'liso', OSC);
  caja(0.72, 9.75, 3.95, 4.4, -0.8, 0.15, 'liso', OSC);
  caja(0.72, 9.75, 9.65, 10.1, -0.8, 0.15, 'liso', OSC);

  // parapets and roof
  caja(0.1, 0.3, 9.75, 10.1, 0.15, zb, 'concreto', LADO);
  caja(10.2, 10.4, 9.75, 10.1, 0.15, zb, 'concreto', LADO);
  caja(0.3, 10.2, 9.75, 10.1, zb - 0.2, zb, 'concreto', LADO);
  techo(0.3, 10.2, 0.15, zb - 0.2, 9.78, 'metal', 0x92979a);
  for (let i = 0; i < 16; i++) {
    caja(0.45 + i * 0.62, 0.5 + i * 0.62, 9.77, 9.84, 0.15, zb - 0.2, 'metal', 0x7f8487);
  }
  // black coping with irregular white flashing
  caja(0, 10.5, 10.1, 10.16, -0.8, -0.5, 'liso', NEGRO);
  for (let i = 0; i < 15; i++) {
    const a = 0.25 + i * 0.68;
    const w = 0.3 + ((i * 7) % 4) * 0.08;
    caja(a, a + w, 10.16, 10.22 + ((i * 5) % 3) * 0.03, -0.76, -0.55, 'liso', 0xe4e5e2);
  }
  for (let i = 0; i < 12; i++) {
    caja(0.1, 0.3, 10.1, 10.17, 0.5 + i * 1.6, 1.4 + i * 1.6, 'liso', i % 3 ? 0xd5d6d3 : NEGRO);
  }

  // ---------- upper windows ----------
  const p = zf - 0.01;
  function piso(yi, yt, yb, cortIzq, panos) {
    // left two-pane window
    ventana('frente', 1.05, 3.15, yi, yt, p, {vidrio: cortIzq, marco: BLANCO, nx: 2});
    caja(0.98, 3.22, yi - 0.08, yi, p - 0.09, zf, 'liso', 0x9a9d9f);
    // small central window
    ventana('frente', 4.35, 5.15, yt - 0.62, yt - 0.08, p, {vidrio: 0x4a5359, marco: BLANCO, grosor: 0.06, nx: 2});
    // large window: tall panes above a low fixed strip
    const xs = [5.85, 6.95, 8.08, 8.95];
    for (let i = 0; i < 3; i++) {
      ventana('frente', xs[i], xs[i + 1], yb + 0.42, yt, p, {vidrio: panos[i], marco: BLANCO, grosor: 0.05});
      ventana('frente', xs[i], xs[i + 1], yb, yb + 0.42, p, {vidrio: panos[i + 3], marco: BLANCO, grosor: 0.05});
    }
    caja(5.78, 9.02, yb - 0.08, yb, p - 0.09, zf, 'liso', 0x9a9d9f);
    // narrow window with louvre on top
    ventana('frente', 9.13, 9.7, yt - 1.0, yt - 0.32, p, {vidrio: 0x3f474d, marco: BLANCO, grosor: 0.05});
    caja(9.13, 9.7, yt - 0.32, yt + 0.03, p - 0.05, zf, 'metal', 0xc9cccd);
    for (let k = 0; k < 4; k++) {
      pano('frente', 9.18, 9.65, yt - 0.27 + k * 0.075, yt - 0.24 + k * 0.075, p - 0.06, 'liso', 0x6d7274);
    }
  }
  piso(7.6, 8.85, 7.2, 0xb3a89c, [0xbfae9f, 0xc4b4a4, 0x4b5257, 0x9a8e84, 0xa09389, 0x555c60]);
  piso(5.15, 6.4, 4.75, 0xc6d0d4, [0xb77f84, 0x7a5960, 0xb9797f, 0xa87176, 0x70555b, 0x8f666b]);

  // vent opening and small box on the facade
  pano('frente', 9.15, 9.42, 7.05, 7.25, p - 0.01, 'liso', 0x4a3025);
  caja(9.1, 9.38, 4.72, 4.95, p - 0.05, zf, 'liso', 0xb9b5a4);

  // ---------- ground floor ----------
  caja(0, 0.5, 0, 3.95, -0.12, 0.15, 'liso', OSC);
  caja(4.7, 4.95, 0, 3.95, -0.1, 0.1, 'liso', OSC);
  caja(10.25, 10.5, 0, 3.95, -0.1, 0.15, 'liso', OSC);

  // ribbed metal gate with ventilation grille above
  caja(0.5, 4.7, 0, 3.55, -0.04, 0.05, 'metal', PORTON);
  for (let i = 0; i <= 20; i++) {
    const a = 0.52 + i * 0.205;
    caja(a, a + 0.05, 0.05, 3.5, -0.075, -0.03, 'metal', 0x9da1a4);
  }
  caja(2.57, 2.62, 0.05, 3.5, -0.09, -0.03, 'metal', 0x6f7376);
  pano('frente', 0.5, 4.7, 3.55, 3.95, -0.02, 'liso', NEGRO);
  for (let i = 0; i < 27; i++) {
    const a = 0.55 + i * 0.155;
    caja(a, a + 0.03, 3.55, 3.95, -0.06, -0.01, 'metal', 0x777b7d);
  }

  // dark central section with barred window
  caja(4.95, 8.2, 0, 3.95, -0.05, 0.05, 'liso', 0x47484b);
  ventana('frente', 5.1, 6.35, 2.45, 3.6, -0.05, {vidrio: 0x7f878b, marco: BLANCO, nx: 2});
  for (let i = 1; i < 9; i++) {
    const a = 5.1 + i * 0.139;
    caja(a - 0.01, a + 0.01, 2.45, 3.6, -0.13, -0.05, 'metal', BLANCO);
  }
  // recessed-looking roller door outline
  caja(6.5, 8.1, 0, 2.6, -0.08, -0.04, 'metal', 0x3d3e41);
  for (let i = 1; i < 9; i++) {
    pano('frente', 6.5, 8.1, i * 0.29, i * 0.29 + 0.02, -0.085, 'liso', 0x2d2e31);
  }
  // small vent/plate
  caja(7.15, 7.75, 3.55, 3.75, -0.1, -0.04, 'liso', 0xc3c5c4);
  pano('frente', 7.2, 7.42, 3.59, 3.71, -0.105, 'liso', 0x3a3a3c);
  pano('frente', 7.48, 7.7, 3.59, 3.71, -0.105, 'liso', 0x7b4a42);

  // light section at the right: barred strip window and white door
  caja(8.2, 10.25, 0, 3.95, -0.05, 0.05, 'liso', CLARO);
  ventana('frente', 8.3, 10.15, 2.65, 3.65, -0.05, {vidrio: 0x596167, marco: 0xc9cccb, nx: 2});
  for (let i = 1; i < 14; i++) {
    const a = 8.3 + i * 0.132;
    caja(a - 0.01, a + 0.01, 2.65, 3.65, -0.13, -0.05, 'metal', 0xc9cccb);
  }
  caja(8.3, 10.15, 3.14, 3.17, -0.13, -0.05, 'metal', 0xc9cccb);
  caja(9.12, 10.12, 0, 2.15, -0.09, -0.04, 'metal', 0x8f9496);
  caja(9.18, 10.06, 0.03, 2.09, -0.11, -0.08, 'metal', 0xd9dcdc);
  caja(9.27, 9.31, 0.95, 1.15, -0.15, -0.1, 'metal', 0x55585a);

  // ---------- sides of the tall volume ----------
  // exposed concrete columns and slab line on the left wall
  for (let i = 1; i < 5; i++) {
    caja(0.05, 0.12, 4.0, 9.75, i * 4 - 0.15, i * 4 + 0.15, 'concreto', 0x7d7e7d);
  }
  caja(0.05, 0.12, 6.75, 6.95, 0.15, zb, 'concreto', 0x7d7e7d);
  for (const z of [9.2, 13.2]) {
    ventana('izq', z, z + 1.6, 7.5, 8.75, 0.1, {vidrio: 0x66717a, marco: BLANCO, nx: 2});
  }
  ventana('izq', 13.2, 14.8, 5.1, 6.3, 0.1, {vidrio: 0x66717a, marco: BLANCO, nx: 2});
  // right side: blank party wall with slab line
  caja(10.38, 10.45, 6.75, 6.95, 0.15, zb, 'concreto', 0x7d7e7d);

  // back of the tall volume, above the rear shed
  for (const a of [1.2, 4.3, 7.4]) {
    ventana('fondo', a, a + 1.9, 7.5, 8.8, zb, {vidrio: 0x66717a, marco: BLANCO, nx: 2});
  }

  // ---------- low rear shed ----------
  const ze = 41.9;
  caja(0.1, 10.4, 0, 4.8, zb, ze, 'concreto', 0x868786);
  inclinado(0.1, 10.4, 5.9, zb, 5.0, ze, 'metal', 0x8d9396);
  cuad([0.1, 4.8, zb], [0.1, 4.8, ze], [0.1, 5.0, ze], [0.1, 5.9, zb], 'concreto', 0x868786);
  cuad([10.4, 4.8, zb], [10.4, 4.8, ze], [10.4, 5.0, ze], [10.4, 5.9, zb], 'concreto', 0x868786);
  pano('fondo', 0.1, 10.4, 4.8, 5.0, ze, 'concreto', 0x868786);
  for (let i = 0; i < 3; i++) {
    const a = 1.0 + i * 3.1;
    ventana('fondo', a, a + 2.2, 3.2, 4.2, ze, {vidrio: 0x5d676e, marco: 0xb5b8b8, nx: 3});
  }
  caja(4.7, 5.7, 0, 2.2, ze - 0.02, ze + 0.06, 'metal', 0x5b5f62);
}
