export const medidas = { ancho: 54.2, fondo: 42.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5644, BRICK2 = 0x7c4839, DARK = 0x4a3a34, CONC = 0xa39789,
        ROOF = 0x77746f, GREEN = 0x76b82a, GLASS = 0x34434d, WHITE = 0xd5d6d2, STEEL = 0x8d9092;
  const H = 5.8, YR = 5.35, YF = 4.35;

  // Footprint, slightly inside the lot outline
  const A = [0.2, 0], B = [53.9, 0], C = [53.1, 31.9], F = [2.65, 42.0], E = [2.1, 35.3], D = [4.6, 34.3];

  const len = (P, Q) => Math.sqrt((Q[0]-P[0])*(Q[0]-P[0]) + (Q[1]-P[1])*(Q[1]-P[1]));
  // Point at distance t along P->Q, offset outward by "off"
  const pt = (P, Q, t, off, y) => {
    const L = len(P, Q), dx = (Q[0]-P[0])/L, dz = (Q[1]-P[1])/L;
    return [P[0] + dx*t + dz*off, y, P[1] + dz*t - dx*off];
  };
  const muro = (P, Q, t0, t1, y0, y1, off, mat, col) =>
    cuad(pt(P,Q,t0,off,y0), pt(P,Q,t1,off,y0), pt(P,Q,t1,off,y1), pt(P,Q,t0,off,y1), mat, col);
  const vent = (P, Q, t0, t1, y0, y1, n) => {
    muro(P, Q, t0-0.08, t1+0.08, y0-0.08, y1+0.08, 0.04, 'metal', WHITE);
    muro(P, Q, t0, t1, y0, y1, 0.07, 'vidrio', GLASS);
    for (let i = 1; i < n; i++) {
      const t = t0 + (t1-t0)*i/n;
      muro(P, Q, t-0.03, t+0.03, y0, y1, 0.09, 'metal', WHITE);
    }
  };

  // ---------- Main massing ----------
  caja(5, 52.8, 0, 5.2, 0.3, 31.4, 'ladrillo', BRICK);
  const lados = [[A,B],[B,C],[C,F],[F,E],[E,D],[D,A]];
  lados.forEach(([P, Q], i) => {
    const L = len(P, Q);
    muro(P, Q, 0, L, 0, H, 0, 'ladrillo', BRICK);
    if (i > 0) {
      muro(P, Q, 0, L, 0, 0.45, 0.04, 'concreto', CONC);
      muro(P, Q, 0, L, YF, H, 0.05, 'liso', DARK);
    }
    cuad(pt(P,Q,0,0.05,H), pt(P,Q,L,0.05,H), pt(P,Q,L,-0.25,H), pt(P,Q,0,-0.25,H), 'metal', 0x5b4c45);
  });

  // Roof deck behind the parapet
  cuad([A[0],YR,A[1]], [B[0],YR,B[1]], [C[0],YR,C[1]], [D[0],YR,D[1]], 'concreto', ROOF);
  cuad([D[0],YR,D[1]], [C[0],YR,C[1]], [F[0],YR,F[1]], [E[0],YR,E[1]], 'concreto', ROOF);

  // ---------- Main facade ----------
  const X0 = 0.2, X1 = 44, N = 9, W = (X1-X0)/N;
  caja(X0, X1, 0, 0.4, -0.1, 0.1, 'concreto', CONC);
  // Dark projecting fascia and its metal trims
  caja(X0, X1, YF, H, -0.4, 0.1, 'liso', DARK);
  caja(X0, X1, H, H+0.08, -0.45, 0.12, 'metal', 0x5b4c45);
  caja(X0, X1, YF-0.1, YF, -0.44, 0.05, 'metal', 0x352a26);
  for (let i = 1; i < 18; i++) {
    const x = X0 + (X1-X0)*i/18;
    pano('frente', x-0.02, x+0.02, YF+0.03, H-0.03, -0.41, 'liso', 0x352a26);
  }
  // Green sign strips on the fascia
  caja(X0+0.5, X0+4.6, 4.5, 4.8, -0.48, -0.38, 'liso', GREEN);
  caja(37.6, 43.4, 4.5, 4.8, -0.48, -0.38, 'liso', GREEN);

  // Pilasters
  for (let i = 0; i <= N; i++) {
    const c = Math.min(Math.max(X0 + i*W, X0+0.22), X1-0.22);
    caja(c-0.22, c+0.22, 0, YF-0.1, -0.22, 0.05, 'concreto', CONC);
  }
  // Bays: barred windows, high strip windows and a service door
  for (let i = 0; i < N; i++) {
    const a = X0 + i*W + 0.75, b = X0 + (i+1)*W - 0.75;
    pano('frente', a-0.5, b+0.5, 3.45, 3.6, -0.02, 'ladrillo', BRICK2);
    if (i === 5) {
      caja(a+0.5, b-0.5, 0, 2.8, -0.12, 0.05, 'metal', 0x54595c);
      pano('frente', (a+b)/2-0.02, (a+b)/2+0.02, 0.1, 2.7, -0.13, 'metal', 0x2f3335);
      ventana('frente', a+0.5, b-0.5, 2.85, 3.35, 0, {vidrio: GLASS, marco: WHITE, nx: 3});
    } else if (i === 3 || i === 6) {
      ventana('frente', a, b, 2.4, 3.3, 0, {vidrio: GLASS, marco: WHITE, nx: 4});
    } else {
      ventana('frente', a, b, 1.05, 3.2, 0, {vidrio: GLASS, marco: WHITE, nx: 5, ny: 3});
      caja(a-0.1, b+0.1, 0.9, 1.02, -0.15, 0.05, 'concreto', CONC);
    }
  }

  // ---------- Taller entrance volume, right end ----------
  const P0 = 44, P1 = 53.9, HP = 7;
  caja(P0, P1, 0, HP, -0.3, 9, 'liso', DARK);
  caja(P0-0.05, P1+0.03, HP, HP+0.1, -0.36, 9.03, 'metal', 0x5b4c45);
  // Brick piers and glazed entrance
  caja(P0, P0+1.3, 0, 3.6, -0.45, -0.25, 'ladrillo', BRICK);
  caja(P1-1.3, P1, 0, 3.6, -0.45, -0.25, 'ladrillo', BRICK);
  ventana('frente', P0+1.45, 47.5, 0.15, 3.35, -0.3, {vidrio: GLASS, marco: STEEL, nx: 2, ny: 2});
  ventana('frente', 47.6, 50.3, 0.05, 3.35, -0.3, {vidrio: 0x3f5058, marco: STEEL, nx: 2});
  ventana('frente', 50.4, P1-1.45, 0.15, 3.35, -0.3, {vidrio: GLASS, marco: STEEL, nx: 2, ny: 2});
  // Canopy with green edge
  caja(P0, P1, 3.6, 3.8, -1.3, -0.25, 'metal', 0x5b4c45);
  caja(P0, P1, 3.8, 4.1, -1.35, -0.25, 'liso', GREEN);
  // Round green logo
  const cx = 51.6, cy = 5.5, seg = 16;
  const disco = (r, z, col) => {
    for (let k = 0; k < seg; k += 2) {
      const q = (m) => [cx + r*Math.cos(m*2*Math.PI/seg), cy + r*Math.sin(m*2*Math.PI/seg), z];
      cuad([cx, cy, z], q(k), q(k+1), q(k+2), 'liso', col);
    }
  };
  disco(0.95, -0.34, GREEN);
  disco(0.5, -0.37, 0xe8ecdf);
  disco(0.32, -0.40, GREEN);

  // ---------- Side and rear facades ----------
  const fachada = (P, Q, n, skip, alto) => {
    const L = len(P, Q), w = L/n;
    for (let i = 0; i <= n; i++) {
      const t = Math.min(Math.max(i*w, 0.2), L-0.2);
      muro(P, Q, t-0.2, t+0.2, 0, YF, 0.06, 'concreto', CONC);
    }
    for (let i = skip; i < n; i++) {
      if (alto || i % 3 === 2) vent(P, Q, i*w+0.9, (i+1)*w-0.9, 2.5, 3.4, 4);
      else vent(P, Q, i*w+0.9, (i+1)*w-0.9, 1.1, 3.2, 4);
    }
  };
  fachada(B, C, 7, 2, false);
  fachada(C, F, 10, 0, true);
  fachada(D, A, 7, 0, false);
  // Rear service door
  muro(C, F, 24.2, 27.2, 0, 2.35, 0.09, 'metal', 0x54595c);

  // ---------- Roof elements ----------
  for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) {
    const x = 9 + i*7.5, z = 11 + j*10;
    caja(x, x+3.6, YR-0.2, YR+0.35, z, z+1.8, 'metal', STEEL);
    techo(x+0.15, x+3.45, z+0.15, z+1.65, YR+0.38, 'vidrio', 0x6f8790);
  }
  caja(45.5, 50.5, YR-0.2, 7.2, 20, 25, 'ladrillo', BRICK2);
  caja(45.35, 50.65, 7.2, 7.35, 19.85, 25.15, 'concreto', CONC);
  caja(47, 48.6, 7.3, 7.6, 21.5, 23, 'metal', STEEL);
  caja(14, 16.2, YR-0.2, 6.5, 28, 29.6, 'metal', 0xb3b5b3);
  caja(18, 20.2, YR-0.2, 6.5, 28, 29.6, 'metal', 0xb3b5b3);
}
