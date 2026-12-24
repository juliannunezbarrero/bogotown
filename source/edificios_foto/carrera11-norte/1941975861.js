export const medidas = { ancho: 17.9, fondo: 22.1, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6552, LAD2 = 0x7d4f41, BLANCO = 0xdcdad2, ALU = 0xa9adad, OSC = 0x3a3d40, GRIS = 0x8b8780;
  const VID = [0xaeb4b0, 0xb4b8b4, 0x7d8b98, 0x8696a6];
  const PISO = 2.65, S0 = 2.4, HV = 1.5;

  // ---------- helpers for walls of any orientation (A -> B, left to right seen from outside) ----------
  function eje(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L: L, p: (s, y, d) => [A[0] + ux * s + uz * d, y, A[1] + uz * s - ux * d] };
  }
  function muro(A, B, y0, ya, yb, mat, col){
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], yb, B[1]], [A[0], ya, A[1]], mat, col);
  }
  function barra(e, s0, s1, y0, y1, d, mat, col){
    const p = e.p, b = -0.02;
    cuad(p(s0, y0, d), p(s1, y0, d), p(s1, y1, d), p(s0, y1, d), mat, col);
    cuad(p(s0, y1, d), p(s1, y1, d), p(s1, y1, b), p(s0, y1, b), mat, col);
    cuad(p(s0, y0, b), p(s1, y0, b), p(s1, y0, d), p(s0, y0, d), mat, col);
    cuad(p(s0, y0, b), p(s0, y0, d), p(s0, y1, d), p(s0, y1, b), mat, col);
    cuad(p(s1, y0, d), p(s1, y0, b), p(s1, y1, b), p(s1, y1, d), mat, col);
  }
  function albardilla(A, ya, B, yb){
    const p = eje(A, B).p, L = eje(A, B).L, d = 0.06, h = 0.14;
    cuad(p(0, ya - h, d), p(L, yb - h, d), p(L, yb + 0.03, d), p(0, ya + 0.03, d), 'ladrillo', LAD2);
    cuad(p(0, ya + 0.03, d), p(L, yb + 0.03, d), p(L, yb + 0.03, -0.25), p(0, ya + 0.03, -0.25), 'ladrillo', LAD2);
    cuad(p(0, ya - h, 0), p(L, yb - h, 0), p(L, yb - h, d), p(0, ya - h, d), 'ladrillo', LAD2);
  }
  function reja(e, s0, s1, y0, y1){
    const W = s1 - s0, H = y1 - y0, g = 0.025, d = 0.075;
    for (let c = -H + 0.15; c < W; c += 0.3) {
      const t0 = Math.max(0, -c), t1 = Math.min(H, W - c - g);
      if (t1 - t0 < 0.08) continue;
      const a = Math.max(0, c + t0), b = c + t1;
      cuad(e.p(s0 + a, y0 + t0, d), e.p(s0 + a + g, y0 + t0, d), e.p(s0 + b + g, y0 + t1, d), e.p(s0 + b, y0 + t1, d), 'liso', 0xc9c8c0);
      cuad(e.p(s1 - a, y0 + t0, d), e.p(s1 - a - g, y0 + t0, d), e.p(s1 - b - g, y0 + t1, d), e.p(s1 - b, y0 + t1, d), 'liso', 0xc9c8c0);
    }
  }
  // window with white lintel, aluminium frame and unequal panes
  function vent(e, s0, s1, y0, y1, cortes, k, jambaI, jambaD){
    cuad(e.p(s0, y0, 0.025), e.p(s1, y0, 0.025), e.p(s1, y1, 0.025), e.p(s0, y1, 0.025), 'vidrio', VID[k]);
    barra(e, s0, s1, y1 - 0.02, y1 + 0.15, 0.15, 'concreto', BLANCO);
    barra(e, s0, s1, y0 - 0.02, y0 + 0.05, 0.07, 'metal', ALU);
    barra(e, s0, s0 + (jambaI ? 0.1 : 0.05), y0, y1, jambaI ? 0.12 : 0.07, jambaI ? 'concreto' : 'metal', jambaI ? BLANCO : ALU);
    barra(e, s1 - (jambaD ? 0.1 : 0.05), s1, y0, y1, jambaD ? 0.12 : 0.07, jambaD ? 'concreto' : 'metal', jambaD ? BLANCO : ALU);
    for (const c of cortes) {
      const s = s0 + (s1 - s0) * c;
      barra(e, s - 0.03, s + 0.03, y0, y1, 0.06, 'metal', ALU);
    }
    if (k === 0) reja(e, s0 + 0.08, s1 - 0.08, y0 + 0.05, y1 - 0.03);
  }

  // ---------- volumes ----------
  // left front wing, with the recessed garage opening
  caja(0, 9.3, 2.1, 12.9, 2.2, 12.6, 'ladrillo', LAD);
  caja(0, 5.6, 0, 2.1, 2.2, 12.6, 'ladrillo', LAD);
  caja(9.0, 9.3, 0, 2.1, 2.2, 12.6, 'ladrillo', LAD);
  caja(5.6, 9.0, 0, 2.1, 2.75, 12.6, 'metal', 0x858b90);
  // core and rear wing
  caja(9.3, 11.2, 0, 12.9, 2.2, 17, 'ladrillo', LAD);
  caja(7, 9.3, 0, 12.9, 12.6, 17, 'ladrillo', LAD);
  caja(0, 11.2, 0, 12.65, 17, 21.9, 'ladrillo', LAD);
  caja(11.2, 14.9, 0, 12.65, 12.7, 21.9, 'ladrillo', LAD);
  caja(14.9, 17.8, 3.95, 12.65, 12.7, 21.9, 'ladrillo', LAD);
  caja(14.9, 17.3, 0, 3.95, 13.2, 15.2, 'ladrillo', LAD);
  caja(14.9, 17.8, 0, 3.95, 15.2, 21.9, 'ladrillo', LAD);

  // oblique walls of the left courtyard
  muro([4.6, 12.6], [7, 15.3], 0, 12.9, 12.9, 'ladrillo', LAD);
  muro([7, 15.3], [4.8, 17], 0, 12.9, 12.9, 'ladrillo', LAD);
  cuad([4.6, 12.9, 12.6], [7, 12.9, 12.6], [7, 12.9, 15.3], [5.8, 12.9, 13.95], 'concreto', GRIS);
  cuad([7, 12.9, 15.3], [7, 12.9, 17], [4.8, 12.9, 17], [5.9, 12.9, 16.15], 'concreto', GRIS);
  pano('fondo', 4.8, 11.2, 12.6, 12.9, 17, 'ladrillo', LAD);

  // projecting oblique block with rising top
  const P1 = [9.3, 2.2], P2 = [11.9, 0], P3 = [15.8, 4.5], P4 = [11.2, 8.5];
  const HB = 12.9, HA = 14.2;
  muro(P1, P2, 0, HB, HB, 'ladrillo', LAD);
  muro(P2, P3, 0, HB, HA, 'ladrillo', LAD);
  muro(P3, P4, 0, HA, HA, 'ladrillo', LAD);
  muro(P4, P1, 0, HA, HB, 'ladrillo', LAD);
  cuad([P1[0], HB, P1[1]], [P2[0], HB, P2[1]], [P3[0], HA, P3[1]], [P4[0], HA, P4[1]], 'concreto', GRIS);
  albardilla(P1, HB, P2, HB);
  albardilla(P2, HB, P3, HA);
  albardilla(P3, HA, P4, HA);

  // set-back right wing: oblique wall + frontal wall, roof falling to the right
  const Q = [14.9, 12.7], R = [17.8, 12.7];
  const hr = x => 13.9 - (x - 11.2) * 0.19;
  muro(P4, Q, 0, hr(11.2), hr(14.9), 'ladrillo', LAD);
  muro(Q, R, 12.6, hr(14.9), hr(17.8), 'ladrillo', LAD);
  cuad([11.2, hr(11.2), 8.5], [14.9, hr(14.9), 12.7], [13.05, hr(13.05), 12.7], [11.2, hr(11.2), 12.7], 'concreto', GRIS);
  cuad([11.2, hr(11.2), 12.7], [17.8, hr(17.8), 12.7], [17.8, hr(17.8), 17], [11.2, hr(11.2), 17], 'concreto', GRIS);
  muro([11.2, 17], [17.8, 17], 12.6, hr(11.2), hr(17.8), 'ladrillo', LAD);
  muro([11.2, 8.5], [11.2, 17], 12.6, hr(11.2), hr(11.2), 'ladrillo', LAD);
  albardilla(P4, hr(11.2), Q, hr(14.9));
  albardilla(Q, hr(14.9), R, hr(17.8));

  // flat roofs, copings and stair head
  techo(0.05, 9.3, 2.4, 12.55, 12.92, 'concreto', GRIS);
  techo(7, 11.15, 12.6, 16.95, 12.92, 'concreto', GRIS);
  techo(0.05, 17.75, 17.05, 21.85, 12.67, 'concreto', GRIS);
  albardilla([0, 2.2], 12.9, P1, 12.9);
  caja(0, 0.2, 12.9, 13.02, 2.2, 12.6, 'ladrillo', LAD2);
  caja(0, 17.8, 12.65, 12.8, 21.7, 21.9, 'ladrillo', LAD2);
  caja(0, 0.2, 12.65, 12.8, 17, 21.7, 'ladrillo', LAD2);
  caja(17.6, 17.8, 12.65, 12.8, 17, 21.7, 'ladrillo', LAD2);
  caja(7.6, 10.8, 12.9, 14.6, 13, 16.4, 'ladrillo', LAD);
  caja(7.5, 10.9, 14.6, 14.7, 12.9, 16.5, 'concreto', GRIS);

  // ---------- windows on the street side ----------
  const eI = eje([0, 2.2], P1), eG = eje(P2, P3), eO = eje(P4, Q), eF = eje(Q, R);
  const eB = eje([14.9, 13.2], [17.3, 13.2]);
  for (let k = 0; k < 4; k++) {
    const y0 = S0 + k * PISO, y1 = y0 + HV;
    vent(eI, 0.4, 4.2, y0, y1, [0.45, 0.83], k, false, true);
    vent(eI, 5.0, 9.15, y0, y1, [0.45, 0.83], k, false, true);
    vent(eG, 0.3, 4.1, y0, y1, [0.11, 0.86], k, false, true);
    if (k === 0) {
      vent(eO, 0.5, 5.3, y0, y1 - 0.02, [0.33, 0.66], k, false, false);
      vent(eB, 0.1, 2.05, y0, y1 - 0.12, [0.5], k, false, false);
    } else {
      vent(eO, 0.4, 5.56, y0, y1, [0.35, 0.68], k, false, false);
      vent(eF, 0.03, 2.8, y0, y1, [0.34, 0.45], k, false, false);
    }
  }
  // white slab edge under the overhanging upper floors
  barra(eF, 0, 2.9, 3.93, 4.08, 0.15, 'concreto', BLANCO);
  caja(14.9, 17.8, 3.88, 3.95, 12.7, 15.2, 'concreto', BLANCO);

  // semi-basement opening in the set-back wing
  cuad(eO.p(0.6, 0.35, 0.02), eO.p(4.6, 0.35, 0.02), eO.p(4.6, 0.95, 0.02), eO.p(0.6, 0.95, 0.02), 'liso', 0x202224);
  barra(eO, 0.5, 4.8, 0.95, 1.08, 0.12, 'concreto', BLANCO);

  // garage door ribs, frame and lock
  for (let i = 0; i < 12; i++) {
    const x = 5.66 + i * 0.28;
    caja(x, x + 0.12, 0.05, 2.02, 2.68, 2.76, 'metal', 0x9da3a7);
  }
  caja(5.6, 9.0, 2.0, 2.1, 2.62, 2.76, 'metal', OSC);
  caja(8.5, 8.75, 0.9, 1.05, 2.62, 2.7, 'metal', 0x25272a);
  // floodlight above the garage and small plaque on the oblique block
  barra(eI, 7.1, 7.3, 2.18, 2.3, 0.14, 'metal', 0x1c1d1f);
  barra(eG, 4.4, 4.65, 1.4, 1.65, 0.04, 'liso', 0xd8dad8);

  // drain pipe / cables at the inner corner
  caja(9.2, 9.25, 2.3, 12.7, 2.13, 2.21, 'metal', 0x4a403c);

  // ---------- courtyard and rear windows ----------
  for (let k = 0; k < 4; k++) {
    const y0 = S0 + k * PISO, y1 = y0 + HV;
    ventana('fondo', 1.0, 3.6, y0, y1, 12.6, { vidrio: VID[k], marco: ALU, nx: 2 });
    ventana('frente', 1.0, 3.8, y0, y1, 17, { vidrio: VID[k], marco: ALU, nx: 2 });
  }
  rejilla(0.4, 17.4, S0 - 0.55, S0 - 0.55 + 4 * PISO, 5, 4, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.55, y0 + 0.55 + HV, 21.9, { vidrio: 0x8b97a0, marco: ALU, nx: 3 });
    pano('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.57 + HV, y0 + 0.72 + HV, 21.93, 'concreto', BLANCO);
  });
  pano('fondo', 8.2, 9.6, 0, 1.9, 21.93, 'metal', OSC);
}
