export const medidas = { ancho: 18.7, fondo: 32.4, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8684f, BR2 = 0x8a4f3c, GR = 0x7d8175, GR2 = 0x6d7167;
  const MA = 0x24221f, ROOF = 0x77736b;
  const CLARO = 0xb4bec4, OSC = 0x3b4147, BEIGE = 0x857a6b, MADERA = 0x5f4433, GRIS = 0x8b9296;
  const H = 2.6, S0 = 3.75, VH = 1.65;

  // ---------- main volumes ----------
  // recessed ground floor
  caja(0.2, 18.6, 0, 2.65, 1.3, 7.8, 'ladrillo', BR);
  // left brick section
  caja(0.2, 3.7, 2.65, 19.7, 0, 7.8, 'ladrillo', BR);
  // recessed green wall, and core behind it
  caja(3.7, 15.85, 2.65, 17.35, 0.9, 3, 'liso', GR);
  caja(3.7, 15.85, 2.65, 19.3, 3, 7.8, 'liso', GR);
  // body beside the light well, rear body, rear wing
  caja(5.2, 15.85, 0, 19.3, 7.8, 9.8, 'ladrillo', BR);
  caja(0.2, 15.85, 0, 19.3, 9.8, 28.1, 'ladrillo', BR);
  caja(10.9, 15.7, 0, 19.3, 28.1, 32.3, 'ladrillo', BR);
  // tall right brick tower and its ground floor
  caja(15.85, 18.6, 2.65, 20.9, 0, 28.1, 'ladrillo', BR);
  caja(15.85, 18.6, 0, 2.65, 7.8, 28.1, 'ladrillo', BR);
  // central pier
  caja(8.5, 10.15, 2.65, 20.9, 0, 3.4, 'ladrillo', BR);
  // continuous brick bands: above the shops and at the top
  for (const [a, b] of [[3.7, 8.5], [10.15, 15.85]]) {
    caja(a, b, 2.65, 3.75, 0, 0.9, 'ladrillo', BR);
    caja(a, b, 16.0, 17.35, 0.1, 0.9, 'ladrillo', BR);
    caja(a, b, 17.35, 17.41, 0.06, 0.5, 'ladrillo', BR2);
  }

  // ---------- window helper: large pane + narrow opening leaf ----------
  function vent(a0, a1, y0, y1, p, lado, vidrio) {
    const n = (a1 - a0) * 0.25;
    if (lado === 'd') {
      ventana('frente', a0, a1 - n, y0, y1, p, {vidrio, marco: MA, grosor: 0.05});
      ventana('frente', a1 - n, a1, y0, y1, p, {vidrio, marco: MA, grosor: 0.05, ny: 2});
    } else {
      ventana('frente', a0, a0 + n, y0, y1, p, {vidrio, marco: MA, grosor: 0.05, ny: 2});
      ventana('frente', a0 + n, a1, y0, y1, p, {vidrio, marco: MA, grosor: 0.05});
    }
  }

  // left column: six windows with brick sills
  const cIzq = [MADERA, CLARO, OSC, CLARO, OSC, CLARO];
  for (let i = 0; i < 6; i++) {
    const y = S0 + i * H;
    vent(1.05, 2.9, y, y + VH, 0, 'd', cIzq[i]);
    caja(1.0, 2.95, y - 0.1, y, -0.05, 0.05, 'ladrillo', BR2);
  }

  // recessed windows and projecting bays: five storeys
  const cRec = [MADERA, CLARO, BEIGE, GRIS, OSC];
  const cB1 = [OSC, BEIGE, BEIGE, OSC, OSC];
  const cB2 = [CLARO, OSC, CLARO, BEIGE, BEIGE];
  const cDer = [CLARO, MADERA, CLARO, BEIGE, BEIGE];
  // bay cores
  caja(6.3, 8.5, 3.75, 16.0, 0.35, 0.9, 'liso', 0x4a4640);
  caja(10.15, 12.6, 3.75, 16.0, 0.35, 0.9, 'liso', 0x4a4640);
  for (let i = 0; i < 5; i++) {
    const y = S0 + i * H;
    vent(3.8, 5.2, y + 0.02, y + VH, 0.9, 'i', cRec[i]);
    vent(13.65, 15.75, y + 0.02, y + VH, 0.9, 'd', cDer[i]);
    vent(6.32, 8.48, y, y + 1.72, 0.35, 'd', cB1[i]);
    vent(10.17, 12.58, y, y + 1.72, 0.35, 'i', cB2[i]);
    pano('izq', 0.42, 0.85, y + 0.06, y + 1.66, 6.28, 'vidrio', OSC);
    pano('der', 0.42, 0.85, y + 0.06, y + 1.66, 12.62, 'vidrio', OSC);
    if (i < 4) {
      caja(6.2, 8.5, y + 1.72, y + H, 0.15, 0.9, 'ladrillo', BR);
      caja(10.15, 12.7, y + 1.72, y + H, 0.15, 0.9, 'ladrillo', BR);
      caja(6.18, 8.5, y + H - 0.1, y + H, 0.12, 0.5, 'ladrillo', BR2);
      caja(10.15, 12.72, y + H - 0.1, y + H, 0.12, 0.5, 'ladrillo', BR2);
    }
  }

  // ---------- top floor: glazed terraces and green volumes ----------
  caja(3.7, 8.5, 17.35, 18.75, 0.55, 3, 'liso', 0x4d5050);
  ventana('frente', 3.75, 6.1, 17.42, 18.72, 0.55, {vidrio: 0x7f878a, marco: 0x34332f, nx: 3});
  ventana('frente', 6.1, 8.48, 17.42, 18.72, 0.55, {vidrio: 0x8d9597, marco: 0x34332f, nx: 2});
  caja(3.7, 8.5, 18.75, 18.85, 0.35, 3, 'metal', 0x3a3935);
  caja(10.15, 12.6, 17.35, 18.75, 0.55, 3, 'liso', 0x4d5050);
  ventana('frente', 10.18, 12.58, 17.42, 18.72, 0.55, {vidrio: 0x6d7578, marco: 0x34332f, nx: 4});
  caja(10.15, 12.6, 18.75, 18.85, 0.35, 3, 'metal', 0x3a3935);
  caja(3.7, 6.7, 18.8, 19.95, 2.6, 5.5, 'liso', GR);
  caja(3.7, 6.75, 19.95, 20.02, 2.55, 5.5, 'liso', GR2);
  caja(12.6, 15.85, 17.35, 20.45, 0.9, 5.5, 'liso', GR);
  caja(12.55, 15.85, 20.45, 20.53, 0.85, 5.5, 'liso', GR2);
  vent(13.65, 15.75, 17.45, 18.9, 0.9, 'd', OSC);

  // ---------- decorative brick courses ----------
  for (let k = 0; k < 4; k++) {
    const y = 16.0 + k * 0.19;
    caja(15.85, 18.62, y, y + 0.09, -0.05, 0.4, 'ladrillo', BR2);
    const y2 = 4.75 + k * 0.19;
    caja(8.5, 10.15, y2, y2 + 0.09, -0.04, 0.05, 'ladrillo', BR2);
  }
  for (let k = 0; k < 7; k++) {
    const x = 8.64 + k * 0.21;
    caja(x, x + 0.11, 20.5, 20.62, -0.04, 0.05, 'ladrillo', BR2);
  }
  // soldier course along the lower edge of the facade
  caja(0.2, 18.62, 2.62, 2.78, -0.03, 0.1, 'ladrillo', BR2);
  // copings
  caja(0.2, 3.72, 19.7, 19.77, -0.03, 0.25, 'ladrillo', BR2);
  caja(15.82, 18.62, 20.9, 20.97, -0.03, 0.25, 'ladrillo', BR2);
  caja(18.38, 18.62, 20.9, 20.97, 0.25, 28.1, 'ladrillo', BR2);
  caja(8.47, 10.18, 20.9, 20.97, -0.03, 3.4, 'ladrillo', BR2);

  // ---------- ground floor ----------
  const P = 1.3;
  // left brick pillar
  caja(0.2, 0.6, 0, 2.65, 0.3, P, 'ladrillo', BR);
  // shop with white grille
  ventana('frente', 0.7, 3.75, 0.4, 2.5, P, {vidrio: 0x33383a, marco: MA, nx: 3});
  baranda('frente', 0.7, 3.75, 0.4, P - 0.06, {alto: 2.05, color: 0xb9b8b0, cada: 0.17});
  for (const y of [0.9, 1.4, 1.9]) caja(0.7, 3.75, y, y + 0.04, P - 0.09, P, 'metal', 0xb9b8b0);
  // dark barred door
  ventana('frente', 3.85, 5.0, 0.02, 2.5, P, {vidrio: 0x262a2c, marco: 0x151515, nx: 2, ny: 2});
  baranda('frente', 3.85, 5.0, 0.02, P - 0.06, {alto: 2.4, color: 0x1a1a1a, cada: 0.16});
  caja(5.02, 5.28, 0, 2.65, 1.1, P, 'ladrillo', BR);
  // shop entrance
  ventana('frente', 5.32, 6.2, 0.02, 2.5, P, {vidrio: 0x1d2022, marco: MA});
  // hairdresser's shopfront
  ventana('frente', 6.3, 9.95, 0.4, 2.15, P, {vidrio: 0x3a4042, marco: MA, nx: 4});
  baranda('frente', 6.3, 9.95, 0.4, P - 0.06, {alto: 1.72, color: 0xc4c3bb, cada: 0.17});
  for (const y of [0.85, 1.3, 1.75]) caja(6.3, 9.95, y, y + 0.04, P - 0.09, P, 'metal', 0xc4c3bb);
  caja(6.25, 10.0, 2.15, 2.62, 1.1, P, 'liso', 0x1b1a19);
  aviso('frente', 6.3, 7.6, 2.24, 2.54, 1.08, 'Marcel France', {fondo: 0x1b1a19, tinta: 0xe8e4dc});
  aviso('frente', 7.65, 9.95, 2.18, 2.6, 1.08, 'HARROS PELUQUERIA', {fondo: 0x1b1a19, tinta: 0xc9c6c0});
  // residential entrance, dark glass
  ventana('frente', 10.15, 12.3, 0.05, 2.55, P, {vidrio: 0x2b2f31, marco: 0x191817, nx: 3, ny: 2});
  caja(12.32, 12.85, 0, 2.65, 0.7, P, 'ladrillo', BR);
  ventana('frente', 12.9, 14.75, 0.5, 2.55, P, {vidrio: 0x3a4446, marco: MA, nx: 2});
  // wide brick column
  caja(14.8, 16.4, 0, 2.65, 0.35, P, 'ladrillo', BR);
  // black slatted garage gate
  caja(16.42, 18.58, 0.03, 2.55, 1.2, P, 'metal', 0x171615);
  for (let k = 0; k < 11; k++) {
    const y = 0.15 + k * 0.215;
    caja(16.45, 18.55, y, y + 0.1, 1.15, 1.2, 'metal', 0x39332f);
  }
  caja(17.46, 17.54, 0.03, 2.55, 1.12, 1.2, 'metal', 0x171615);

  // ---------- right side: blank brick with small windows ----------
  for (let i = 0; i < 6; i++) {
    const y = 4.3 + i * H;
    ventana('der', 1.7, 2.4, y, y + 0.9, 18.6, {vidrio: 0x3b4245, marco: MA, ny: 2});
    ventana('der', 15.2, 15.9, y, y + 0.9, 18.6, {vidrio: 0x3b4245, marco: MA, ny: 2});
  }

  // ---------- light well on the left ----------
  for (let i = 0; i < 6; i++) {
    const y = 4.1 + i * H;
    ventana('izq', 8.2, 9.4, y, y + 1.1, 5.2, {vidrio: GRIS, marco: MA, nx: 2});
  }

  // ---------- back ----------
  for (let i = 0; i < 6; i++) {
    const y = S0 + i * H;
    for (const [a, b] of [[1.1, 3.1], [4.5, 6.5], [7.9, 9.9]])
      ventana('fondo', a, b, y, y + 1.5, 28.1, {vidrio: i % 2 ? GRIS : OSC, marco: MA, nx: 3});
    ventana('fondo', 11.5, 13.0, y, y + 1.5, 32.3, {vidrio: GRIS, marco: MA, nx: 2});
    ventana('fondo', 13.6, 15.1, y, y + 1.5, 32.3, {vidrio: OSC, marco: MA, nx: 2});
    ventana('fondo', 16.6, 17.8, y, y + 1.2, 28.1, {vidrio: OSC, marco: MA, nx: 2});
  }
  ventana('fondo', 1.1, 3.1, 0.9, 2.3, 28.1, {vidrio: OSC, marco: MA, nx: 3});
  ventana('fondo', 4.5, 6.5, 0.05, 2.3, 28.1, {vidrio: OSC, marco: MA, nx: 2});
  ventana('fondo', 11.5, 15.1, 0.05, 2.3, 32.3, {vidrio: OSC, marco: MA, nx: 4});

  // ---------- roof ----------
  techo(0.45, 3.5, 0.25, 7.6, 19.72, 'concreto', ROOF);
  techo(6.8, 12.5, 3.45, 7.8, 19.32, 'concreto', ROOF);
  techo(5.4, 15.8, 7.8, 9.8, 19.32, 'concreto', ROOF);
  techo(0.4, 15.8, 9.9, 27.9, 19.32, 'concreto', ROOF);
  techo(11.1, 15.5, 27.9, 32.1, 19.32, 'concreto', ROOF);
  techo(16.05, 18.38, 0.25, 27.9, 20.92, 'concreto', ROOF);
  // rear parapets
  caja(0.2, 0.4, 19.3, 19.7, 9.8, 28.1, 'ladrillo', BR);
  caja(0.4, 5.2, 19.3, 19.7, 9.8, 10.0, 'ladrillo', BR);
  caja(0.4, 10.9, 19.3, 19.7, 27.9, 28.1, 'ladrillo', BR);
  caja(10.9, 11.1, 19.3, 19.7, 28.1, 32.3, 'ladrillo', BR);
  caja(15.5, 15.7, 19.3, 19.7, 28.1, 32.3, 'ladrillo', BR);
  caja(11.1, 15.5, 19.3, 19.7, 32.1, 32.3, 'ladrillo', BR);
  // stair and lift housing
  caja(8.0, 12.0, 19.3, 21.3, 12, 16.5, 'liso', GR);
  caja(7.9, 12.1, 21.3, 21.4, 11.9, 16.6, 'concreto', ROOF);
  ventana('frente', 9.2, 10.8, 20.2, 20.9, 12, {vidrio: OSC, marco: MA, nx: 2});
}
