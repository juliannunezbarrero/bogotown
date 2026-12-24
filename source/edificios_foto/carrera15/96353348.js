export const medidas = { ancho: 14.9, fondo: 25.6, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.9, D = 25.6;
  const BLANCO = 0xe2e3e6, BLANCO2 = 0xd3d5d9, GRIS = 0x8b8e92, NEGRO = 0x1d1e21;
  const ALU = 0xa9adb1, VID = 0x3b474d, VOSC = 0x20262a;
  const AZUL = 0x1b2468, ROJO = 0xd8405a, VERDE = 0x1f9a6c;

  // ---------- Main volumes ----------
  caja(0, W, 0, 6.25, 1.5, D, 'liso', BLANCO);
  caja(0, W, 4.85, 6.8, 0, 1.5, 'liso', BLANCO);
  // piers
  caja(0, 0.45, 0, 4.85, 0, 1.5, 'liso', BLANCO);
  caja(4.7, 5.05, 0, 4.85, 0, 1.5, 'liso', BLANCO);
  caja(9.3, 9.7, 0, 4.85, 0, 1.5, 'liso', BLANCO);
  caja(14.6, W, 0, 4.85, 0, 1.5, 'liso', BLANCO);
  // parapets
  caja(0, 0.2, 6.25, 6.8, 1.5, D, 'liso', BLANCO);
  caja(W - 0.2, W, 6.25, 6.8, 1.5, D, 'liso', BLANCO);
  caja(0.2, W - 0.2, 6.25, 6.8, D - 0.2, D, 'liso', BLANCO);
  // copings
  caja(0, W, 6.8, 6.9, 0, 0.3, 'liso', GRIS);
  caja(0, 0.24, 6.8, 6.86, 0.3, D, 'liso', GRIS);
  caja(W - 0.24, W, 6.8, 6.86, 0.3, D, 'liso', GRIS);
  caja(0.24, W - 0.24, 6.8, 6.86, D - 0.24, D, 'liso', GRIS);
  // fine joints above the piers
  pano('frente', 4.86, 4.89, 4.85, 6.8, -0.01, 'liso', 0xb9bcc1);
  pano('frente', 9.48, 9.51, 4.85, 6.8, -0.01, 'liso', 0xb9bcc1);

  // ---------- KOA unit ----------
  caja(0.45, 4.7, 0, 4.85, 0.4, 1.5, 'liso', BLANCO2);
  caja(0.45, 4.7, 0, 0.28, 0.15, 0.4, 'concreto', 0x9b9c9b);
  ventana('frente', 0.5, 3.5, 0.28, 3.72, 0.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('frente', 3.5, 4.65, 0.28, 3.72, 0.38, {vidrio: VID, marco: ALU, nx: 1, ny: 1});
  pano('frente', 3.6, 4.55, 2.72, 2.8, 0.31, 'metal', ALU);
  pano('frente', 4.32, 4.37, 1.1, 1.9, 0.3, 'metal', 0xd5d8da);
  // frosted vinyl band with logo rhythm
  pano('frente', 0.6, 3.42, 1.0, 1.75, 0.31, 'liso', 0x87968f);
  for (let i = 0; i < 4; i++) {
    const x = 0.95 + i * 0.7;
    cuad([x - 0.25, 1.375, 0.3], [x, 1.1, 0.3], [x + 0.25, 1.375, 0.3], [x, 1.65, 0.3], 'liso', 0xc3d0ca);
    cuad([x - 0.11, 1.375, 0.29], [x, 1.25, 0.29], [x + 0.11, 1.375, 0.29], [x, 1.5, 0.29], 'liso', 0x6d8579);
  }
  // blue sign
  caja(0.42, 4.72, 3.72, 4.87, -0.12, 0.4, 'liso', AZUL);
  aviso('frente', 2.25, 3.75, 3.92, 4.72, -0.14, 'koa', {fondo: AZUL, tinta: 0xffffff});
  const cx = 1.85, cy = 4.32;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
    const q = (r, t) => [cx + r * c - t * s, cy + r * s + t * c, -0.14];
    cuad(q(0.21, -0.04), q(0.39, -0.075), q(0.39, 0.075), q(0.21, 0.04), 'liso', VERDE);
  }
  pano('frente', cx - 0.1, cx - 0.05, cy - 0.12, cy + 0.12, -0.14, 'liso', VERDE);
  cuad([cx - 0.05, cy, -0.14], [cx + 0.06, cy + 0.12, -0.14], [cx + 0.12, cy + 0.12, -0.14], [cx + 0.01, cy, -0.14], 'liso', VERDE);
  cuad([cx - 0.05, cy, -0.14], [cx + 0.01, cy, -0.14], [cx + 0.12, cy - 0.12, -0.14], [cx + 0.06, cy - 0.12, -0.14], 'liso', VERDE);
  aviso('frente', 3.45, 4.65, 3.76, 3.89, -0.14, 'Compañía de financiamiento', {fondo: AZUL, tinta: 0xc9cee6});
  // small blue blade sign on the pier
  caja(4.72, 5.0, 3.0, 3.5, -0.45, 0, 'liso', AZUL);

  // ---------- ON VACATION unit ----------
  caja(5.05, 9.3, 0, 4.85, 0.4, 1.5, 'liso', BLANCO2);
  caja(5.05, 9.3, 0, 0.2, 0.15, 0.4, 'concreto', 0x9b9c9b);
  ventana('frente', 5.1, 6.35, 0.2, 3.3, 0.38, {vidrio: VID, marco: ALU, nx: 1, ny: 1});
  ventana('frente', 6.35, 9.25, 0.2, 3.3, 0.38, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  pano('frente', 6.15, 6.2, 1.1, 1.9, 0.3, 'metal', 0xd5d8da);
  // red poster behind the glass
  aviso('frente', 6.5, 7.7, 1.1, 2.9, 0.31, 'ON vacation', {fondo: 0xa82f40, tinta: 0xe9c9cc});
  // rolled shutter
  caja(5.05, 9.3, 3.3, 3.75, 0.2, 0.4, 'metal', 0x7d8c85);
  for (let i = 0; i < 4; i++) {
    pano('frente', 5.05, 9.3, 3.34 + i * 0.1, 3.37 + i * 0.1, 0.19, 'liso', 0x4f5d57);
  }
  // red sign
  caja(5.05, 9.32, 3.75, 4.74, -0.12, 0.4, 'liso', ROJO);
  pano('frente', 5.05, 9.3, 4.74, 4.85, 0.39, 'liso', 0x9a9da1);
  aviso('frente', 6.3, 8.3, 3.8, 4.24, -0.14, 'vacation', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.2, 8.1, 4.24, 4.66, -0.14, 'ON', {fondo: ROJO, tinta: 0xffffff});
  const sx = 6.88, sy = 4.36;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
    const q = (r, t) => [sx + r * c - t * s, sy + r * s + t * c, -0.14];
    cuad(q(0.15, -0.025), q(0.26, -0.025), q(0.26, 0.025), q(0.15, 0.025), 'liso', 0xffffff);
  }
  cuad([sx - 0.11, sy, -0.14], [sx, sy - 0.11, -0.14], [sx + 0.11, sy, -0.14], [sx, sy + 0.11, -0.14], 'liso', 0xffffff);

  // ---------- MIS CARNES unit ----------
  caja(9.7, 14.6, 3.6, 4.05, 0.05, 1.5, 'liso', BLANCO);
  caja(9.7, 14.6, 4.05, 4.85, 0.4, 1.5, 'liso', NEGRO);
  ventana('frente', 9.72, 14.58, 4.05, 4.83, 0.38, {vidrio: VOSC, marco: 0x55595d, nx: 3, ny: 1});
  // glazed side panels
  caja(9.7, 10.95, 0, 3.6, 0.4, 1.5, 'liso', 0x3a3c3f);
  caja(13.4, 14.6, 0, 3.6, 0.4, 1.5, 'liso', 0x3a3c3f);
  ventana('frente', 9.72, 10.93, 0.1, 3.58, 0.38, {vidrio: VID, marco: ALU, nx: 1, ny: 1});
  ventana('frente', 13.42, 14.58, 0.1, 3.58, 0.38, {vidrio: VID, marco: ALU, nx: 1, ny: 1});
  caja(10.9, 11.05, 0, 3.6, 0.25, 0.5, 'metal', ALU);
  caja(13.32, 13.47, 0, 3.6, 0.25, 0.5, 'metal', ALU);
  // recessed open entrance
  caja(10.95, 13.4, 0, 0.1, 0.2, 1.5, 'concreto', 0x77736e);
  pano('frente', 10.95, 13.4, 0.1, 3.6, 1.48, 'liso', 0x241b1a);
  ventana('frente', 11.05, 13.3, 0.1, 3.45, 1.46, {vidrio: 0x2a1c1b, marco: 0x2b2524, nx: 2, ny: 1});
  pano('frente', 12.4, 13.2, 0.3, 1.1, 1.37, 'liso', 0x9c2f2b);
  pano('frente', 11.15, 11.9, 1.5, 2.9, 1.37, 'liso', 0x6d2420);
  // sign on the white wall
  aviso('frente', 11.25, 12.3, 6.12, 6.62, -0.03, "m's", {fondo: BLANCO, tinta: 0x7b1c2b});
  aviso('frente', 10.55, 13.6, 5.48, 6.14, -0.04, 'Carnes', {fondo: BLANCO, tinta: 0x2b171d});
  aviso('frente', 10.8, 12.25, 5.02, 5.47, -0.03, 'Parrilla', {fondo: BLANCO, tinta: 0xe0a01c});
  aviso('frente', 12.27, 12.95, 5.12, 5.36, -0.03, 'BAR', {fondo: BLANCO, tinta: 0x3a3436});
  pano('frente', 13.0, 13.42, 5.27, 5.36, -0.03, 'liso', 0xf0bd22);
  pano('frente', 13.0, 13.42, 5.21, 5.27, -0.03, 'liso', 0x27408f);
  pano('frente', 13.0, 13.42, 5.15, 5.21, -0.03, 'liso', 0xc22a33);

  // black downpipe at the right end
  caja(14.35, 14.82, 4.62, 4.74, -0.13, 0, 'metal', NEGRO);
  caja(14.7, 14.82, 0, 4.62, -0.13, 0, 'metal', NEGRO);

  // small floodlights near the parapet
  for (const x of [0.6, 3.0, 5.7, 9.6, 14.3]) {
    caja(x - 0.03, x + 0.03, 6.5, 6.55, -0.3, 0, 'metal', NEGRO);
    caja(x - 0.11, x + 0.11, 6.42, 6.58, -0.42, -0.28, 'metal', NEGRO);
  }

  // ---------- Roof ----------
  techo(0.2, W - 0.2, 1.5, D - 0.2, 6.27, 'concreto', 0x8f908e);
  for (const z of [6, 12, 18]) {
    for (const x of [2.5, 7.1, 11.7]) {
      caja(x - 0.75, x + 0.75, 6.25, 6.5, z - 1, z + 1, 'metal', 0xb4b7b9);
      techo(x - 0.65, x + 0.65, z - 0.9, z + 0.9, 6.52, 'vidrio', 0x71858f);
    }
  }
  caja(12.3, 13.5, 6.25, 6.78, 21.5, 23, 'metal', 0x9da1a4);
  caja(9.5, 10.2, 6.25, 6.75, 21.8, 22.5, 'metal', 0x85898c);

  // ---------- Party walls (blank, thin joints) ----------
  for (const z of [5.1, 10.2, 15.3, 20.4]) {
    pano('izq', z, z + 0.04, 0, 6.25, 0, 'liso', 0xbfc1c4);
    pano('der', z, z + 0.04, 0, 6.25, W, 'liso', 0xbfc1c4);
  }

  // ---------- Back ----------
  rejilla(0.6, W - 0.6, 3.3, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', VID);
  }, {margenX: 0.7, margenY: 0.1});
  for (const x of [2.2, 7.0, 11.8]) {
    pano('fondo', x, x + 1.0, 0, 2.2, D, 'metal', 0x5d6266);
  }
}
