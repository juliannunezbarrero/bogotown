export const medidas = { ancho: 28, fondo: 24, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674c, LAD2 = 0xb5694a, LADO = 0x8f5540, PIEDRA = 0xc4b58a, BEIGE = 0xd6c49c;
  const CREMA = 0xcfc7ab, MARCO = 0x2b2724, VID = 0x46525c, VIDC = 0x7f8a90, NEGRO = 0x1d1b1b;
  const Y0 = 3.7, YR = 20.9, H = 2.7, S0 = 5.3, C = 14;
  const m = (s, a, b) => s > 0 ? [C + a, C + b] : [C - b, C - a];
  const soffit = (x0, x1, z0, z1) =>
    cuad([x0, Y0 - 0.01, z0], [x1, Y0 - 0.01, z0], [x1, Y0 - 0.01, z1], [x0, Y0 - 0.01, z1], 'liso', CREMA);
  // upper brick volume with its soffit and a soldier course at the base
  const cuerpo = (x0, x1, z0, y1) => {
    caja(x0, x1, Y0, y1, z0, 0.8, 'ladrillo', LAD);
    soffit(x0, x1, z0, 0.8);
    caja(x0, x1, Y0, Y0 + 0.32, z0 - 0.03, z0, 'ladrillo', LAD2);
  };
  // corbelled brick cap
  const remate = (x0, x1, z0, y) => {
    caja(Math.max(0, x0 - 0.07), Math.min(28, x1 + 0.07), y - 0.4, y - 0.2, z0 - 0.08, 0.9, 'ladrillo', LAD2);
    caja(Math.max(0, x0 - 0.14), Math.min(28, x1 + 0.14), y - 0.2, y, z0 - 0.16, 1.0, 'ladrillo', LADO);
  };

  // ---------- Main masses ----------
  caja(0, 28, Y0, 21.3, 0.8, 2.6, 'ladrillo', LAD);
  caja(0, 28, Y0, YR, 2.6, 7.8, 'liso', BEIGE);
  caja(0, 23, 0, YR, 7.8, 9.6, 'liso', BEIGE);
  caja(0, 22, 0, YR, 9.6, 11.4, 'liso', BEIGE);
  caja(0, 28, 0, YR, 11.4, 23.8, 'liso', BEIGE);
  // recessed ground floor
  caja(0, 10.8, 0, Y0, 2, 7.8, 'ladrillo', LAD);
  caja(17.6, 28, 0, Y0, 2, 7.8, 'ladrillo', LAD);
  caja(10.8, 17.6, 0, Y0, 3.8, 7.8, 'ladrillo', LADO);
  soffit(0, 28, 0.8, 2);
  soffit(10.8, 17.6, 2, 3.8);

  // ---------- Roof ----------
  techo(0.2, 27.8, 2.6, 7.6, YR + 0.03, 'concreto', 0x8d8a84);
  techo(0.2, 22, 7.6, 11.4, YR + 0.03, 'concreto', 0x8d8a84);
  techo(0.2, 27.8, 11.6, 23.6, YR + 0.03, 'concreto', 0x8d8a84);
  caja(0, 0.2, YR, 21.3, 2.6, 23.8, 'liso', BEIGE);
  caja(27.8, 28, YR, 21.3, 2.6, 7.8, 'liso', BEIGE);
  caja(22, 27.8, YR, 21.3, 7.6, 7.8, 'liso', BEIGE);
  caja(21.8, 22, YR, 21.3, 7.8, 11.6, 'liso', BEIGE);
  caja(22, 27.8, YR, 21.3, 11.4, 11.6, 'liso', BEIGE);
  caja(27.8, 28, YR, 21.3, 11.4, 23.8, 'liso', BEIGE);
  caja(0.2, 27.8, YR, 21.3, 23.6, 23.8, 'liso', BEIGE);
  caja(11.5, 16.5, YR, 23.05, 9.5, 14, 'ladrillo', LAD);
  caja(11.35, 16.65, 23.05, 23.2, 9.35, 14.15, 'concreto', 0x99958c);

  // ---------- Central pier with the building name ----------
  cuerpo(C - 1.45, C + 1.45, 0.25, 21.8);
  remate(C - 1.45, C + 1.45, 0.25, 21.8);
  aviso('frente', 12.75, 15.25, 4.62, 5.08, 0.23, 'Edificio Uranova I', { fondo: LAD, tinta: 0x1c1818 });
  aviso('frente', 13.2, 15.2, 4.24, 4.52, 0.23, 'Avenida 9 No 127B-07', { fondo: LAD, tinta: 0x1c1818 });

  // ---------- Symmetrical wings ----------
  for (const s of [-1, 1]) {
    const bay = m(s, 1.45, 4.15), lat = m(s, 4.15, 5.0), pie = m(s, 5.0, 6.15);
    const vol = m(s, 6.15, 10.1), cri = m(s, 10.1, 12.5), ext = m(s, 12.5, 14);
    cuerpo(bay[0], bay[1], 0.1, 21.3);
    cuerpo(lat[0], lat[1], 0.4, 21.6);
    remate(lat[0], lat[1], 0.4, 21.6);
    cuerpo(vol[0], vol[1], 0, 21.3);
    cuerpo(ext[0], ext[1], 0, 22);
    remate(ext[0], ext[1], 0, 22);
    // raised piers of the side volume
    for (const q of [m(s, 6.15, 7.3), m(s, 9.55, 10.1)]) {
      caja(q[0], q[1], 21.3, 21.75, 0, 0.8, 'ladrillo', LAD);
      remate(q[0], q[1], 0, 21.75);
    }
    // recessed stone strip
    caja(pie[0], pie[1], Y0, 20.6, 0.7, 0.8, 'concreto', PIEDRA);
    // full-height recessed curtain wall, glazed return on the outer pier
    caja(cri[0], cri[1], Y0, 21.1, 0.6, 0.8, 'ladrillo', LADO);
    soffit(cri[0], cri[1], 0.6, 0.8);
    ventana('frente', cri[0], cri[1], 3.78, 21.0, 0.6,
      { vidrio: 0x3f4d5a, marco: NEGRO, grosor: 0.06, nx: 2, ny: 13 });
    const xr = s > 0 ? ext[0] : ext[1];
    ventana(s > 0 ? 'izq' : 'der', 0.1, 0.56, 3.78, 21.0, xr,
      { vidrio: 0x36424c, marco: NEGRO, grosor: 0.05, saliente: 0.03, ny: 13 });

    for (let i = 0; i < 6; i++) {
      const y = S0 + i * H, yt = y + 1.32;
      const g = (i * 2 + (s > 0 ? 1 : 0)) % 5 === 0 ? VIDC : VID;
      // large bay windows with unequal panes
      const cortes = s < 0 ? [0, 2.05, 2.62] : [0, 0.5, 1.9, 2.62];
      const x = bay[0] + 0.04;
      for (let k = 0; k < cortes.length - 1; k++)
        ventana('frente', x + cortes[k], x + cortes[k + 1], y, yt, 0.1,
          { vidrio: k === 1 && s > 0 ? VIDC : g, marco: MARCO, grosor: 0.05 });
      ventana(s > 0 ? 'der' : 'izq', 0.12, 0.38, y, yt, s > 0 ? bay[1] : bay[0],
        { vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04 });
      caja(bay[0], bay[1], yt, yt + 0.24, 0.07, 0.1, 'ladrillo', LAD2);
      caja(bay[0], bay[1], y - 0.2, y, 0.05, 0.1, 'ladrillo', LAD2);
      // small windows in the stone strip
      ventana('frente', pie[0] + 0.04, pie[1] - 0.04, y + 0.5, yt, 0.7,
        { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2 });
      // side volume windows
      const w = m(s, 7.55, 9.4);
      ventana('frente', w[0], w[1], y, yt, 0,
        { vidrio: g, marco: MARCO, grosor: 0.06, nx: 3 });
      caja(w[0] - 0.08, w[1] + 0.08, yt, yt + 0.24, -0.03, 0, 'ladrillo', LAD2);
      caja(w[0] - 0.08, w[1] + 0.08, y - 0.2, y, -0.05, 0, 'ladrillo', LAD2);
    }
  }

  // ---------- Ground floor ----------
  caja(9.9, 10.8, 0, Y0, 0.45, 2, 'ladrillo', LAD);
  caja(17.6, 18.5, 0, Y0, 0.45, 2, 'ladrillo', LAD);
  caja(10.6, 10.8, 0, Y0, 2, 3.8, 'ladrillo', LADO);
  // left: ribbon window over a brick base
  ventana('frente', 0.5, 9.7, 2.3, 3.45, 2, { vidrio: 0x343c40, marco: NEGRO, nx: 5 });
  caja(0.3, 9.9, 2.08, 2.3, 1.93, 2, 'ladrillo', LAD2);
  // left garage gate
  caja(10.9, 13.9, 0, 3.1, 3.7, 3.8, 'metal', 0x3a3431);
  for (let i = 0; i < 15; i++)
    caja(10.98 + i * 0.2, 11.07 + i * 0.2, 0.1, 3.0, 3.64, 3.7, 'metal', 0x6e6259);
  // reception: brick base, dark glazing, front planter
  caja(14, 16, 0, 1.75, 1.2, 3.8, 'ladrillo', LAD);
  caja(14, 16, 1.75, Y0, 2.2, 3.8, 'liso', 0x2a2624);
  ventana('frente', 14.02, 15.98, 1.78, 3.65, 2.2, { vidrio: 0x343c40, marco: NEGRO, nx: 2 });
  caja(14, 16.5, 0, 0.55, -0.6, 1.2, 'ladrillo', LAD);
  caja(13.95, 16.55, 0.55, 0.65, -0.65, 1.2, 'ladrillo', LAD2);
  techo(14.15, 16.35, -0.45, 1.1, 0.67, 'liso', 0x6f7a35);
  // entrance steps and door
  for (let i = 0; i < 6; i++)
    caja(16, 17.6, i * 0.17, (i + 1) * 0.17, 0.9 + i * 0.3, 3.8, 'ladrillo', i % 2 ? LAD : LADO);
  ventana('frente', 16.1, 17.5, 1.02, 3.3, 3.8, { vidrio: 0x2c3438, marco: NEGRO, nx: 2 });
  baranda('der', 0.95, 2.2, 1.02, 16.06, { alto: 0.85, color: NEGRO, cada: 0.4 });
  // small planter in front of the right pillar
  caja(17.7, 19, 0, 0.6, -0.2, 0.45, 'ladrillo', LAD);
  techo(17.8, 18.9, -0.1, 0.42, 0.62, 'liso', 0x6f7a35);
  // right: ribbon window above the garage doors
  ventana('frente', 18.8, 25.9, 2.3, 3.45, 2, { vidrio: 0x343c40, marco: NEGRO, nx: 5 });
  caja(18.5, 26.4, 2.05, 2.3, 1.93, 2, 'ladrillo', LAD2);
  caja(18.6, 23.1, 0, 1.85, 1.92, 2, 'metal', NEGRO);
  for (let i = 0; i < 22; i++)
    caja(18.68 + i * 0.2, 18.76 + i * 0.2, 0.05, 1.8, 1.87, 1.92, 'metal', 0x342f2d);
  caja(23.3, 25.6, 0, 1.85, 1.92, 2, 'metal', 0x3b2f2b);
  for (let j = 1; j < 5; j++)
    caja(23.3, 25.6, j * 0.37, j * 0.37 + 0.03, 1.89, 1.92, 'metal', NEGRO);
  // right end pillar and raised brick planter
  caja(26.4, 27.3, 0, Y0, 1.1, 2, 'ladrillo', LAD);
  caja(25.7, 28, 0, 1.6, 0.3, 1.1, 'ladrillo', LAD);
  caja(25.7, 26.4, 0, 1.6, 1.1, 2, 'ladrillo', LAD);
  caja(27.3, 28, 0, 1.6, 1.1, 2, 'ladrillo', LAD);
  caja(25.65, 28, 1.6, 1.75, 0.25, 1.1, 'ladrillo', LAD2);

  // ---------- Back and light-well ----------
  for (let i = 0; i < 6; i++) {
    const y = S0 + i * H;
    rejilla(1, 27, y, y + 1.3, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.75, a1 - 0.75, b0, b1, 23.8, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0, margenY: 0 });
    ventana('der', 9.9, 11.1, y, y + 1.3, 22, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  for (let k = 0; k < 4; k++)
    ventana('fondo', 2.5 + k * 6.3, 5 + k * 6.3, 1.1, 2.7, 23.8, { vidrio: VID, marco: MARCO, nx: 2 });
}
