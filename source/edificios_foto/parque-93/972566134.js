export const medidas = { ancho: 20.0, fondo: 29.6, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa86e52, B2 = 0x925a42, B3 = 0x9d654a;
  const MARCO = 0x1f1d1c, VID = 0x6f7c86, VOSC = 0x20262b;
  const MAD = 0xb9722f, VERDE = 0x3f5a2c, VERDE2 = 0x557339, GRIS = 0x8b8781;
  const R = 19.9, T = 13.7;
  const top = [2.75, 6.0, 9.25, 12.5];
  const H = 1.95;

  // ---------- main masses ----------
  caja(3.3, 14.65, 0, T, 1.15, 16.8, 'ladrillo', B);
  caja(14.65, R, 0, T, 1.6, 16.8, 'ladrillo', B);
  caja(2.9, 3.3, 0, 13.3, 1.6, 16.8, 'ladrillo', B3);
  caja(0.2, R, 0, T, 16.8, 29.4, 'ladrillo', B);

  // brick band with soldier courses at its lower and upper edges
  function banda(x0, x1, y0, y1, z0, z1){
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', B);
    caja(x0, x1, y0, y0 + 0.24, z0 - 0.03, z0 + 0.1, 'ladrillo', B2);
    caja(x0, x1, y1 - 0.13, y1 + 0.02, z0 - 0.03, z0 + 0.1, 'ladrillo', B2);
  }

  // ---------- left bay: projecting bands, recessed strip windows ----------
  for (let i = 0; i < 3; i++) banda(4.1, 10.65, top[i], top[i + 1] - H, 0.8, 1.2);
  banda(4.1, 10.65, top[3], 14.3, 0.8, 1.2);
  for (let i = 1; i < 4; i++){
    const y1 = top[i], y0 = y1 - H;
    const o = {vidrio: i === 1 ? 0x8d8c86 : VID, marco: MARCO, grosor: 0.07};
    if (i === 1){
      ventana('frente', 4.3, 7.2, y0, y1, 1.15, o);
      ventana('frente', 7.2, 10.62, y0, y1, 1.15, o);
    } else {
      ventana('frente', 4.3, 7.2, y0, y1, 1.15, o);
      ventana('frente', 7.2, 9.9, y0, y1, 1.15, o);
      ventana('frente', 9.9, 10.62, y0, y1, 1.15, o);
    }
  }

  // ---------- tall central brick panel ----------
  caja(10.65, 14.65, top[0], 14.7, 0.5, 1.2, 'ladrillo', B);
  caja(10.65, 14.65, top[0], top[0] + 0.24, 0.47, 0.6, 'ladrillo', B2);

  // ---------- right bay: planter bands open at the corner ----------
  for (let i = 0; i < 3; i++) banda(14.65, R, top[i], top[i + 1] - H, 0.5, 1.65);
  caja(14.65, R, top[3], 14.7, 0.5, 1.65, 'ladrillo', B);
  caja(14.65, R, top[3], top[3] + 0.24, 0.47, 0.6, 'ladrillo', B2);
  for (let i = 1; i < 4; i++){
    const y1 = top[i], y0 = y1 - H;
    const o = {vidrio: VID, marco: MARCO, grosor: 0.07};
    ventana('frente', 14.7, 16.7, y0, y1, 1.6, o);
    ventana('frente', 16.7, 18.5, y0, y1, 1.6, o);
    if (i === 2){
      caja(18.5, 19.1, y0, y1, 1.54, 1.65, 'metal', 0x2a2827);
      for (let k = 0; k < 9; k++)
        caja(18.54, 19.06, y0 + 0.1 + k * 0.2, y0 + 0.2 + k * 0.2, 1.49, 1.56, 'metal', 0x6b6764);
    } else {
      ventana('frente', 18.5, 19.1, y0, y1, 1.6, o);
    }
  }
  // plants in the balcony planters
  for (let k = 0; k < 13; k++){
    const x = 14.75 + k * 0.38;
    const y4 = top[3] - H, y2 = top[1] - H;
    caja(x, x + 0.4, y4 - 0.05, y4 + 0.28 + ((k * 5) % 4) * 0.07, 0.56 + (k % 3) * 0.05, 1.0, 'liso', k % 2 ? VERDE : VERDE2);
    if (k > 3) caja(x, x + 0.36, y2 - 0.05, y2 + 0.1 + ((k * 3) % 4) * 0.04, 0.62, 0.95, 'liso', k % 4 === 1 ? 0x9a4a42 : VERDE);
  }
  // small wall lights on the right bands
  caja(18.2, 18.5, 7.0, 7.1, 0.34, 0.52, 'metal', 0x3a3735);
  caja(18.2, 18.5, 10.2, 10.3, 0.34, 0.52, 'metal', 0x3a3735);

  // ---------- crown of the front, one step higher on the right ----------
  caja(10.65, R, T, 14.7, 1.1, 8.0, 'ladrillo', B);
  caja(10.62, R + 0.03, 14.6, 14.78, 0.45, 8.0, 'ladrillo', B2);
  techo(10.95, R - 0.3, 0.8, 7.7, 14.8, 'concreto', GRIS);
  caja(3.3, 4.1, 13.55, 13.78, 1.12, 1.4, 'ladrillo', B2);

  // ---------- ground floor ----------
  caja(4.1, 12.4, 0, 0.62, 0.95, 1.2, 'ladrillo', B);
  caja(4.1, 12.4, 0.6, 0.75, 0.9, 1.2, 'ladrillo', B2);
  rejilla(4.15, 12.4, 0.75, 2.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.15, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
  }, {margenX: 0, margenY: 0});
  caja(12.4, 14.0, 0, 2.75, 0.8, 1.65, 'ladrillo', B);
  caja(14.0, 19.2, 0, 0.62, 0.95, 1.65, 'ladrillo', B);
  caja(14.0, 19.2, 0.6, 0.75, 0.9, 1.65, 'ladrillo', B2);
  ventana('frente', 14.0, 14.65, 0.75, 2.75, 1.13, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
  rejilla(14.65, 19.2, 0.75, 2.75, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.6, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
  }, {margenX: 0, margenY: 0});
  caja(19.2, R, 0, 2.75, 0.8, 1.65, 'ladrillo', B);

  // ---------- single-storey entrance on the left ----------
  caja(0.05, 2.9, 0, 3.85, 1.6, 3.55, 'ladrillo', B);
  caja(0.05, 0.42, 0, 4.4, 0.65, 3.55, 'ladrillo', B);
  caja(0.03, 0.45, 4.38, 4.5, 0.63, 3.57, 'ladrillo', B2);
  caja(0.42, 2.9, 2.65, 3.85, 1.0, 1.65, 'ladrillo', B);
  caja(0.42, 3.3, 3.8, 3.95, 0.95, 1.7, 'ladrillo', B2);
  caja(0.42, 2.9, 2.62, 2.92, 0.97, 1.1, 'liso', 0x6b4a38);
  aviso('frente', 0.6, 1.6, 2.66, 2.89, 0.95, 'CALLE', {fondo: 0x6b4a38, tinta: 0xc9a45c});
  aviso('frente', 2.0, 2.8, 2.66, 2.89, 0.95, '9-61', {fondo: 0x6b4a38, tinta: 0xd8b56a});
  caja(0.9, 1.1, 3.2, 3.32, 0.86, 1.02, 'metal', 0x2b2927);
  // step and timber door set
  caja(0.42, 2.9, 0, 0.14, 0.95, 1.65, 'ladrillo', B2);
  caja(0.42, 2.9, 0.14, 2.65, 1.5, 1.65, 'liso', MAD);
  const pv = {vidrio: 0x2b3134, marco: 0xa8642a, grosor: 0.05, saliente: 0.04};
  ventana('frente', 0.52, 1.0, 0.3, 1.05, 1.5, pv);
  ventana('frente', 0.52, 1.0, 1.2, 1.7, 1.5, pv);
  ventana('frente', 0.52, 1.0, 1.8, 2.05, 1.5, pv);
  ventana('frente', 0.52, 1.0, 2.15, 2.5, 1.5, pv);
  ventana('frente', 1.12, 1.78, 0.25, 2.52, 1.5, pv);
  caja(1.84, 1.88, 0.14, 2.65, 1.47, 1.52, 'liso', 0x7c481d);
  ventana('frente', 1.98, 2.62, 0.25, 2.52, 1.5, {vidrio: 0x59625c, marco: 0xa8642a, grosor: 0.05, saliente: 0.04});
  caja(2.72, 2.77, 1.0, 1.4, 1.42, 1.52, 'metal', 0x2e2a27);
  // terrace with railing and hedge
  techo(0.45, 2.9, 1.7, 3.5, 3.87, 'concreto', GRIS);
  baranda('frente', 0.45, 2.88, 3.95, 1.15, {alto: 1.45, color: 0x26282a, cada: 0.16});
  for (let k = 0; k < 8; k++){
    const x = 0.45 + k * 0.305;
    caja(x, x + 0.31, 3.8, 5.3 + ((k * 3) % 5) * 0.07, 1.3 + (k % 2) * 0.06, 1.9, 'liso', k % 2 ? 0x37452a : 0x453f2c);
  }

  // security camera on the left pier
  caja(3.2, 3.32, 5.7, 5.82, 0.95, 1.2, 'metal', 0x3a3a3a);

  // ---------- side facades ----------
  const op = {vidrio: VID, marco: MARCO, grosor: 0.06};
  for (let i = 0; i < 4; i++){
    const y1 = top[i], y0 = y1 - 1.5;
    for (let k = 0; k < 3; k++){
      const z = 5.6 + k * 3.7;
      ventana('izq', z, z + 1.6, y0, y1, 2.9, op);
    }
    for (let k = 0; k < 5; k++){
      const z = 5.5 + k * 4.6;
      ventana('der', z, z + 1.7, y0, y1, R, op);
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i < 4; i++){
    const y1 = top[i], y0 = i === 0 ? 0.4 : y1 - H;
    ventana('fondo', 1.4, 5.6, y0, y1, 29.4, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 7.6, 12.4, y0, y1, 29.4, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 14.4, 18.6, y0, y1, 29.4, {vidrio: VID, marco: MARCO, nx: 3});
    pano('fondo', 0.2, R, y1 + 0.05, y1 + 0.27, 29.42, 'ladrillo', B2);
  }

  // ---------- roof and parapets ----------
  techo(3.4, R - 0.1, 1.3, 16.8, T + 0.03, 'concreto', GRIS);
  techo(0.3, R - 0.1, 16.8, 29.3, T + 0.03, 'concreto', GRIS);
  caja(3.3, 3.55, T - 0.1, 14.1, 1.4, 16.8, 'ladrillo', B2);
  caja(0.2, 3.55, T - 0.1, 14.1, 16.8, 17.05, 'ladrillo', B2);
  caja(0.2, 0.45, T - 0.1, 14.1, 17.05, 29.4, 'ladrillo', B2);
  caja(R - 0.25, R, T - 0.1, 14.1, 8.0, 29.4, 'ladrillo', B2);
  caja(0.45, R - 0.25, T - 0.1, 14.1, 29.15, 29.4, 'ladrillo', B2);
  // stair / lift core and skylight, set back from the street
  caja(8.5, 12.5, T, 15.5, 12.0, 16.5, 'ladrillo', B3);
  caja(8.4, 12.6, 15.45, 15.6, 11.9, 16.6, 'concreto', GRIS);
  ventana('frente', 9.6, 11.4, 14.2, 15.2, 12.0, op);
  caja(6.0, 9.0, T, 14.1, 20.5, 24.0, 'concreto', 0x9a958d);
  techo(6.15, 8.85, 20.65, 23.85, 14.13, 'vidrio', 0x8fa0aa);
}
