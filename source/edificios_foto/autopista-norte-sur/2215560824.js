export const medidas = { ancho: 6.8, fondo: 12.7, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa93a2a, ROJO_ALTO = 0x9e3326, ROJO_OSC = 0x6e241c, SOMBRA = 0x7c2a20;
  const VID = 0x39444a, VID_OSC = 0x22282b, TUBO = 0x66716e, MARCO = 0x8f3024;
  const W = 6.8, D = 12.7;
  const XU = 0.4, ZU = -0.4;            // upper volume planes
  const XP = 0.75, XC = 0.95, ZC = 0.2; // pilaster plane, recessed glazing planes
  const Y1 = 4.6, YT = 7.6, YR = 7.2;

  // ---------- main volumes ----------
  caja(XC, W, 0, Y1, ZC, D, 'liso', ROJO);
  caja(XU, W, Y1, YR, ZU, D, 'liso', ROJO_ALTO);

  // parapets and sunken roof
  caja(XU, W, YR, YT, ZU, ZU + 0.2, 'liso', ROJO_ALTO);
  caja(XU, W, YR, YT, D - 0.2, D, 'liso', ROJO_ALTO);
  caja(XU, XU + 0.2, YR, YT, ZU + 0.2, D - 0.2, 'liso', ROJO_ALTO);
  caja(W - 0.2, W, YR, YT, ZU + 0.2, D - 0.2, 'liso', ROJO_ALTO);
  techo(XU + 0.2, W - 0.2, ZU + 0.2, D - 0.2, YR + 0.02, 'concreto', 0x8b8882);
  // dark coping line
  caja(XU - 0.03, W, YT - 0.05, YT + 0.02, ZU - 0.03, ZU + 0.22, 'liso', SOMBRA);
  caja(XU - 0.03, XU + 0.22, YT - 0.05, YT + 0.02, ZU + 0.22, D, 'liso', SOMBRA);

  // ---------- main facade, ground floor ----------
  caja(XP, 1.5, 0, Y1, 0, 0.8, 'liso', ROJO);        // corner pillar
  caja(6.3, W, 0, Y1, 0, 0.4, 'liso', ROJO);         // right pillar
  caja(1.5, 6.3, 3.05, Y1, 0.07, 0.4, 'liso', ROJO); // wall above the shopfront
  caja(1.5, 6.3, 0, 0.28, 0.03, 0.4, 'liso', ROJO);  // plinth

  // rolled grille housing with horizontal slats
  caja(1.5, 6.3, 2.65, 3.05, 0.12, 0.3, 'metal', ROJO_OSC);
  for (let i = 0; i < 5; i++) {
    const y = 2.67 + i * 0.08;
    caja(1.5, 6.3, y, y + 0.04, 0.06, 0.13, 'metal', 0x84352a);
  }

  // shopfront: one wide pane and two narrower ones
  const fr = [1.5, 3.78, 5.03, 6.3];
  for (let i = 0; i < 3; i++) {
    ventana('frente', fr[i], fr[i + 1], 0.28, 2.65, ZC, {vidrio: VID, marco: MARCO, grosor: 0.06});
  }
  caja(3.72, 3.86, 0.28, 2.65, 0.08, 0.22, 'metal', ROJO);
  caja(1.5, 6.3, 0.5, 0.56, 0.11, 0.21, 'metal', MARCO);

  // promotional sticker
  const py = 0.12;
  caja(3.93, 5.0, 2.36, 2.39, py, 0.21, 'liso', 0xe6e0e8);
  caja(3.93, 5.0, 0.8, 0.83, py, 0.21, 'liso', 0xe6e0e8);
  caja(3.93, 3.96, 0.83, 2.36, py, 0.21, 'liso', 0xe6e0e8);
  caja(4.97, 5.0, 0.83, 2.36, py, 0.21, 'liso', 0xe6e0e8);
  aviso('frente', 3.9, 5.03, 1.98, 2.3, 0.105, 'Hazlo fácil', {fondo: 0xa884d2, tinta: 0x1d1428});
  aviso('frente', 4.72, 4.95, 1.62, 1.85, 0.105, 'α', {fondo: 0xd9503c, tinta: 0xffffff});
  aviso('frente', 3.93, 5.0, 1.38, 1.53, 0.105, 'Productos únicos y vigentes', {fondo: 0x1c1822, tinta: 0xffffff});
  aviso('frente', 4.08, 4.95, 1.18, 1.35, 0.105, 'Paga con 0% de interés', {fondo: 0x7d58ae, tinta: 0xffffff});
  aviso('frente', 4.2, 4.85, 0.98, 1.15, 0.105, 'Diseño gratis', {fondo: 0x7d58ae, tinta: 0xffffff});

  // small street plate on the corner pillar
  aviso('frente', 0.84, 1.4, 3.42, 3.66, -0.02, 'Calle', {fondo: 0x1f5a40, tinta: 0xe8efe8});

  // ---------- left side (side street) ----------
  caja(XP, 1.2, 0, Y1, 5.2, 5.9, 'liso', ROJO);
  caja(XP, 1.2, 0, Y1, 10.3, 10.9, 'liso', ROJO);
  caja(XP, 1.2, 0, Y1, 12.4, D, 'liso', ROJO);
  const bahias = [[0.8, 5.2], [5.9, 10.3], [10.9, 12.4]];
  for (let b = 0; b < 3; b++) {
    const z0 = bahias[b][0], z1 = bahias[b][1];
    caja(0.82, 1.2, 3.05, Y1, z0, z1, 'liso', ROJO);
    caja(0.87, 1.1, 2.65, 3.05, z0, z1, 'metal', ROJO_OSC);
    for (let i = 0; i < 5; i++) {
      const y = 2.67 + i * 0.08;
      caja(0.81, 0.88, y, y + 0.04, z0, z1, 'metal', 0x84352a);
    }
    if (b !== 1) caja(0.78, 1.2, 0, 0.28, z0, z1, 'liso', ROJO);
  }
  // corner window bay
  for (let i = 0; i < 4; i++) {
    ventana('izq', 0.8 + i * 1.1, 1.9 + i * 1.1, 0.28, 2.65, XC, {vidrio: VID, marco: MARCO, grosor: 0.06});
  }
  caja(0.86, 0.96, 0.5, 0.56, 0.8, 5.2, 'metal', MARCO);
  aviso('izq', 3.15, 4.05, 1.98, 2.3, 0.86, 'Hazlo fácil', {fondo: 0xa884d2, tinta: 0x1d1428});
  aviso('izq', 3.2, 4.0, 1.0, 1.5, 0.86, 'Diseño gratis', {fondo: 0x7d58ae, tinta: 0xffffff});

  // entrance bay: side panes and double glass door
  ventana('izq', 5.9, 7.1, 0.12, 2.65, XC, {vidrio: VID_OSC, marco: MARCO, grosor: 0.06});
  ventana('izq', 7.1, 8.1, 0.04, 2.65, XC, {vidrio: VID_OSC, marco: 0x4a4644, grosor: 0.06});
  ventana('izq', 8.1, 9.1, 0.04, 2.65, XC, {vidrio: VID_OSC, marco: 0x4a4644, grosor: 0.06});
  ventana('izq', 9.1, 10.3, 0.12, 2.65, XC, {vidrio: VID_OSC, marco: MARCO, grosor: 0.06});
  caja(0.84, 0.96, 0.95, 1.5, 7.94, 7.99, 'metal', 0xb8bab8);
  caja(0.84, 0.96, 0.95, 1.5, 8.21, 8.26, 'metal', 0xb8bab8);

  // last window
  ventana('izq', 10.9, 12.4, 0.28, 2.65, XC, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});

  // ALFA sign on the upper wall of the side street
  caja(XU - 0.1, XU + 0.02, 5.4, 6.8, 10.95, 12.35, 'liso', 0xe9e6e1);
  aviso('izq', 10.98, 12.32, 5.43, 6.77, XU - 0.11, 'α', {fondo: 0xe9e6e1, tinta: 0x4a2a28});
  aviso('izq', 7.7, 10.75, 5.45, 6.75, XU - 0.02, 'αLFα', {fondo: ROJO_ALTO, tinta: 0xf4f1ec});

  // ---------- back: blank party wall with a service door ----------
  // (the right side stays blank: it adjoins the rest of the block)
  pano('fondo', XU, W, YR - 0.02, YT - 0.06, D, 'liso', ROJO_ALTO);

  // ---------- curved brackets and tube along the roof edge ----------
  const N = 5, R = 0.4, H = 0.5, YB = YT - 0.03;
  function arco(eje, s) {
    const g = 0.022;
    for (let k = 0; k < N; k++) {
      const t0 = k / N * Math.PI / 2, t1 = (k + 1) / N * Math.PI / 2;
      const o0 = R * (1 - Math.cos(t0)), o1 = R * (1 - Math.cos(t1));
      const h0 = YB + H * Math.sin(t0), h1 = YB + H * Math.sin(t1);
      if (eje === 'f') {
        const z0 = ZU + 0.05 - o0, z1 = ZU + 0.05 - o1;
        cuad([s - g, h0, z0], [s + g, h0, z0], [s + g, h1, z1], [s - g, h1, z1], 'metal', TUBO);
        cuad([s, h0, z0 - g], [s, h0, z0 + g], [s, h1 - g, z1 + g], [s, h1 + g, z1 - g], 'metal', TUBO);
      } else {
        const x0 = XU + 0.05 - o0, x1 = XU + 0.05 - o1;
        cuad([x0, h0, s - g], [x0, h0, s + g], [x1, h1, s + g], [x1, h1, s - g], 'metal', TUBO);
        cuad([x0 - g, h0, s], [x0 + g, h0, s], [x1 + g, h1 - g, s], [x1 - g, h1 + g, s], 'metal', TUBO);
      }
    }
  }
  for (let i = 0; i < 6; i++) arco('f', 0.6 + i * 1.18);
  for (let i = 0; i < 15; i++) arco('i', -0.2 + i * 0.9);
  caja(0.35, W, 8.01, 8.14, -0.82, -0.69, 'metal', TUBO);
  caja(0.0, 0.13, 8.01, 8.14, -0.35, D, 'metal', TUBO);
  // tube joints
  for (let i = 0; i < 2; i++) {
    caja(2.0 + i * 3, 2.08 + i * 3, 7.99, 8.16, -0.84, -0.67, 'metal', 0x545e5b);
  }

  // small roof equipment, hidden behind the parapet
  caja(4.6, 5.6, YR, YR + 0.6, 8.6, 9.6, 'metal', 0x9a9c99);
  caja(2.2, 2.6, YR, YR + 0.45, 10.2, 10.6, 'metal', 0x8a8d8b);
}
