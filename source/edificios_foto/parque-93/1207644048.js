export const medidas = { ancho: 32, fondo: 14.7, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xcaa27a, BR2 = 0xbd9169, WH = 0xddd8d0, CO = 0xbfb8aa, PIER = 0xcdc6b8;
  const GL = 0x3a4750, DK = 0x2b2724, FR = 0x33291f, WOOD = 0x6b5847, ROOF = 0x8d8a84;
  const F = [[3.7, 5.7], [6.5, 8.6], [9.4, 11.3]];
  const H = 12.6, T = 13.1, Z = -0.3, B = 3.1, OV = 6.2;

  // ---------- main volumes, following the lot outline ----------
  caja(0.1, 4.9, 0, H, 0, 14.6, 'ladrillo', BR);
  caja(4.9, 14.9, 0, H, 0, 8.7, 'ladrillo', BR);
  caja(14.9, 21.9, 0, H, 0, 14.6, 'ladrillo', BR);
  caja(21.9, 23.5, 0, H, 0, 11.1, 'ladrillo', BR);
  // recessed lower corner
  caja(23.5, 25.2, 0, OV, 1.5, 11.1, 'ladrillo', BR);
  caja(25.2, 30.4, 0, OV, 1.5, 14.7, 'ladrillo', BR);
  caja(30.4, 31.9, 0, OV, 7.2, 14.7, 'ladrillo', BR);
  // overhanging upper corner
  caja(23.5, 25.2, OV, H, 0, 11.1, 'ladrillo', BR);
  caja(25.2, 31.1, OV, H, 0, 2, 'ladrillo', BR);
  caja(25.2, 31.9, OV, H, 2, 14.7, 'ladrillo', BR);

  // slatted soffits under the overhangs
  cuad([23.5, 6.18, Z], [31.1, 6.18, Z], [31.1, 6.18, 2], [23.5, 6.18, 2], 'liso', WOOD);
  cuad([30.4, 6.17, 2], [31.9, 6.17, 2], [31.9, 6.17, 7.2], [30.4, 6.17, 7.2], 'liso', WOOD);
  for (let i = 0; i < 6; i++) {
    const z = Z + 0.2 + i * 0.27;
    cuad([24.2, 6.15, z], [29, 6.15, z], [29, 6.15, z + 0.05], [24.2, 6.15, z + 0.05], 'liso', 0x3b3028);
  }
  // splayed brick walls leading into the recesses
  cuad([23.5, 0, Z], [24.9, 0, 1.5], [24.9, OV, 1.5], [23.5, OV, Z], 'ladrillo', BR2);
  cuad([31.9, 0, 7.2], [30.4, 0, 5.9], [30.4, OV, 5.9], [31.9, OV, 7.2], 'ladrillo', BR2);
  // pale concrete corner pier
  caja(29, 31.1, 0, OV, Z, 2, 'concreto', PIER);

  // ---------- main facade skin: real reveals around the windows ----------
  function win(a, b, y0, y1, nx) {
    ventana('frente', a, b, y0, y1, 0, { vidrio: GL, marco: FR, nx: nx, ny: 1, saliente: 0.08 });
    baranda('frente', a, b, y0 + 0.05, -0.2, { alto: 0.85, color: FR, cada: 1.5 });
    caja(a, b, y0 + 0.42, y0 + 0.47, -0.22, -0.17, 'metal', FR);
    caja(a, b, y0 - 0.08, y0, Z - 0.05, 0, 'concreto', CO);
  }
  function bay(x0, x1, wins, first, yb, mat, col) {
    let c = x0;
    for (const w of wins) {
      if (w[0] > c) caja(c, w[0], yb, 11.7, Z, 0, mat, col);
      let y = yb;
      for (let f = first; f < 3; f++) {
        const conc = f === 1 && first === 0;
        caja(w[0], w[1], y, F[f][0], conc ? Z + 0.08 : Z, 0, conc ? 'concreto' : mat, conc ? CO : col);
        win(w[0], w[1], F[f][0], F[f][1], w[2]);
        y = F[f][1];
      }
      caja(w[0], w[1], y, 11.7, Z, 0, mat, col);
      c = w[1];
    }
    if (x1 > c) caja(c, x1, yb, 11.7, Z, 0, mat, col);
  }
  bay(0.1, 4.9, [[1.1, 3.9, 3]], 0, B, 'ladrillo', BR);
  bay(4.9, 13.2, [[5.6, 7.3, 2], [8.6, 11.6, 3]], 0, B, 'liso', WH);
  bay(13.2, 17.6, [[13.7, 16.7, 3]], 0, B, 'ladrillo', BR);
  bay(17.6, 23.5, [[18.7, 21.7, 3]], 0, B, 'ladrillo', BR);
  bay(23.5, 31.1, [[25.8, 28.7, 3]], 1, OV, 'ladrillo', BR);
  // brick crown over the whole front, with coping
  caja(0.1, 31.1, 11.7, T, Z, 0, 'ladrillo', BR);
  caja(0.1, 31.1, T, T + 0.08, Z - 0.04, 0.04, 'concreto', CO);
  // slim projecting brick pier between window columns
  caja(17.6, 18.1, B, T, Z - 0.14, Z, 'ladrillo', BR);
  // underside of the skin
  cuad([0.1, B - 0.01, Z], [23.5, B - 0.01, Z], [23.5, B - 0.01, 0], [0.1, B - 0.01, 0], 'liso', WOOD);
  // brick lip of the overhang
  caja(23.5, 31.1, OV, OV + 0.25, Z - 0.06, Z, 'ladrillo', BR2);

  // ---------- recess, second floor and cafe (front) ----------
  ventana('frente', 24.95, 28.95, 3.75, 6.05, 1.5, { vidrio: GL, marco: FR, nx: 4, ny: 1 });
  baranda('frente', 24.95, 28.95, 3.75, 1.3, { alto: 0.95, color: FR, cada: 1 });
  caja(24.6, 29, 3.05, 3.7, 0.35, 1.5, 'liso', 0x8f8d89);
  aviso('frente', 25.2, 25.9, 3.1, 3.65, 0.32, 'JV', { fondo: 0xf0ebe6, tinta: 0xb3262c });
  aviso('frente', 26.1, 28.8, 3.15, 3.6, 0.32, 'Juan Valdez Café', { fondo: 0x8f8d89, tinta: 0xffffff });
  pano('frente', 24.9, 29, 0, 3.05, 1.47, 'liso', DK);
  ventana('frente', 25.0, 26.2, 0.05, 2.9, 1.45, { vidrio: 0x25282a, marco: 0x1d1a18, nx: 2 });
  ventana('frente', 26.3, 28.9, 0.4, 2.9, 1.45, { vidrio: 0x4a4038, marco: 0x1d1a18, nx: 3 });

  // corner pier signs
  aviso('frente', 29.6, 30.8, 3.95, 4.3, Z - 0.03, 'CALLE 93', { fondo: 0xf2f2f2, tinta: 0x1d2d4d });
  caja(29.65, 30.95, 4.55, 5.85, Z - 0.1, Z, 'liso', 0xb3262c);
  aviso('frente', 29.75, 30.85, 4.65, 5.75, Z - 0.12, 'Juan Valdez', { fondo: 0xf3eeea, tinta: 0xb3262c });
  caja(31.1, 31.2, 4.4, 5.8, 0.1, 1.7, 'liso', 0xb3262c);
  aviso('der', 0.2, 1.6, 4.5, 5.7, 31.22, 'Juan Valdez', { fondo: 0xf3eeea, tinta: 0xb3262c });
  aviso('der', 0.3, 1.2, 3.6, 3.95, 31.13, 'CL 93', { fondo: 0x1f7a45, tinta: 0xffffff });

  // ---------- recess on the side street ----------
  ventana('der', 2.1, 5.8, 3.75, 6.05, 30.4, { vidrio: GL, marco: FR, nx: 4, ny: 1 });
  baranda('der', 2.1, 5.8, 3.75, 30.6, { alto: 0.95, color: FR, cada: 1 });
  caja(30.4, 31.5, 3.05, 3.7, 2, 5.95, 'liso', 0x8f8d89);
  aviso('der', 2.5, 5.4, 3.15, 3.6, 31.53, 'Juan Valdez Café', { fondo: 0x8f8d89, tinta: 0xffffff });
  pano('der', 2, 5.9, 0, 3.05, 30.42, 'liso', DK);
  ventana('der', 2.2, 5.7, 0.3, 2.9, 30.44, { vidrio: 0x4a4038, marco: 0x1d1a18, nx: 4 });

  // ---------- side street facade ----------
  for (let f = 0; f < 3; f++) {
    ventana('der', 10.2, 13.2, F[f][0], F[f][1], 31.9, { vidrio: GL, marco: FR, nx: 3, ny: 1, saliente: 0.05 });
    pano('der', 10.2, 13.2, F[f][0] + 0.8, F[f][0] + 0.86, 31.97, 'metal', FR);
    if (f > 0) ventana('der', 3.2, 6.0, F[f][0], F[f][1], 31.9, { vidrio: GL, marco: FR, nx: 3, ny: 1, saliente: 0.05 });
  }
  pano('der', 10.2, 13.2, 5.7, 6.5, 31.93, 'concreto', CO);
  pano('der', 7.4, 14.5, 0, 3.0, 31.92, 'liso', DK);
  rejilla(7.5, 14.4, 0.3, 2.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 31.93, { vidrio: 0x5a4335, marco: 0x1d1a18, nx: 2, saliente: 0.04 });
  }, { margenX: 0.12, margenY: 0 });

  // ---------- ground floor shops on the main street ----------
  // white framed shop at the left end
  pano('frente', 0.2, 4.8, 0, B, -0.02, 'liso', WH);
  ventana('frente', 0.4, 3.0, 0.4, 2.6, -0.03, { vidrio: 0x4a5a50, marco: 0xe9e7e2, nx: 3 });
  ventana('frente', 3.2, 4.6, 0.05, 2.6, -0.03, { vidrio: GL, marco: 0xe9e7e2, nx: 2 });
  caja(0.1, 3.1, 2.7, 3.3, -1.2, 0, 'liso', 0xe4e2dd);
  caja(0.1, 0.22, 0, 2.7, -1.2, -1.08, 'metal', 0xe4e2dd);
  caja(2.98, 3.1, 0, 2.7, -1.2, -1.08, 'metal', 0xe4e2dd);
  aviso('frente', 0.4, 2.8, 2.78, 3.22, -1.22, 'PERCIMON', { fondo: 0xdedcd6, tinta: 0x7f9a86 });
  // building entrance
  ventana('frente', 5.4, 7.6, 0.05, 2.6, -0.02, { vidrio: 0x2f3233, marco: 0x4a3a2c, nx: 3, ny: 1 });
  caja(5.2, 7.8, 2.65, 2.85, -0.25, 0, 'liso', WOOD);
  // delicatessen window and door
  pano('frente', 8.3, 14.0, 0, B, -0.02, 'liso', 0x5a4c3e);
  ventana('frente', 8.5, 11.8, 0.5, 2.85, -0.03, { vidrio: 0x5b4a3a, marco: 0x3a2f26, nx: 4, ny: 1 });
  caja(9.8, 11.7, 0, 0.35, -0.55, 0, 'liso', 0x8a5138);
  ventana('frente', 12.0, 13.4, 0.05, 2.85, -0.03, { vidrio: 0x262b28, marco: 0x3a2f26, nx: 2 });
  for (let i = 0; i < 4; i++) {
    caja(13.48 + i * 0.13, 13.56 + i * 0.13, 0, B, -0.12, 0, 'liso', WOOD);
  }
  // liquor store
  pano('frente', 14.0, 17.6, 0, B, -0.02, 'liso', 0x1c1a1a);
  ventana('frente', 14.1, 15.6, 0.2, 2.8, -0.03, { vidrio: 0x9a5a38, marco: 0xd8d4cc });
  ventana('frente', 15.75, 17.4, 0.05, 2.8, -0.03, { vidrio: 0x2a2522, marco: 0x151313, nx: 2 });
  caja(13.4, 17.5, 2.95, 3.55, -1.0, Z, 'liso', 0x1d1f26);
  caja(13.4, 17.5, 2.87, 2.95, -1.0, Z, 'liso', 0x9a7048);
  aviso('frente', 13.6, 15.3, 3.02, 3.48, -1.02, 'THE GLENLIVET', { fondo: 0x1d1f26, tinta: 0xe8e2d2 });
  aviso('frente', 15.5, 17.3, 3.02, 3.48, -1.02, 'Silvely', { fondo: 0x1b2233, tinta: 0xe8e2d2 });
  // red and warm shopfronts below the big brick bay
  pano('frente', 17.7, 23.4, 0, B, -0.02, 'liso', 0x7e2420);
  ventana('frente', 17.9, 19.6, 0.3, 2.75, -0.03, { vidrio: 0xb08a52, marco: 0xc9b48a, nx: 2 });
  ventana('frente', 19.8, 22.0, 0.3, 2.4, -0.03, { vidrio: 0x5a2a24, marco: 0x2a1c18, nx: 3 });
  aviso('frente', 19.9, 21.9, 2.5, 2.95, -0.05, 'Juan Valdez', { fondo: 0x7e2420, tinta: 0xf3eeea });
  ventana('frente', 22.2, 23.2, 0.05, 2.75, -0.03, { vidrio: 0x26282a, marco: 0x2a1c18 });

  // ---------- back and light wells ----------
  const back = [[1.2, 3.6, 14.6], [6.2, 8.4, 8.7], [11.2, 13.4, 8.7], [16.0, 17.8, 14.6], [19.2, 21.0, 14.6], [22.6, 24.5, 11.1], [26.3, 28.3, 14.7], [29.4, 31.2, 14.7]];
  for (const w of back) {
    const s = w[2] === 14.7 ? 0 : 0.05;
    for (let f = 0; f < 3; f++) {
      if (s === 0) {
        pano('fondo', w[0], w[1], F[f][0] + 0.3, F[f][1], 14.7, 'vidrio', GL);
      } else {
        ventana('fondo', w[0], w[1], F[f][0] + 0.3, F[f][1], w[2], { vidrio: GL, marco: FR, nx: 2, saliente: s });
      }
    }
  }
  pano('fondo', 2, 3, 0, 2.2, 14.63, 'metal', 0x5b5b59);
  pano('fondo', 17.5, 19, 0, 2.4, 14.63, 'metal', 0x5b5b59);

  // ---------- roof ----------
  const roofs = [[0.1, 4.9, 0, 14.6], [4.9, 14.9, 0, 8.7], [14.9, 21.9, 0, 14.6], [21.9, 25.2, 0, 11.1], [25.2, 31.1, 0, 2], [25.2, 31.9, 2, 14.7]];
  for (const r of roofs) techo(r[0], r[1], r[2], r[3], H + 0.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, T, z0, z1, 'ladrillo', BR);
    techo(x0, x1, z0, z1, T + 0.02, 'concreto', CO);
  };
  par(0.1, 0.3, 0.05, 14.6);
  par(0.3, 4.9, 14.4, 14.6);
  par(4.7, 4.9, 8.7, 14.4);
  par(4.9, 14.9, 8.5, 8.7);
  par(14.9, 15.1, 8.7, 14.4);
  par(14.9, 21.9, 14.4, 14.6);
  par(21.7, 21.9, 11.1, 14.4);
  par(21.9, 25.2, 10.9, 11.1);
  par(25.2, 25.4, 11.1, 14.5);
  par(25.2, 31.9, 14.5, 14.7);
  par(31.7, 31.9, 2, 14.5);
  par(30.9, 31.1, 0.05, 2);
  par(31.1, 31.7, 2, 2.2);
  // stair and machine room, with its railing
  caja(24.5, 29.0, H, 14.5, 4.5, 8.5, 'ladrillo', BR2);
  techo(24.5, 29.0, 4.5, 8.5, 14.52, 'concreto', ROOF);
  baranda('frente', 24.6, 28.9, 14.5, 4.6, { alto: 0.7, color: 0x77797a, cada: 0.9 });
  baranda('der', 4.6, 8.4, 14.5, 28.9, { alto: 0.7, color: 0x77797a, cada: 0.9 });
  ventana('frente', 25.4, 27.4, 13.2, 14.1, 4.5, { vidrio: GL, marco: FR, nx: 3 });
  // skylight and equipment
  caja(8, 11, H, H + 0.35, 3.5, 5.5, 'concreto', CO);
  techo(8.1, 10.9, 3.6, 5.4, H + 0.38, 'vidrio', 0x6f8790);
  caja(17, 18.4, H, H + 0.9, 8, 9.2, 'metal', 0x9a9c9b);
  caja(19, 20.4, H, H + 0.9, 8, 9.2, 'metal', 0x9a9c9b);
}
