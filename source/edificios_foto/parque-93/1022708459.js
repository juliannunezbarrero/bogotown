export const medidas = { ancho: 17.1, fondo: 33.9, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 4.2, X1 = 17.0, Z0 = 5.6, Z1 = 28.8, H = 19, HB = 15.6;
  const NEGRO = 0x23272c, MARCO = 0x2b3138, PANEL = 0x3a4047, GRIS = 0x8f9190;
  const GL = [0x71879b, 0x687e93, 0x7b90a2], GS = 0x4b5e72, GC = 0x7d8791;
  const K = 1.05, NC = 12, NL = 22;
  const zC = Z0 + (H - 15.75) * K, zD = Z1 - (H - 15.75) * K;
  const ys = [0, 0.55, 3.1, 3.8, 4.6, 7.1, 7.8, 10.4, 11.1, 13.7, 14.4, HB];
  const claro = [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1];
  const cx = i => X0 + (X1 - X0) * i / NC;
  const cz = i => Z0 + (Z1 - Z0) * i / NL;
  const crF = x => 15.75 + 3.1 * (x - X0) / (X1 - X0);
  const crB = x => 15.75 + 3.1 * (X1 - x) / (X1 - X0);
  const hL = z => z < zC ? H - (zC - z) / K : H;
  const hR = z => z > zD ? H - (z - zD) / K : H;

  const barra = (cara, a0, a1, y0, y1, d, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, Z0 - d, Z0, 'metal', col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, Z1, Z1 + d, 'metal', col);
    else if (cara === 'izq') caja(X0 - d, X0, y0, y1, a0, a1, 'metal', col);
    else caja(X1, X1 + d, y0, y1, a0, a1, 'metal', col);
  };

  // ---------- main glass tower: solid body ----------
  caja(X0, X1, 0, HB, Z0, Z1, 'liso', NEGRO);
  // roof plane
  cuad([X0, H, zC], [X1, H, Z0 + 0.16], [X1, H, zD], [X0, H, Z1 - 0.16], 'concreto', 0x6f7274);

  // ---------- front and back curtain walls with folded crowns ----------
  for (const cara of ['frente', 'fondo']) {
    const f = cara === 'frente';
    const s = f ? -1 : 1;
    const p = f ? Z0 - 0.02 : Z1 + 0.02;
    const cr = f ? crF : crB;
    const r0 = f ? 0 : 3;
    for (let i = 0; i < NC; i++) {
      const a = cx(i), b = cx(i + 1);
      for (let r = r0; r < ys.length - 1; r++) {
        pano(cara, a, b, ys[r], ys[r + 1], p, 'vidrio', claro[r] ? GL[(i * 2 + r) % 3] : GS);
      }
      // vertical glass below the diagonal crease
      cuad([a, HB, p], [b, HB, p], [b, cr(b), p], [a, cr(a), p], 'vidrio', GL[i % 3]);
      // leaning glass above the crease
      cuad([a, cr(a), p], [b, cr(b), p],
           [b, H, p - s * (H - cr(b)) * K], [a, H, p - s * (H - cr(a)) * K], 'vidrio', GC);
    }
    for (let i = 0; i <= NC; i++) {
      const x = cx(i);
      const a = Math.max(X0, x - 0.025), b = Math.min(X1, x + 0.025);
      barra(cara, a, b, ys[r0], cr(x), 0.055, MARCO);
      const y = cr(x), e = 0.03;
      cuad([a, y + e, p + s * e], [b, y + e, p + s * e],
           [b, H + e, p - s * ((H - y) * K - e)], [a, H + e, p - s * ((H - y) * K - e)], 'metal', MARCO);
    }
    for (let r = r0; r < ys.length - 1; r++) barra(cara, X0, X1, ys[r], ys[r] + 0.05, 0.05, MARCO);
    // upper floor transom, only where the wall is still vertical
    if (f) barra(cara, cx(8), X1, 17.35, 17.4, 0.05, MARCO);
    else barra(cara, X0, cx(4), 17.35, 17.4, 0.05, MARCO);
    // diagonal crease
    const q = p + s * 0.045;
    cuad([X0, cr(X0) - 0.07, q], [X1, cr(X1) - 0.07, q], [X1, cr(X1) + 0.07, q], [X0, cr(X0) + 0.07, q], 'metal', NEGRO);
    // top edge trim
    const zt0 = p - s * (H - cr(X0)) * K, zt1 = p - s * (H - cr(X1)) * K;
    cuad([X0, H - 0.05, zt0 + s * 0.05], [X1, H - 0.05, zt1 + s * 0.05], [X1, H + 0.14, zt1], [X0, H + 0.14, zt0], 'metal', NEGRO);
  }

  // ---------- right side: full glass curtain wall ----------
  for (let i = 0; i < NL; i++) {
    const a = cz(i), b = cz(i + 1), p = X1 + 0.02;
    for (let r = 0; r < ys.length - 1; r++) {
      pano('der', a, b, ys[r], ys[r + 1], p, 'vidrio', claro[r] ? GL[(i + r) % 3] : GS);
    }
    cuad([p, HB, a], [p, HB, b], [p, hR(b), b], [p, hR(a), a], 'vidrio', GC);
  }
  for (let i = 0; i <= NL; i++) {
    const z = cz(i);
    barra('der', Math.max(Z0, z - 0.025), Math.min(Z1, z + 0.025), 0, hR(z) - 0.02, 0.05, MARCO);
  }
  for (let r = 1; r < ys.length; r++) barra('der', Z0, Z1, ys[r], ys[r] + 0.05, 0.045, MARCO);
  barra('der', Z0, zD + 1.5, 17.3, 17.35, 0.045, MARCO);

  // ---------- left side: dark panels with window groups ----------
  for (let i = 0; i < NL; i++) {
    const a = cz(i), b = cz(i + 1), p = X0 - 0.02;
    const col = i % 3 === 1 ? 0x40474e : PANEL;
    pano('izq', a, b, 0, HB, p, 'liso', col);
    cuad([p, HB, a], [p, HB, b], [p, hL(b), b], [p, hL(a), a], 'liso', col);
  }
  for (let i = 0; i <= NL; i++) {
    const z = cz(i);
    barra('izq', Math.max(Z0, z - 0.02), Math.min(Z1, z + 0.02), 0, hL(z) - 0.02, 0.04, NEGRO);
  }
  for (let r = 1; r < ys.length; r++) barra('izq', Z0, Z1, ys[r], ys[r] + 0.04, 0.035, NEGRO);
  barra('izq', zC, Z1, 17.3, 17.34, 0.035, NEGRO);
  for (const [y0, y1] of [[4.65, 7.1], [7.85, 10.4], [11.15, 13.7], [14.45, 16.7]]) {
    const g = y0 > 14 ? [[3, 6], [8, 15], [17, 21]] : [[1, 6], [8, 15], [17, 21]];
    for (const [a, b] of g) {
      ventana('izq', cz(a), cz(b), y0, y1, X0 - 0.02, {vidrio: 0x66808f, marco: NEGRO, nx: b - a, ny: 1});
    }
  }
  // dark corner fin and sloping crown edge on the left
  caja(X0 - 0.08, X0 + 0.1, 0, 15.75, Z0 - 0.09, Z0 + 0.12, 'metal', NEGRO);
  cuad([X0 - 0.05, 15.6, Z0], [X0 - 0.05, 15.85, Z0], [X0 - 0.05, H + 0.1, zC], [X0 - 0.05, H - 0.15, zC], 'metal', NEGRO);

  // ---------- roof ----------
  caja(X0, X0 + 0.15, H - 0.05, H + 0.2, zC, Z1 - 0.3, 'metal', NEGRO);
  caja(X1 - 0.15, X1, H - 0.05, H + 0.2, Z0 + 0.3, zD, 'metal', NEGRO);
  caja(7, 12.5, H - 0.05, 20.6, 13, 20, 'metal', 0x4a4f55);
  caja(6.9, 12.6, 20.6, 20.75, 12.9, 20.1, 'metal', NEGRO);
  rejilla(13.2, 19.8, 19.4, 20.4, 5, 1, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 6.97, 'metal', 0x353a40);
    pano('der', a0, a1, y0, y1, 12.53, 'metal', 0x353a40);
  }, {margenX: 0.12, margenY: 0.05});
  caja(13.4, 15, H - 0.05, 20, 15, 17, 'metal', 0x8b8f92);
  baranda('der', 9, 24.5, H, 16.6, {alto: 1, color: 0xa4a8ab, cada: 1.2});

  // ---------- entrance portal ----------
  const PZ = 5.02, PA = 5.3, PB = 9.95;
  caja(PA, PA + 0.3, 0, 3.5, PZ, Z0, 'metal', GRIS);
  caja(PB - 0.3, PB, 0, 3.5, PZ, Z0, 'metal', GRIS);
  caja(PA - 0.03, PB + 0.03, 3.45, 3.76, PZ - 0.02, Z0, 'metal', 0xa9abaa);
  // splayed right jamb
  cuad([PB - 0.3, 0, PZ], [PB - 0.3, 3.45, PZ], [PB - 0.62, 3.45, Z0 - 0.07], [PB - 0.62, 0, Z0 - 0.07], 'metal', 0x777a7b);
  caja(PA + 0.3, PB - 0.3, 3.2, 3.45, Z0 - 0.2, Z0, 'metal', 0x4a4d50);
  pano('frente', PA + 0.3, PB - 0.3, 0, 3.2, Z0 - 0.065, 'liso', 0x1b1d20);
  ventana('frente', PA + 0.32, PB - 0.62, 0.05, 3.2, Z0 - 0.08, {vidrio: 0x2e363b, marco: 0x55595c, grosor: 0.06, nx: 2, ny: 1});
  caja(PA + 0.3, PB - 0.3, 0, 0.05, PZ, Z0, 'concreto', 0x5b5d5e);
  // vertical door handles
  caja(7.3, 7.34, 0.9, 1.9, Z0 - 0.17, Z0 - 0.08, 'metal', 0xb8bbbd);
  caja(7.6, 7.64, 0.9, 1.9, Z0 - 0.17, Z0 - 0.08, 'metal', 0xb8bbbd);
  // dark cladding between the portal and the annex
  caja(PB, X1, 0, 3.8, Z0 - 0.08, Z0, 'liso', 0x2c3138);

  // signs
  aviso('frente', 7.1, 8.2, 3.51, 3.71, PZ - 0.03, '11A-31', {fondo: 0xa9abaa, tinta: 0x202224});
  aviso('frente', 7.65, 9.15, 3.79, 4.05, Z0 - 0.09, 'HOTEL', {fondo: 0x35424f, tinta: 0xf2f4f5});
  aviso('frente', 6.35, 10.45, 4.08, 4.42, Z0 - 0.09, 'COLLECTION • 93', {fondo: 0x35424f, tinta: 0xf2f4f5});
  cuad([5.35, 3.84, Z0 - 0.075], [6.12, 3.78, Z0 - 0.075], [6.27, 4.5, Z0 - 0.075], [5.25, 4.68, Z0 - 0.075], 'liso', 0x8a98a5);
  aviso('frente', 5.42, 6.1, 3.94, 4.42, Z0 - 0.09, 'ghl', {fondo: 0x8a98a5, tinta: 0xf4f6f7});

  // ---------- restaurant annex in front, right ----------
  const AX = 10.2, AZ = 0.4, MAR = 0x3b2226, OSC = 0x2a2023;
  caja(AX, X1, 0, 1.6, AZ, Z0, 'ladrillo', 0x8b6858);
  caja(AX + 0.04, X1 - 0.02, 1.6, 3.35, AZ + 0.04, Z0, 'liso', OSC);
  caja(AX - 0.06, X1 + 0.03, 3.35, 3.55, AZ - 0.06, Z0, 'metal', MAR);
  techo(AX, X1, AZ, Z0 - 0.08, 3.56, 'metal', 0x35363a);
  for (const z of [AZ - 0.04, 2.9, 5.3]) caja(AX - 0.05, AX + 0.12, 0, 3.36, z, z + 0.18, 'metal', MAR);
  ventana('izq', 0.65, 2.85, 1.65, 3.3, AX + 0.02, {vidrio: 0x3a2c30, marco: MAR, nx: 2, ny: 1});
  ventana('izq', 3.15, 5.25, 1.65, 3.3, AX + 0.02, {vidrio: 0x3a2c30, marco: MAR, nx: 2, ny: 1});
  // red neon emblem
  pano('izq', 3.35, 4.35, 2.45, 3.05, AX - 0.06, 'liso', 0x8e2730);
  pano('izq', 3.42, 4.28, 2.52, 2.98, AX - 0.07, 'liso', 0x33191d);
  cuad([AX - 0.07, 2.35, 3.6], [AX - 0.07, 2.4, 4.5], [AX - 0.07, 2.05, 4.2], [AX - 0.07, 1.9, 3.95], 'liso', 0xc22f38);
  // annex street front: door and glazed bays
  for (const x of [AX, 11.75, 13.45, 15.15, X1 - 0.16]) caja(x, x + 0.16, 0, 3.36, AZ - 0.06, AZ + 0.12, 'metal', MAR);
  pano('frente', AX + 0.16, 11.75, 0, 1.65, AZ - 0.02, 'liso', OSC);
  ventana('frente', AX + 0.2, 11.7, 0.05, 3.3, AZ - 0.03, {vidrio: 0x35292d, marco: MAR, saliente: 0.05, nx: 2, ny: 2});
  for (const x of [11.75, 13.45, 15.15]) {
    ventana('frente', x + 0.2, x + 1.65, 1.65, 3.3, AZ, {vidrio: 0x3a2c30, marco: MAR, nx: 2, ny: 1});
  }

  // ---------- low grey service wing, left and rear ----------
  const PX = 0.15, PF = 14.1, PH = 3.4, PG = 0x74777a;
  caja(PX, X0, 0, PH, PF, 33.65, 'concreto', PG);
  caja(X0, 14.0, 0, PH, Z1, 33.65, 'concreto', PG);
  caja(PX, X0, PH, PH + 0.25, PF - 0.06, PF + 0.2, 'metal', 0x55585b);
  caja(PX, PX + 0.15, PH, PH + 0.25, PF, 33.65, 'concreto', 0x606366);
  caja(PX, 14.0, PH, PH + 0.25, 33.5, 33.65, 'concreto', 0x606366);
  techo(PX, X0 - 0.05, PF, 33.6, PH + 0.02, 'concreto', 0x7b7d7e);
  techo(X0, 13.95, Z1 + 0.06, 33.6, PH + 0.02, 'concreto', 0x7b7d7e);
  ventana('frente', 0.4, 1.0, 1.15, 3.1, PF, {vidrio: 0x9aa8ae, marco: 0x2f3336, nx: 2, ny: 1});
  pano('frente', 0.3, 3.95, 0, 0.75, PF - 0.02, 'metal', 0x26292c);
  for (let i = 0; i < 16; i++) {
    const x = 0.4 + i * 0.23;
    pano('frente', x, x + 0.05, 0.03, 0.72, PF - 0.035, 'metal', 0x50555a);
  }
  aviso('frente', 1.3, 2.7, 0.82, 1.05, PF - 0.03, 'ENTRADA', {fondo: 0xd2d4d3, tinta: 0x2a2c2e});
  rejilla(1.2, 13.4, 1.3, 2.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.65, {vidrio: 0x5f717d, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
}
