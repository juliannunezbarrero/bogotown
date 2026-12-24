export const medidas = { ancho: 11.5, fondo: 9.0, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d5c8, CREMA = 0xc9c3b2, ZOCALO = 0x8b8577, MADERA = 0x6b5d4c;
  const OSCURO = 0x2e2a26, VIDRIO = 0x27302f, MARCO = 0x4b4f4a;
  const ZF = 1.2, ZB = 8.0, XI = 1.3, XD = 10.7;
  const ZE = 0.35, YE = 2.35, ZR = 4.2, YR = 3.25, ZT = 8.85, YT = 2.2;
  const yTecho = z => z <= ZR ? YE + (YR - YE) * (z - ZE) / (ZR - ZE)
                              : YR + (YT - YR) * (z - ZR) / (ZT - ZR);

  // floor slab and main volume
  caja(0.1, 11.4, 0, 0.08, 0.05, 8.9, 'concreto', 0x8d8777);
  caja(XI, XD, 0, 2.36, ZF, ZB, 'liso', BLANCO);
  caja(XI - 0.03, XD + 0.03, 0.05, 0.4, ZF - 0.03, ZB + 0.03, 'concreto', ZOCALO);

  // wall tops and gables up to the roof
  const yf = yTecho(ZF) - 0.04, yb = yTecho(ZB) - 0.04;
  pano('frente', XI, XD, 2.34, yf, ZF, 'liso', CREMA);
  pano('fondo', XI, XD, 2.34, yb, ZB, 'liso', CREMA);
  for (const x of [XI, XD]) {
    cuad([x, 2.34, ZF], [x, 2.34, ZR], [x, YR - 0.04, ZR], [x, yf, ZF], 'liso', CREMA);
    cuad([x, 2.34, ZR], [x, 2.34, ZB], [x, yb, ZB], [x, YR - 0.04, ZR], 'liso', CREMA);
  }

  // corrugated fibre-cement roof
  const X0 = 0.2, X1 = 11.3, n = 46, paso = (X1 - X0) / n;
  const tonos = [0xb3ada0, 0xa8a295, 0xbab4a6, 0xa19a8b, 0xafa89a];
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, m = a + paso / 2, b = a + paso;
    const c = tonos[(i * 3 + (i >> 2)) % 5];
    const d = 0x7f796d;
    const h = 0.055;
    cuad([a, YE, ZE], [m, YE + h, ZE], [m, YR + h, ZR], [a, YR, ZR], 'concreto', c);
    cuad([m, YE + h, ZE], [b, YE, ZE], [b, YR, ZR], [m, YR + h, ZR], 'concreto', d);
    cuad([a, YR, ZR], [m, YR + h, ZR], [m, YT + h, ZT], [a, YT, ZT], 'concreto', c);
    cuad([m, YR + h, ZR], [b, YR, ZR], [b, YT, ZT], [m, YT + h, ZT], 'concreto', d);
  }
  // dark underside, ridge cap and edge boards
  cuad([X0, YE - 0.03, ZE], [X1, YE - 0.03, ZE], [X1, YR - 0.03, ZR], [X0, YR - 0.03, ZR], 'liso', 0x55503f);
  cuad([X0, YR - 0.03, ZR], [X1, YR - 0.03, ZR], [X1, YT - 0.03, ZT], [X0, YT - 0.03, ZT], 'liso', 0x55503f);
  caja(X0, X1, YR - 0.02, YR + 0.08, ZR - 0.13, ZR + 0.13, 'concreto', 0x9a9486);
  caja(X0, X1, YE - 0.12, YE - 0.01, ZE + 0.03, ZE + 0.09, 'liso', 0x4d4337);
  caja(X0, X1, YT - 0.12, YT - 0.01, ZT - 0.09, ZT - 0.03, 'liso', 0x4d4337);
  for (const x of [X0, X1]) {
    cuad([x, YE - 0.14, ZE], [x, YE + 0.02, ZE], [x, YR + 0.02, ZR], [x, YR - 0.14, ZR], 'liso', 0x3f372e);
    cuad([x, YR - 0.14, ZR], [x, YR + 0.02, ZR], [x, YT + 0.02, ZT], [x, YT - 0.14, ZT], 'liso', 0x3f372e);
  }
  // rusty and light replacement sheets
  const parche = (a, b, z0, z1, c) =>
    inclinado(a, b, yTecho(z0) + 0.065, z0, yTecho(z1) + 0.065, z1, 'concreto', c);
  parche(3.7, 4.7, 2.4, 4.0, 0xc4b795);
  parche(6.9, 7.6, 0.6, 2.2, 0x8f8372);
  parche(9.2, 9.9, 1.8, 3.9, 0x978c7b);

  // rafter ends under the front eave
  for (let i = 0; i < 12; i++) {
    const x = 0.45 + i * 0.95;
    caja(x, x + 0.07, YE - 0.13, YE - 0.01, ZE + 0.05, ZF + 0.02, 'liso', 0x54483a);
  }

  // main facade: window, white wall, door, window
  ventana('frente', 1.95, 3.55, 0.95, 2.1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 5, ny: 2});
  caja(1.88, 3.62, 0.86, 0.94, ZF - 0.12, ZF + 0.02, 'concreto', 0xa8a294);
  ventana('frente', 8.2, 9.85, 0.95, 2.1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 5, ny: 2});
  caja(8.13, 9.92, 0.86, 0.94, ZF - 0.12, ZF + 0.02, 'concreto', 0xa8a294);
  caja(6.55, 7.5, 0.08, 2.15, ZF - 0.05, ZF + 0.02, 'liso', 0x5a5448);
  caja(6.63, 7.42, 0.08, 2.08, ZF - 0.07, ZF, 'metal', 0x33372f);
  ventana('frente', 6.75, 7.3, 1.3, 1.95, ZF - 0.07, {vidrio: VIDRIO, marco: 0x3c4039, grosor: 0.04, saliente: 0.03, nx: 2});
  caja(6.4, 7.65, 0.05, 0.16, 0.7, ZF, 'concreto', 0x9b9586);
  pano('frente', 3.75, 5.1, 0.4, 2.3, ZF - 0.01, 'liso', 0xcfc7b3);

  // left side: dark open lean-to with timber posts
  for (const z of [0.5, 3.0, 5.6, 8.4]) {
    caja(0.32, 0.44, 0, yTecho(z) - 0.02, z, z + 0.12, 'liso', MADERA);
  }
  caja(0.34, 0.42, 2.05, 2.15, 0.5, 8.5, 'liso', MADERA);
  caja(0.36, XI, 0.05, 2.36, 5.65, 5.75, 'liso', OSCURO);
  pano('izq', ZF, 5.65, 0.4, 2.34, XI - 0.02, 'liso', 0x8f8878);
  caja(XI - 0.06, XI, 0.08, 2.05, 3.5, 4.35, 'liso', 0x4b4033);
  ventana('izq', 1.7, 2.8, 1.0, 2.0, XI - 0.02, {vidrio: VIDRIO, marco: MARCO, nx: 3});

  // right side: white front portion, timber shed cladding toward the back
  ventana('der', 2.2, 3.4, 1.0, 2.0, XD, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
  for (let i = 0; i < 16; i++) {
    const z = 4.7 + i * 0.205;
    caja(XD - 0.02, XD + 0.05, 0.06, 2.3, z, z + 0.18, 'liso', [0x51463a, 0x65584a, 0x40372e][(i * 2 + (i >> 1)) % 3]);
  }
  for (const z of [0.5, 2.8, 5.0, 7.0, 8.5]) {
    caja(11.05, 11.17, 0, yTecho(z) - 0.02, z, z + 0.12, 'liso', MADERA);
  }
  caja(11.07, 11.15, 2.02, 2.12, 0.5, 8.6, 'liso', MADERA);

  // back
  ventana('fondo', 2.4, 3.7, 1.0, 2.0, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  ventana('fondo', 7.9, 9.2, 1.0, 2.0, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  caja(5.4, 6.3, 0.08, 2.1, ZB - 0.02, ZB + 0.05, 'liso', 0x4b4033);

  // weathered picket fence, open in front of the door
  const cerca = (a, b) => {
    const k = Math.floor((b - a) / 0.19);
    for (let i = 0; i < k; i++) {
      const x = a + i * 0.19;
      caja(x, x + 0.11, 0, 0.92 + ((i * 7) % 5) * 0.05, 0.1, 0.14, 'liso', [0x756a5b, 0x8a7e6d, 0x5f5446, 0x7e705d][(i * 5 + (i >> 2)) % 4]);
    }
    caja(a, b, 0.3, 0.38, 0.14, 0.19, 'liso', 0x5b5043);
    caja(a, b, 0.76, 0.84, 0.14, 0.19, 'liso', 0x5b5043);
    for (const x of [a, (a + b) / 2, b - 0.1]) caja(x, x + 0.1, 0, 1.2, 0.14, 0.25, 'liso', 0x51473b);
  };
  cerca(0.2, 6.45);
  cerca(7.6, 11.3);

  // black water tank behind the ridge
  const cx = 4.1, cz = 5.1, yb0 = 2.95, yt0 = 3.72, L = 10;
  caja(cx - 0.55, cx + 0.55, 2.8, 3.12, cz - 0.4, cz + 0.4, 'liso', 0x4d4439);
  for (let i = 0; i < L; i++) {
    const a = i * 2 * Math.PI / L, b = (i + 1) * 2 * Math.PI / L;
    const p = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(p(0.52, a, yb0), p(0.52, b, yb0), p(0.58, b, yt0), p(0.58, a, yt0), 'liso', 0x24282b);
    cuad(p(0.58, a, yt0), p(0.58, b, yt0), p(0.2, b, 3.86), p(0.2, a, 3.86), 'liso', 0x30363a);
  }
  caja(cx - 0.2, cx + 0.2, 3.7, 3.9, cz - 0.2, cz + 0.2, 'liso', 0x24282b);

  // satellite dish on the ridge
  const dx = 2.85, dy = 3.64, dz = 4.1;
  caja(dx - 0.03, dx + 0.03, 3.15, 3.7, dz, dz + 0.06, 'metal', 0x77797a);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const p = (r, t, f) => [dx + r * Math.cos(t), dy + r * 0.92 * Math.sin(t), dz - f + r * 0.35 * Math.sin(t)];
    cuad(p(0.02, a, 0), p(0.02, b, 0), p(0.32, b, 0.07), p(0.32, a, 0.07), 'metal', 0x8e9192);
  }
  cuad([dx - 0.015, dy - 0.27, dz - 0.16], [dx + 0.015, dy - 0.27, dz - 0.16], [dx + 0.015, dy, dz - 0.36], [dx - 0.015, dy, dz - 0.36], 'metal', 0x66696a);
}
