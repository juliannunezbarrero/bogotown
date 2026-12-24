export const medidas = { ancho: 42.9, fondo: 33.8, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8a8d96, CLARO = 0xaaa79f, JUNTA = 0x70737b, VID = 0x2f3a44, MET = 0x62666b;
  const ROOF = 7.6, TOP = 8.2, FAS = 6.9;
  // Lot outline, starting at the left end of the main facade
  const P = [[6.6,6.3],[25.9,0],[28,6.8],[37.2,4],[38.6,7],[42.9,5.4],[42.8,33.8],[15.2,33.8],[12.7,25.5],[3.3,28.7],[0,18.9],[9.4,15.9]];
  const N = P.length;
  const dirOf = (a, b) => {
    const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.sqrt(dx*dx+dz*dz);
    return [dx/L, dz/L, L];
  };
  // Outline moved inwards by t metres
  const inset = (t) => P.map((p, i) => {
    const d1 = dirOf(P[(i+N-1)%N], p), d2 = dirOf(p, P[(i+1)%N]);
    const n1 = [d1[1], -d1[0]], n2 = [d2[1], -d2[0]];
    const k = t/(1+n1[0]*n2[0]+n1[1]*n2[1]);
    return [p[0]-k*(n1[0]+n2[0]), p[1]-k*(n1[1]+n2[1])];
  });
  const Q = inset(0.3), F = inset(0.15), I = inset(0.55);
  const v = (p, y) => [p[0], y, p[1]];

  // Walls, fascia and parapet
  for (let i = 0; i < N; i++) {
    const j = (i+1)%N;
    cuad(v(Q[i],0), v(Q[j],0), v(Q[j],TOP), v(Q[i],TOP), 'liso', GRIS);
    cuad(v(F[i],FAS), v(F[j],FAS), v(F[j],TOP), v(F[i],TOP), 'concreto', CLARO);
    cuad(v(F[i],FAS), v(F[j],FAS), v(Q[j],FAS), v(Q[i],FAS), 'concreto', CLARO);
    cuad(v(F[i],TOP), v(F[j],TOP), v(I[j],TOP), v(I[i],TOP), 'concreto', 0xb5b2aa);
    cuad(v(I[i],ROOF), v(I[j],ROOF), v(I[j],TOP), v(I[i],TOP), 'concreto', CLARO);
  }

  // Flat roof
  const mid = (a, b) => [(a[0]+b[0])/2, (a[1]+b[1])/2];
  const losa = (a, b, c, d) => cuad(v(a,ROOF), v(b,ROOF), v(c,ROOF), v(d,ROOF), 'concreto', 0x85837d);
  losa(Q[0], Q[1], Q[2], Q[11]);
  losa(Q[11], Q[8], Q[9], Q[10]);
  losa(Q[2], Q[3], Q[4], Q[6]);
  losa(Q[4], Q[5], Q[6], mid(Q[6], Q[4]));
  losa(Q[2], Q[6], Q[7], Q[8]);
  losa(Q[2], Q[8], Q[11], mid(Q[11], Q[2]));

  // Box aligned to wall i: u along the wall, w outwards (negative = inwards)
  const bloque = (i, u0, u1, y0, y1, w0, w1, mat, col) => {
    const a = Q[i], d = dirOf(a, Q[(i+1)%N]);
    const q = (u, y, w) => [a[0]+d[0]*u+d[1]*w, y, a[1]+d[1]*u-d[0]*w];
    cuad(q(u0,y0,w1), q(u1,y0,w1), q(u1,y1,w1), q(u0,y1,w1), mat, col);
    cuad(q(u0,y0,w0), q(u1,y0,w0), q(u1,y1,w0), q(u0,y1,w0), mat, col);
    cuad(q(u0,y0,w0), q(u0,y0,w1), q(u0,y1,w1), q(u0,y1,w0), mat, col);
    cuad(q(u1,y0,w0), q(u1,y0,w1), q(u1,y1,w1), q(u1,y1,w0), mat, col);
    cuad(q(u0,y1,w0), q(u1,y1,w0), q(u1,y1,w1), q(u0,y1,w1), mat, col);
    cuad(q(u0,y0,w0), q(u1,y0,w0), q(u1,y0,w1), q(u0,y0,w1), mat, col);
  };
  const placa = (i, u0, u1, y0, y1, w, mat, col) => {
    const a = Q[i], d = dirOf(a, Q[(i+1)%N]);
    const q = (u, y) => [a[0]+d[0]*u+d[1]*w, y, a[1]+d[1]*u-d[0]*w];
    cuad(q(u0,y0), q(u1,y0), q(u1,y1), q(u0,y1), mat, col);
  };

  // Facades: plinth, panel joints, pale columns and high ribbon glazing
  for (let i = 0; i < N; i++) {
    const L = dirOf(Q[i], Q[(i+1)%N])[2];
    placa(i, 0, L, 0, 0.45, 0.04, 'concreto', 0x66676a);
    placa(i, 0, L, 2.15, 2.19, 0.02, 'liso', JUNTA);
    placa(i, 0, L, 3.85, 3.89, 0.02, 'liso', JUNTA);
    if (L < 4) continue;
    const n = Math.max(1, Math.round(L/5)), paso = (L-0.4)/n;
    for (let k = 0; k <= n; k++) {
      bloque(i, k*paso, k*paso+0.4, 0, FAS, -0.02, 0.12, 'concreto', CLARO);
    }
    for (let k = 0; k < n; k++) {
      const a = k*paso+0.4, b = (k+1)*paso;
      placa(i, a, b, 5.5, 6.6, 0.03, 'vidrio', VID);
      bloque(i, a, b, 5.4, 5.5, -0.01, 0.09, 'metal', MET);
      bloque(i, a, b, 6.6, 6.68, -0.01, 0.09, 'metal', MET);
      for (let m = 1; m < 4; m++) {
        const u = a+(b-a)*m/4;
        bloque(i, u-0.03, u+0.03, 5.5, 6.6, 0, 0.07, 'metal', MET);
        placa(i, u-0.015, u+0.015, 0.45, 5.4, 0.02, 'liso', JUNTA);
      }
    }
  }

  // Red panel, white board and service door on the recessed right wing
  bloque(2, 2.3, 3.9, 1.4, 3.1, -0.01, 0.07, 'liso', 0x9b3438);
  bloque(2, 0.9, 1.6, 0.6, 2.3, -0.01, 0.08, 'liso', 0xd5d8dc);
  bloque(2, 5.8, 7.6, 0, 2.6, -0.01, 0.07, 'metal', 0x555b62);
  placa(2, 6.68, 6.72, 0.05, 2.5, 0.08, 'metal', 0x33373b);
  // Rear loading door
  bloque(6, 10.6, 14.2, 0, 3.6, -0.01, 0.07, 'metal', 0x747a80);
  for (let k = 1; k < 9; k++) placa(6, 10.7, 14.1, k*0.4, k*0.4+0.04, 0.08, 'metal', 0x565b60);

  // Open concrete frame rising above the main facade
  const u0 = 10.4, u1 = dirOf(Q[0], Q[1])[2], H = 11.8, B = 0.42;
  const prof = [0, 4, 8];
  for (let k = 0; k < 3; k++) {
    const u = u0+(u1-B-u0)*k/2;
    for (const w of prof) bloque(0, u, u+B, 7.5, H-0.9, -w-B, -w, 'concreto', 0xb3b0a8);
  }
  for (const w of [0, 8]) {
    bloque(0, u0, u1, H-1, H, -w-B, -w, 'concreto', 0xaaa79f);
    bloque(0, u0, u1, 8.6, 8.95, -w-B+0.05, -w-0.05, 'concreto', 0xb8b5ad);
  }
  for (const u of [u0, u1-B]) {
    bloque(0, u, u+B, H-1, H, -8.1, -B+0.02, 'concreto', 0xa3a098);
    bloque(0, u+0.05, u+B-0.05, 8.6, 8.95, -8.1, -B+0.02, 'concreto', 0xb0ada5);
  }

  // Telecom antennas behind the left end of the frame
  const ANT = 0x8b8580;
  const mastiles = [[8.7,-3], [10,-3], [11.3,-3], [10,-4.6]];
  mastiles.forEach((m, k) => {
    const alto = [13.6, 14.5, 13.9, 14.1][k];
    bloque(0, m[0]-0.06, m[0]+0.06, 7.5, alto, m[1]-0.06, m[1]+0.06, 'metal', ANT);
    bloque(0, m[0]-0.65, m[0]+0.65, 12.9, 12.98, m[1]-0.04, m[1]+0.04, 'metal', ANT);
    for (const s of [-0.65, 0.57]) {
      bloque(0, m[0]+s, m[0]+s+0.08, 12.4, 13.5, m[1]-0.05, m[1]+0.05, 'metal', 0xa09a94);
    }
  });
  for (const y of [9.4, 11, 12.2]) {
    bloque(0, 7.8, 12.1, y, y+0.08, -3.04, -2.96, 'metal', ANT);
    bloque(0, 9.96, 10.04, y, y+0.08, -4.6, -3, 'metal', ANT);
  }

  // Rooftop machine room, lower annex and round tank
  caja(20, 26, 7.5, 10.2, 18, 24, 'liso', 0x92959b);
  caja(19.85, 26.15, 10.2, 10.4, 17.85, 24.15, 'concreto', CLARO);
  caja(26, 29.5, 7.5, 9.2, 19, 23.5, 'concreto', 0x9c9a94);
  ventana('frente', 20.8, 22.8, 8.5, 9.6, 18, {vidrio: VID, marco: MET, nx: 2});
  ventana('frente', 23.4, 25.4, 8.5, 9.6, 18, {vidrio: VID, marco: MET, nx: 2});
  ventana('izq', 19.5, 22.5, 8.5, 9.6, 20, {vidrio: VID, marco: MET, nx: 3});
  const cx = 27.8, cz = 21.2, r = 1.1, seg = 12;
  for (let k = 0; k < seg; k++) {
    const a = k*2*Math.PI/seg, b = (k+1)*2*Math.PI/seg, m = (a+b)/2;
    const pa = [cx+r*Math.cos(a), cz+r*Math.sin(a)], pb = [cx+r*Math.cos(b), cz+r*Math.sin(b)];
    const pm = [(pa[0]+pb[0])/2, (pa[1]+pb[1])/2];
    cuad(v(pa,9.15), v(pb,9.15), v(pb,10.5), v(pa,10.5), 'liso', 0xb4b5b6);
    cuad(v(pa,10.5), v(pm,10.5), v(pb,10.5), [cx,10.8,cz], 'liso', 0xc0c1c2);
  }

  // Skylights and ventilation units on the rear roof
  for (let k = 0; k < 4; k++) {
    const x = 19+k*5.6;
    caja(x, x+3.2, 7.5, 7.95, 27, 30.5, 'metal', 0x8d9194);
    techo(x+0.15, x+3.05, 27.15, 30.35, 7.97, 'vidrio', 0x6d7f8a);
  }
  caja(33, 35, 7.5, 8.9, 13, 14.6, 'metal', 0x9a9d9f);
  caja(36, 38, 7.5, 8.9, 13, 14.6, 'metal', 0x9a9d9f);
}
