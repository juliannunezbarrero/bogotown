export const medidas = { ancho: 18.3, fondo: 11.1, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222327, MURO = 0x3b3d43, BLANCO = 0xe4e3de, ZINC = 0x8d9092;
  const H = 3.45;
  // Oblique wall frames: F = main facade, S = left side street facade
  const zf = x => x / 17.8;
  const F = (x, y, o) => [x, y, zf(x) - o];
  const dx = 0.277, dz = 0.961;
  const S = (t, y, o) => [0.22 + dx * t - dz * o, y, 0.02 + dz * t + dx * o];
  const T = 11.4;

  const bloque = (P, a0, a1, y0, y1, o0, o1, mat, col) => {
    cuad(P(a0, y0, o1), P(a1, y0, o1), P(a1, y1, o1), P(a0, y1, o1), mat, col);
    cuad(P(a0, y1, o0), P(a1, y1, o0), P(a1, y1, o1), P(a0, y1, o1), mat, col);
    cuad(P(a0, y0, o0), P(a1, y0, o0), P(a1, y0, o1), P(a0, y0, o1), mat, col);
    cuad(P(a0, y0, o0), P(a0, y0, o1), P(a0, y1, o1), P(a0, y1, o0), mat, col);
    cuad(P(a1, y0, o0), P(a1, y0, o1), P(a1, y1, o1), P(a1, y1, o0), mat, col);
  };
  const plano = (P, a0, a1, y0, y1, o, mat, col) =>
    cuad(P(a0, y0, o), P(a1, y0, o), P(a1, y1, o), P(a0, y1, o), mat, col);
  const trazo = (P, a, b, c, d, w, o, col) => {
    const L = Math.sqrt((c - a) * (c - a) + (d - b) * (d - b)) || 1;
    const ux = (c - a) / L * w / 2, uy = (d - b) / L * w / 2;
    cuad(P(a - ux - uy, b - uy + ux, o), P(c + ux - uy, d + uy + ux, o),
         P(c + ux + uy, d + uy - ux, o), P(a - ux + uy, b - uy - ux, o), 'liso', col);
  };
  const LETRAS = {
    P: [[0,0,0,1],[0,1,1,.9],[1,.9,1,.5],[1,.5,0,.45]],
    I: [[.5,0,.5,1]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    T: [[.5,0,.5,1],[0,1,1,1]],
    U: [[0,1,0,.1],[0,.1,1,.1],[1,.1,1,1]],
    R: [[0,0,0,1],[0,1,1,.9],[1,.9,1,.55],[1,.55,0,.45],[.3,.45,1,0]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.38,.8,.38]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    X: [[0,0,1,1],[0,1,1,0]],
    S: [[1,1,0,.9],[0,.9,0,.55],[0,.55,1,.45],[1,.45,1,.08],[1,.08,0,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    B: [[0,0,0,1],[0,1,.9,.8],[.9,.8,0,.5],[0,.5,1,.25],[1,.25,0,0]],
    D: [[0,0,0,1],[0,1,1,.6],[1,.6,1,.3],[1,.3,0,0]]
  };
  const texto = (P, s, x, y, w, h, paso, g, o, col) => {
    for (let i = 0; i < s.length; i++) {
      const dy = (i % 2) * 0.05;
      for (const q of LETRAS[s[i]])
        trazo(P, x + i * paso + q[0] * w, y + dy + q[1] * h, x + i * paso + q[2] * w, y + dy + q[3] * h, g, o, col);
    }
  };

  // ---------- LOW BLACK CORNER VOLUME ----------
  caja(3.5, 10, 0, 3.2, 0.75, 10.98, 'concreto', MURO);
  plano(F, 0.22, 10, 0, H, 0, 'concreto', MURO);
  plano(S, 0, T, 0, H, 0, 'concreto', NEGRO);
  const SB = S(T, 0, 0);
  cuad([SB[0], 0, SB[2]], [10, 0, 10.98], [10, H, 10.98], [SB[0], H, SB[2]], 'ladrillo', 0x9a6a4e);
  cuad([0.22, 3.36, 0.02], [10, 3.36, 0.57], [10, 3.36, 10.98], [SB[0], 3.36, SB[2]], 'metal', ZINC);
  // corrugated sheet ribs
  for (let i = 0; i < 16; i++) {
    const x = 3.7 + i * 0.4;
    caja(x, x + 0.06, 3.34, 3.4, 0.8, 10.9, 'metal', 0xa1a4a5);
  }
  pano('der', 0.57, 10.98, 3.1, H, 10, 'concreto', MURO);
  // metal flashing on both street walls
  bloque(F, 0.22, 10, H - 0.05, H + 0.03, -0.18, 0.05, 'metal', 0xb9bdc0);
  bloque(S, 0.05, T - 0.05, H - 0.08, H + 0.02, -0.2, 0.13, 'metal', 0x4b4d50);
  for (let i = 0; i < 28; i++)
    bloque(S, 0.2 + i * 0.4, 0.32 + i * 0.4, H + 0.01, H + 0.05, -0.2, 0.13, 'metal', 0x77797b);
  plano(F, 0.22, 10, 0, 0.18, 0.01, 'concreto', 0x55534f);

  // ---------- MURAL ----------
  const poli = (a, o, col) => cuad(F(a[0], a[1], o), F(a[2], a[3], o), F(a[4], a[5], o), F(a[6], a[7], o), 'liso', col);
  // hooded figure
  poli([2.45,.45, 3.75,.45, 3.5,2.1, 2.75,2.1], .015, 0x5d626b);
  poli([2.65,2.0, 3.55,2.0, 3.4,2.85, 2.8,2.85], .018, 0x737983);
  poli([2.8,2.8, 3.4,2.8, 3.2,3.15, 2.98,3.15], .018, 0x8a909a);
  poli([2.88,2.3, 3.32,2.3, 3.28,2.75, 2.92,2.75], .026, 0x2b2d33);
  poli([2.75,.6, 3.0,.6, 3.1,1.95, 2.9,1.95], .026, 0x8b919b);
  poli([3.3,.5, 3.5,.5, 3.35,1.8, 3.2,1.8], .026, 0x3f434b);
  // astronaut-like figure
  poli([1.35,.9, 2.35,.7, 2.3,1.8, 1.5,1.9], .02, 0x7f8792);
  poli([1.4,1.9, 2.05,1.85, 2.0,2.4, 1.5,2.45], .022, 0xa3abb5);
  poli([1.55,2.02, 1.9,2.0, 1.88,2.27, 1.6,2.3], .03, 0x30343c);
  poli([1.2,1.2, 1.55,1.1, 1.55,1.7, 1.25,1.75], .03, 0x9cc3dc);
  poli([1.6,.3, 1.9,.3, 1.95,.85, 1.6,.9], .022, 0x6c737d);
  poli([2.05,.3, 2.4,.3, 2.35,.8, 2.0,.8], .022, 0x6c737d);
  trazo(F, 2.2, 1.6, 2.75, 1.2, .16, .032, 0x9aa2ad);
  // tag at the corner
  for (let i = 0; i < 5; i++) trazo(F, .5 + i * .13, 1.15, .58 + i * .13, 1.45 - (i % 2) * .12, .03, .02, 0xb9bec4);
  // blue lettering
  poli([4.0,.4, 9.75,.35, 9.7,1.65, 4.05,1.7], .012, 0x49657f);
  poli([3.95,1.85, 9.7,1.8, 9.55,2.95, 4.0,3.05], .012, 0x405a75);
  texto(F, 'PINTURA', 4.2, 1.95, .52, 1.0, .8, .34, .022, 0x1d2a45);
  texto(F, 'PINTURA', 4.2, 1.95, .52, 1.0, .8, .23, .034, 0x86bce6);
  texto(F, 'EXPRESS', 4.2, .55, .52, .92, .8, .34, .022, 0x1d2a45);
  texto(F, 'EXPRESS', 4.2, .55, .52, .92, .8, .23, .034, 0x74a9d6);
  for (let i = 0; i < 7; i++) {
    trazo(F, 4.22 + i * .8, 2.55, 4.42 + i * .8, 2.72, .07, .044, 0xdcebf3);
    trazo(F, 4.22 + i * .8, .95, 4.45 + i * .8, 1.05, .08, .044, 0xd9d2bd);
  }
  // green slatted crate at the end of the mural
  for (let i = 0; i < 6; i++) bloque(F, 9.35, 9.95, 1.15 + i * .19, 1.27 + i * .19, -.02, .09, 'liso', 0x9dba94);
  for (let i = 0; i < 3; i++) bloque(F, 9.36 + i * .26, 9.42 + i * .26, 1.12, 2.25, -.02, .06, 'liso', 0x7f9f79);

  // ---------- SIDE STREET FACADE: GARAGE DOOR ----------
  plano(S, .65, 5.2, .05, 3.0, .02, 'metal', 0x191a1d);
  bloque(S, .52, .67, 0, 3.12, -.02, .1, 'metal', 0x2c2d31);
  bloque(S, 5.18, 5.33, 0, 3.12, -.02, .1, 'metal', 0x2c2d31);
  bloque(S, .52, 5.33, 3.0, 3.14, -.02, .1, 'metal', 0x2c2d31);
  plano(S, .75, 5.1, 2.42, 2.92, .03, 'vidrio', 0x25292e);
  for (let i = 0; i <= 30; i++) bloque(S, .75 + i * .144, .775 + i * .144, 2.4, 2.94, .02, .055, 'metal', 0x36373b);
  for (let i = 0; i <= 4; i++) bloque(S, .7 + i * 1.09, .76 + i * 1.09, .08, 2.98, .01, .06, 'metal', 0x303135);
  bloque(S, .67, 5.18, 2.34, 2.41, .01, .06, 'metal', 0x303135);
  bloque(S, .67, 5.18, 1.62, 1.67, .01, .05, 'metal', 0x303135);
  bloque(S, .67, 5.18, .5, .55, .01, .05, 'metal', 0x303135);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++)
    bloque(S, .84 + i * .362, 1.06 + i * .362, 1.75 + j * .29, 1.96 + j * .29, .01, .045, 'metal', 0x2b2c30);
  // black panel seams and orange downpipe
  for (const t of [6.9, 8.3, 10.2]) bloque(S, t, t + .04, .05, 3.3, -.01, .025, 'metal', 0x111214);
  bloque(S, 8.95, 9.07, 0, 3.36, -.02, .11, 'liso', 0xb9572f);
  plano(S, 5.4, T, 0, .15, .012, 'concreto', 0x4a4845);
  // white tags (mirrored axis so they read from the street)
  const G = (u, y, o) => S(11 - u, y, o);
  texto(G, 'OBDEN', 6.35, 1.2, .45, .42, .62, .04, .068, 0xc9cbcc);
  texto(G, 'SEXONE', 7.0, .68, .34, .38, .46, .035, .068, 0xb9bcbe);
  for (let i = 0; i < 9; i++) trazo(G, 6.1 + i * .45, .3, 6.35 + i * .45, .42 - (i % 2) * .16, .035, .068, 0x9fb4c6);
  texto(G, 'OB', 3.5, .55, .5, .9, .8, .035, .02, 0x8f9294);
  texto(G, 'SR', .9, .7, .4, .8, .6, .035, .02, 0x85888a);

  // ---------- RESTAURANT: GROUND FLOOR ----------
  caja(10, 17.78, 0, 3.15, 4, 10.98, 'concreto', 0xc9c7c0);
  cuad([17.78, 0, 1.02], [18.24, 0, 10.98], [18.24, 3.15, 10.98], [17.78, 3.15, 1.02], 'concreto', 0xc4c1b9);
  cuad([17.7, 0, 10.98], [18.24, 0, 10.98], [18.24, 3.15, 10.98], [17.7, 3.15, 10.98], 'concreto', 0xc4c1b9);
  cuad([10, 3.16, .57], [17.78, 3.16, 1.02], [18.24, 3.16, 10.98], [10, 3.16, 10.98], 'metal', ZINC);
  cuad([10.7, .03, .62], [17.78, .03, 1.02], [17.78, .03, 4], [10.7, .03, 4], 'concreto', 0x8b8781);
  cuad([10, 2.65, .57], [17.78, 2.65, 1.02], [17.78, 2.65, 4], [10, 2.65, 4], 'liso', 0x77756f);
  pano('der', .62, 4, 0, 2.65, 10.75, 'liso', 0xb9b7b0);
  pano('izq', 1, 4, 0, 2.65, 17.35, 'liso', 0xa9a7a1);
  pano('frente', 10.75, 17.35, 0, 2.65, 3.98, 'liso', 0x55534f);
  bloque(F, 10, 17.78, 2.65, 3.15, -.15, 0, 'liso', BLANCO);
  bloque(F, 10, 10.76, 0, 2.66, -.15, .03, 'liso', BLANCO);
  bloque(F, 17.34, 17.78, 0, 2.66, -.15, .03, 'liso', BLANCO);
  // vertical RESTAURANTE signs, one letter per plate
  const R = 'RESTAURANTE';
  for (let i = 0; i < R.length; i++) {
    const y = 2.36 - i * .19;
    aviso('frente', 10.3, 10.55, y, y + .19, zf(10.3) - .05, R[i], {fondo: 0xe8d532, tinta: 0x1c1b18});
    aviso('frente', 17.44, 17.69, y, y + .19, zf(17.44) - .05, R[i], {fondo: 0xe8d532, tinta: 0x1c1b18});
  }
  // metal gate leaf with cross bracing
  bloque(F, 10.78, 12.05, .06, 2.5, -.06, -.01, 'metal', 0xb5b4ac);
  for (const x of [10.78, 11.98]) bloque(F, x, x + .07, .04, 2.55, -.03, .03, 'metal', 0x8f8e87);
  for (const y of [.06, 1.25, 2.46]) bloque(F, 10.78, 12.05, y, y + .07, -.03, .03, 'metal', 0x8f8e87);
  trazo(F, 10.88, .16, 11.95, 1.22, .05, .012, 0x94938c);
  trazo(F, 10.88, 2.42, 11.95, 1.34, .05, .012, 0x94938c);
  bloque(F, 10.76, 17.34, 2.57, 2.65, -.1, .02, 'metal', 0x6d6c68);
  // drinks fridge with yellow side panel
  caja(12.15, 13.75, .03, 2.3, 1.9, 2.6, 'liso', 0x24262b);
  pano('frente', 12.17, 12.95, .1, 2.28, 1.88, 'liso', 0xe9b51f);
  aviso('frente', 12.22, 12.9, 1.85, 2.15, 1.865, 'COLOMBIANA', {fondo: 0x27355f, tinta: 0xf0a32a});
  pano('frente', 12.35, 12.78, 1.1, 1.75, 1.865, 'liso', 0x6fa5cf);
  pano('frente', 12.4, 12.73, 1.35, 1.55, 1.855, 'liso', 0xc23a34);
  cuad([12.25, .2, 1.865], [12.87, .2, 1.865], [12.7, 1.0, 1.865], [12.42, 1.0, 1.865], 'liso', 0x27355f);
  ventana('frente', 12.98, 13.72, .2, 2.2, 1.9, {vidrio: 0x35506a, marco: 0x15171a, ny: 5});
  // counter, back shelf, mirror and hood
  caja(14.1, 17.35, .03, 1.02, 2.7, 3.1, 'liso', 0xb7b5af);
  caja(14.0, 17.35, 1.02, 1.09, 2.6, 3.2, 'liso', 0xd6d3cb);
  for (let i = 1; i < 7; i++) caja(14.1 + i * .46, 14.115 + i * .46, .05, 1.0, 2.685, 2.71, 'liso', 0x8f8d88);
  ventana('frente', 13.9, 15.7, 1.3, 2.45, 3.98, {vidrio: 0x2d343b, marco: 0x3b3a38, nx: 3});
  caja(13.9, 15.7, 1.78, 1.83, 3.7, 3.98, 'liso', 0x2a2927);
  for (let i = 0; i < 9; i++)
    caja(14.0 + i * .18, 14.07 + i * .18, 1.83, 2.06 + (i % 3) * .05, 3.78, 3.86, 'liso', [0x3f5a38, 0x6b3f22, 0xa9a293][i % 3]);
  caja(16.0, 17.35, 1.95, 2.3, 3.2, 3.98, 'metal', 0x9b9c9a);
  caja(14.25, 14.95, 1.09, 1.55, 2.75, 3.1, 'metal', 0x8b8782);
  pano('frente', 14.32, 14.88, 1.16, 1.48, 2.74, 'vidrio', 0x4b4038);
  // glazed food display at the front
  caja(15.85, 17.25, .03, .85, 1.35, 1.95, 'metal', 0xa3a5a5);
  caja(15.85, 17.25, .85, 1.35, 1.35, 1.95, 'vidrio', 0x9fb2b8);
  caja(15.82, 17.28, 1.35, 1.39, 1.32, 1.98, 'metal', 0xc3c5c5);
  caja(15.82, 17.28, .83, .88, 1.32, 1.98, 'metal', 0xc3c5c5);
  // red sign on the fascia
  caja(13.6, 16.7, 2.6, 2.98, .66, .85, 'liso', 0xa8242a);
  aviso('frente', 13.6, 16.7, 2.6, 2.98, .65, 'SAZÓN MARY', {fondo: 0xb3262c, tinta: 0xf2e6cf});

  // ---------- BLACK CLOTH AWNING ----------
  const NX = 16, NZ = 5, AX0 = 9.3, AX1 = 17.78;
  const A = (i, j) => {
    const v = j / NZ;
    const x = AX0 + (AX1 - AX0) * i / NX + (i === 0 ? v * .9 : 0);
    const onda = Math.sin(i * 1.7 + j * .9) * .035 + Math.sin(i * .8 - j * 1.6) * .025;
    return [x, 2.72 + 1.03 * v + onda, -1.1 + 3.5 * v];
  };
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NZ; j++)
      cuad(A(i, j), A(i + 1, j), A(i + 1, j + 1), A(i, j + 1), 'liso', [0x3d3d40, 0x454548, 0x38383b][(i + j * 2) % 3]);
    const p = A(i, 0), q = A(i + 1, 0);
    cuad(p, q, [q[0], q[1] - .13 - (i % 3) * .02, q[2] + .03], [p[0], p[1] - .13 - ((i + 2) % 3) * .02, p[2] + .03], 'liso', 0x29292b);
    // rear closure down to the roof
    const r = A(i, NZ), s = A(i + 1, NZ);
    cuad(r, s, [s[0], 3.14, s[2]], [r[0], 3.14, r[2]], 'liso', 0x333336);
  }
  // steel brackets below the cloth
  for (const x of [10.1, 12.1, 14.1, 16.1, 17.7]) {
    const z = zf(x);
    cuad([x, 2.55, z], [x, 2.62, z], [x, 2.7, -1.05], [x, 2.64, -1.05], 'metal', 0x5a5a5a);
    cuad([x, 2.1, z], [x, 2.16, z], [x, 2.68, -.7], [x, 2.62, -.7], 'metal', 0x5a5a5a);
  }
  // red cloth banner at the right end
  cuad([17.74, 2.3, -.75], [17.74, 2.3, .95], [17.74, 2.95, .95], [17.74, 2.72, -.75], 'liso', 0xa5574e);

  // ---------- SET-BACK WHITE UPPER STOREY ----------
  const yr = x => 5.35 + (x - 13.7) * .315;
  const X0 = 15.2, X1 = 17.86, Z0 = 3.8, Z1 = 10.95;
  caja(X0, X1, 3.1, yr(X0) - .03, Z0, Z1, 'concreto', 0xeceae5);
  for (const z of [Z0, Z1])
    cuad([X0, yr(X0) - .05, z], [X1, yr(X0) - .05, z], [X1, yr(X1) - .02, z], [X0, yr(X0) - .02, z], 'concreto', 0xeceae5);
  cuad([X1, yr(X0) - .05, Z0], [X1, yr(X0) - .05, Z1], [X1, yr(X1) - .02, Z1], [X1, yr(X1) - .02, Z0], 'concreto', 0xdedbd4);
  ventana('frente', 15.65, 16.8, 4.5, 5.45, Z0, {vidrio: 0x6f7f8c, marco: 0x6a4a3a, nx: 2, ny: 2});
  caja(15.58, 16.87, 4.4, 4.48, Z0 - .1, Z0 + .02, 'concreto', 0xcfccc5);
  ventana('izq', 6, 7.2, 4.4, 5.3, X0, {vidrio: 0x6f7f8c, marco: 0x6a4a3a, nx: 2});
  ventana('fondo', 15.9, 17.1, 4.3, 5.3, Z1, {vidrio: 0x6f7f8c, marco: 0x6a4a3a, nx: 2});
  // single-pitch fibre-cement roof, rising to the right
  const RX0 = 13.7, RX1 = 17.88, RZ0 = 3.5, RZ1 = 11.0;
  cuad([RX0, yr(RX0), RZ0], [RX1, yr(RX1), RZ0], [RX1, yr(RX1), RZ1], [RX0, yr(RX0), RZ1], 'concreto', 0x99968e);
  for (const z of [RZ0, RZ1])
    cuad([RX0, yr(RX0) - .1, z], [RX1, yr(RX1) - .1, z], [RX1, yr(RX1) + .03, z], [RX0, yr(RX0) + .03, z], 'liso', 0x55534f);
  pano('izq', RZ0, RZ1, yr(RX0) - .1, yr(RX0) + .03, RX0, 'liso', 0x6a6761);
  for (let i = 0; i < 25; i++) {
    const z = RZ0 + .1 + i * .295;
    cuad([RX0, yr(RX0) + .035, z], [RX1, yr(RX1) + .035, z], [RX1, yr(RX1) + .005, z + .12], [RX0, yr(RX0) + .005, z + .12], 'concreto', 0xb0ada4);
  }
  // steel lattice carrying the left overhang
  for (const x of [13.85, 14.5]) for (const z of [3.8, 7.2, 10.7])
    caja(x, x + .06, 3.12, yr(x) + .01, z, z + .06, 'metal', 0x4d4a47);
  for (let i = 0; i < 4; i++) {
    const y = 3.5 + i * .45;
    caja(13.85, 15.22, y, y + .04, 3.8, 3.84, 'metal', 0x4d4a47);
    cuad([13.87, y, 3.82], [13.93, y, 3.82], [14.56, y + .45, 3.82], [14.5, y + .45, 3.82], 'metal', 0x4d4a47);
    cuad([14.52, y + .45, 3.82], [14.58, y + .45, 3.82], [15.2, y, 3.82], [15.14, y, 3.82], 'metal', 0x4d4a47);
  }

  // ---------- ROOF WATER TANK ----------
  const cx = 11.2, cz = 4.6, r = .42;
  caja(cx - .45, cx + .45, 3.1, 3.3, cz - .45, cz + .45, 'concreto', 0x8c8a85);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const p = [cx + r * Math.cos(a), cz + r * Math.sin(a)], q = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
    cuad([p[0], 3.29, p[1]], [q[0], 3.29, q[1]], [q[0], 4.05, q[1]], [p[0], 4.05, p[1]], 'liso', 0x1d1e20);
    cuad([p[0], 4.05, p[1]], [q[0], 4.05, q[1]], [cx, 4.2, cz], [cx, 4.2, cz], 'liso', 0x2a2b2e);
  }
}
