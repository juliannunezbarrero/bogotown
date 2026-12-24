export const medidas = { ancho: 10.2, fondo: 22.5, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e4df, BL2 = 0xd6d4ce, JUNTA = 0xc3c1bb, PIEDRA = 0xc8ae80;
  const NEGRO = 0x24272a, PORTON = 0x3b3f42, VID = 0x3c4851;
  const X0 = 0.1, X1 = 10.18;
  const ZU = 0.2;   // upper floor wall
  const ZF = 0.12;  // parapet fascia
  const ZG = 0.75;  // recessed ground floor
  const ZB = 15.9;  // back of main volume
  const ZC = 1.2;   // core behind the ground floor recesses

  // ---------- massing ----------
  caja(X0, X1, 0, 3.0, ZC, ZB, 'liso', BL2);
  caja(X0, X1, 3.0, 6.2, ZU, ZB, 'liso', BL);
  cuad([X0, 3.0, ZU], [X1, 3.0, ZU], [X1, 3.0, ZC], [X0, 3.0, ZC], 'liso', BL2);
  // parapet
  caja(X0, X1, 5.95, 6.6, ZF, 0.42, 'liso', 0xdddbd6);
  cuad([X0, 5.95, ZF], [X1, 5.95, ZF], [X1, 5.95, ZU], [X0, 5.95, ZU], 'liso', JUNTA);
  caja(X0, X0 + 0.18, 6.2, 6.6, 0.42, ZB, 'liso', BL2);
  caja(X1 - 0.18, X1, 6.2, 6.6, 0.42, ZB, 'liso', BL2);
  caja(X0 + 0.18, X1 - 0.18, 6.2, 6.6, ZB - 0.18, ZB, 'liso', BL2);
  techo(X0 + 0.18, X1 - 0.18, 0.42, ZB - 0.18, 6.22, 'concreto', 0x8f8d88);
  // weathered cap and fascia joints
  pano('frente', X0, X1, 6.54, 6.6, ZF - 0.01, 'liso', 0xaaa8a2);
  for (const x of [2.2, 4.4, 6.55, 9.1]) pano('frente', x, x + 0.02, 5.95, 6.54, ZF - 0.01, 'liso', JUNTA);

  // ---------- upper floor front ----------
  const altas = [[0.38, 3.82, [1.5, 2.65]], [4.25, 6.35, [5.55]], [6.74, 9.76, [7.75, 8.75]]];
  for (const [a, b, js] of altas) {
    ventana('frente', a, b, 4.2, 5.8, ZU, {vidrio: VID, marco: 0xf0eeea, grosor: 0.08, saliente: 0.08});
    for (const j of js) caja(j, j + 0.02, 4.28, 5.72, ZU - 0.035, ZU + 0.01, 'metal', NEGRO);
    caja(a - 0.05, b + 0.05, 4.13, 4.2, ZU - 0.1, ZU, 'liso', 0xf0eeea);
  }
  // cladding panel joints
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * 1.02;
    if (x > 3.5 && x < 6.95) continue;
    pano('frente', x, x + 0.015, 3.02, 4.12, ZU - 0.01, 'liso', JUNTA);
  }
  pano('frente', X0, X1, 3.0, 3.05, ZU - 0.012, 'liso', 0xbab8b2);

  // ---------- logo and lettering ----------
  aviso('frente', 4.42, 6.95, 3.42, 3.95, ZU - 0.02, 'Geometrics', {fondo: BL, tinta: 0x202225});
  caja(3.66, 4.26, 3.3, 3.95, ZU - 0.05, ZU, 'liso', 0xb9b7b8);
  const q = (p, c) => cuad(...p.map(v => [v[0], v[1], ZU - 0.06]), 'liso', c);
  q([[3.58, 4.02], [4.38, 4.02], [4.14, 3.8], [3.84, 3.8]], 0x4f86b8);
  q([[3.58, 4.02], [3.84, 3.8], [3.84, 3.5], [3.56, 3.24]], 0xc04a80);
  q([[3.56, 3.24], [3.84, 3.5], [4.02, 3.5], [3.95, 3.24]], 0xd96f79);
  q([[3.95, 3.24], [4.02, 3.5], [4.12, 3.5], [4.3, 3.24]], 0xc9b45c);
  q([[4.3, 3.24], [4.12, 3.5], [4.12, 3.66], [4.3, 3.72]], 0x5fa39b);
  q([[4.3, 3.72], [4.12, 3.66], [3.98, 3.66], [3.98, 3.72]], 0x7fbdb0);

  // ---------- ground floor stone ----------
  const piedra = (a, b, y0, y1) => {
    caja(a, b, y0, y1, ZG, ZC, 'concreto', PIEDRA);
    const tonos = [0xd4bd90, 0xbf9f6c, 0xcdb68c, 0xb99a70, 0xd9c69e];
    const ny = Math.max(1, Math.round((y1 - y0) / 0.3));
    const nx = Math.max(1, Math.round((b - a) / 0.42));
    rejilla(a, b, y0, y1, nx, ny, (c0, c1, d0, d1, i, j) => {
      pano('frente', c0 + 0.008, c1 - 0.008, d0 + 0.008, d1 - 0.008, ZG - 0.008, 'concreto', tonos[(i * 3 + j * 2 + i * j) % 5]);
    });
  };
  piedra(X0, 0.75, 0, 3.0);
  piedra(0.75, 4.2, 0.12, 0.9);
  caja(0.75, 4.2, 0, 0.12, ZG - 0.03, ZC, 'concreto', 0x6d5548);
  piedra(4.2, 4.7, 0, 3.0);
  piedra(6.2, 6.6, 0, 3.0);
  piedra(9.9, X1, 0, 3.0);

  // large shop window
  caja(0.75, 4.2, 0.9, 3.0, ZG + 0.1, ZC, 'liso', 0x55585a);
  ventana('frente', 0.75, 4.2, 0.9, 3.0, ZG + 0.1, {vidrio: 0x4a565c, marco: 0x8b8d8c, grosor: 0.05, saliente: 0.06});
  caja(2.45, 2.47, 0.95, 2.95, ZG + 0.06, ZG + 0.11, 'metal', NEGRO);

  // ---------- entrance with metal grille ----------
  caja(4.05, 6.6, 0, 0.1, 0.5, ZG, 'concreto', 0x6b4a3f);
  caja(4.7, 6.2, 0, 0.18, 0.6, ZC, 'concreto', 0x8a6a5b);
  pano('frente', 4.7, 6.2, 0.18, 3.0, ZC - 0.02, 'vidrio', 0x2e363b);
  const gz0 = 1.08, gz1 = 1.2;
  for (const x of [4.7, 5.76, 6.14]) caja(x, x + 0.06, 0.18, 3.0, gz0 - 0.03, gz1, 'metal', NEGRO);
  for (const y of [0.18, 2.62, 2.93]) caja(4.7, 6.2, y, y + 0.06, gz0 - 0.02, gz1, 'metal', NEGRO);
  for (let i = 1; i < 6; i++) {
    const x = 4.76 + i * 0.167;
    caja(x - 0.012, x + 0.012, 0.24, 2.93, gz0, gz1, 'metal', NEGRO);
  }
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 5; k++) {
      const y = 0.5 + k * 0.46 + (i % 2) * 0.22;
      if (y < 2.6) caja(4.76 + i * 0.167, 4.76 + (i + 1) * 0.167, y, y + 0.025, gz0, gz1, 'metal', NEGRO);
    }
  }
  caja(5.94, 5.965, 0.24, 2.93, gz0, gz1, 'metal', NEGRO);
  for (let k = 1; k < 8; k++) caja(5.82, 6.14, 0.18 + k * 0.31, 0.21 + k * 0.31, gz0, gz1, 'metal', NEGRO);
  caja(5.6, 5.74, 1.2, 1.42, gz0 - 0.02, gz1, 'metal', 0x303438);

  // small plaques on the stone piers
  caja(6.25, 6.55, 2.78, 2.94, ZG - 0.03, ZG, 'liso', 0x3a3431);
  caja(6.27, 6.53, 2.3, 2.6, ZG - 0.07, ZG, 'concreto', 0x85705a);
  caja(6.24, 6.56, 2.02, 2.18, ZG - 0.02, ZG, 'liso', 0xeeeae6);
  pano('frente', 6.26, 6.54, 2.12, 2.16, ZG - 0.025, 'liso', 0xc0392f);
  caja(4.25, 4.52, 1.85, 2.08, ZG - 0.02, ZG, 'liso', 0xe6e6ee);
  caja(4.27, 4.5, 2.12, 2.28, ZG - 0.02, ZG, 'liso', 0xd9dbe8);
  caja(4.2, 4.38, 0.85, 1.3, ZG - 0.08, ZG, 'concreto', 0x8a6a48);
  caja(9.94, 10.14, 2.25, 2.52, ZG - 0.06, ZG, 'concreto', 0x7d6a54);

  // ---------- garage door ----------
  const zp = 0.98;
  caja(6.6, 9.9, 0, 2.68, zp, ZC, 'metal', 0x2b2e31);
  ventana('frente', 6.6, 9.9, 2.68, 3.0, ZC - 0.05, {vidrio: 0x2f3b35, marco: NEGRO, grosor: 0.04, saliente: 0.05, nx: 4});
  caja(6.6, 9.9, 2.66, 2.72, zp - 0.03, ZC, 'metal', NEGRO);
  const filas = [0.06, 0.52, 0.96, 1.38, 1.8, 2.64];
  for (let h = 0; h < 2; h++) {
    const a = 6.64 + h * 1.62;
    for (let c = 0; c < 2; c++) {
      for (let f = 0; f < 5; f++) {
        caja(a + c * 0.8 + 0.015, a + c * 0.8 + 0.785, filas[f] + 0.015, filas[f + 1] - 0.015, zp - 0.025, zp, 'metal', PORTON);
      }
    }
  }
  caja(8.235, 8.265, 0.03, 2.66, zp - 0.04, zp, 'metal', NEGRO);
  // round alarm sticker
  const sx = 9.56, sy = 2.42, sr = 0.13;
  for (let i = 0; i < 4; i++) {
    const p = k => [sx + sr * Math.cos(k * Math.PI / 4), sy + sr * Math.sin(k * Math.PI / 4), zp - 0.032];
    cuad([sx, sy, zp - 0.032], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), 'liso', 0xd8d49a);
  }

  // ---------- rear wing ----------
  caja(7.2, X1, 0, 3.1, ZB, 22.4, 'liso', BL2);
  techo(7.2, X1, ZB, 22.4, 3.12, 'concreto', 0x8f8d88);
  caja(7.2, 7.35, 3.1, 3.35, ZB, 22.4, 'liso', BL2);
  caja(X1 - 0.15, X1, 3.1, 3.35, ZB, 22.4, 'liso', BL2);
  caja(7.35, X1 - 0.15, 3.1, 3.35, 22.25, 22.4, 'liso', BL2);
  ventana('izq', 16.7, 18.7, 1.0, 2.4, 7.2, {vidrio: VID, marco: 0xf0eeea, nx: 2});
  ventana('izq', 19.6, 21.6, 1.0, 2.4, 7.2, {vidrio: VID, marco: 0xf0eeea, nx: 2});
  ventana('fondo', 7.9, 9.5, 1.0, 2.4, 22.4, {vidrio: VID, marco: 0xf0eeea, nx: 2});

  // ---------- back facade ----------
  for (const [a, b] of [[0.7, 3.2], [4.0, 6.5], [7.5, 9.7]]) {
    ventana('fondo', a, b, 4.1, 5.6, ZB, {vidrio: VID, marco: 0xf0eeea, nx: 3});
  }
  ventana('fondo', 0.7, 3.2, 1.0, 2.5, ZB, {vidrio: VID, marco: 0xf0eeea, nx: 3});
  ventana('fondo', 4.3, 6.2, 0.05, 2.5, ZB, {vidrio: VID, marco: 0x4a4d50, nx: 2});
  pano('fondo', X0, 7.2, 2.98, 3.06, ZB + 0.01, 'liso', JUNTA);

  // ---------- roof details ----------
  caja(3.6, 5.6, 6.2, 6.5, 7, 9.4, 'liso', BL2);
  techo(3.7, 5.5, 7.1, 9.3, 6.52, 'vidrio', 0x7c98a4);
  caja(7.8, 8.8, 6.2, 6.85, 11, 12, 'metal', 0x9a9c9c);

  // satellite dish
  caja(6.78, 6.84, 6.2, 7.32, 0.62, 0.68, 'metal', 0x4a4c4e);
  const cx = 6.75, cy = 6.96, cz = 0.62, r = 0.31;
  const d = k => {
    const t = k * Math.PI / 6;
    const u = Math.cos(t) * r, v = Math.sin(t) * r;
    return [cx + u, cy + v * 0.42, cz + v * 0.9];
  };
  for (let i = 0; i < 6; i++) cuad([cx, cy, cz], d(i * 2), d(i * 2 + 1), d(i * 2 + 2), 'liso', 0xd5d5d2);
}
