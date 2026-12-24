export const medidas = { ancho: 111.3, fondo: 56.2, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSCURO = 0x3b3d42, JUNTA = 0x2f3135, CREMA = 0xcfc6b0, BEIGE = 0xb3ab9a;
  const GRIS = 0x8d9092, LAMINA = 0xa3a7a6, VID = 0x4b5b60, MARCO = 0xb9bcbb, BLANCO = 0xe9e9e4;

  // Street and courtyard frontage of the U-shaped plan, left to right
  const P = [[0,3],[9.7,0],[18.3,26.8],[32.3,42.9],[44.9,46.2],[68.6,39.9],[85.4,4.7],[98,1.5]];
  const N = [], D = [];
  for (let i = 0; i < 7; i++) {
    const dx = P[i+1][0]-P[i][0], dz = P[i+1][1]-P[i][1], l = Math.sqrt(dx*dx+dz*dz);
    D.push([dx/l, dz/l]);
    N.push([dz/l, -dx/l]);
  }
  const base = [-1,-1,-1,-1,-1,-1.6,-1];
  function desfase(ds) {
    const r = [];
    for (let i = 0; i < 8; i++) {
      const p = P[i];
      if (i === 0 || i === 7) {
        const k = i === 0 ? 0 : 6;
        r.push([p[0]+N[k][0]*ds[k], p[1]+N[k][1]*ds[k]]);
      } else {
        const a = N[i-1], b = N[i], d1 = ds[i-1], d2 = ds[i];
        const det = a[0]*b[1]-a[1]*b[0];
        r.push([p[0]+(d1*b[1]-d2*a[1])/det, p[1]+(a[0]*d2-b[0]*d1)/det]);
      }
    }
    return r;
  }
  const W = desfase(base);
  const PO = desfase(base.map(v => v+0.06));
  const PI = desfase(base.map(v => v-0.3));
  const C = desfase([0.9,0.9,0.9,0.9,0.9,0.9,0.9]);
  C[0] = [C[0][0]+D[0][0]*0.5, C[0][1]+D[0][1]*0.5];
  const LEN = [];
  for (let i = 0; i < 7; i++) {
    const dx = W[i+1][0]-W[i][0], dz = W[i+1][1]-W[i][1];
    LEN.push(Math.sqrt(dx*dx+dz*dz));
  }
  const v3 = (p, y) => [p[0], y, p[1]];
  const mez = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
  const pt = (e, s, o, y) => [W[e][0]+D[e][0]*s+N[e][0]*o, y, W[e][1]+D[e][1]*s+N[e][1]*o];
  const q = (e, s0, s1, y0, y1, o, m, c) =>
    cuad(pt(e,s0,o,y0), pt(e,s1,o,y0), pt(e,s1,o,y1), pt(e,s0,o,y1), m, c);
  const tri = (a, b, c, m, col) =>
    cuad(a, b, [(b[0]+c[0])/2,(b[1]+c[1])/2,(b[2]+c[2])/2], c, m, col);
  function pilar(e, s0, s1, y0, y1, o, m, c) {
    q(e, s0, s1, y0, y1, o, m, c);
    cuad(pt(e,s0,0,y0), pt(e,s0,o,y0), pt(e,s0,o,y1), pt(e,s0,0,y1), m, c);
    cuad(pt(e,s1,0,y0), pt(e,s1,o,y0), pt(e,s1,o,y1), pt(e,s1,0,y1), m, c);
    cuad(pt(e,s0,0,y1), pt(e,s1,0,y1), pt(e,s1,o,y1), pt(e,s0,o,y1), m, c);
  }
  function vitrina(e, s0, s1, y0, y1, n, marco, travesano) {
    q(e, s0, s1, y0, y1, 0.04, 'vidrio', VID);
    q(e, s0, s1, y0, y0+0.09, 0.08, 'metal', marco);
    q(e, s0, s1, y1-0.09, y1, 0.08, 'metal', marco);
    if (travesano) q(e, s0, s1, travesano, travesano+0.07, 0.08, 'metal', marco);
    for (let i = 0; i <= n; i++) {
      const s = s0+0.04+(s1-s0-0.08)*i/n;
      q(e, s-0.04, s+0.04, y0, y1, 0.085, 'metal', marco);
    }
  }
  // Lettered panel: axis-aligned, backed by a box embedded in the oblique wall
  function letrero(e, s, w, y0, y1, texto, fondo, tinta) {
    const a = pt(e, s-w/2, 0.06, 0), b = pt(e, s+w/2, 0.06, 0);
    const x0 = Math.min(a[0],b[0]), x1 = Math.max(a[0],b[0]);
    const z0 = Math.min(a[2],b[2]), z1 = Math.max(a[2],b[2]);
    if (Math.abs(N[e][1]) > Math.abs(N[e][0])) {
      caja(x0, x1, y0, y1, z0-0.05, z1+0.1, 'liso', fondo);
      aviso('frente', x0, x1, y0, y1, z0-0.07, texto, {fondo, tinta});
    } else if (N[e][0] > 0) {
      caja(x0-0.1, x1+0.05, y0, y1, z0, z1, 'liso', fondo);
      aviso('der', z0, z1, y0, y1, x1+0.07, texto, {fondo, tinta});
    } else {
      caja(x0-0.05, x1+0.1, y0, y1, z0, z1, 'liso', fondo);
      aviso('izq', z0, z1, y0, y1, x0-0.07, texto, {fondo, tinta});
    }
  }

  // ---------- Frontage walls, charcoal parapet and continuous canopy ----------
  const TOP = [6.8,6.8,6.8,6.8,6.8,5.9,5.9];
  const cIn = [4.75,4.75,4.7,4.7,4.7,4.9,4.9,4.8];
  const cOut = [4.3,4.3,4.25,4.2,4.2,4.1,4.1,4.1];
  for (let e = 0; e < 7; e++) {
    const a = W[e], b = W[e+1], t = TOP[e];
    cuad(v3(a,0), v3(b,0), v3(b,4.9), v3(a,4.9), 'liso', CREMA);
    q(e, 0, LEN[e], 0, 0.18, 0.03, 'concreto', 0x77756f);
    cuad(v3(PO[e],4.3), v3(PO[e+1],4.3), v3(PO[e+1],t), v3(PO[e],t), 'liso', OSCURO);
    cuad(v3(PI[e],4.3), v3(PI[e+1],4.3), v3(PI[e+1],t), v3(PI[e],t), 'liso', OSCURO);
    cuad(v3(PO[e],t), v3(PO[e+1],t), v3(PI[e+1],t), v3(PI[e],t), 'metal', 0x4c4e53);
    // Panel joints of the parapet
    const nj = Math.round(LEN[e]/1.3);
    for (let i = 1; i < nj; i++) {
      const s = LEN[e]*i/nj;
      q(e, s-0.02, s+0.02, 4.9, t-0.04, 0.075, 'liso', JUNTA);
    }
    // Canopy sheet, edge beam and ribs
    cuad(v3(a,cIn[e]), v3(b,cIn[e+1]), v3(C[e+1],cOut[e+1]), v3(C[e],cOut[e]), 'metal', LAMINA);
    cuad(v3(C[e],cOut[e]-0.16), v3(C[e+1],cOut[e+1]-0.16), v3(C[e+1],cOut[e+1]+0.04), v3(C[e],cOut[e]+0.04), 'metal', 0x85898a);
    const nr = Math.round(LEN[e]/0.9);
    for (let i = 0; i < nr; i++) {
      const t0 = (i+0.45)/nr, t1 = (i+0.55)/nr;
      const y = (arr, k) => arr[e]+(arr[e+1]-arr[e])*k+0.03;
      cuad(v3(mez(a,b,t0),y(cIn,t0)), v3(mez(a,b,t1),y(cIn,t1)),
           v3(mez(C[e],C[e+1],t1),y(cOut,t1)), v3(mez(C[e],C[e+1],t0),y(cOut,t0)), 'metal', 0x7f8485);
    }
  }
  // Parapet ends and the step down to the right wing
  cuad(v3(PO[0],4.3), v3(PI[0],4.3), v3(PI[0],6.8), v3(PO[0],6.8), 'liso', OSCURO);
  cuad(v3(PO[7],4.3), v3(PI[7],4.3), v3(PI[7],5.9), v3(PO[7],5.9), 'liso', OSCURO);
  cuad(v3(PO[5],5.8), v3(PI[5],5.8), v3(PI[5],6.8), v3(PO[5],6.8), 'liso', OSCURO);

  // ---------- Street end of the left wing: large sign and glazed entrance ----------
  const L0 = LEN[0];
  pilar(0, 0, 0.4, 0, 4.4, 0.2, 'liso', 0x77797c);
  q(0, 0.55, 5.15, 0.55, 4.0, 0.05, 'liso', BLANCO);
  q(0, 0.6, 5.1, 2.75, 3.95, 0.07, 'liso', 0x55a9d6);
  q(0, 0.6, 5.1, 1.25, 2.75, 0.07, 'liso', 0x86b84c);
  q(0, 0.6, 5.1, 0.6, 1.25, 0.07, 'liso', 0xc93a35);
  q(0, 0.75, 2.5, 1.6, 2.6, 0.09, 'liso', 0xdfe3d8);
  q(0, 0.75, 1.6, 0.75, 1.55, 0.1, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    if ((i*3+j*2+i*j) % 3 !== 1) q(0, 0.81+i*0.145, 0.93+i*0.145, 0.82+j*0.135, 0.93+j*0.135, 0.115, 'liso', 0x222222);
  }
  for (let k = 0; k < 3; k++) q(0, 1.8, 4.9-k*0.25, 0.7+k*0.17, 0.78+k*0.17, 0.09, 'liso', BLANCO);
  letrero(0, 1.35, 1.2, 3.0, 3.8, '184', 0x55a9d6, 0xd8322c);
  letrero(0, 3.35, 2.0, 3.4, 3.8, 'CENTRO', 0x55a9d6, 0x1f3f7a);
  letrero(0, 3.35, 2.0, 2.95, 3.35, 'COMERCIAL', 0x55a9d6, 0x1f3f7a);
  letrero(0, 3.8, 1.7, 1.85, 2.55, 'Fruit', 0x86b84c, 0xf4f0c0);
  vitrina(0, 5.4, 6.9, 0.05, 2.95, 2, MARCO, 2.3);
  vitrina(0, 7.05, L0-0.35, 0.3, 2.95, 2, MARCO, 2.3);
  q(0, 5.4, 6.55, 3.15, 3.75, 0.08, 'liso', 0x28559a);
  q(0, 6.7, 7.45, 3.15, 3.75, 0.08, 'liso', BLANCO);
  q(0, 7.6, L0-0.35, 3.15, 3.75, 0.08, 'liso', 0x33435f);
  q(0, 5.6, 6.3, 3.4, 3.5, 0.1, 'liso', BLANCO);
  pilar(0, L0-0.28, L0, 0, 4.4, 0.12, 'liso', 0xa9aaa6);

  // ---------- Shop bays around the courtyard ----------
  const bahias = [0,6,5,3,6,9,3];
  const colores = [0x2c2a2c,0x2f7a45,0xe3e0d6,0x8c2f2c,0x23694a,0x3a3d42,0xd6d2c4,0x2d4f86,0xb23a30,0x3f7d4c,0xc9a63c];
  let cuenta = 0;
  for (let e = 1; e < 7; e++) {
    const n = bahias[e], w = LEN[e]/n;
    for (let i = 0; i <= n; i++) {
      const s = Math.min(Math.max(i*w, 0.17), LEN[e]-0.17);
      pilar(e, s-0.15, s+0.15, 0, 4.35, 0.2, 'liso', 0xb7b6af);
      // Diagonal brace from the column to the canopy
      if (i > 0 && i < n) {
        const o = e === 5 ? 2.3 : 1.7, yy = e === 5 ? 4.17 : 4.27;
        cuad(pt(e,s-0.05,0.18,3.1), pt(e,s+0.05,0.18,3.1), pt(e,s+0.05,o,yy), pt(e,s-0.05,o,yy), 'metal', BLANCO);
        cuad(pt(e,s,0.18,3.02), pt(e,s,0.18,3.16), pt(e,s,o,yy+0.03), pt(e,s,o,yy-0.1), 'metal', BLANCO);
      }
    }
    for (let i = 0; i < n; i++) {
      const s0 = i*w+0.32, s1 = (i+1)*w-0.32, m = s0+(s1-s0)*0.62;
      const col = colores[cuenta % colores.length];
      const marco = cuenta % 3 === 1 ? 0x4b4e50 : MARCO;
      if (cuenta % 7 === 5) {
        // Shutter beside a glazed door
        vitrina(e, s0, m, 0.05, 2.9, 2, marco, 2.25);
        q(e, m+0.1, s1, 0.05, 2.9, 0.05, 'metal', 0x969a9a);
        for (let k = 1; k < 8; k++) q(e, m+0.1, s1, k*0.35, k*0.35+0.03, 0.065, 'metal', 0x707475);
      } else {
        vitrina(e, s0, m, 0.35, 2.9, 2, marco, 2.25);
        vitrina(e, m+0.08, s1, 0.05, 2.9, 2, marco, 2.25);
      }
      if (e === 1 && i === 0) {
        q(e, s0, s1, 3.05, 3.95, 0.07, 'liso', 0x2c2a2c);
        letrero(e, (s0+s1)/2, 2.2, 3.15, 3.85, 'Agaval', 0x2c2a2c, 0xf2f2f2);
        q(e, s0+0.05, s0+0.75, 0.4, 2.2, 0.1, 'liso', 0xc33b34);
      } else {
        const claro = col === 0xe3e0d6 || col === 0xd6d2c4;
        q(e, s0+0.1, s1-0.1, 3.1, 3.85, 0.08, 'liso', col);
        const c = (s0+s1)/2, l = (s1-s0)*0.27;
        q(e, c-l, c+l, 3.4, 3.58, 0.1, 'liso', claro ? 0x36624a : BLANCO);
        q(e, s0+0.25, s0+0.65, 3.27, 3.67, 0.1, 'liso', claro ? 0xb23a30 : 0xd9c65a);
      }
      cuenta++;
    }
  }

  // Right wing: pale translucent canopy section and small gabled entrance
  {
    const e = 5, t0 = 0.5, t1 = 0.68;
    const a = mez(W[5],W[6],t0), b = mez(W[5],W[6],t1), c = mez(C[5],C[6],t1), d = mez(C[5],C[6],t0);
    cuad(v3(a,4.95), v3(b,4.95), v3(c,4.15), v3(d,4.15), 'liso', 0xb9c9bb);
    const s = 7.5, h = 2.3, o = 2.55;
    const fi = pt(e,s-h,o,4.05), fd = pt(e,s+h,o,4.05), fp = pt(e,s,o,5.2);
    const bi = pt(e,s-h,0.05,4.05), bd = pt(e,s+h,0.05,4.05), bp = pt(e,s,0.05,5.2);
    tri(fi, fd, fp, 'liso', 0xdad9d0);
    cuad(fi, fp, bp, bi, 'metal', 0xc3c7c5);
    cuad(fd, fp, bp, bd, 'metal', 0xc3c7c5);
    cuad(pt(e,s-h,o+0.03,3.95), pt(e,s,o+0.03,5.1), pt(e,s,o+0.03,5.25), pt(e,s-h,o+0.03,4.1), 'metal', 0x5c6062);
    cuad(pt(e,s+h,o+0.03,3.95), pt(e,s,o+0.03,5.1), pt(e,s,o+0.03,5.25), pt(e,s+h,o+0.03,4.1), 'metal', 0x5c6062);
    for (const k of [-1, 1]) {
      const c0 = s+k*(h-0.15);
      cuad(pt(e,c0-0.08,o-0.1,0), pt(e,c0+0.08,o-0.1,0), pt(e,c0+0.08,o-0.1,4.15), pt(e,c0-0.08,o-0.1,4.15), 'metal', BLANCO);
      cuad(pt(e,c0,o-0.18,0), pt(e,c0,o-0.02,0), pt(e,c0,o-0.02,4.15), pt(e,c0,o-0.18,4.15), 'metal', BLANCO);
    }
  }

  // ---------- Outer side and rear walls ----------
  const A = [14.2,49.8], B = [35.2,46.5], Cc = [41.9,55.8], Dd = [72,49.5], E = [73.2,53.3], F = [111.3,40.9];
  const M = [7.1,26.4];
  const corte = mez(W[0], M, 0.5);
  function muro(a, b, ya, yb, col, vanos, alto0, puerta) {
    cuad(v3(a,0), v3(b,0), v3(b,yb), v3(a,ya), col === OSCURO ? 'liso' : 'concreto', col);
    const dx = b[0]-a[0], dz = b[1]-a[1], l = Math.sqrt(dx*dx+dz*dz);
    // Outward normal: outer boundary runs left side -> back -> right side
    const nx = -dz/l, nz = dx/l;
    const f = (s0, s1, y0, y1, o, m, c) => {
      const g = (s, y) => [a[0]+dx/l*s+nx*o, y, a[1]+dz/l*s+nz*o];
      cuad(g(s0,y0), g(s1,y0), g(s1,y1), g(s0,y1), m, c);
    };
    f(0, l, 0, 0.3, 0.02, 'concreto', 0x6f6d68);
    // Eaves flashing follows the sloping wall top
    cuad([a[0]+nx*0.04,ya-0.18,a[1]+nz*0.04], [b[0]+nx*0.04,yb-0.18,b[1]+nz*0.04],
         [b[0]+nx*0.04,yb+0.03,b[1]+nz*0.04], [a[0]+nx*0.04,ya+0.03,a[1]+nz*0.04], 'metal', 0x5a5d60);
    for (let i = 0; i < vanos; i++) {
      const c = l*(i+0.5)/vanos, h = 1.1;
      f(c-h-0.07, c+h+0.07, alto0-0.07, alto0+1.07, 0.025, 'metal', 0x8a8d8b);
      f(c-h, c+h, alto0, alto0+1, 0.04, 'vidrio', VID);
      for (let k = 1; k < 4; k++) f(c-h+k*h/2-0.025, c-h+k*h/2+0.025, alto0, alto0+1, 0.055, 'metal', 0x8a8d8b);
      if (i > 0) f(l*i/vanos-0.15, l*i/vanos+0.15, 0, 4.55, 0.045, 'concreto', 0x9d9688);
      if (puerta && i % 2 === 0) f(c-0.55, c+0.55, 0.05, 2.25, 0.04, 'metal', 0x5f6668);
    }
  }
  const yC = 5.45;
  muro(W[0], corte, 5.7, yC, OSCURO, 0, 3.2, false);
  muro(corte, M, yC, 5.2, BEIGE, 2, 3.2, false);
  muro(M, A, 5.2, 4.9, BEIGE, 5, 3.2, false);
  muro(A, B, 4.9, 4.9, BEIGE, 4, 3.2, true);
  muro(B, Cc, 4.9, 4.9, BEIGE, 0, 3.2, false);
  muro(Cc, Dd, 4.9, 4.9, BEIGE, 6, 3.2, true);
  muro(Dd, E, 4.9, 4.9, BEIGE, 0, 3.2, false);
  muro(E, F, 4.9, 4.7, BEIGE, 8, 3.2, true);
  muro(F, W[7], 4.7, 5.0, BEIGE, 8, 3.2, false);

  // ---------- Sheet-metal roofs, falling from the parapet to the outer walls ----------
  const TJ = 0x8b8e8c, TJ2 = 0x969995;
  const r = [5.7,5.7,5.7,5.6,5.6,5.4,5.2,5.0];
  const R = PI.map((p, i) => v3(p, r[i]));
  function cubierta(a, b, c, d, n, col) {
    // a-b along the parapet, d-c along the outer wall
    cuad(a, b, c, d, 'metal', col);
    const l = (p, s, t) => [p[0]+(s[0]-p[0])*t, p[1]+(s[1]-p[1])*t+0.05, p[2]+(s[2]-p[2])*t];
    for (let i = 1; i < n; i++) {
      const t0 = i/n-0.03/n, t1 = i/n+0.03/n;
      cuad(l(a,b,t0), l(a,b,t1), l(d,c,t1), l(d,c,t0), 'metal', GRIS);
    }
  }
  cubierta(R[1], R[2], v3(M,5.2), v3(W[0],5.7), 14, TJ);
  tri(v3(W[0],5.7), R[0], R[1], 'metal', TJ);
  cubierta(R[2], R[3], v3(A,4.9), v3(M,5.2), 14, TJ2);
  tri(R[3], v3(B,4.9), v3(A,4.9), 'metal', TJ2);
  cubierta(R[3], R[4], v3(Cc,4.9), v3(B,4.9), 7, TJ);
  cubierta(R[4], R[5], v3(Dd,4.9), v3(Cc,4.9), 14, TJ2);
  tri(R[5], v3(Dd,4.9), v3(E,4.9), 'metal', TJ);
  tri(R[5], v3(E,4.9), v3(F,4.7), 'metal', TJ);
  cubierta(R[5], R[6], v3(W[7],5.0), v3(F,4.7), 20, TJ2);
  tri(R[6], R[7], v3(W[7],5.0), 'metal', TJ2);
}
