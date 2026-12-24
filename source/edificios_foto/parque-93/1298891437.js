export const medidas = { ancho: 20.0, fondo: 32.8, alto: 21.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0x6c6f73, STONE2 = 0x63666a, JOINT = 0x45484b, BEIGE = 0xa1988a, BEIGED = 0x857d70;
  const FRAME = 0xd3d7da, WOOD = 0x6b3d28, WOODD = 0x4a2b1e, CREAM = 0xcfcabb, DARK = 0x2b2a29;
  const X0 = 0.6, X1 = 15.38, Z0 = 0.5, Z1 = 32.6, YB = 3.5, YT = 19.4;
  const G = [0x35424d, 0x3d4b57, 0x303c46, 0x465561];

  // box projecting d metres outwards from a wall plane
  function sal(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){ return (cara === 'frente' || cara === 'izq') ? p - d : p + d; }

  // ---------- MASSING ----------
  caja(X0, X1, YB, 18.8, Z0, Z1, 'liso', STONE);
  caja(3, X1, 0, YB, 1, Z1, 'concreto', 0x77736b);
  // parapet
  caja(X0, X1, 18.8, YT, Z0, Z0 + 0.25, 'liso', STONE);
  caja(X0, X1, 18.8, YT, Z1 - 0.25, Z1, 'liso', STONE);
  caja(X0, X0 + 0.25, 18.8, YT, Z0 + 0.25, Z1 - 0.25, 'liso', STONE);
  caja(X1 - 0.25, X1, 18.8, YT, Z0 + 0.25, Z1 - 0.25, 'liso', STONE);
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, 18.82, 'concreto', 0x8b8a86);
  // rooftop plant volume
  caja(5, 13, 18.8, 21.1, 11, 27, 'liso', 0x74787c);
  caja(4.8, 13.2, 21.1, 21.3, 10.8, 27.2, 'metal', 0x565a5e);
  ventana('izq', 12, 26, 19.6, 20.9, 5, {vidrio: 0x4a5964, marco: FRAME, nx: 10, ny: 1});
  ventana('fondo', 5.6, 12.4, 19.6, 20.9, 27, {vidrio: 0x4a5964, marco: FRAME, nx: 5, ny: 1});
  caja(8, 9.4, 18.8, 19.8, 6, 7.4, 'metal', 0x9a9d9f);
  caja(10.4, 11.8, 18.8, 19.8, 6, 7.4, 'metal', 0x9a9d9f);

  // ---------- WINDOW BANDS ----------
  const ROWS = [4.6, 8.1, 11.6, 15.1], H = 2.85, SM = 0.48;

  // tipo: 3 = small pane top and bottom, 1 = top only, 2 = bottom only
  function banda(cara, p, a0, w, c0, c1, y0, tipo){
    const y1 = y0 + H;
    const cortes = [y0];
    if (tipo & 2) cortes.push(y0 + SM);
    if (tipo & 1) cortes.push(y1 - SM);
    cortes.push(y1);
    const pv = fuera(cara, p, 0.02);
    for (let c = c0; c < c1; c++){
      for (let k = 0; k < cortes.length - 1; k++){
        pano(cara, a0 + c * w, a0 + (c + 1) * w, cortes[k], cortes[k + 1], pv, 'vidrio', G[(c * 3 + k + Math.round(y0)) % 4]);
      }
    }
    const L = a0 + c0 * w, R = a0 + c1 * w;
    for (let c = c0; c <= c1; c++){
      const m = Math.min(Math.max(a0 + c * w, L + 0.035), R - 0.035);
      sal(cara, m - 0.035, m + 0.035, y0, y1, p, 0.08, 'metal', FRAME);
    }
    for (let k = 0; k < cortes.length; k++){
      const y = Math.min(Math.max(cortes[k], y0 + 0.035), y1 - 0.035);
      sal(cara, L, R, y - 0.035, y + 0.035, p, 0.07, 'metal', FRAME);
    }
  }

  // Both street facades: glazed corner at a0, stone pier at the far end
  function fachada(cara, p, a0, w, n, nf, fin){
    const A = c => a0 + c * w;
    const b0 = cara === 'frente' ? a0 - 0.1 : a0;
    banda(cara, p, a0, w, 0, n, ROWS[0], 3);
    banda(cara, p, a0, w, 0, n, ROWS[3], 3);
    banda(cara, p, a0, w, 0, nf, ROWS[1], 1);
    banda(cara, p, a0, w, 0, nf, ROWS[2], 2);
    banda(cara, p, a0, w, nf + 1, n, ROWS[1], 3);
    banda(cara, p, a0, w, nf + 1, n, ROWS[2], 3);
    // beige stone frame around the two middle storeys
    const yb = ROWS[0] + H, yt = ROWS[3];
    sal(cara, b0, A(nf), yb, ROWS[1], p, 0.1, 'concreto', BEIGE);
    sal(cara, b0, A(nf), ROWS[2] + H, yt, p, 0.1, 'concreto', BEIGE);
    sal(cara, A(nf), A(nf + 1), yb, yt, p, 0.1, 'concreto', BEIGE);
    sal(cara, a0, A(nf), ROWS[1] + H, ROWS[2], p, 0.03, 'concreto', BEIGED);
    const pj = fuera(cara, p, 0.108);
    for (let y = yb + 0.65; y < yt - 0.3; y += 0.65)
      pano(cara, A(nf), A(nf + 1), y, y + 0.02, pj, 'liso', 0x7d766b);
    pano(cara, a0, A(nf), yb + 0.32, yb + 0.34, pj, 'liso', 0x7d766b);
    pano(cara, a0, A(nf), yt - 0.33, yt - 0.31, pj, 'liso', 0x7d766b);
    // grey spandrels in the tall glazed section
    for (let r = 0; r < 3; r++)
      sal(cara, A(nf + 1), A(n), ROWS[r] + H, ROWS[r + 1], p, 0.03, 'liso', 0x56616a);
    // granite joints: lower band, crown and pier
    const q = fuera(cara, p, 0.012);
    for (let c = 1; c <= n; c++){
      pano(cara, A(c) - 0.012, A(c) + 0.012, YB, ROWS[0], q, 'liso', JOINT);
      if (c % 2 === 0) pano(cara, A(c) - 0.012, A(c) + 0.012, ROWS[3] + H, YT, q, 'liso', JOINT);
    }
    pano(cara, a0, fin, 18.68, 18.7, q, 'liso', JOINT);
    for (let y = ROWS[0]; y < YT - 0.3; y += 0.875)
      pano(cara, A(n), fin, y, y + 0.025, q, 'liso', JOINT);
  }
  const NF = 12, WF = (X1 - 1.7 - X0) / NF;
  const NL = 26, WL = (Z1 - 2.0 - Z0) / NL;
  fachada('frente', Z0, X0, WF, NF, 8, X1);
  fachada('izq', X0, Z0, WL, NL, 16, Z1);

  // ---------- BACK ----------
  for (let r = 1; r < 4; r++) banda('fondo', Z1, 3.7, 1.18, 0, 9, ROWS[r], 3);
  for (let y = ROWS[0]; y < YT - 0.3; y += 0.875){
    pano('fondo', X0, 3.7, y, y + 0.025, Z1 + 0.012, 'liso', JOINT);
    pano('fondo', 14.32, X1, y, y + 0.025, Z1 + 0.012, 'liso', JOINT);
  }
  pano('fondo', 4, 10, 0, 2.9, Z1 + 0.02, 'metal', 0x6d7478);
  for (let i = 1; i < 14; i++) pano('fondo', 4, 10, i * 0.2, i * 0.2 + 0.04, Z1 + 0.03, 'liso', 0x3f4447);

  // ---------- RIGHT SIDE (mostly blank) ----------
  for (let r = 1; r < 4; r++)
    for (let i = 0; i < 4; i++)
      ventana('der', 8 + i * 4.4, 10.4 + i * 4.4, ROWS[r] + 0.6, ROWS[r] + 2.4, X1, {vidrio: 0x3d4b57, marco: FRAME, nx: 2, ny: 1});
  for (let y = 5.475; y < YT - 0.3; y += 0.875)
    pano('der', Z0, Z1, y, y + 0.025, X1 + 0.012, 'liso', JOINT);

  // ---------- LEFT GROUND FLOOR: recessed entrance under the overhang ----------
  caja(0.9, 3, 0, YB, 29.6, 30.9, 'concreto', 0x9a8571);
  caja(0.9, 3, 0, YB, 25, 27.4, 'concreto', 0x9a8571);
  for (let y = 0.6; y < 3.4; y += 0.6){
    pano('izq', 29.6, 30.9, y, y + 0.025, 0.89, 'liso', 0x6b5b4d);
    pano('izq', 25, 27.4, y, y + 0.025, 0.89, 'liso', 0x6b5b4d);
  }
  ventana('izq', 27.5, 29.5, 0, 3.1, 3, {vidrio: 0x2e383d, marco: 0x8b8f92, nx: 2, ny: 1});
  ventana('izq', 31, 32.4, 0, 3.1, 3, {vidrio: 0x2e383d, marco: 0x8b8f92, nx: 1, ny: 1});
  caja(1.4, 3, 0, YB, 18, 25, 'liso', DARK);
  ventana('izq', 18.2, 24.9, 0.5, 3.3, 1.4, {vidrio: 0x36423f, marco: 0x3a2a22, nx: 5, ny: 1});
  // planters
  for (let i = 0; i < 3; i++) caja(0.75, 1.4, 0, 0.65, 18.6 + i * 2.1, 20.5 + i * 2.1, 'concreto', 0x8d8a83);

  // ---------- RESTAURANT WITH TIMBER PERGOLA ----------
  const PF = -0.85, PL = 0.2, XR = 19.75;
  caja(PL, 3, 0, 3.3, PF, 18, 'liso', DARK);
  caja(3, XR, 0, 3.3, PF, 1, 'liso', DARK);
  caja(X1, XR, 0, 3.3, 1, 2.6, 'liso', DARK);
  techo(X1, XR, PF, 2.6, 3.32, 'metal', 0x77706a);
  // perimeter beams
  caja(0.03, 19.85, 3.05, 3.34, PF - 0.2, PF, 'liso', WOOD);
  caja(0.03, PL, 3.05, 3.34, PF, 18, 'liso', WOOD);
  // rafters
  for (let i = 0; i < 14; i++){
    const x = 0.3 + i * 1.45;
    caja(x, x + 0.1, 3.3, 3.46, PF - 0.4, Z0, 'liso', WOODD);
  }
  for (let i = 0; i < 13; i++){
    const z = 0.6 + i * 1.42;
    caja(0.01, 0.7, 3.3, 3.46, z, z + 0.1, 'liso', WOODD);
  }

  // left side bays
  const nb = 7, bw = (18 - PF) / nb;
  for (let i = 0; i <= nb; i++){
    const z = Math.min(Math.max(PF + i * bw, PF + 0.1), 17.9);
    caja(0.06, PL, 0, 3.05, z - 0.1, z + 0.1, 'liso', WOOD);
  }
  for (let i = 0; i < nb; i++){
    const a = PF + i * bw + 0.12, b = PF + (i + 1) * bw - 0.12;
    pano('izq', a, b, 0, 0.55, PL - 0.02, 'liso', WOODD);
    pano('izq', a, b, 0.55, 1.45, PL - 0.02, 'vidrio', 0x33403f);
    pano('izq', a, b, 1.45, 3.05, PL - 0.03, 'liso', CREAM);
    sal('izq', a, b, 1.41, 1.47, PL, 0.05, 'liso', 0xb5b0a2);
    if (i === 1 || i === 3){
      for (let k = 0; k < 9; k++){
        const t0 = a + (b - a) * k / 9, t1 = t0 + (b - a) / 9 * 0.7;
        const h0 = 3.05 - 1.5 * (k + 1) / 9;
        pano('izq', t0, t1, h0, 3.05, PL - 0.06, 'liso', WOOD);
      }
      cuad([0.12, 3.05, a], [0.12, 2.9, a], [0.12, 1.4, b], [0.12, 1.55, b], 'liso', WOOD);
    }
  }

  // front bays
  const P = [0.3, 2.3, 4.4, 6.6, 8.75, 11.5, 13.25, 15.5, 19.65];
  for (let i = 0; i < P.length; i++)
    caja(P[i] - 0.1, P[i] + 0.1, 0, 3.05, PF - 0.14, PF, 'liso', i > 3 && i < 6 ? 0x7d4126 : WOOD);
  for (let i = 0; i < 4; i++){
    const a = P[i] + 0.1, b = P[i + 1] - 0.1;
    pano('frente', a, b, 0, 0.55, PF - 0.02, 'liso', WOODD);
    pano('frente', a, b, 0.55, 1.45, PF - 0.02, 'vidrio', 0x33403f);
    pano('frente', a, b, 1.45, 3.05, PF - 0.03, 'liso', CREAM);
    sal('frente', a, b, 1.41, 1.47, PF, 0.05, 'liso', 0xb5b0a2);
  }
  // slatted timber triangle, first bay
  for (let k = 0; k < 8; k++){
    const a = 0.4 + k * 0.225;
    pano('frente', a, a + 0.16, 1.5, 3.0 - k * 0.18, PF - 0.06, 'liso', WOOD);
  }
  // round timber sign on the post
  {
    const cx = 4.4, cy = 2.4, r = 0.42, s = 0.174, z = PF - 0.17;
    caja(cx - 0.12, cx + 0.12, cy - 0.12, cy + 0.12, z, PF, 'liso', WOODD);
    cuad([cx - r, cy - s, z], [cx + r, cy - s, z], [cx + r, cy + s, z], [cx - r, cy + s, z], 'liso', WOODD);
    cuad([cx - r, cy + s, z], [cx + r, cy + s, z], [cx + s, cy + r, z], [cx - s, cy + r, z], 'liso', WOODD);
    cuad([cx - s, cy - r, z], [cx + s, cy - r, z], [cx + r, cy - s, z], [cx - r, cy - s, z], 'liso', WOODD);
  }
  // glazed bay with poster
  pano('frente', 8.85, 13.15, 0, 0.5, PF - 0.02, 'liso', WOODD);
  ventana('frente', 8.85, 11.4, 0.5, 3.0, PF, {vidrio: 0x2c3738, marco: 0x4a3a30, nx: 1, ny: 1});
  pano('frente', 9.0, 9.85, 1.5, 2.95, PF - 0.08, 'liso', 0xc9a04a);
  aviso('frente', 9.1, 9.75, 2.15, 2.4, PF - 0.09, 'GANADORES', {fondo: 0xd8b968, tinta: 0x7a2a18});
  pano('frente', 10.85, 11.2, 2.1, 2.35, PF - 0.08, 'liso', 0xe8e8e4);
  // bay with steel grille
  ventana('frente', 11.6, 13.15, 0.5, 3.0, PF, {vidrio: 0x2c3738, marco: 0x222222, nx: 7, ny: 5, grosor: 0.04});
  sal('frente', 12.95, 13.3, 2.0, 2.95, PF, 0.2, 'liso', 0x7a3520);
  // entrance
  ventana('frente', 13.35, 14.0, 0, 3.0, PF, {vidrio: 0x39474a, marco: 0x3a2a22, nx: 1, ny: 1});
  pano('frente', 14.0, 15.0, 0, 2.95, PF - 0.02, 'liso', 0x17130f);
  ventana('frente', 15.0, 15.4, 0, 3.0, PF, {vidrio: 0x39474a, marco: 0x7a3520, nx: 1, ny: 1});
  aviso('frente', 15.05, 15.35, 1.35, 1.52, PF - 0.09, 'VISA', {fondo: 0x2a62b0, tinta: 0xffffff});
  // Da Quei Matti
  pano('frente', 15.6, 19.55, 0, 0.9, PF - 0.02, 'liso', WOODD);
  pano('frente', 15.6, 19.55, 0.9, 1.6, PF - 0.05, 'liso', 0x3a3560);
  for (let k = 0; k < 10; k++){
    const x = 15.9 + k * 0.335, u = (k - 4.5) / 5, y = 1.42 - 0.3 * u * u;
    pano('frente', x, x + 0.335, y - 0.1, y, PF - 0.06, 'liso', 0xb9a6a0);
    pano('frente', x + 0.08, x + 0.2, 0.92, 1.05, PF - 0.06, 'liso', k % 2 ? 0xc8553c : 0xd99a45);
  }
  ventana('frente', 15.6, 19.55, 1.6, 2.4, PF, {vidrio: 0x333d3e, marco: 0x6b3d28, nx: 2, ny: 1});
  sal('frente', 15.6, 19.55, 2.4, 3.2, PF, 0.22, 'liso', 0x4b3023);
  for (let k = 1; k < 5; k++)
    pano('frente', 15.6, 19.55, 2.4 + k * 0.16, 2.415 + k * 0.16, PF - 0.225, 'liso', 0x2c1b13);
  aviso('frente', 16.1, 19.1, 2.68, 3.16, PF - 0.24, 'Da Quei Matti', {fondo: 0x4b3023, tinta: 0xf4f1ea});
  aviso('frente', 15.8, 19.35, 2.45, 2.64, PF - 0.24, 'PIZZERIA - RISTORANTE - FORNO A LEGNA', {fondo: 0x4b3023, tinta: 0xf4f1ea});

  // ---------- LOW RIGHT WING ----------
  caja(X1, 19.8, 0, 5.4, 2.6, 4.15, 'concreto', 0xa89d8b);
  techo(X1, 19.8, 2.6, 4.15, 5.41, 'concreto', 0x8d877c);
  for (let y = 3.9; y < 5.3; y += 0.5) pano('frente', X1, 19.8, y, y + 0.02, 2.59, 'liso', 0x7f7668);
  baranda('frente', X1 + 0.05, 19.75, 5.4, 2.7, {alto: 0.35, color: 0x7d8082, cada: 1.1});
  // oven chimney
  caja(17.4, 17.7, 3.3, 4.8, 1.2, 1.5, 'metal', 0x5a3a30);
  caja(17.22, 17.88, 4.8, 4.9, 1.02, 1.68, 'metal', 0x4a3a34);
  caja(17.36, 17.74, 4.9, 5.0, 1.16, 1.54, 'metal', 0x4a3a34);
}
