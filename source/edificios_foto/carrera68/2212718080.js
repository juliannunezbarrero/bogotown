export const medidas = { ancho: 11, fondo: 11.3, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CX = 5.5, CZ = 5.65;
  const PIEDRA = 0xcfc5ae, PIEDRA2 = 0xc2b79f, JUNTA = 0xaea48d;
  const CONC = 0xb0a793, CONC2 = 0x9c9481, OSCURO = 0x5b574f;
  const VID = 0x39464b, MARCO = 0x4a4c4b;

  // Lot outline, ordered left to right as seen from outside, slightly inset
  const lote = [[0.2,3.2],[2.3,0.7],[7.4,0.0],[11.0,3.1],[11.0,8.1],[8.3,10.9],[3.9,11.3],[0.0,8.0]];
  const V = lote.map(p => [CX + (p[0]-CX)*0.94, CZ + (p[1]-CZ)*0.94]);

  // Local frame of an oblique wall: u along it, d outward
  const lado = (P, Q) => {
    const dx = Q[0]-P[0], dz = Q[1]-P[1], L = Math.sqrt(dx*dx+dz*dz);
    const ux = dx/L, uz = dz/L;
    let nx = uz, nz = -ux;
    if (nx*(P[0]-CX) + nz*(P[1]-CZ) < 0) { nx = -nx; nz = -nz; }
    return { L, pt: (u, y, d) => [P[0]+ux*u+nx*d, y, P[1]+uz*u+nz*d] };
  };
  const plano = (E, u0, u1, y0, y1, d, m, c) =>
    cuad(E.pt(u0,y0,d), E.pt(u1,y0,d), E.pt(u1,y1,d), E.pt(u0,y1,d), m, c);
  const barra = (E, u0, u1, y0, y1, d0, d1, m, c) => {
    plano(E, u0, u1, y0, y1, d1, m, c);
    plano(E, u0, u1, y0, y1, d0, m, c);
    cuad(E.pt(u0,y0,d0), E.pt(u0,y0,d1), E.pt(u0,y1,d1), E.pt(u0,y1,d0), m, c);
    cuad(E.pt(u1,y0,d0), E.pt(u1,y0,d1), E.pt(u1,y1,d1), E.pt(u1,y1,d0), m, c);
    cuad(E.pt(u0,y1,d0), E.pt(u1,y1,d0), E.pt(u1,y1,d1), E.pt(u0,y1,d1), m, c);
    cuad(E.pt(u0,y0,d0), E.pt(u1,y0,d0), E.pt(u1,y0,d1), E.pt(u0,y0,d1), m, c);
  };
  const vent = (E, u0, u1, y0, y1, d, nx) => {
    const g = 0.06;
    plano(E, u0, u1, y0, y1, d+0.02, 'vidrio', VID);
    barra(E, u0, u1, y0, y0+g, d, d+0.06, 'metal', MARCO);
    barra(E, u0, u1, y1-g, y1, d, d+0.06, 'metal', MARCO);
    for (let i = 0; i <= nx; i++) {
      const u = u0 + (u1-u0-g)*i/nx;
      barra(E, u, u+g, y0+g, y1-g, d, d+0.055, 'metal', MARCO);
    }
  };

  // ---------- Stone-clad base ----------
  const HB = 3.1;
  const juntas = (E, u0, u1) => {
    for (let k = 1; k < 5; k++) plano(E, u0, u1, k*0.62-0.012, k*0.62+0.012, 0.012, 'liso', JUNTA);
  };
  for (let i = 0; i < 8; i++) {
    if (i === 2) continue; // entrance side, built below
    const E = lado(V[i], V[(i+1)%8]);
    plano(E, 0, E.L, 0, HB, 0, 'concreto', PIEDRA);
    juntas(E, 0, E.L);
    barra(E, 0, E.L, 0, 0.25, 0, 0.05, 'concreto', PIEDRA2);
    barra(E, 0, E.L, HB-0.14, HB+0.1, -0.15, 0.06, 'concreto', PIEDRA2);
    if (i === 1) {
      for (let k = 0; k < 3; k++) vent(E, 2.0+k*0.92, 2.76+k*0.92, 1.15, 2.3, 0.015, 1);
    } else if (i === 0 || i === 4 || i === 6) {
      const m = E.L/2;
      vent(E, m-0.9, m-0.1, 1.3, 2.3, 0.015, 1);
      vent(E, m+0.1, m+0.9, 1.3, 2.3, 0.015, 1);
    } else if (i === 5) {
      barra(E, 1.5, 2.5, 0.05, 2.25, 0, 0.06, 'metal', 0x77766f);
    }
  }
  cuad([V[0][0],HB,V[0][1]], [V[1][0],HB,V[1][1]], [V[2][0],HB,V[2][1]], [V[3][0],HB,V[3][1]], 'concreto', CONC2);
  cuad([V[0][0],HB,V[0][1]], [V[3][0],HB,V[3][1]], [V[4][0],HB,V[4][1]], [V[7][0],HB,V[7][1]], 'concreto', CONC2);
  cuad([V[4][0],HB,V[4][1]], [V[5][0],HB,V[5][1]], [V[6][0],HB,V[6][1]], [V[7][0],HB,V[7][1]], 'concreto', CONC2);

  // ---------- Recessed glazed entrance, front-right ----------
  {
    const E = lado(V[2], V[3]), L = E.L;
    const a = 0.35, b = L-1.05, R = -0.9, T = 2.6;
    // stone piers and lintel slab
    barra(E, 0, a, 0, T, R, 0, 'concreto', PIEDRA);
    barra(E, b, L, 0, T, R, 0, 'concreto', PIEDRA);
    juntas(E, 0, a);
    juntas(E, b, L);
    barra(E, 0, L, T, 3.25, R, 0.28, 'concreto', PIEDRA);
    barra(E, 0, L, 3.17, 3.27, R, 0.3, 'concreto', PIEDRA2);
    barra(E, a, b, 0, 0.08, R, 0.12, 'concreto', 0x98958c);
    // glazing
    plano(E, a, b, 0, T, R, 'liso', 0x35383a);
    plano(E, a, b, 0.08, T, R+0.03, 'vidrio', VID);
    const n = 5;
    for (let i = 0; i <= n; i++) {
      const u = a + (b-a-0.07)*i/n;
      barra(E, u, u+0.07, 0.08, T, R, R+0.1, 'metal', 0x8b8d89);
    }
    barra(E, a, b, 2.08, 2.17, R, R+0.1, 'metal', 0x8b8d89);
    barra(E, a, b, 0.08, 0.2, R, R+0.09, 'metal', 0x6e706d);
    // door handles
    const mid = a + (b-a)*0.5;
    barra(E, mid-0.12, mid-0.08, 0.9, 1.4, R+0.03, R+0.15, 'metal', 0xc4c6c4);
    barra(E, mid+0.08, mid+0.12, 0.9, 1.4, R+0.03, R+0.15, 'metal', 0xc4c6c4);
    // slim columns at the opening
    barra(E, a+0.75, a+0.93, 0.08, T, -0.2, -0.02, 'concreto', PIEDRA2);
    barra(E, b-0.93, b-0.75, 0.08, T, -0.2, -0.02, 'concreto', PIEDRA2);
    // emblem and small plate on the right pier
    barra(E, b+0.36, b+0.68, 1.95, 2.27, 0, 0.04, 'metal', 0x77756c);
    barra(E, b+0.28, b+0.76, 1.68, 1.76, 0, 0.03, 'metal', 0x77756c);
    // dark lettering strip on the lintel
    barra(E, mid-0.45, mid+0.45, 2.86, 2.98, 0.28, 0.3, 'metal', 0x8a8373);
  }

  // ---------- Circular drum and flared concrete crown ----------
  const N = 40;
  const P = (r, y, i) => {
    const t = 2*Math.PI*i/N;
    return [CX + r*Math.cos(t), y, CZ + r*Math.sin(t)];
  };
  const anillo = (r0, y0, r1, y1, m, c) => {
    for (let i = 0; i < N; i++) cuad(P(r0,y0,i), P(r0,y0,i+1), P(r1,y1,i+1), P(r1,y1,i), m, c);
  };
  anillo(4.5, HB-0.05, 4.5, 3.6, 'concreto', PIEDRA2);
  anillo(4.45, 3.55, 4.72, 3.55, 'concreto', CONC2);
  anillo(4.72, 3.55, 5.14, 4.2, 'concreto', CONC);
  anillo(5.14, 4.2, 5.2, 4.2, 'concreto', CONC2);
  anillo(5.2, 4.2, 5.3, 4.68, 'concreto', 0xbab19c);
  anillo(5.3, 4.68, 5.33, 4.68, 'concreto', OSCURO);
  anillo(5.33, 4.68, 5.33, 4.8, 'concreto', OSCURO);
  anillo(5.33, 4.8, 5.08, 4.8, 'concreto', 0x77726a);
  anillo(5.08, 4.8, 5.08, 4.55, 'concreto', CONC2);
  // vertical joints of the crown panels
  for (let i = 0; i < N; i += 2) {
    const e = 0.06;
    cuad(P(4.73,3.55,i), P(4.73,3.55,i+e), P(5.15,4.2,i+e), P(5.15,4.2,i), 'liso', 0x958d7b);
    cuad(P(5.21,4.2,i), P(5.21,4.2,i+e), P(5.31,4.68,i+e), P(5.31,4.68,i), 'liso', 0x9d9583);
  }

  // ---------- Roof ----------
  for (let i = 0; i < N; i += 2)
    cuad([CX,4.55,CZ], P(5.08,4.55,i), P(5.08,4.55,i+1), P(5.08,4.55,i+2), 'concreto', 0x8d897f);
  caja(5.3, 5.75, 4.5, 5.1, 0.9, 1.2, 'metal', 0x56585a);
  caja(6.6, 7.6, 4.5, 4.95, 6.6, 7.5, 'metal', 0x9a9c9a);
  caja(3.6, 4.3, 4.5, 4.8, 6.2, 6.9, 'concreto', CONC2);
}
