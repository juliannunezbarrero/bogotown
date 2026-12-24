export const medidas = { ancho: 14.5, fondo: 19.0, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cdb0, CREMA2 = 0xe4dac0, SOMBRA = 0xc2b598;
  const TEJA = 0xb07c5e, TEJA_OSC = 0x96634a, TEJA_CLARA = 0xc08d6c;
  const LADR = 0x8a4a3a, OSCURO = 0x3b332e, VID = 0x4a555c, BLANCO = 0xe6e2d8;

  // ---------- garden base and fence ----------
  caja(0, 14.5, 0, 0.12, 0, 19, 'concreto', 0x8f8c80);
  caja(14.2, 14.5, 0, 0.85, 0, 19, 'ladrillo', LADR);
  caja(8.2, 14.2, 0, 0.85, 0, 0.3, 'ladrillo', LADR);
  caja(14.16, 14.5, 0.85, 0.93, 0, 19, 'concreto', 0xa89c8a);
  caja(8.2, 14.16, 0.85, 0.93, 0, 0.32, 'concreto', 0xa89c8a);
  baranda('der', 0.1, 18.9, 0.93, 14.33, {alto: 1.5, color: 0x8b8d86, cada: 0.2});
  baranda('frente', 8.3, 14.2, 0.93, 0.16, {alto: 1.5, color: 0x8b8d86, cada: 0.2});

  // ---------- main volumes ----------
  caja(0.6, 11.6, 0, 2.9, 1.6, 17.8, 'liso', SOMBRA);
  caja(0.6, 12.2, 2.8, 5.5, 1.1, 17.9, 'liso', CREMA);
  caja(0.6, 11.65, 0, 0.45, 1.55, 17.85, 'concreto', 0x9a8f7c);
  caja(0.55, 12.26, 2.76, 2.92, 1.04, 17.95, 'liso', CREMA2);

  // projecting vertical bodies on the long right side
  const cuerpos = [[6.9, 8.0], [10.5, 11.3], [16.2, 17.3]];
  for (const c of cuerpos) caja(11.5, 12.55, 0, 5.5, c[0], c[1], 'liso', CREMA2);

  // ---------- right side, upper floor ----------
  ventana('der', 1.4, 4.5, 3.75, 5.15, 12.2, {vidrio: VID, marco: OSCURO, nx: 3});
  caja(12.15, 12.36, 3.6, 3.74, 1.25, 4.65, 'liso', CREMA2);
  ventana('der', 5.0, 6.6, 4.5, 5.2, 12.2, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('der', 8.25, 10.25, 3.85, 5.15, 12.2, {vidrio: VID, marco: OSCURO, nx: 2});
  caja(12.15, 12.36, 3.7, 3.84, 8.1, 10.4, 'liso', CREMA2);
  ventana('der', 11.6, 14.0, 3.85, 5.15, 12.2, {vidrio: VID, marco: OSCURO, nx: 3});
  caja(12.15, 12.36, 3.7, 3.84, 11.45, 14.15, 'liso', CREMA2);
  ventana('der', 14.6, 15.9, 3.85, 5.15, 12.2, {vidrio: VID, marco: OSCURO, nx: 2});

  // right side, ground floor (recessed)
  ventana('der', 2.2, 4.8, 0.7, 2.4, 11.6, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('der', 5.3, 6.6, 1.2, 2.4, 11.6, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('der', 8.3, 10.2, 0.5, 2.45, 11.6, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('der', 11.7, 13.7, 0.9, 2.4, 11.6, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('der', 14.3, 15.8, 0.9, 2.4, 11.6, {vidrio: VID, marco: OSCURO, nx: 2});

  // ---------- main facade ----------
  ventana('frente', 10.6, 11.7, 3.75, 5.15, 1.1, {vidrio: VID, marco: OSCURO});
  ventana('frente', 7.0, 9.4, 3.75, 5.15, 1.1, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('frente', 4.6, 5.8, 3.95, 5.15, 1.1, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('frente', 1.3, 3.7, 3.75, 5.15, 1.1, {vidrio: VID, marco: OSCURO, nx: 3});
  caja(6.85, 9.55, 3.6, 3.74, 0.94, 1.15, 'liso', CREMA2);
  caja(1.15, 3.85, 3.6, 3.74, 0.94, 1.15, 'liso', CREMA2);
  ventana('frente', 7.6, 10.7, 0.7, 2.4, 1.6, {vidrio: VID, marco: OSCURO, nx: 4});
  // entrance
  caja(5.4, 7.0, 0, 0.2, 0.9, 1.65, 'concreto', 0x9a9486);
  caja(5.6, 6.6, 0.2, 2.35, 1.53, 1.65, 'liso', 0x5b3a28);
  ventana('frente', 6.65, 6.98, 0.3, 2.35, 1.6, {vidrio: VID, marco: OSCURO});
  // garage door
  caja(1.1, 4.6, 0.1, 2.4, 1.52, 1.65, 'liso', 0x6d4a36);
  for (let i = 1; i < 10; i++) {
    const x = 1.1 + i * 0.35;
    pano('frente', x - 0.015, x + 0.015, 0.12, 2.38, 1.51, 'liso', 0x4b3225);
  }

  // ---------- back and left ----------
  rejilla(1.2, 11.6, 3.0, 5.45, 4, 1, (a0, a1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, 3.85, 5.1, 17.9, {vidrio: VID, marco: OSCURO, nx: 2});
  });
  ventana('fondo', 1.6, 4.2, 0.9, 2.4, 17.8, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('fondo', 5.4, 8.2, 0.2, 2.4, 17.8, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('izq', 6.5, 7.7, 4.3, 5.1, 0.6, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('izq', 11.5, 12.7, 4.3, 5.1, 0.6, {vidrio: VID, marco: OSCURO, nx: 2});

  // ---------- tiled roof ----------
  const X0 = 0, X1 = 13, XR = 6.5, Z0 = 0.5, Z1 = 18.5, YE = 5.62, H = 3.2;
  const TG = 0.5625, ZG = 3.5, ZB = 13.5;
  const yt = t => YE + H * t;
  const xd = t => X1 - XR * t;
  const xi = t => X0 + XR * t;
  const zb = t => Z1 - (Z1 - ZB) * t;
  caja(X0, X1, 5.44, YE, Z0, Z1, 'liso', 0xcabd9f);
  // edge gutter
  caja(X1 - 0.02, X1 + 0.08, 5.5, 5.64, Z0, Z1, 'metal', 0x7a5a48);
  caja(X0, X1, 5.5, 5.64, Z0 - 0.08, Z0 + 0.02, 'metal', 0x7a5a48);

  // front hip slope
  cuad([X0, YE, Z0], [X1, YE, Z0], [xd(TG), yt(TG), ZG], [xi(TG), yt(TG), ZG], 'concreto', TEJA);
  // side slopes: lower and upper parts
  for (const f of [xd, xi]) {
    cuad([f(0), YE, Z0], [f(0), YE, Z1], [f(TG), yt(TG), zb(TG)], [f(TG), yt(TG), ZG], 'concreto', TEJA);
    cuad([f(TG), yt(TG), ZG - 0.4], [f(TG), yt(TG), zb(TG)], [XR, yt(1), ZB], [XR, yt(1), ZG - 0.4], 'concreto', TEJA);
  }
  // back hip slope
  cuad([X0, YE, Z1], [X1, YE, Z1], [xd(TG), yt(TG), zb(TG)], [xi(TG), yt(TG), zb(TG)], 'concreto', TEJA);
  cuad([xi(TG), yt(TG), zb(TG)], [xd(TG), yt(TG), zb(TG)], [XR + 0.02, yt(1), ZB], [XR - 0.02, yt(1), ZB], 'concreto', TEJA);

  // tile ribs running down the slopes
  const up = 0.035;
  let k = 0;
  for (let z = Z0 + 0.3; z < Z1 - 0.2; z += 0.3) {
    let t = 1;
    if (z < ZG) t = TG * (z - Z0) / (ZG - Z0);
    else if (z > ZB) t = (Z1 - z) / (Z1 - ZB);
    const col = (k++ % 3 === 0) ? TEJA_CLARA : TEJA_OSC;
    for (const f of [xd, xi]) {
      cuad([f(0), YE + up, z - 0.045], [f(0), YE + up, z + 0.045],
           [f(t), yt(t) + up, z + 0.045], [f(t), yt(t) + up, z - 0.045], 'concreto', col);
    }
  }
  k = 0;
  for (let x = X0 + 0.3; x < X1 - 0.2; x += 0.3) {
    const s = Math.min(x, X1 - x) / XR;
    const t = Math.min(s, TG);
    const col = (k++ % 3 === 0) ? TEJA_CLARA : TEJA_OSC;
    cuad([x - 0.045, YE + up, Z0], [x + 0.045, YE + up, Z0],
         [x + 0.045, yt(t) + up, Z0 + (ZG - Z0) * t / TG], [x - 0.045, yt(t) + up, Z0 + (ZG - Z0) * t / TG], 'concreto', col);
    cuad([x - 0.045, YE + up, Z1], [x + 0.045, YE + up, Z1],
         [x + 0.045, yt(s) + up, zb(s)], [x - 0.045, yt(s) + up, zb(s)], 'concreto', col);
  }
  // ridge and hip caps
  caja(XR - 0.13, XR + 0.13, yt(1) - 0.08, yt(1) + 0.08, ZG - 0.4, ZB + 0.05, 'concreto', TEJA_CLARA);
  for (const f of [xd, xi]) {
    cuad([f(0), YE + 0.06, Z0], [f(0.025), YE + 0.06, Z0],
         [f(TG + 0.025), yt(TG) + 0.07, ZG], [f(TG), yt(TG) + 0.07, ZG - 0.12], 'concreto', TEJA_CLARA);
    cuad([f(0), YE + 0.06, Z1], [f(0.025), YE + 0.06, Z1],
         [XR, yt(1) + 0.06, ZB - 0.1], [XR, yt(1) + 0.06, ZB + 0.12], 'concreto', TEJA_CLARA);
  }

  // ---------- glazed front gablet ----------
  const gy = yt(TG), gt = yt(1);
  cuad([xi(TG), gy, ZG], [XR, gy, ZG], [xd(TG), gy, ZG], [XR, gt, ZG], 'liso', CREMA2);
  cuad([xi(TG) + 0.55, gy + 0.1, ZG - 0.04], [XR - 0.08, gy + 0.1, ZG - 0.04],
       [XR - 0.08, gt - 0.24, ZG - 0.04], [xi(TG) + 0.6, gy + 0.14, ZG - 0.04], 'vidrio', VID);
  cuad([XR + 0.08, gy + 0.1, ZG - 0.04], [xd(TG) - 0.55, gy + 0.1, ZG - 0.04],
       [xd(TG) - 0.6, gy + 0.14, ZG - 0.04], [XR + 0.08, gt - 0.24, ZG - 0.04], 'vidrio', VID);
  caja(XR - 0.08, XR + 0.08, gy, gt - 0.1, ZG - 0.09, ZG + 0.02, 'liso', OSCURO);
  for (const d of [-1.3, 1.3]) {
    const h = (1 - Math.abs(d) / (XR * (1 - TG))) * (gt - gy);
    caja(XR + d - 0.05, XR + d + 0.05, gy, gy + h - 0.08, ZG - 0.08, ZG + 0.02, 'liso', OSCURO);
  }
  // barge boards following the gable
  for (const f of [xd, xi]) {
    cuad([f(TG), gy - 0.14, ZG - 0.4], [f(TG), gy + 0.03, ZG - 0.4],
         [XR, gt + 0.03, ZG - 0.4], [XR, gt - 0.14, ZG - 0.4], 'liso', 0x7a5a48);
  }

  // ---------- long glazed dormer on the right slope ----------
  caja(8.4, 10.2, 6.7, 7.68, 4.8, 12.2, 'liso', 0x6b5a4c);
  caja(8.35, 10.42, 7.66, 7.78, 4.65, 12.35, 'liso', 0x54463c);
  rejilla(4.9, 12.1, 7.05, 7.62, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.05, a1 - 0.05, y0, y1, 10.2, {vidrio: 0x59666c, marco: OSCURO, grosor: 0.05});
  });
  ventana('frente', 9.35, 10.05, 7.25, 7.6, 4.8, {vidrio: VID, marco: OSCURO, grosor: 0.05});

  // small dark roof vent beside the gablet
  caja(8.3, 8.75, 7.5, 8.3, 3.7, 4.15, 'metal', 0x4a4643);

  // downpipes
  caja(12.18, 12.28, 2.9, 5.46, 6.68, 6.78, 'metal', BLANCO);
  caja(12.18, 12.28, 2.9, 5.46, 14.25, 14.35, 'metal', BLANCO);
}
