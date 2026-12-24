export const medidas = { ancho: 26.8, fondo: 20.8, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WALL = 0xc9cbd0, FASCIA = 0xbfc1c5, TRIM = 0xdfe1e4, GREY = 0xaeb1b6;
  const DARK = 0x26343a, LIGHT = 0x8fa9b0, FRAME = 0xe4e6e8, ROOF = 0x8d8f91, STEEL = 0x9aa0a5;
  const X0 = 4.0, X1 = 23.9, ZB = 20.65;

  // ---------- Volumes ----------
  caja(X0, X1, 0, 6.15, 0, ZB, 'liso', WALL);
  // rear-left wing
  caja(2.3, X0, 0, 6.15, 5.45, 15.45, 'liso', WALL);
  caja(2.25, X0, 6.15, 6.4, 5.42, 15.48, 'liso', FASCIA);
  // low left annex
  caja(0.1, X0, 0, 2.9, 1.8, 5.3, 'liso', WALL);
  caja(0.03, X0, 2.9, 3.15, 1.73, 5.3, 'liso', FASCIA);
  // set-back right wing
  caja(X1, 26.7, 0, 6.7, 5.7, 15.5, 'liso', GREY);
  caja(X1, 26.75, 6.7, 6.85, 5.65, 15.55, 'liso', FASCIA);
  baranda('frente', 24.05, 26.7, 6.85, 5.72, {alto: 0.75, color: STEEL, vidrio: 0x9fc0c8});
  baranda('der', 5.72, 15.5, 6.85, 26.68, {alto: 0.75, color: STEEL, vidrio: 0x9fc0c8});

  // ---------- Deep projecting fascia, parapet and roof ----------
  const FX0 = 3.95, FX1 = 24.0, FZ0 = -0.28, FZ1 = 20.75, H = 7.4;
  caja(FX0, FX1, 6.15, H, FZ0, 0.05, 'liso', FASCIA);
  caja(FX0, FX1, 6.15, H, 20.45, FZ1, 'liso', FASCIA);
  caja(FX0, FX0 + 0.3, 6.15, H, 0.05, 20.45, 'liso', FASCIA);
  caja(FX1 - 0.3, FX1, 6.15, H, 0.05, 20.45, 'liso', FASCIA);
  caja(FX0 + 0.3, FX1 - 0.3, 6.15, 6.9, 0.05, 20.45, 'concreto', ROOF);
  // metal coping
  caja(FX0, FX1, H, H + 0.07, FZ0 - 0.03, 0.08, 'metal', TRIM);
  caja(FX0, FX1, H, H + 0.07, 20.42, FZ1, 'metal', TRIM);
  caja(FX0, FX0 + 0.33, H, H + 0.07, 0.08, 20.42, 'metal', TRIM);
  caja(FX1 - 0.33, FX1, H, H + 0.07, 0.08, 20.42, 'metal', TRIM);

  // ---------- Long glazed skylight on the roof ----------
  const sx0 = 6.2, sx1 = 23.3, sz0 = 6.2, sz1 = 10.4, sm = 8.3, sb = 7.6, st = 8.4;
  caja(sx0, sx1, 6.9, sb, sz0, sz1, 'liso', TRIM);
  inclinado(sx0, sx1, sb, sz0, st, sm, 'vidrio', 0x9fc0c8);
  inclinado(sx0, sx1, st, sm, sb, sz1, 'vidrio', 0x9fc0c8);
  for (const x of [sx0, sx1])
    cuad([x, sb, sz0], [x, sb, sz1], [x, st, sm + 0.02], [x, st, sm - 0.02], 'liso', TRIM);
  caja(sx0, sx1, st - 0.08, st + 0.06, sm - 0.07, sm + 0.07, 'metal', TRIM);
  for (let i = 0; i <= 14; i++) {
    const x = sx0 + (sx1 - sx0 - 0.08) * i / 14;
    inclinado(x, x + 0.08, sb + 0.03, sz0, st + 0.03, sm, 'metal', TRIM);
    inclinado(x, x + 0.08, st + 0.03, sm, sb + 0.03, sz1, 'metal', TRIM);
  }
  // rooftop equipment
  caja(7, 8.4, 6.9, 7.8, 14, 15.2, 'metal', 0xb4b7b9);
  caja(9.4, 10.8, 6.9, 7.8, 14, 15.2, 'metal', 0xb4b7b9);

  // Triple window: narrow pale lights either side of a wide dark pane
  function triple(cara, a0, a1, y0, y1, p) {
    const s = Math.min(0.58, (a1 - a0) * 0.2);
    ventana(cara, a0, a0 + s, y0, y1, p, {vidrio: LIGHT, marco: FRAME, grosor: 0.08});
    ventana(cara, a0 + s, a1 - s, y0, y1, p, {vidrio: DARK, marco: FRAME, grosor: 0.06, nx: 2});
    ventana(cara, a1 - s, a1, y0, y1, p, {vidrio: LIGHT, marco: FRAME, grosor: 0.08});
  }

  // ---------- Main facade: five equal bays, two storeys ----------
  const pitch = (X1 - X0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = X0 + i * pitch + 0.27, b = X0 + (i + 1) * pitch - 0.27;
    triple('frente', a, b, 4.7, 5.85, 0);
    caja(a - 0.05, b + 0.05, 4.6, 4.7, -0.12, 0, 'liso', TRIM);
    const ga = i === 0 ? a + 1.05 : a;
    triple('frente', ga, b, 1.45, 2.6, 0);
    caja(ga - 0.05, b + 0.05, 1.35, 1.45, -0.12, 0, 'liso', TRIM);
  }
  // slim piers framing the upper window strip
  for (let i = 0; i <= 5; i++) {
    const c = X0 + i * pitch;
    caja(Math.max(X0, c - 0.16), Math.min(X1, c + 0.16), 4.6, 6.15, -0.1, 0, 'liso', WALL);
  }
  // expansion joint between bays 3 and 4, and fascia joints
  const xj = X0 + 3 * pitch;
  pano('frente', xj - 0.025, xj + 0.025, 0.3, 4.6, -0.012, 'liso', 0x94979b);
  for (let i = 1; i < 5; i++) {
    const c = X0 + i * pitch;
    pano('frente', c - 0.012, c + 0.012, 6.15, H, FZ0 - 0.012, 'liso', 0x9fa2a6);
  }
  // plinth
  caja(X0 + 1.25, X1, 0, 0.3, -0.06, 0, 'concreto', 0x8f9193);
  // dark service door at the left end
  ventana('frente', X0 + 0.2, X0 + 1.15, 0.05, 2.6, 0, {vidrio: 0x1e282c, marco: 0x7f868a, ny: 2});
  // pair of floodlights on the fascia over the third bay
  for (const x of [X0 + 2 * pitch + 0.75, X0 + 2 * pitch + 2.55]) {
    caja(x + 0.3, x + 0.4, 6.72, 6.82, -0.45, FZ0, 'metal', 0x4a4d50);
    caja(x, x + 0.7, 6.65, 6.85, -0.68, -0.43, 'metal', 0x3a3d40);
  }
  // discreet lettering at the right end
  aviso('frente', 21.1, 22.9, 3.2, 3.6, -0.02, 'AEROCIVIL', {fondo: WALL, tinta: 0x92979d});

  // ---------- Left annex ----------
  ventana('frente', 0.6, 2.2, 1.2, 2.4, 1.8, {vidrio: DARK, marco: FRAME, nx: 2});
  ventana('frente', 2.6, 3.6, 0.05, 2.4, 1.8, {vidrio: 0x1e282c, marco: 0x7f868a});

  // ---------- Set-back right wing ----------
  ventana('frente', 24.5, 26.0, 0.05, 2.5, 5.7, {vidrio: DARK, marco: STEEL, nx: 2});
  caja(24.2, 26.4, 2.65, 2.8, 4.9, 5.7, 'metal', STEEL);
  pano('frente', X1, 26.7, 3.6, 3.64, 5.688, 'liso', 0x8f9296);

  // ---------- Side facades (inferred, same rhythm) ----------
  for (let i = 0; i < 3; i++) {
    const z = 5.7 + i * 3.25;
    triple('izq', z, z + 2.9, 4.7, 5.8, 2.3);
    triple('izq', z, z + 2.9, 1.45, 2.6, 2.3);
    triple('der', z + 0.15, z + 3.0, 4.7, 5.8, 26.7);
    triple('der', z + 0.15, z + 3.0, 1.45, 2.6, 26.7);
  }
  for (const y of [1.45, 4.7]) {
    triple('der', 1.2, 4.6, y, y + 1.15, X1);
    triple('der', 16.4, 19.8, y, y + 1.15, X1);
    triple('izq', 16.4, 19.8, y, y + 1.15, X0);
  }

  // ---------- Back facade ----------
  for (let i = 0; i < 5; i++) {
    const a = X0 + i * pitch + 0.27, b = X0 + (i + 1) * pitch - 0.27;
    triple('fondo', a, b, 4.7, 5.85, ZB);
    if (i !== 2) triple('fondo', a, b, 1.45, 2.6, ZB);
  }
  ventana('fondo', X0 + 2 * pitch + 0.9, X0 + 3 * pitch - 0.9, 0.05, 2.6, ZB, {vidrio: 0x1e282c, marco: 0x7f868a, nx: 2});
}
