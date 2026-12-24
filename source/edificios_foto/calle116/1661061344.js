export const medidas = { ancho: 23.1, fondo: 28.1, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x25453b, VERDE2 = 0x1b352d, AMAR = 0xe3bd35, MARCO = 0x59646a;
  const VID = 0x8299a4, VIDOSC = 0x35444a, MURO = 0x9a9a94, ZOC = 0x4b4a47;
  const YF = 5.75, YT = 7.8, YM = 3.5;

  // Outer outline (green fascia) and glass/wall outline, set back below it
  const F = [[0.25,4.15],[18.6,0.3],[22.9,4.6],[22.9,27.75],[5.45,27.75],[5.45,20.95],[0.25,20.95]];
  const W = [[0.5,4.43],[18.48,0.682],[22.55,4.75],[22.55,27.45],[5.75,27.45],[5.75,20.65],[0.5,20.65]];

  // Drawing tools on an oblique vertical plane
  function plano(P, Q){
    const dx = Q[0]-P[0], dz = Q[1]-P[1], L = Math.sqrt(dx*dx+dz*dz);
    const ux = dx/L, uz = dz/L, nx = uz, nz = -ux;
    const pt = (u, y, o) => [P[0]+ux*u+nx*o, y, P[1]+uz*u+nz*o];
    const q = (a, b, y0, y1, o, m, c) =>
      cuad(pt(a,y0,o), pt(b,y0,o), pt(b,y1,o), pt(a,y1,o), m, c);
    const bar = (a, b, y0, y1, o0, o1, m, c) => {
      q(a, b, y0, y1, o1, m, c);
      cuad(pt(a,y0,o0), pt(a,y0,o1), pt(a,y1,o1), pt(a,y1,o0), m, c);
      cuad(pt(b,y0,o1), pt(b,y0,o0), pt(b,y1,o0), pt(b,y1,o1), m, c);
      cuad(pt(a,y1,o1), pt(b,y1,o1), pt(b,y1,o0), pt(a,y1,o0), m, c);
      cuad(pt(a,y0,o0), pt(b,y0,o0), pt(b,y0,o1), pt(a,y0,o1), m, c);
    };
    const disco = (u, y, rx, ry, o, c) => {
      const k = 0.42;
      const v = (a, b) => pt(u+a*rx, y+b*ry, o);
      cuad(v(-1,-k), v(1,-k), v(1,k), v(-1,k), 'liso', c);
      cuad(v(-1,k), v(1,k), v(k,1), v(-k,1), 'liso', c);
      cuad(v(-k,-1), v(k,-1), v(1,-k), v(-1,-k), 'liso', c);
    };
    return { L, pt, q, bar, disco };
  }

  // Solid cores
  caja(0.75, 22.3, 0, 7.1, 5.0, 20.4, 'concreto', MURO);
  caja(6.0, 22.3, 0, 7.1, 20.4, 27.2, 'concreto', MURO);

  // Roof, sunk behind the parapet
  const p3 = (a, y) => [a[0], y, a[1]];
  cuad(p3(F[0],7.2), p3(F[1],7.2), p3(F[2],7.2), [0.25,7.2,4.6], 'concreto', 0x85888a);
  techo(0.25, 22.9, 4.6, 20.95, 7.2, 'concreto', 0x85888a);
  techo(5.45, 22.9, 20.95, 27.75, 7.2, 'concreto', 0x85888a);
  caja(8.5, 10.3, 7.1, 7.7, 16, 17.4, 'metal', 0xa9adad);
  caja(12.5, 14.3, 7.1, 7.7, 16, 17.4, 'metal', 0xa9adad);
  caja(15.5, 16.7, 7.1, 7.6, 22, 23.2, 'metal', 0x9da2a3);

  // Green ribbed fascia, soffit and coping all round
  const fas = [];
  for (let i = 0; i < F.length; i++){
    const j = (i+1) % F.length;
    const e = plano(F[i], F[j]);
    fas.push(e);
    e.q(0, e.L, YF, YT, 0, 'liso', VERDE);
    e.bar(0, e.L, YT, YT+0.08, -0.15, 0.05, 'metal', VERDE2);
    e.bar(0, e.L, YF, YF+0.09, -0.05, 0.04, 'metal', VERDE2);
    cuad(p3(F[i],YF), p3(F[j],YF), p3(W[j],YF), p3(W[i],YF), 'liso', 0x3c4644);
    const n = Math.round(e.L/(i < 3 ? 0.6 : 1.2));
    for (let k = 1; k < n; k++){
      const u = k*e.L/n;
      e.bar(u-0.025, u+0.025, YF+0.09, YT, 0, 0.06, 'liso', i < 3 ? 0x315549 : VERDE2);
    }
  }

  // Raised DOLLARCITY lettering
  const G = {
    D: [5, [[0,1.7,0,7],[1.7,3.6,5.6,7],[1.7,3.6,0,1.4],[3.3,5,0.9,6.1]]],
    o: [4.4, [[0,1.5,0.6,4.4],[2.9,4.4,0.6,4.4],[0.6,3.8,0,1.3],[0.6,3.8,3.7,5]]],
    l: [1.6, [[0,1.6,0,7]]],
    a: [4.2, [[2.7,4.2,0,5],[0.5,2.7,3.7,5],[0,1.4,0.4,2.6],[0.5,2.7,0,1.1],[0.5,2.7,2,3]]],
    r: [3, [[0,1.5,0,5],[1.5,3,3.5,5]]],
    c: [3.8, [[0,1.5,0.6,4.4],[0.6,3.8,0,1.3],[0.6,3.8,3.7,5]]],
    i: [1.5, [[0,1.5,0,5],[0,1.5,5.7,7.2]]],
    t: [3.1, [[0.6,2.1,0,6.5],[0,3.1,3.7,5],[2.1,3.1,0,1.2]]],
    y: [4.2, [[0,1.5,1.5,5],[2.7,4.2,-1,5],[0.6,2.7,1,2.2],[0.3,3.6,-2,-0.8]]]
  };
  function letrero(e, u0, ancho){
    const s = ancho/36, v = 0.175, yb = 6.32;
    let x = 0;
    for (const ch of 'Dollarcity'){
      const g = G[ch];
      for (const r of g[1])
        e.bar(u0+(x+r[0])*s, u0+(x+r[1])*s, yb+r[2]*v, yb+r[3]*v, 0, 0.13, 'liso', AMAR);
      x += g[0]+0.4;
    }
  }
  letrero(fas[0], 7.9, 8.3);
  letrero(fas[1+1], 4.6, 8.0);

  // Glazed band with mullions
  function vidriera(e, a, b, y0, y1, n, col){
    e.q(a, b, y0, y1, 0, 'vidrio', col);
    for (let k = 0; k <= n; k++){
      const u = Math.min(b-0.035, Math.max(a+0.035, a+(b-a)*k/n));
      e.bar(u-0.035, u+0.035, y0, y1, 0, 0.06, 'metal', MARCO);
    }
    e.bar(a, b, y0, y0+0.07, 0, 0.06, 'metal', MARCO);
    e.bar(a, b, y1-0.07, y1, 0, 0.06, 'metal', MARCO);
  }
  function persona(e, u, y, s, ropa, pelo){
    e.disco(u, y+1.55*s, 0.33*s, 0.42*s, 0.05, pelo);
    e.disco(u, y+0.5*s, 0.52*s, 0.85*s, 0.06, ropa);
    e.disco(u, y+1.48*s, 0.21*s, 0.28*s, 0.07, 0xd9a585);
  }

  // Printed panels
  function mercado(e, a, b){
    const w = b-a;
    e.q(a, b, 0.25, YM, 0.03, 'liso', 0x6b4a38);
    e.q(a, b, 2.5, YM, 0.04, 'liso', 0x4d4033);
    for (let k = 0; k < 4; k++){
      e.disco(a+w*(0.14+k*0.24), 2.25, w*0.1, 0.32, 0.05, k%2 ? 0x74804a : 0xb98a4e);
      e.disco(a+w*(0.14+k*0.24), 1.4, w*0.11, 0.33, 0.05, k%2 ? 0xd9822f : 0xa94732);
    }
    e.q(a, b, 0.25, 0.9, 0.05, 'liso', 0x80573d);
  }
  function globos(e, a, b){
    const w = b-a;
    e.q(a, b, 0.25, YM, 0.03, 'liso', 0xdcdedd);
    e.disco(a+w*0.24, 3.0, 0.3, 0.38, 0.05, 0xe98a35);
    e.disco(a+w*0.4, 3.0, 0.3, 0.38, 0.05, 0xe59b3e);
    e.disco(a+w*0.3, 2.45, 0.32, 0.4, 0.06, 0xe9b93c);
    persona(e, a+w*0.42, 0.55, 0.8, 0xc3cbd3, 0x3b2a23);
    persona(e, a+w*0.62, 0.8, 1.0, 0xeef0ef, 0x2f2320);
    e.disco(a+w*0.52, 1.1, 0.42, 0.45, 0.08, 0xe8b534);
    e.disco(a+w*0.7, 1.75, 0.35, 0.42, 0.08, 0xe9c04a);
  }
  function cocina(e, a, b){
    const w = b-a;
    e.q(a, b, 0.25, YM, 0.03, 'liso', 0xa9b0ad);
    for (let k = 0; k < 2; k++){
      e.q(a+0.1, b-0.1, 2.5+k*0.5, 2.56+k*0.5, 0.05, 'liso', 0x5d625f);
      for (let m = 0; m < 6; m++)
        e.q(a+w*(0.08+m*0.15), a+w*(0.15+m*0.15), 2.56+k*0.5, 2.78+k*0.5, 0.05, 'liso', m%2 ? 0xe2e1da : 0x6f7f78);
    }
    persona(e, a+w*0.6, 0.6, 1.05, 0xd9d6cf, 0x33251f);
    e.q(a, b, 0.25, 0.85, 0.08, 'liso', 0xc9c6bf);
  }
  function mujer(e, a, b){
    const w = b-a;
    e.q(a, b, 0.25, YM, 0.03, 'liso', 0xced2cf);
    e.q(a, a+w*0.4, 2.3, YM, 0.04, 'liso', 0xe2e3df);
    e.q(a, a+w*0.45, 0.25, 1.2, 0.04, 'liso', 0xb9b7ae);
    e.disco(a+w*0.22, 1.4, 0.35, 0.25, 0.05, 0x9aa86a);
    persona(e, a+w*0.55, 0.65, 1.15, 0xe9e6e0, 0x3a261e);
  }

  // Main facade
  const f = plano(W[0], W[1]), L = f.L;
  const c1 = L*0.18, c2 = L*0.41, c3 = L*0.59, c4 = L*0.84;
  f.q(0, L, 0, 0.25, 0.02, 'concreto', ZOC);
  vidriera(f, 0, L, YM, YF, 6, VID);
  mercado(f, 0.05, c1);
  globos(f, c1, c2);
  cocina(f, c2, c3);
  mujer(f, c3, c4);
  for (const u of [c1, c2, c3])
    f.bar(u-0.025, u+0.025, 0.25, YM, 0, 0.08, 'metal', 0x8b9294);
  vidriera(f, c4, L, 0.25, YM, 3, VIDOSC);
  f.bar(0, 0.12, 0, YF, 0, 0.1, 'metal', MARCO);

  // Chamfered corner with the entrance
  const h = plano(W[1], W[2]), H = h.L;
  h.q(0, H, 0, 0.12, 0.02, 'concreto', ZOC);
  vidriera(h, 0, H, YM, YF, 3, VID);
  vidriera(h, 0, H*0.27, 0.12, YM, 1, VIDOSC);
  vidriera(h, H*0.73, H, 0.12, YM, 1, VIDOSC);
  vidriera(h, H*0.27, H*0.73, 2.6, YM, 2, VIDOSC);
  vidriera(h, H*0.27, H*0.73, 0.05, 2.6, 4, 0x2b383c);
  h.bar(H*0.27, H*0.73, 2.5, 2.68, 0, 0.16, 'metal', 0x6b7476);
  for (const s of [-0.12, 0.12])
    h.bar(H/2+s-0.02, H/2+s+0.02, 0.85, 1.5, 0, 0.12, 'metal', 0xc9cccc);
  for (const u of [0, H-0.1]) h.bar(u, u+0.1, 0, YF, -0.05, 0.08, 'metal', MARCO);

  // Right side facade
  const d = plano(W[2], W[3]), D = d.L;
  d.q(0, D, 0, 0.25, 0.02, 'concreto', ZOC);
  vidriera(d, 0, D*0.8, YM, YF, 7, VID);
  vidriera(d, 0, 2.3, 0.25, YM, 2, VIDOSC);
  globos(d, 2.3, 6.9);
  mercado(d, 6.9, 11.6);
  mujer(d, 11.6, 14.6);
  vidriera(d, 14.6, D*0.8, 0.25, YM, 2, VIDOSC);
  for (const u of [6.9, 11.6])
    d.bar(u-0.025, u+0.025, 0.25, YM, 0, 0.08, 'metal', 0x8b9294);
  d.q(D*0.8, D, 0.25, YF, 0, 'concreto', MURO);
  d.bar(D*0.8, D*0.8+0.15, 0, YF, 0, 0.08, 'metal', MARCO);

  // Back and left party walls
  for (let i = 3; i < 7; i++){
    const e = plano(W[i], W[(i+1)%7]);
    e.q(0, e.L, 0, YF, 0, 'concreto', MURO);
    e.q(0, e.L, 0, 0.3, 0.02, 'concreto', ZOC);
    if (i === 3){
      e.bar(3, 5.4, 0, 2.7, 0, 0.06, 'metal', 0x5d6668);
      for (let k = 0; k < 3; k++)
        vidriera(e, 7+k*3, 9+k*3, 4.2, 5.1, 2, VIDOSC);
    }
  }

  // Small floodlights on the coping
  for (const u of [3.4, 14.2])
    fas[0].bar(u, u+0.22, YT, YT+0.15, -0.12, 0.04, 'metal', 0x4a4f50);
}
