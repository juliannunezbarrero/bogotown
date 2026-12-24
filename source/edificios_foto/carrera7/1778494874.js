export const medidas = { ancho: 24.7, fondo: 17.6, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0x9b9a96, CL = 0xaaa9a4, CO = 0x77767a, SOF = 0x74706c, COL = 0x858480;
  const MARCO = 0xd6d6d0, V = 0x75838c, VC = 0x959b99, VO = 0x4d5a61;
  const X0 = 0.12, X1 = 24.4;      // outer edge of the slabs
  const M0 = 0.5, M1 = 24.0;       // glazed volume
  const ZW = 3.6, ZB = 3.0, ZP = 1.9;

  // ---------- Base and main volume ----------
  caja(X0, X1, 0, 5.25, ZB, 16.4, 'concreto', CL);
  caja(M0, M1, 5.25, 14.0, ZW, 16.0, 'concreto', C);
  caja(4.3, 20.5, 0, 14.4, 15.9, 17.5, 'concreto', C);

  // ---------- Street wall ----------
  caja(X0, 13.5, 0, 3.9, 0, 0.35, 'concreto', CO);
  caja(X0, 13.5, 0, 3.7, 0.35, ZB, 'concreto', C);
  caja(X0, 0.95, 0, 3.98, -0.18, 0.5, 'concreto', 0xb9b8b3);
  caja(0.95, 1.3, 3.72, 3.8, -0.15, 0.1, 'metal', 0x55565a);
  caja(2.6, 2.78, 3.5, 3.6, -0.2, 0.02, 'liso', 0xe4e4e0);
  aviso('frente', 11.0, 11.95, 3.02, 3.44, -0.02, 'Kr 7 - Cl 82', {fondo: 0x1f7a50, tinta: 0xffffff});
  aviso('frente', 11.98, 12.22, 3.02, 3.44, -0.02, '2', {fondo: 0x9c3440, tinta: 0xffffff});

  // ---------- Garage entrance under the heavy concrete canopy ----------
  caja(13.0, 18.9, 3.45, 4.65, -0.8, ZB, 'concreto', CL);
  cuad([12.1, 3.45, 0.4], [13.0, 3.45, -0.8], [13.0, 4.65, -0.8], [12.1, 4.65, 0.4], 'concreto', C);
  cuad([12.1, 3.45, 0.4], [12.1, 3.45, ZB], [12.1, 4.65, ZB], [12.1, 4.65, 0.4], 'concreto', C);
  cuad([12.1, 4.65, 0.4], [13.0, 4.65, -0.8], [13.0, 4.65, ZB], [12.1, 4.65, ZB], 'concreto', C);
  cuad([12.1, 3.45, 0.4], [13.0, 3.45, -0.8], [13.0, 3.45, ZB], [12.1, 3.45, ZB], 'concreto', SOF);
  pano('frente', 13.5, 18.5, 0, 3.45, ZB - 0.02, 'liso', 0x292a2c);
  caja(13.8, 17.0, 0, 2.7, ZB - 0.1, ZB, 'metal', 0x45474a);
  for (let i = 1; i < 9; i++) caja(13.8, 17.0, i * 0.3, i * 0.3 + 0.03, ZB - 0.13, ZB - 0.09, 'metal', 0x303234);
  caja(17.3, 18.2, 0, 2.3, ZB - 0.1, ZB, 'metal', 0x383a3c);

  // ---------- Raised planter on the right ----------
  caja(18.5, X1, 0, 0.85, 0, ZB, 'concreto', 0x6d625a);
  caja(18.7, 24.1, 0.85, 1.75, 0.12, ZB, 'liso', 0x4c6b2d);
  caja(18.7, 24.1, 1.75, 2.2, 1.0, ZB, 'liso', 0x3d5a28);
  caja(24.1, X1, 0.85, 2.6, 0, ZB, 'concreto', CO);
  caja(18.5, 18.7, 0.85, 2.3, 0, ZB, 'concreto', CO);

  // High openings with light bars at the top of the base wall
  ventana('frente', 19.3, 23.3, 4.25, 5.0, ZB, {vidrio: VO, marco: MARCO, nx: 5});
  baranda('frente', 19.3, 23.3, 4.25, ZB - 0.08, {alto: 0.72, color: 0xd9d9d4, cada: 0.2});

  // ---------- Three storeys with staggered trapezoid balconies ----------
  const pisos = [5.6, 8.5, 11.4];
  const cx = i => 1.4 + 3.1 * i;
  const partes = [
    [2, 1, 2, 3, 3, 1, 2],
    [1, 3, 1, 2, 1, 2, 1],
    [2, 1, 2, 3, 2, 1, 2]
  ];
  const tonos = [
    [VC, VC, V, V, V, VO, V],
    [VO, VO, VC, V, V, VO, V],
    [V, VC, V, VC, V, VC, V]
  ];

  for (let k = 0; k < 3; k++) {
    const f = pisos[k], b = f - 0.35, s = f + 0.75, t = f + 2.42;
    // continuous slab and parapet, wrapping around all sides
    caja(X0, X1, b, s, ZB, 16.4, 'concreto', C);

    for (let i = 0; i < 7; i++) {
      const a = cx(i), e = cx(i + 1);
      if ((i + k) % 2 === 0) {
        const o0 = a - 0.3, o1 = e + 0.3, q0 = a + 0.35, q1 = e - 0.35;
        cuad([q0, b, ZP], [q1, b, ZP], [q1, s, ZP], [q0, s, ZP], 'concreto', CL);
        cuad([o0, b, ZB], [q0, b, ZP], [q0, s, ZP], [o0, s, ZB], 'concreto', C);
        cuad([q1, b, ZP], [o1, b, ZB], [o1, s, ZB], [q1, s, ZP], 'concreto', COL);
        cuad([o0, s, ZB], [q0, s, ZP], [q1, s, ZP], [o1, s, ZB], 'concreto', C);
        cuad([o0, b, ZB], [o1, b, ZB], [q1, b, ZP], [q0, b, ZP], 'concreto', SOF);
      }
      ventana('frente', a + 0.17, e - 0.17, s, t, ZW,
        {vidrio: tonos[k][i], marco: MARCO, grosor: 0.08, nx: partes[k][i]});
    }
    // narrow end bays
    ventana('frente', M0 + 0.08, cx(0) - 0.17, s, t, ZW, {vidrio: V, marco: MARCO});
    ventana('frente', cx(7) + 0.17, M1 - 0.08, s, t, ZW, {vidrio: V, marco: MARCO});
    // concrete fins between windows
    const techoPiso = k < 2 ? pisos[k + 1] - 0.35 : 13.85;
    for (let i = 0; i < 8; i++)
      caja(cx(i) - 0.14, cx(i) + 0.14, s, techoPiso, 3.12, ZW, 'concreto', COL);

    // side facades
    for (let j = 0; j < 4; j++) {
      const z0 = 4.1 + j * 2.95;
      ventana('der', z0, z0 + 2.45, s, t, M1, {vidrio: j % 2 ? VC : V, marco: MARCO, nx: 2});
      caja(M1, M1 + 0.3, s, techoPiso, z0 + 2.58, z0 + 2.82, 'concreto', COL);
      if (j === 0 || j === 2)
        ventana('izq', z0, z0 + 2.2, s, t, M0, {vidrio: V, marco: MARCO, nx: 2});
    }
    // back
    rejilla(4.6, 20.2, s, t, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 17.5, {vidrio: V, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    ventana('fondo', 1.2, 3.8, s, t, 16.0, {vidrio: V, marco: MARCO, nx: 2});
    ventana('fondo', 21.0, 23.5, s, t, 16.0, {vidrio: V, marco: MARCO, nx: 2});
  }

  // Letting sign in a first-level window
  aviso('frente', 6.35, 7.0, 6.5, 6.82, ZW - 0.07, 'SE ARRIENDA', {fondo: 0xe2b52b, tinta: 0x222222});

  // Planting along some of the parapets
  const flores = [[0, 0, 0x5c6b3a], [0, 2, 0x56713a], [0, 4, 0x5b6c3b],
                  [1, 1, 0x64823c], [1, 3, 0x5f8038], [1, 5, 0x4f7038], [2, 0, 0x80803c]];
  for (const [k, i, c] of flores) {
    const s = pisos[k] + 0.75;
    for (let n = 0; n < 5; n++) {
      const x = cx(i) + 0.45 + n * 0.45;
      caja(x, x + 0.38, s, s + 0.13 + 0.07 * ((n * 2 + i) % 3), ZP + 0.08, ZP + 0.4, 'liso', c);
    }
  }

  // Back doors at ground level
  caja(7.0, 8.1, 0, 2.2, 17.45, 17.54, 'metal', 0x4a4c4e);
  ventana('fondo', 10.5, 13.5, 1.2, 2.4, 17.5, {vidrio: VO, marco: MARCO, nx: 3});

  // ---------- Heavy straight roof fascia and flat roof ----------
  caja(X0, X1, 13.85, 14.55, 2.3, 16.4, 'concreto', C);
  caja(X0, X1, 14.55, 14.95, 2.3, 2.6, 'concreto', C);
  caja(X0, X1, 14.55, 14.95, 16.1, 16.4, 'concreto', C);
  caja(X0, X0 + 0.3, 14.55, 14.95, 2.6, 16.1, 'concreto', C);
  caja(X1 - 0.3, X1, 14.55, 14.95, 2.6, 16.1, 'concreto', C);
  caja(X0, X1, 14.95, 15.02, 2.25, 2.65, 'concreto', 0x6b6a67);
  techo(X0 + 0.3, X1 - 0.3, 2.6, 16.1, 14.57, 'concreto', 0x7d7b77);
  caja(10.0, 14.0, 14.55, 16.0, 10.5, 14.5, 'concreto', C);
  caja(9.9, 14.1, 16.0, 16.1, 10.4, 14.6, 'concreto', COL);
  caja(11.4, 12.3, 14.57, 15.95, 10.44, 10.5, 'metal', 0x55585a);
  caja(17.5, 18.7, 14.55, 15.1, 9.0, 10.2, 'metal', 0x8d9193);
}
