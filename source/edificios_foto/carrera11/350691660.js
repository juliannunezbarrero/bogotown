export const medidas = { ancho: 15.0, fondo: 28.2, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9633f, BR2 = 0x9a5636, BRL = 0xb5683f, CON = 0xb3aca0, DARK = 0x2b2d2f;
  const GL = 0x4a5a62, MF = 0xc9c7c0, MD = 0x3a3a3a, AM = 0xd9a520;
  const X0 = 0.05, X1 = 14.95, ZF = 0.75, ZU = 25.6, ZB = 28.05;
  const PB = 3.7, H = 2.8, N = 5, YT = PB + H * N, YP = 18.6;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, PB, ZF, ZB, 'ladrillo', BR);
  caja(X0, X1, PB, YT, ZF, ZU, 'ladrillo', BR);
  techo(X0, X1, ZU, ZB, PB + 0.02, 'concreto', 0x8d8981);
  techo(X0 + 0.2, X1 - 0.2, ZF + 0.2, ZU - 0.2, YT + 0.02, 'concreto', 0x86827b);

  // Roof parapets and copings
  caja(X0, X1, YT, YP, 0.45, 0.95, 'ladrillo', BR);
  caja(X0, X1, YT, YP, ZU - 0.2, ZU, 'ladrillo', BR);
  caja(X0, X0 + 0.2, YT, YP, 0.95, ZU - 0.2, 'ladrillo', BRL);
  caja(X1 - 0.2, X1, YT, YP, 0.95, ZU - 0.2, 'ladrillo', BR);
  caja(X0, X1, YP, YP + 0.1, 0.4, 1.0, 'concreto', CON);
  caja(X0, X1, YP, YP + 0.1, ZU - 0.25, ZU, 'concreto', CON);
  caja(X0, X0 + 0.25, YP, YP + 0.1, 1.0, ZU - 0.25, 'concreto', CON);
  caja(X1 - 0.25, X1, YP, YP + 0.1, 1.0, ZU - 0.25, 'concreto', CON);

  // Rear terrace parapet
  caja(X0, X1, PB, PB + 1.0, ZB - 0.15, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.15, PB, PB + 1.0, ZU, ZB - 0.15, 'ladrillo', BR);
  caja(X1 - 0.15, X1, PB, PB + 1.0, ZU, ZB - 0.15, 'ladrillo', BR);

  // Stair and lift housing, tank, vents
  caja(5.4, 9.8, YT, 20.8, 11.0, 16.4, 'ladrillo', BR2);
  caja(5.25, 9.95, 20.8, 21.0, 10.85, 16.55, 'concreto', CON);
  ventana('frente', 6.0, 7.6, 19.0, 20.2, 11.0, {vidrio: GL, marco: MD, nx: 2});
  pano('izq', 13.0, 14.0, YT + 0.05, YT + 2.1, 5.38, 'metal', 0x6d7072);
  caja(10.8, 13.0, YT, YT + 1.6, 17.5, 19.7, 'concreto', 0x9d988e);
  for (let i = 0; i < 3; i++) {
    caja(2.6 + i * 1.2, 3.0 + i * 1.2, YT, YT + 1.0, 20.0, 20.4, 'metal', 0x9a9c9c);
  }

  // ---------- Main facade: brick piers and recessed window bays ----------
  const bays = [[3.2, 5.6, 2], [7.0, 9.4, 2], [10.9, 14.0, 3]];
  const piers = [[X0, 3.2], [5.6, 7.0], [9.4, 10.9], [14.0, X1]];
  for (const [a, b] of piers) {
    caja(a, b, PB, YT, 0.3, ZF, 'ladrillo', BR);
  }
  // Raised ribs giving the piers their vertical relief
  for (const [a, b] of [[2.3, 2.9], [5.95, 6.65], [9.8, 10.5]]) {
    caja(a, b, PB, YT, 0.12, 0.3, 'ladrillo', BRL);
  }
  for (const [a, b, nx] of bays) {
    for (let k = 0; k < N; k++) {
      const y = PB + k * H;
      caja(a, b, y, y + 0.7, 0.45, ZF, 'ladrillo', BR2);
      caja(a, b, y + 0.7, y + 0.78, 0.38, ZF, 'concreto', CON);
      caja(a, b, y + 2.55, y + H, 0.45, ZF, 'ladrillo', BR2);
      ventana('frente', a + 0.03, b - 0.03, y + 0.8, y + 2.53, ZF,
        {vidrio: k % 2 ? GL : 0x56646a, marco: MF, grosor: 0.06, nx: nx, ny: 1});
      // Lower fixed lights
      caja(a + 0.05, b - 0.05, y + 1.28, y + 1.33, ZF - 0.05, ZF, 'metal', MF);
    }
  }

  // ---------- Ground floor ----------
  caja(X0, X1, 3.42, PB, 0.25, ZF, 'concreto', CON);
  for (const [a, b] of [[X0, 0.35], [2.4, 2.8], [6.25, 6.85], [12.55, 12.9], [14.7, X1]]) {
    caja(a, b, 0, 3.42, 0.3, ZF, 'concreto', CON);
  }
  // Roller shutter
  pano('frente', 0.35, 2.4, 0, 3.0, ZF - 0.02, 'metal', 0x85888a);
  for (let i = 1; i < 12; i++) {
    caja(0.35, 2.4, i * 0.25, i * 0.25 + 0.03, ZF - 0.05, ZF, 'metal', 0x686b6e);
  }
  caja(0.35, 2.4, 3.0, 3.42, 0.5, ZF, 'concreto', CON);

  // Electrical shop
  caja(2.8, 6.25, 2.65, 3.42, 0.28, ZF, 'liso', AM);
  aviso('frente', 2.85, 6.2, 2.7, 3.37, 0.26, 'ELECTRICOS LA GRANDE', {fondo: AM, tinta: 0x2a2116});
  ventana('frente', 2.85, 4.9, 0.45, 2.6, ZF, {vidrio: 0x39464c, marco: MD, nx: 2});
  caja(2.8, 4.95, 0, 0.45, 0.6, ZF, 'liso', 0x8b3a2c);
  ventana('frente', 5.0, 6.2, 0.05, 2.6, ZF, {vidrio: 0x2c363b, marco: MD, nx: 2});
  aviso('frente', 3.05, 4.7, 2.0, 2.4, ZF - 0.08, 'ELECTRICOS', {fondo: 0xc22a22, tinta: 0xffffff});

  // Tabriz
  caja(6.85, 12.55, 2.6, 3.42, 0.24, ZF, 'liso', 0xc79a1e);
  aviso('frente', 6.9, 12.5, 2.65, 3.37, 0.22, 'TABRIZ', {fondo: 0xc79a1e, tinta: 0x201a10});
  caja(6.85, 8.3, 0, 0.4, 0.6, ZF, 'liso', AM);
  ventana('frente', 6.9, 8.3, 0.4, 2.55, ZF, {vidrio: 0x46545a, marco: AM, nx: 1, ny: 2});
  ventana('frente', 8.35, 9.6, 0.05, 2.55, ZF, {vidrio: 0x2c363b, marco: AM, nx: 2});
  caja(9.65, 12.55, 0, 0.4, 0.6, ZF, 'liso', AM);
  ventana('frente', 9.65, 12.5, 0.4, 2.55, ZF, {vidrio: 0x46545a, marco: AM, nx: 3});

  // Bakery
  caja(12.9, 14.7, 2.6, 3.3, 0.22, ZF, 'liso', 0xc4261d);
  aviso('frente', 12.92, 14.68, 2.65, 3.25, 0.2, 'PAN DE BONUT', {fondo: 0xc4261d, tinta: 0xffffff});
  ventana('frente', 12.95, 13.8, 0.05, 2.55, ZF, {vidrio: 0x2c363b, marco: MF});
  ventana('frente', 13.85, 14.65, 0.05, 2.55, ZF, {vidrio: 0x46545a, marco: 0xc4261d, ny: 2});

  // ---------- Left side: one column of horizontal windows ----------
  for (let k = 0; k < N; k++) {
    const y = PB + k * H;
    ventana('izq', 14.0, 20.6, y + 0.95, y + 2.3, X0, {vidrio: 0x3f4c52, marco: MD, grosor: 0.06, saliente: 0.04, nx: 5});
    pano('izq', 14.0, 20.6, y + 0.83, y + 0.93, X0 - 0.02, 'concreto', CON);
  }
  pano('izq', 0.9, 27.9, 0, 0.45, X0 - 0.02, 'concreto', 0x9c958a);
  ventana('izq', 3.0, 6.2, 0.5, 2.8, X0, {vidrio: 0x2c363b, marco: MD, saliente: 0.04, nx: 3});

  // ---------- Right side: mostly blank party wall with small service windows ----------
  rejilla(9.0, 19.0, PB, YT, 2, N, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('der', c - 0.8, c + 0.8, y0 + 1.05, y0 + 2.3, X1, {vidrio: GL, marco: MD, saliente: 0.04, nx: 2});
  });

  // ---------- Rear facade ----------
  rejilla(0.6, 14.4, PB, YT, 4, N, (a0, a1, y0, y1, i, j) => {
    const door = j === 0 && i === 1;
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + (door ? 0.08 : 0.85), y0 + 2.4, ZU,
      {vidrio: GL, marco: MF, nx: 2});
    if (!door) caja(a0 + 0.5, a1 - 0.5, y0 + 0.75, y0 + 0.83, ZU, ZU + 0.1, 'concreto', CON);
  });
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 1.8 + i * 4.3, 3.8 + i * 4.3, 1.4, 2.7, ZB, {vidrio: GL, marco: MD, nx: 2});
  }
}
