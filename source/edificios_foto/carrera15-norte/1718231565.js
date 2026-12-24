export const medidas = { ancho: 50.3, fondo: 24.2, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0xb3b0aa, CONC2 = 0x9d9b96, LAMA = 0xaeb4bc, LAMA2 = 0x9da4ad;
  const DARK = 0x33383e, FRAME = 0xc9cdd1, STEEL = 0x74797e, GLASS = 0x53636b;
  const X0 = 2.4, X1 = 49.5, ZB = 22.5;
  const ZG = 1.2;    // recessed shopfront plane
  const ZU = 0.6;    // wall behind the louvres
  const YL = 3.4;    // underside of the louvres
  const YT = 19.2;   // top of the typical louvres
  const YR = 20.9;   // main roof
  const U = (X1 - X0) / 6.5, N = U * 0.75, W = 0.36;
  const c = [];
  for (let i = 0; i < 6; i++) c.push(X0 + N + i * U);

  // bays between column faces
  const bays = [[X0 + 1.0, c[0] - W]];
  for (let i = 0; i < 5; i++) bays.push([c[i] + W, c[i + 1] - W]);
  bays.push([c[5] + W, X1 - 0.4]);

  // ---------- volumes ----------
  caja(X0, X1, 0, YL, ZG, ZB, 'concreto', CONC2);
  caja(X0, X1, YL, 19.5, ZU, ZB, 'liso', DARK);
  caja(X0, c[5], 19.5, YR, 1.4, ZB, 'liso', 0x555b61);
  caja(c[5], X1, 19.5, 21.3, ZU, ZB, 'liso', DARK);

  // concrete skins on sides and back
  pano('izq', ZU, ZB, 0, 19.5, X0 - 0.02, 'concreto', CONC);
  pano('izq', 1.4, ZB, 19.5, YR, X0 - 0.02, 'concreto', CONC);
  pano('der', ZU, ZB, 0, 21.3, X1 + 0.02, 'concreto', CONC2);
  pano('fondo', X0, X1, 0, YR, ZB + 0.02, 'concreto', CONC);

  // ---------- columns ----------
  caja(X0, X0 + 1.0, 0, 21.5, 0, 2.6, 'concreto', CONC);
  for (let i = 0; i < 6; i++) {
    caja(c[i] - W, c[i] + W, 0, i === 5 ? 21.0 : 19.9, 0, 1.45, 'concreto', CONC);
  }
  caja(X1 - 0.4, X1, 0, 21.5, 0, 1.45, 'concreto', CONC);
  // cap projecting from the left corner
  caja(1.6, X0 + 0.1, 20.9, 21.4, 0.2, 4.2, 'concreto', CONC);

  // ---------- louvres, narrow end bays ----------
  const fina = (a, b, y0, y1) => {
    const n = Math.floor((y1 - y0) / 0.22);
    const s = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      caja(a, b, y0 + k * s + 0.04, y0 + k * s + 0.17, 0.36, ZU + 0.02, 'metal', LAMA2);
    }
    caja(a, b, y0 - 0.06, y0 + 0.02, 0.34, ZU + 0.02, 'metal', FRAME);
  };
  fina(bays[0][0], bays[0][1], YL, 18.6);
  caja(bays[0][0], bays[0][1], 18.6, 19.3, 0.36, ZU + 0.02, 'liso', 0xd3d5d6);
  fina(bays[6][0], bays[6][1], YL, 21.2);
  caja(bays[6][0], bays[6][1], 21.2, 21.45, 0.3, 1.0, 'concreto', CONC);

  // ---------- louvres, five typical bays ----------
  for (let i = 1; i <= 5; i++) {
    const a = bays[i][0], b = bays[i][1];
    const pa = a + 0.62, pb = b - 0.62, m = (pa + pb) / 2;
    const n = 46, s = (YT - YL) / n;
    for (let k = 0; k < n; k++) {
      caja(pa, pb, YL + k * s + 0.04, YL + k * s + 0.29, 0.28, ZU + 0.02, 'metal', LAMA);
    }
    // panel frame and central joint
    caja(m - 0.025, m + 0.025, YL, YT, 0.25, ZU + 0.02, 'metal', FRAME);
    caja(pa - 0.05, pa, YL, YT, 0.25, ZU + 0.02, 'metal', FRAME);
    caja(pb, pb + 0.05, YL, YT, 0.25, ZU + 0.02, 'metal', FRAME);
    caja(a, b, YL - 0.06, YL + 0.02, 0.25, ZU + 0.02, 'metal', FRAME);
    caja(a, b, YT, YT + 0.08, 0.25, ZU + 0.02, 'metal', FRAME);
    // finer side strips
    const nf = 76, sf = (YT - YL) / nf;
    for (let k = 0; k < nf; k++) {
      const y0 = YL + k * sf + 0.02, y1 = y0 + 0.13;
      cuad([a, y0, 0.45], [pa - 0.05, y0, 0.45], [pa - 0.05, y1, ZU], [a, y1, ZU], 'metal', LAMA2);
      cuad([pb + 0.05, y0, 0.45], [b, y0, 0.45], [b, y1, ZU], [pb + 0.05, y1, ZU], 'metal', LAMA2);
    }
  }

  // ---------- recessed attic band ----------
  for (let k = 0; k < 6; k++) {
    caja(X0 + 1.0, c[5] - W, 19.56 + k * 0.21, 19.68 + k * 0.21, 1.28, 1.42, 'metal', 0x8a9097);
  }
  caja(X0 + 1.0, c[5] - W, 20.78, 20.98, 1.1, 1.6, 'metal', STEEL);

  // ---------- steel pergola, left end to the fifth column ----------
  const PX0 = X0 + 1.0, PX1 = c[4];
  const np = 40;
  for (let k = 0; k <= np; k++) {
    const x = PX0 + (PX1 - PX0 - 0.06) * k / np;
    caja(x, x + 0.06, 20.84, 20.94, -0.9, 1.2, 'metal', STEEL);
  }
  for (let k = 0; k < 9; k++) {
    const z = -0.9 + k * 0.24;
    caja(PX0, PX1, 20.92, 20.98, z, z + 0.05, 'metal', 0x8d9296);
  }

  // ---------- solid canopy with light slots, sixth bay ----------
  caja(c[4], c[5] + W, 20.75, 21.15, -0.9, 3.2, 'liso', 0x85898d);
  for (let k = 0; k < 3; k++) {
    const x = c[4] + U * (0.24 + k * 0.25);
    caja(x, x + 0.32, 20.71, 20.77, -0.7, 1.15, 'liso', 0xf4f5f3);
  }

  // ---------- shopfronts ----------
  const RED = 0xc9281f, BLUE = 0x1b2f86, BLACK = 0x1c1c1f, ALU = 0xc4c7c9;
  const G = 1.12;
  const banda = (i, y0, y1, col) => caja(bays[i][0], bays[i][1], y0, y1, 0.75, ZG + 0.05, 'liso', col);
  const vit = (i, y1, nx, ny, marco) =>
    ventana('frente', bays[i][0], bays[i][1], 0.08, y1, ZG, {vidrio: GLASS, marco: marco, nx: nx, ny: ny});

  // bay 0: OXXO side windows
  let a = bays[0][0], b = bays[0][1];
  vit(0, 2.85, 3, 1, ALU);
  banda(0, 2.85, YL, RED);
  pano('frente', a + 0.2, a + 1.2, 1.3, 2.3, G, 'liso', 0xd99a3a);
  aviso('frente', b - 1.5, b - 0.4, 0.3, 1.2, G, 'OXXO', {fondo: 0x2566ad, tinta: 0xffffff});

  // bay 1: OXXO entrance
  a = bays[1][0]; b = bays[1][1];
  ventana('frente', a, a + 1.6, 0.05, 2.85, ZG, {vidrio: 0x3b4245, marco: ALU, nx: 2, ny: 1});
  ventana('frente', a + 1.6, a + 3.4, 0.05, 2.85, ZG, {vidrio: GLASS, marco: ALU, nx: 2, ny: 1});
  caja(a + 3.4, b, 0.05, 2.85, G + 0.02, ZG + 0.02, 'liso', 0x8c8f96);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) {
    const x = a + 3.52 + i * 0.32 + (j % 2) * 0.1, y = 0.2 + j * 0.37;
    cuad([x, y, G], [x + 0.16, y + 0.05, G], [x + 0.2, y + 0.2, G], [x + 0.04, y + 0.15, G], 'liso', 0x33363d);
  }
  aviso('frente', b - 2.0, b - 0.05, 1.45, 2.45, G - 0.02, 'Refréscate', {fondo: 0xe59a55, tinta: 0x7a1712});
  aviso('frente', b - 2.0, b - 0.05, 0.1, 1.45, G - 0.02, 'Ahora $3.500', {fondo: 0xd8553f, tinta: 0xffffff});
  aviso('frente', a + 2.0, a + 2.7, 1.5, 2.6, G, 'OXXO', {fondo: 0xe2b765, tinta: 0x9c2a1c});
  banda(1, 2.85, YL, RED);
  aviso('frente', a + 0.4, a + 1.35, 2.91, 3.34, 0.72, 'OXXO', {fondo: 0xf3e9dc, tinta: 0xc9281f});
  aviso('frente', b - 0.8, b - 0.15, 2.91, 3.34, 0.72, '24', {fondo: RED, tinta: 0xf3c33c});

  // bay 2: vacant unit
  a = bays[2][0]; b = bays[2][1];
  vit(2, 2.8, 4, 1, 0xe0e2e2);
  ventana('frente', a, b, 2.8, YL - 0.06, ZG, {vidrio: 0x74827f, marco: 0xe0e2e2, nx: 4, ny: 1});
  aviso('frente', a + 0.3, a + 1.6, 2.92, 3.2, G, 'Cra 16 No. 102-28', {fondo: 0x65706e, tinta: 0xffffff});
  aviso('frente', a + 3.6, a + 4.4, 1.45, 2.1, G, 'SE ARRIENDA', {fondo: 0xf1efeb, tinta: 0xc0392b});

  // bay 3: Ban100
  a = bays[3][0]; b = bays[3][1];
  vit(3, YL - 0.06, 4, 1, 0x4a4f55);
  caja(a - 0.05, b + 0.35, YL - 0.02, 4.42, -0.12, 0.45, 'liso', BLUE);
  aviso('frente', a + 0.35, a + 3.1, 3.52, 4.3, -0.15, 'Ban100', {fondo: BLUE, tinta: 0xffffff});
  caja(a + 2.3, a + 3.45, 0, 2.3, 1.02, ZG + 0.02, 'liso', 0xeceef2);
  aviso('frente', a + 2.4, a + 3.35, 1.7, 2.15, 1.0, 'Ban100', {fondo: 0xeceef2, tinta: BLUE});
  pano('frente', a + 2.4, a + 3.35, 1.2, 1.5, 1.0, 'liso', BLUE);
  pano('frente', a + 2.4, a + 3.35, 0.2, 0.55, 1.0, 'liso', 0x5a3f9c);
  aviso('frente', b - 1.1, b - 0.15, 0.8, 2.1, G, '10,40', {fondo: 0x2447a8, tinta: 0xffffff});

  // bay 4: for rent
  a = bays[4][0]; b = bays[4][1];
  vit(4, 2.8, 5, 1, ALU);
  ventana('frente', a, b, 2.8, YL - 0.06, ZG, {vidrio: 0x8b979a, marco: ALU, nx: 5, ny: 1});
  aviso('frente', a + 1.5, a + 2.85, 2.05, 2.55, G, 'ARRIENDA', {fondo: 0xe9a21f, tinta: 0xb3261c});
  aviso('frente', a + 1.5, a + 2.85, 1.6, 2.05, G, '3123063381', {fondo: 0xe9a21f, tinta: 0xb3261c});

  // Bancolombia coloured ribbons
  const ondas = (x0, len, y) => {
    const cols = [0xf08a3c, 0x7a4fa8, 0x8fd0b0, 0xe8c832];
    const seg = 8;
    for (let r = 0; r < 4; r++) for (let k = 0; k < seg; k++) {
      const f = t => y - r * 0.2 + 0.17 * Math.sin(t * 6.283 + r * 0.45);
      const t0 = k / seg, t1 = (k + 1) / seg;
      const xa = x0 + len * t0, xb = x0 + len * t1;
      cuad([xa, f(t0), G], [xb, f(t1), G], [xb, f(t1) + 0.17, G], [xa, f(t0) + 0.17, G], 'liso', cols[r]);
    }
  };
  // bay 5: Bancolombia branch
  a = bays[5][0]; b = bays[5][1];
  vit(5, 2.8, 5, 1, ALU);
  banda(5, 2.8, YL, BLACK);
  aviso('frente', b - 2.7, b - 0.2, 2.88, 3.32, 0.72, 'Bancolombia', {fondo: BLACK, tinta: 0xffffff});
  ondas(a + 0.15, 3.9, 1.65);
  // bay 6: cash machines
  a = bays[6][0]; b = bays[6][1];
  vit(6, 2.8, 4, 1, 0xd8b53c);
  banda(6, 2.8, YL, BLACK);
  ondas(a + 1.3, 2.2, 1.75);
  pano('frente', b - 1.05, b - 0.25, 0.2, 2.0, G, 'liso', 0xe3bd35);
  pano('frente', b - 0.9, b - 0.4, 1.1, 1.6, G - 0.02, 'liso', 0x2b3035);

  // ---------- left side ----------
  const niveles = [6.7, 10.0, 13.3, 16.6];
  for (const y of niveles) {
    caja(1.55, X0 + 0.05, y - 0.18, y, 3.0, 6.2, 'concreto', CONC2);
    baranda('izq', 3.0, 6.2, y, 1.6, {alto: 1.0, color: 0x3c4043, cada: 0.4});
    baranda('frente', 1.6, X0, y, 3.05, {alto: 1.0, color: 0x3c4043, cada: 0.4});
    baranda('fondo', 1.6, X0, y, 6.15, {alto: 1.0, color: 0x3c4043, cada: 0.4});
    ventana('izq', 3.6, 5.6, y, y + 2.3, X0 - 0.02, {vidrio: GLASS, marco: 0x4a4f55, nx: 2});
  }
  for (const y of [3.4, 6.7, 10.0, 13.3, 16.6]) {
    for (let k = 0; k < 3; k++) {
      const z = 8.2 + k * 4.6;
      ventana('izq', z, z + 3.2, y + 0.9, y + 2.4, X0 - 0.02, {vidrio: GLASS, marco: 0x6a6f74, nx: 3});
    }
    caja(X0 - 0.06, X0 + 0.02, y - 0.12, y + 0.06, 6.4, ZB, 'concreto', CONC2);
  }

  // ---------- back ----------
  for (const y of [3.4, 6.7, 10.0, 13.3, 16.6]) {
    for (let i = 0; i < 7; i++) {
      ventana('fondo', bays[i][0] + 0.5, bays[i][1] - 0.5, y + 0.9, y + 2.4, ZB + 0.02,
        {vidrio: GLASS, marco: 0x6a6f74, nx: 4});
    }
  }
  for (let i = 0; i < 6; i++) {
    caja(c[i] - 0.3, c[i] + 0.3, 0, YR, ZB - 0.05, ZB + 0.09, 'concreto', CONC2);
  }
  caja(c[1] + 1, c[1] + 4.5, 0, 2.8, ZB - 0.02, ZB + 0.07, 'metal', 0x70767b);
  ventana('fondo', c[3] + 1.5, c[3] + 3.3, 0, 2.4, ZB + 0.02, {vidrio: GLASS, marco: 0x4a4f55, nx: 2});

  // ---------- roof ----------
  techo(X0, c[5], 1.4, ZB, YR + 0.02, 'concreto', 0x8f8f8b);
  techo(c[5], X1, ZU, ZB, 21.32, 'concreto', 0x8f8f8b);
  caja(X0, X0 + 0.2, YR - 0.05, 21.35, 2.6, ZB, 'concreto', CONC);
  caja(X0, c[5], YR - 0.05, 21.35, ZB - 0.2, ZB, 'concreto', CONC);
  caja(X1 - 0.2, X1, 21.2, 21.6, 1.4, ZB, 'concreto', CONC);
  caja(c[5], X1, 21.2, 21.6, ZB - 0.2, ZB, 'concreto', CONC);
  // stair core and plant
  caja(c[2], c[2] + 5.5, YR - 0.05, 22.6, 14, 19, 'concreto', CONC2);
  pano('frente', c[2] + 0.8, c[2] + 1.8, YR + 0.05, 22.4, 13.98, 'metal', 0x5b6065);
  for (let k = 0; k < 4; k++) {
    const x = c[3] + 2 + k * 2.4;
    caja(x, x + 1.6, YR - 0.05, 22.0, 15, 16.4, 'metal', 0xa9adb0);
  }
}
