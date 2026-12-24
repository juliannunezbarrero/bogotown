export const medidas = { ancho: 32.9, fondo: 12.5, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b6ae, CLARO = 0xd0cfcb, LOSA = 0x9b978e, OSC = 0x4a4540;
  const MARCO = 0x4b4038, VID = 0x55636a, JUNTA = 0x6c6963, PISO = 0x8d8a84;
  const X0 = 0.35, X1 = 32.65, ZF = 0.18, ZP = 4.15, ZB = 12.2;
  const H = 3.0, HT = 9.0, HP = 11.8;
  // front wings, separated by the two recessed light courts
  const alas = [[X0, 4.85, 1], [9.75, 22.7, 4], [26.6, X1, 2]];
  const patios = [[4.85, 9.75], [22.7, 26.6]];

  // ---------- main volumes, three full storeys ----------
  caja(X0, X1, 0, HT, ZP, ZB, 'concreto', MURO);
  for (const [a, b] of alas) caja(a, b, 0, HT, ZF, ZP, 'concreto', MURO);

  // ---------- set-back top storey ----------
  const PZ0 = 1.7, PZ1 = 10.2;
  caja(X0, X1, HT, HP, ZP, PZ1, 'liso', CLARO);
  for (const [a, b] of alas) caja(a, b, HT, HP, PZ0, ZP, 'liso', CLARO);

  // terrace floors
  techo(X0, X1, PZ1, ZB, HT + 0.02, 'concreto', PISO);
  for (const [a, b] of alas) techo(a, b, ZF, PZ0, HT + 0.02, 'concreto', PISO);

  // ---------- main facade ----------
  for (const [a, b, n] of alas) {
    for (let f = 1; f <= 3; f++) caja(a, b, f * H - 0.22, f * H + 0.06, 0.06, ZF, 'concreto', LOSA);
    const w = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(b - 0.15, Math.max(a + 0.15, a + i * w));
      caja(c - 0.15, c + 0.15, 0, HT, 0.08, ZF, 'concreto', MURO);
    }
    for (let i = 0; i < n; i++) {
      const u0 = a + i * w + 0.45, u1 = a + (i + 1) * w - 0.45;
      for (let f = 0; f < 3; f++) {
        if (f === 0 && n === 4 && i === 1) continue; // entrance bay
        const y = f * H;
        ventana('frente', u0, u1, y + 0.95, y + 2.6, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
        caja(u0 - 0.08, u1 + 0.08, y + 0.83, y + 0.93, 0.08, ZF, 'concreto', LOSA);
      }
      ventana('frente', u0, u1, HT + 0.25, HT + 2.35, PZ0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
    // low parapet and terrace railing
    caja(a, b, HT, HT + 0.4, ZF, ZF + 0.15, 'concreto', MURO);
    baranda('frente', a + 0.05, b - 0.05, HT + 0.4, ZF + 0.08, {alto: 0.6, color: OSC, cada: 0.25});
  }

  // entrance in the central wing
  const ew = (22.7 - 9.75) / 4, e0 = 9.75 + ew + 0.45, e1 = 9.75 + 2 * ew - 0.45;
  ventana('frente', e0, e1, 0.08, 2.5, ZF, {vidrio: 0x3c474c, marco: OSC, grosor: 0.1, nx: 2, ny: 1});
  caja(e0 - 0.35, e1 + 0.35, 2.55, 2.72, -0.8, ZF, 'concreto', LOSA);
  caja(e0 - 0.2, e1 + 0.2, 0, 0.08, -0.35, ZF, 'concreto', PISO);

  // ---------- recessed light courts ----------
  for (const [a, b] of patios) {
    for (let f = 0; f < 4; f++) {
      ventana('frente', a + 0.6, b - 0.6, f * H + 0.95, f * H + 2.4, ZP, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
    for (let f = 0; f < 3; f++) {
      ventana('der', 2.1, 3.3, f * H + 1.1, f * H + 2.4, a, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('izq', 2.1, 3.3, f * H + 1.1, f * H + 2.4, b, {vidrio: VID, marco: MARCO, nx: 2});
    }
    for (let f = 1; f <= 3; f++) caja(a, b, f * H - 0.2, f * H, ZP - 0.1, ZP, 'concreto', LOSA);
  }

  // ---------- back facade: wide windows between piers ----------
  const nb = 9, bw = (X1 - X0) / nb;
  for (let f = 1; f <= 3; f++) caja(X0, X1, f * H - 0.25, f * H + 0.05, ZB, ZB + 0.16, 'concreto', LOSA);
  for (let i = 0; i <= nb; i++) {
    const c = Math.min(X1 - 0.16, Math.max(X0 + 0.16, X0 + i * bw));
    caja(c - 0.16, c + 0.16, 0, HT, ZB, ZB + 0.14, 'concreto', MURO);
  }
  for (let i = 0; i < nb; i++) {
    const u0 = X0 + i * bw + 0.35, u1 = X0 + (i + 1) * bw - 0.35;
    for (let f = 0; f < 3; f++) {
      ventana('fondo', u0, u1, f * H + 0.9, f * H + 2.65, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      pano('fondo', u0, u1, f * H + 0.12, f * H + 0.82, ZB + 0.02, 'liso', 0x8f877c);
    }
    ventana('fondo', u0, u1, HT + 0.12, HT + 2.35, PZ1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  caja(X0, X1, HT, HT + 0.35, ZB - 0.15, ZB, 'concreto', MURO);
  baranda('fondo', X0 + 0.3, X1 - 0.3, HT + 0.35, ZB - 0.08, {alto: 0.65, color: OSC, cada: 0.25});

  // terrace frame: dark posts and beams
  for (let i = 0; i <= nb; i++) {
    const c = Math.min(X1 - 0.4, Math.max(X0 + 0.4, X0 + i * bw));
    caja(c - 0.06, c + 0.06, HT, HP - 0.25, ZB - 0.3, ZB - 0.18, 'metal', OSC);
    caja(c - 0.06, c + 0.06, HP - 0.25, HP - 0.1, PZ1, ZB - 0.18, 'metal', OSC);
  }
  caja(X0 + 0.3, X1 - 0.3, HP - 0.25, HP - 0.1, ZB - 0.3, ZB - 0.18, 'metal', OSC);

  // ---------- blank end walls with raking terrace screens ----------
  for (const [a, b] of [[X0, X0 + 0.25], [X1 - 0.25, X1]]) {
    const yLow = 10.1;
    for (const x of [a, b]) {
      cuad([x, HT, PZ1], [x, HT, ZB], [x, yLow, ZB], [x, HP, PZ1], 'liso', CLARO);
      cuad([x, HT, ZF], [x, HT, PZ0], [x, HP, PZ0], [x, yLow, ZF], 'liso', CLARO);
    }
    cuad([a, HP, PZ1], [b, HP, PZ1], [b, yLow, ZB], [a, yLow, ZB], 'liso', LOSA);
    cuad([a, HP, PZ0], [b, HP, PZ0], [b, yLow, ZF], [a, yLow, ZF], 'liso', LOSA);
    pano('fondo', a, b, HT, yLow, ZB, 'liso', CLARO);
    pano('frente', a, b, HT, yLow, ZF, 'liso', CLARO);
  }
  // dark construction joint below the top storey
  caja(X1, X1 + 0.03, HT - 0.06, HT + 0.03, ZF, ZB, 'liso', JUNTA);
  caja(X0 - 0.03, X0, HT - 0.06, HT + 0.03, ZF, ZB, 'liso', JUNTA);
  // faint formwork joints on the visible end wall
  for (const y of [H, 2 * H]) pano('der', ZF, ZB, y - 0.02, y + 0.02, X1 + 0.01, 'liso', 0xa5a29a);
  // weathered base
  pano('der', ZF, ZB, 0, 0.5, X1 + 0.012, 'concreto', 0x96928a);
  pano('izq', ZF, ZB, 0, 0.5, X0 - 0.012, 'concreto', 0x96928a);

  // ---------- roof ----------
  techo(X0, X1, ZP, PZ1, HP + 0.02, 'concreto', PISO);
  for (const [a, b] of alas) {
    techo(a, b, PZ0, ZP, HP + 0.02, 'concreto', PISO);
    caja(a, b, HP - 0.05, HP + 0.25, PZ0 - 0.12, PZ0 + 0.08, 'concreto', LOSA);
  }
  for (const [a, b] of patios) caja(a, b, HP, HP + 0.25, ZP, ZP + 0.18, 'concreto', LOSA);
  caja(X0, X1, HP - 0.05, HP + 0.25, PZ1 - 0.08, PZ1 + 0.12, 'concreto', LOSA);
  caja(X0, X0 + 0.18, HP, HP + 0.25, PZ0, PZ1, 'concreto', LOSA);
  caja(X1 - 0.18, X1, HP, HP + 0.25, PZ0, PZ1, 'concreto', LOSA);

  // stair head and vents
  caja(14.2, 18.2, HP, 13.3, 5.2, 8.4, 'liso', CLARO);
  caja(14.1, 18.3, 13.25, 13.4, 5.1, 8.5, 'concreto', LOSA);
  pano('der', 6.2, 7.1, HP + 0.05, 13.1, 18.21, 'metal', OSC);
  for (const x of [6.5, 11.2, 21.6, 27.4]) {
    caja(x, x + 0.7, HP, HP + 0.8, 6.5, 7.2, 'concreto', MURO);
    caja(x - 0.08, x + 0.78, HP + 0.8, HP + 0.9, 6.42, 7.28, 'concreto', LOSA);
  }
}
