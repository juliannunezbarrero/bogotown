export const medidas = { ancho: 36.3, fondo: 80.3, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87c5d, BR2 = 0xab7053, COP = 0x59443a, ROOF = 0x8d8880;
  const MAR = 0xb3aa9c, BLA = 0xd9dad6, VID = 0x46525c, VCL = 0xa9b4ba, CON = 0x8f8478, OSC = 0x4b403a;

  // flat roof with a raised dark coping around its edge
  function remate(x0, x1, z0, z1, y){
    const o = 0.05, w = 0.3, h = 0.14;
    techo(x0, x1, z0, z1, y + 0.02, 'concreto', ROOF);
    caja(x0 - o, x1 + o, y, y + h, z0 - o, z0 + w, 'concreto', COP);
    caja(x0 - o, x1 + o, y, y + h, z1 - w, z1 + o, 'concreto', COP);
    caja(x0 - o, x0 + w, y, y + h, z0 + w, z1 - w, 'concreto', COP);
    caja(x1 - w, x1 + o, y, y + h, z0 + w, z1 - w, 'concreto', COP);
  }

  // ---------- MAIN BLOCK ----------
  const L = 1.7, R = 21.8, ZB = 17.9, HM = 10.3, HS = 10.8;
  caja(L, R, 0, 7.9, 1.5, ZB, 'ladrillo', BR);
  caja(L, R, 7.9, HM, 3.5, ZB, 'ladrillo', BR);
  remate(L, R, 3.5, ZB, HM);

  // end slabs, slightly taller than the roof line
  for (const s of [[L, 4.1, L, 4.5], [19.4, R, 19.0, R]]) {
    caja(s[2], s[3], 0, 6.7, 0.35, 1.5, 'ladrillo', BR);
    caja(s[0], s[1], 6.7, 7.9, 0.35, 1.5, 'ladrillo', BR);
    caja(s[0], s[1], 7.9, HS, 0.35, 3.5, 'ladrillo', BR);
    caja(s[0] - 0.05, s[1] + 0.05, HS, HS + 0.14, 0.28, 3.55, 'concreto', COP);
  }

  // projecting brick band / terrace parapet
  caja(3.5, 20.0, 6.7, 7.9, 0, 1.5, 'ladrillo', BR);
  caja(3.43, 20.07, 7.9, 8.02, -0.07, 0.35, 'concreto', COP);
  techo(4.1, 19.4, 0.35, 3.5, 7.92, 'concreto', ROOF);

  // upper wall above the terrace openings
  caja(4.1, 19.4, 9.05, HM, 0.7, 3.5, 'ladrillo', BR);
  caja(4.1, 19.4, HM, HM + 0.14, 0.63, 3.5, 'concreto', COP);
  caja(4.1, 4.4, 7.9, 9.05, 0.7, 3.5, 'ladrillo', BR);
  caja(11.3, 12.2, 7.9, 9.05, 0.7, 3.5, 'ladrillo', BR);
  caja(18.9, 19.4, 7.9, 9.05, 0.7, 3.5, 'ladrillo', BR);
  for (const t of [[4.4, 11.3], [12.2, 18.9]]) {
    pano('frente', t[0], t[1], 7.93, 9.05, 3.47, 'liso', OSC);
    const n = 7, d = (t[1] - t[0]) / n;
    for (let i = 1; i < n; i++) {
      const x = t[0] + d * i;
      caja(x - 0.09, x + 0.09, 8.72, 9.05, 0.85, 3.47, 'concreto', CON);
    }
  }

  // two tall glazed bays, recessed between brick piers
  caja(11.05, 12.45, 0, 6.7, 0.35, 1.5, 'ladrillo', BR);
  for (const b of [[4.5, 11.05], [12.45, 19.0]]) {
    caja(b[0], b[1], 0, 0.9, 0.55, 1.5, 'ladrillo', BR2);
    caja(b[0], b[1], 0.9, 1.0, 0.48, 1.5, 'concreto', CON);
    pano('frente', b[0], b[1], 6.2, 6.7, 1.47, 'liso', OSC);
    ventana('frente', b[0], b[1], 1.0, 2.1, 1.48, {vidrio: VID, marco: MAR, nx: 5, ny: 1, saliente: 0.1});
    ventana('frente', b[0], b[1], 2.1, 4.1, 1.48, {vidrio: VCL, marco: MAR, nx: 5, ny: 2, saliente: 0.1});
    ventana('frente', b[0], b[1], 4.1, 6.2, 1.48, {vidrio: VID, marco: MAR, nx: 5, ny: 2, saliente: 0.1});
    for (let i = 1; i < 5; i += 2) {
      const x = b[0] + (b[1] - b[0]) * i / 5;
      caja(x - 0.07, x + 0.07, 1.0, 6.7, 1.22, 1.5, 'metal', MAR);
    }
  }

  // side walls: high window on the left, service door on the right
  ventana('izq', 5.2, 8.4, 6.0, 8.3, L, {vidrio: VID, marco: BLA, nx: 3, ny: 3});
  ventana('izq', 11.5, 14.7, 6.0, 8.3, L, {vidrio: VID, marco: BLA, nx: 3, ny: 3});
  caja(R, R + 0.05, 0, 2.6, 3.6, 6.2, 'metal', 0x7d6f68);
  for (let i = 1; i < 4; i++) pano('der', 3.6, 6.2, i * 0.65, i * 0.65 + 0.04, R + 0.06, 'metal', 0x594f4a);
  // courtyard side of the main block
  rejilla(9.6, 21.2, 0.6, 9.6, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1, ZB, {vidrio: VID, marco: BLA, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0.45});

  // ---------- RECESSED CONNECTOR ----------
  caja(R, 26.5, 0, 9.7, 10, ZB, 'ladrillo', BR2);
  techo(R, 26.5, 10, ZB, 9.72, 'concreto', ROOF);
  caja(R, 25.5, 9.7, 9.84, 9.94, 10.3, 'concreto', COP);
  caja(R, 26.5, 9.7, 9.84, 17.6, ZB, 'concreto', COP);
  ventana('frente', 22.3, 24.7, 6.9, 8.3, 10, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 22.3, 24.7, 3.8, 5.2, 10, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 22.5, 24.5, 0, 2.5, 10, {vidrio: VID, marco: 0x5b6470, nx: 2, ny: 1});
  caja(22.2, 24.8, 2.6, 2.78, 9.2, 10, 'concreto', CON);

  // ---------- RIGHT TOWER (oblique) ----------
  const HT = 12;
  const A = [24.3, 6.25], B = [30.7, 4.25], C = [34.0, 20.3], D = [27.6, 22.3];
  function sis(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    return { len: len, pt: (s, y, d) => [P[0] + ux * s + uz * d, y, P[1] + uz * s - ux * d] };
  }
  function plano(S, s0, s1, y0, y1, d, mat, col){
    cuad(S.pt(s0, y0, d), S.pt(s1, y0, d), S.pt(s1, y1, d), S.pt(s0, y1, d), mat, col);
  }
  function bloque(S, s0, s1, y0, y1, d0, d1, mat, col){
    plano(S, s0, s1, y0, y1, d1, mat, col);
    cuad(S.pt(s0, y1, d0), S.pt(s1, y1, d0), S.pt(s1, y1, d1), S.pt(s0, y1, d1), mat, col);
    cuad(S.pt(s0, y0, d0), S.pt(s1, y0, d0), S.pt(s1, y0, d1), S.pt(s0, y0, d1), mat, col);
    cuad(S.pt(s0, y0, d0), S.pt(s0, y0, d1), S.pt(s0, y1, d1), S.pt(s0, y1, d0), mat, col);
    cuad(S.pt(s1, y0, d0), S.pt(s1, y0, d1), S.pt(s1, y1, d1), S.pt(s1, y1, d0), mat, col);
  }
  function ventOb(S, s0, s1, y0, y1, xs, ys, vid){
    plano(S, s0, s1, y0, y1, 0.02, 'vidrio', vid);
    const g = 0.035;
    for (const f of xs) {
      const s = s0 + (s1 - s0) * f;
      bloque(S, s - g, s + g, y0, y1, 0, 0.07, 'metal', BLA);
    }
    for (const f of ys) {
      const y = y0 + (y1 - y0) * f;
      bloque(S, s0 - g, s1 + g, y - g, y + g, 0, 0.07, 'metal', BLA);
    }
    bloque(S, s0 - 0.08, s1 + 0.08, y0 - 0.14, y0 - 0.03, 0, 0.13, 'concreto', COP);
  }
  const F = sis(A, B), SD = sis(B, C), SF = sis(C, D), SI = sis(D, A);
  for (const S of [F, SD, SF, SI]) {
    plano(S, 0, S.len, 0, HT, 0, 'ladrillo', BR);
    bloque(S, 0, S.len, HT, HT + 0.15, -0.3, 0.05, 'concreto', COP);
  }
  cuad([A[0], HT, A[1]], [B[0], HT, B[1]], [C[0], HT, C[1]], [D[0], HT, D[1]], 'concreto', ROOF);

  // top window: glass above, pale panels below
  ventOb(F, 1.4, 5.55, 8.95, 10.2, [0, 0.14, 0.5, 0.86, 1], [0, 0.5, 1], VID);
  plano(F, 1.4, 5.55, 7.5, 8.92, 0.03, 'liso', 0xc3cdcd);
  for (const f of [0, 0.5, 1]) {
    const s = 1.4 + 4.15 * f;
    bloque(F, s - 0.035, s + 0.035, 7.5, 8.92, 0, 0.07, 'metal', BLA);
  }
  for (const y of [7.53, 7.98, 8.44]) bloque(F, 1.4, 5.55, y - 0.025, y + 0.025, 0, 0.06, 'metal', BLA);
  bloque(F, 1.3, 5.65, 7.36, 7.48, 0, 0.13, 'concreto', COP);
  // middle window
  ventOb(F, 1.6, 5.75, 5.1, 6.6, [0, 0.14, 0.28, 0.5, 0.72, 0.86, 1], [0, 0.35, 0.68, 1], VID);

  // lettering on the brick, drawn as small strokes
  const TIN = 0x4d3f47;
  const LET = {
    A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755',
    I: '72227', L: '44447', M: '57755', N: '65555', O: '75557', R: '65655', T: '72222', U: '55557'
  };
  function texto(S, str, s0, yTop, c){
    for (let k = 0; k < str.length; k++) {
      const g = LET[str[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        const v = Number(g[r]);
        let i = 0;
        while (i < 3) {
          if (v & (4 >> i)) {
            let j = i;
            while (j < 3 && (v & (4 >> j))) j++;
            const s = s0 + (k * 4 + i) * c;
            plano(S, s, s + (j - i) * c, yTop - (r + 1) * c, yTop - r * c, 0.02, 'liso', TIN);
            i = j;
          } else i++;
        }
      }
    }
  }
  texto(F, 'COLEGIO FRIEDRICH NAUMANN', 1.65, 3.1, 0.043);
  texto(F, 'BOGOTA', 3.75, 3.8, 0.068);
  // city shield, divider and star of the logo
  plano(F, 2.5, 2.98, 3.82, 3.95, 0.02, 'liso', TIN);
  plano(F, 2.5, 2.6, 3.5, 3.82, 0.02, 'liso', TIN);
  plano(F, 2.88, 2.98, 3.5, 3.82, 0.02, 'liso', TIN);
  plano(F, 2.68, 2.8, 3.55, 3.75, 0.02, 'liso', TIN);
  plano(F, 2.56, 2.92, 3.4, 3.5, 0.02, 'liso', TIN);
  plano(F, 3.38, 3.41, 3.35, 3.95, 0.02, 'liso', TIN);
  cuad(F.pt(5.1, 3.88, 0.02), F.pt(5.25, 3.83, 0.02), F.pt(5.4, 3.98, 0.02), F.pt(5.22, 4.08, 0.02), 'liso', TIN);

  // right flank windows
  for (const s of [4.2, 10.6]) {
    ventOb(SD, s, s + 2.4, 3.9, 5.5, [0, 0.5, 1], [0, 0.5, 1], VID);
    ventOb(SD, s, s + 2.4, 7.4, 9.0, [0, 0.5, 1], [0, 0.5, 1], VID);
  }

  // ---------- REAR CLASSROOM WINGS ----------
  // left wing
  caja(0.4, 8.6, 0, 7.4, ZB, 61.7, 'ladrillo', BR);
  remate(0.4, 8.6, ZB, 61.7, 7.4);
  rejilla(19, 61, 0.3, 7.1, 9, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0 + 0.6, y1, 8.6, {vidrio: VID, marco: BLA, nx: 4, ny: 2});
  }, {margenX: 0.5, margenY: 0.4});
  rejilla(1, 8, 0.3, 7.1, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1, 61.7, {vidrio: VID, marco: BLA, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0.4});
  caja(8.6, 8.68, 3.62, 3.8, 18.4, 61.7, 'concreto', CON);

  // right wing: narrow neck and wider rear body
  caja(26.7, 31.2, 0, 10.2, 20.5, 39, 'ladrillo', BR);
  remate(26.7, 31.2, 22.4, 39, 10.2);
  caja(26.7, 35.3, 0, 10.2, 39, 74, 'ladrillo', BR);
  remate(26.7, 35.3, 39, 74, 10.2);
  rejilla(23, 73.5, 0.3, 9.9, 10, 3, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0 + 0.6, y1, 26.7, {vidrio: VID, marco: BLA, nx: 4, ny: 2});
  }, {margenX: 0.5, margenY: 0.4});
  rejilla(40, 73, 0.3, 9.9, 6, 3, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0 + 0.8, y1, 35.3, {vidrio: VID, marco: BLA, nx: 3, ny: 2});
  }, {margenX: 0.9, margenY: 0.4});
  rejilla(23.5, 38, 0.3, 9.9, 3, 3, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0 + 0.8, y1, 31.2, {vidrio: VID, marco: BLA, nx: 3, ny: 2});
  }, {margenX: 0.8, margenY: 0.4});
  rejilla(27.2, 34.8, 0.3, 9.9, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.8, y1, 74, {vidrio: VID, marco: BLA, nx: 3, ny: 2});
  }, {margenX: 0.5, margenY: 0.4});
}
