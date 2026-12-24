export const medidas = { ancho: 16.5, fondo: 27.1, alto: 24.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xb9afa3, C2 = 0xaaa095, SOF = 0x8d857c, BR = 0x4a2f2c, BR2 = 0x5a3431;
  const FR = 0x4b3835, FS = 0x6a5f58, GL = 0x9fb2bd, GD = 0x35434a, ROOF = 0x77736d;
  const L = 3.6, R = 16.38, B = 26.9, G = 3.4, H = 21.8, T = 22.1;
  const LI = 4.8, RI = 15.1, D = 1.7;
  const RX0 = 7.7, RX1 = 11.35;
  const rowY = i => 4.75 + 2.9 * i, WH = 1.75;

  // ---------- upper massing ----------
  caja(LI, RI, G, H, D, B, 'concreto', C);
  // front layer around the two tall recesses
  caja(L, RX0, G, H, 0, D, 'concreto', C);
  caja(RX1, R, G, H, 0, D, 'concreto', C);
  caja(RX0, RX1, 9.75, 12.7, 0, D, 'concreto', C);
  caja(RX0, RX1, 18.4, H, 0, D, 'concreto', C);
  // left wings with a vertical recess between them
  caja(L, LI, G, H, D, 13, 'concreto', C);
  caja(L, LI, G, H, 15, B, 'concreto', C);
  // right wings, blank tower and recesses
  caja(RI, R, G, H, D, 11.6, 'concreto', C);
  caja(RI, R, 18.8, H, 11.6, 13.6, 'concreto', C);
  caja(RI, R, 4.6, 23, 13.6, 18.3, 'concreto', C);
  caja(RI, R - 0.15, G, 4.6, 13.6, 18.3, 'liso', BR);
  caja(RI, R, 19.2, H, 18.3, 19.6, 'concreto', C);
  caja(RI, R, G, H, 19.6, B, 'concreto', C);
  caja(12.6, RI, H, 23, 13.6, 18.3, 'concreto', C);

  // undersides
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);
  soffit(L, R, 0, D, G, SOF);
  soffit(L, LI, D, 13, G, SOF);
  soffit(L, LI, 15, B, G, SOF);
  soffit(RI, R, D, 11.6, G, SOF);
  soffit(RI, R, 19.6, B, G, SOF);
  soffit(RI, R - 0.15, 13.6, 18.3, G, SOF);
  soffit(RI, R, 13.6, 18.3, 4.6, SOF);
  soffit(RX0, RX1, 0, D, 9.75, SOF);
  soffit(RX0, RX1, 0, D, 18.4, SOF);
  soffit(RI, R, 11.6, 13.6, 18.8, SOF);
  soffit(RI, R, 18.3, 19.6, 19.2, SOF);

  // ---------- roof ----------
  techo(L + 0.25, R - 0.25, 0.25, 13, H + 0.02, 'concreto', ROOF);
  techo(LI, 12.6, 13, B - 0.25, H + 0.02, 'concreto', ROOF);
  techo(12.6, R - 0.25, 18.3, B - 0.25, H + 0.02, 'concreto', ROOF);
  caja(L, R, H, T, 0, 0.25, 'concreto', C2);
  caja(L, R, H, T, B - 0.25, B, 'concreto', C2);
  caja(L, L + 0.25, H, T, 0.25, 13, 'concreto', C2);
  caja(L, L + 0.25, H, T, 15, B - 0.25, 'concreto', C2);
  caja(LI, LI + 0.25, H, T, 13, 15, 'concreto', C2);
  caja(R - 0.25, R, H, T, 0.25, 13.6, 'concreto', C2);
  caja(R - 0.25, R, H, T, 18.3, B - 0.25, 'concreto', C2);
  // dark coping
  caja(L, R, T, T + 0.05, 0, 0.27, 'metal', 0x5c5653);
  caja(R - 0.27, R, T, T + 0.05, 0.27, 13.6, 'metal', 0x5c5653);
  caja(L, L + 0.27, T, T + 0.05, 0.27, 13, 'metal', 0x5c5653);
  caja(12.6, R, 23, 23.06, 13.6, 18.3, 'metal', 0x5c5653);
  // lift / machine room
  caja(10.6, 14.2, H, 24.3, 10.2, 13.6, 'concreto', C2);
  caja(10.5, 14.3, 24.3, 24.4, 10.1, 13.7, 'concreto', ROOF);
  ventana('frente', 11.4, 12.6, 22.7, 23.7, 10.2, {vidrio: GD, marco: FS});

  // ---------- main facade windows ----------
  const wf = {vidrio: GL, marco: FR, grosor: 0.15, saliente: 0.08};
  for (let i = 0; i < 6; i++) {
    const y = rowY(i);
    ventana('frente', 5.0, 6.95, y, y + WH, 0, wf);
    ventana('frente', 12.95, 14.9, y, y + WH, 0, wf);
    if (i === 2 || i === 5) ventana('frente', 8.6, 10.55, y, y + WH, 0, wf);
  }

  // ---------- tall recesses with curved brown wall ----------
  const rad = 1.4, N = 9;
  const recess = (y0, y1) => {
    for (let k = 0; k < N; k++) {
      const a = Math.PI / 2 * k / N, b = Math.PI / 2 * (k + 1) / N;
      const xa = RX0 + rad * Math.sin(a), za = rad * (1 - Math.cos(a));
      const xb = RX0 + rad * Math.sin(b), zb = rad * (1 - Math.cos(b));
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', BR2);
    }
    cuad([RX0 + rad, y0, rad], [RX0 + rad, y0, D], [RX0 + rad, y1, D], [RX0 + rad, y1, rad], 'liso', BR2);
    cuad([RX1, y0, 0], [10.5, y0, D], [10.5, y1, D], [RX1, y1, 0], 'concreto', C2);
  };
  recess(G, 9.75);
  recess(12.7, 18.4);
  ventana('frente', 9.12, 10.48, G + 0.02, 9.7, D, {vidrio: GD, marco: FR, ny: 4});
  ventana('frente', 9.12, 10.48, 12.72, 17.7, D, {vidrio: GD, marco: FR, ny: 2});
  baranda('frente', RX0, RX1, 12.7, 0.08, {alto: 0.85, color: 0x2a2423, cada: 0.16});

  // ---------- corner strips ----------
  caja(L - 0.03, L + 0.05, G, T, 0.03, 0.42, 'liso', BR);
  caja(R - 0.05, R + 0.03, G, T, 0.03, 0.25, 'liso', BR);

  // ---------- side windows ----------
  const ws = {vidrio: GL, marco: FS, grosor: 0.1, saliente: 0.06};
  const wl = {vidrio: 0x8d9ca4, marco: FS, grosor: 0.07, saliente: 0.05};
  for (let i = 0; i < 6; i++) {
    const y = rowY(i);
    for (let j = 0; j < 5; j++) {
      if (j < 4 || i === 5) {
        const z = 2.3 + 2.3 * j;
        ventana('der', z, z + 1.85, y, y + WH, R, ws);
      }
      const zl = 1.9 + 2.2 * j;
      ventana('izq', zl, zl + 1.8, y, y + WH, L, wl);
    }
    for (let j = 0; j < 3; j++) {
      const z = 20.1 + 2.25 * j;
      ventana('der', z, z + 1.75, y, y + WH, R, ws);
    }
    for (let j = 0; j < 4; j++) {
      const z = 15.6 + 2.8 * j;
      ventana('izq', z, z + 2.0, y, y + WH, L, wl);
    }
    // rear facade
    for (let j = 0; j < 5; j++) {
      const x = 4.45 + 2.4 * j;
      ventana('fondo', x, x + 1.6, y, y + WH, B, ws);
    }
    // small dark vents in the right recess
    if (i < 5) caja(RI, RI + 0.45, y + 0.6, y + 1.05, 13.25, 13.6, 'metal', 0x37322f);
  }

  // ---------- ground floor ----------
  const Z = 1.3, GL0 = 4.0, GR = 16.1;
  caja(GL0, GR, 0, G, Z, B - 0.2, 'concreto', C2);
  caja(GL0, GR, 0, 0.15, 0.1, Z, 'concreto', 0x8a857e);
  // address pier
  aviso('frente', 4.12, 5.05, 2.35, 2.95, Z - 0.02, 'AK 19 152-34', {fondo: C2, tinta: 0x3b3431});
  aviso('frente', 4.6, 5.05, 1.75, 2.05, Z - 0.02, 'P.H.', {fondo: 0x1f4f43, tinta: 0xe8efe9});
  // planter beside the entrance
  caja(4.05, 5.1, 0, 0.85, 0.15, Z, 'concreto', C2);
  // dark glazed entrance
  ventana('frente', 5.2, 7.55, 0.15, 3.3, Z, {vidrio: 0x23282b, marco: 0x2a2220, grosor: 0.09, nx: 3});
  pano('frente', 5.25, 7.5, 2.5, 2.58, Z - 0.08, 'metal', 0x2a2220);
  // shopfront
  ventana('frente', 7.6, 10.4, 0.3, 2.6, Z, {vidrio: 0x26333c, marco: 0x26211f, grosor: 0.08, nx: 2});
  pano('frente', 7.7, 10.3, 1.42, 1.66, Z - 0.08, 'liso', 0x2f78b8);
  pano('frente', 7.7, 10.3, 1.66, 1.72, Z - 0.08, 'liso', 0xd9e6ee);
  // shop sign
  caja(7.6, 14.95, 2.65, 3.36, Z - 0.12, Z, 'liso', 0xd9d7d2);
  aviso('frente', 9.75, 13.0, 2.88, 3.32, Z - 0.14, 'OTOACUSTIC', {fondo: 0xd9d7d2, tinta: 0x1f3f78});
  aviso('frente', 9.75, 13.0, 2.68, 2.87, Z - 0.14, 'SALUD Y REHABILITACIÓN AUDITIVA', {fondo: 0xd9d7d2, tinta: 0x3b7f9c});
  const disc = (cx, cy, r, z, col) => {
    for (let k = 0; k < 6; k++) {
      const p = m => [cx + r * Math.cos(Math.PI * m / 6), cy + r * Math.sin(Math.PI * m / 6), z];
      cuad([cx, cy, z], p(2 * k), p(2 * k + 1), p(2 * k + 2), 'liso', col);
    }
  };
  disc(9.3, 3.0, 0.31, Z - 0.14, 0x3d93ad);
  disc(9.3, 3.0, 0.21, Z - 0.15, 0xd9d7d2);
  disc(9.3, 3.0, 0.13, Z - 0.16, 0x3d93ad);
  // advertising panels
  caja(10.45, 14.95, 0.3, 2.62, Z - 0.05, Z, 'liso', 0xc9d6de);
  disc(12.0, 1.6, 0.55, Z - 0.06, 0xe4ebef);
  disc(11.2, 1.72, 0.5, Z - 0.07, 0x3a2925);
  disc(11.42, 1.6, 0.36, Z - 0.08, 0xd3a48d);
  cuad([10.6, 0.35, Z - 0.07], [11.75, 0.35, Z - 0.07], [11.45, 1.25, Z - 0.07], [10.85, 1.4, Z - 0.07], 'liso', 0xe3dcd8);
  pano('frente', 12.75, 14.9, 0.35, 2.58, Z - 0.07, 'liso', 0x24508f);
  aviso('frente', 12.95, 14.7, 1.95, 2.3, Z - 0.09, 'AUDIOLOGÍA', {fondo: 0x24508f, tinta: 0xf2f5f8});
  aviso('frente', 12.95, 14.7, 1.5, 1.75, Z - 0.09, 'TERAPIA AUDITIVA', {fondo: 0x24508f, tinta: 0xf2f5f8});
  aviso('frente', 12.95, 14.7, 0.9, 1.25, Z - 0.09, 'OTOACUSTIC', {fondo: 0x24508f, tinta: 0xf2f5f8});
  // building name on the wall above the entrance
  aviso('frente', 3.95, 7.4, 3.66, 4.12, -0.02, 'MULTILEASING P.H', {fondo: C, tinta: 0x3f2f2b});

  // left ground side: arched windows set in brown panels
  caja(L + 0.08, GL0, 0, 0.7, Z, 8.95, 'concreto', C2);
  for (let j = 0; j < 4; j++) {
    const z = 1.75 + 1.8 * j, zc = z + 0.5, r = 0.36, x = GL0 - 0.05;
    caja(GL0 - 0.04, GL0, 0.7, 3.25, z, z + 1.0, 'liso', BR2);
    pano('izq', zc - r, zc + r, 1.0, 2.6, x, 'vidrio', GD);
    for (let k = 0; k < 3; k++) {
      const p = m => [x, 2.6 + r * Math.sin(Math.PI * m / 6), zc + r * Math.cos(Math.PI * m / 6)];
      cuad([x, 2.6, zc], p(2 * k), p(2 * k + 1), p(2 * k + 2), 'vidrio', GD);
    }
  }
  // right ground side
  for (let j = 0; j < 4; j++) {
    const z = 2.6 + 2.3 * j;
    ventana('der', z, z + 1.4, 0.9, 3.0, GR, {vidrio: GD, marco: FR});
  }
  for (let j = 0; j < 3; j++) {
    const z = 20.1 + 2.2 * j;
    ventana('der', z, z + 1.5, 1.6, 3.0, GR, {vidrio: GD, marco: FS});
  }
  // rear ground floor
  ventana('fondo', 5.0, 7.0, 1.2, 2.9, B - 0.2, {vidrio: GD, marco: FS, nx: 2});
  ventana('fondo', 12.5, 14.5, 1.2, 2.9, B - 0.2, {vidrio: GD, marco: FS, nx: 2});
  ventana('fondo', 9.0, 10.2, 0.05, 2.5, B - 0.2, {vidrio: GD, marco: BR});

  // ---------- low annex on the left, behind the front block ----------
  caja(0.12, GL0, 0, 3.0, 9.2, B, 'concreto', 0x9d9992);
  caja(0.05, GL0, 3.0, 3.9, 9.0, B, 'concreto', C2);
  soffit(0.05, GL0, 9.0, 9.2, 3.0, SOF);
  techo(0.05, L, 9.0, B, 3.92, 'concreto', ROOF);
  ventana('frente', 0.3, 3.85, 1.7, 2.9, 9.2, {vidrio: GD, marco: 0x3a3532, nx: 3});
  for (let j = 0; j < 5; j++) {
    const z = 10 + 3.3 * j;
    ventana('izq', z, z + 2.4, 1.7, 2.8, 0.12, {vidrio: GD, marco: 0x3a3532, nx: 2});
  }
}
