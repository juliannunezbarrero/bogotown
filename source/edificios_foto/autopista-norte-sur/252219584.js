export const medidas = { ancho: 13.0, fondo: 30.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, D = 30.1;
  const NEGRO = 0x25262a, MARCO = 0x1b1c1f, CARBON = 0x34353a, GRIS = 0x8b8a86;
  const CHAPA = 0xc3c6c8, CHAPA2 = 0xa3a7aa, BLANCO = 0xe9eaea, AMAR = 0xd3a52c;
  const VID = 0x2b3438, TOLDO = 0x81766c;

  // ---------- Massing ----------
  caja(0, W, 0, 5.1, 6, D, 'concreto', 0x77767a);            // rear hall
  caja(0, 0.5, 0, 4.4, 0, 6, 'liso', NEGRO);                 // left pier
  caja(0.5, 5.4, 2.8, 4.4, 0, 6, 'liso', NEGRO);             // over the garage
  caja(5.4, W, 0, 4.4, 0.12, 6, 'liso', NEGRO);              // shop
  caja(0, W, 4.4, 5.1, 1.8, 6, 'concreto', 0x6d6c6e);        // step behind the canopy

  // ---------- Garage recess ----------
  caja(0.5, 5.4, 0, 0.05, 0, 6, 'concreto', 0x6f706e);
  cuad([0.5,2.79,0],[5.4,2.79,0],[5.4,2.79,6],[0.5,2.79,6], 'liso', 0x2c2d30);
  pano('der', 0.3, 5.95, 0.05, 2.79, 0.51, 'liso', 0x8f9189);
  pano('der', 0.5, 2.4, 1.9, 2.7, 0.53, 'liso', 0x4a4743);
  pano('der', 2.7, 5.7, 0.5, 1.7, 0.53, 'liso', 0x3b4145);
  pano('izq', 0.1, 5.95, 0.05, 2.79, 5.39, 'liso', 0x2e2f33);
  pano('frente', 0.5, 5.4, 0.05, 2.79, 5.98, 'liso', 0x202226);
  // beach mural and dark passage at the back
  pano('frente', 0.9, 3.5, 0.6, 2.75, 5.95, 'liso', 0xc5b594);
  pano('frente', 0.9, 3.5, 1.75, 2.75, 5.93, 'liso', 0xd6cbb2);
  pano('frente', 0.9, 3.5, 1.5, 1.77, 5.92, 'liso', 0x9aa39c);
  cuad([2.3,0.6,5.91],[3.5,0.6,5.91],[3.5,1.7,5.91],[2.9,1.35,5.91], 'liso', 0x75603f);
  caja(3.5, 3.75, 0.05, 2.79, 5.6, 6, 'liso', 0x292a2d);
  ventana('frente', 3.95, 5.2, 0.1, 2.3, 5.96, {vidrio: 0x1d2a30, marco: MARCO, nx: 2});
  // parking lines
  for (const x of [0.95, 2.85, 3.05, 5.0])
    techo(x, x + 0.1, 0.4, 5.5, 0.065, 'liso', AMAR);
  techo(3.15, 5.0, 5.3, 5.4, 0.065, 'liso', AMAR);
  // reveals of the opening
  caja(0.5, 0.62, 0.05, 2.8, 0, 0.15, 'metal', MARCO);
  caja(5.28, 5.4, 0.05, 2.8, 0, 0.15, 'metal', MARCO);
  // narrow graphic strip on the left pier
  pano('frente', 0.06, 0.4, 0.3, 2.6, -0.015, 'liso', 0x565a58);
  aviso('frente', 0.08, 0.38, 1.7, 1.9, -0.03, 'THULE', {fondo: 0x565a58, tinta: BLANCO});

  // ---------- Big projecting THULE sign ----------
  caja(0.4, 5.32, 2.72, 4.4, -0.25, 0, 'liso', NEGRO);
  cuad([0.4,2.715,-0.25],[5.32,2.715,-0.25],[5.32,2.715,0],[0.4,2.715,0], 'liso', MARCO);
  caja(0.4, 0.46, 2.72, 4.4, -0.28, -0.25, 'metal', 0xb4b5b4);
  caja(5.26, 5.32, 2.72, 4.4, -0.28, -0.25, 'metal', 0xb4b5b4);
  aviso('frente', 1.3, 4.3, 3.3, 4.12, -0.265, 'THULE', {fondo: NEGRO, tinta: 0xf4f4f4});
  aviso('frente', 3.35, 4.15, 3.22, 3.38, -0.28, 'SWEDEN', {fondo: 0xf0f0f0, tinta: 0x1d1d1f});
  aviso('frente', 4.2, 4.42, 3.95, 4.17, -0.28, '®', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 0.95, 4.5, 2.96, 3.15, -0.265, 'Av. Cra. 45 No. 120-25 - Tels: 6375774 - 7561839', {fondo: NEGRO, tinta: 0xeeeeee});
  // hazard strip
  pano('frente', 0.46, 5.26, 2.73, 2.91, -0.265, 'liso', 0x1c1c1c);
  for (let i = 0; i < 20; i++) {
    const x = 0.48 + i * 0.237;
    cuad([x+0.09,2.73,-0.28],[x+0.21,2.73,-0.28],[x+0.12,2.91,-0.28],[x,2.91,-0.28], 'liso', 0xd9b152);
  }

  // ---------- Shopfront, right ----------
  caja(5.4, W, 0, 0.32, 0.02, 0.12, 'concreto', 0x55565a);
  caja(5.4, 5.72, 0.32, 2.7, 0, 0.12, 'liso', MARCO);
  caja(12.85, W, 0, 4.4, 0, 0.12, 'liso', MARCO);
  caja(5.4, 12.85, 2.64, 2.77, -0.02, 0.12, 'metal', MARCO);
  const bays = [[5.76,7.3],[7.42,9.3],[9.42,11.12],[11.2,12.82]];
  bays.forEach((b, k) => {
    const y0 = k === 1 ? 0.06 : 0.34, y1 = 2.62;
    ventana('frente', b[0], b[1], y0, y1, k === 1 ? 0.01 : 0.11, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: k === 1 ? 2 : 1});
    if (k > 0) caja(b[0] - 0.12, b[0], 0.3, 2.7, 0, 0.12, 'metal', MARCO);
    if (k === 1) return;
    // diamond security grille, clipped to the pane
    const xa = b[0] + 0.09, xb = b[1] - 0.09, ya = y0 + 0.09, yb = y1 - 0.09;
    const h = yb - ya, s = 0.62, run = h * s, z = 0.035, t = 0.013;
    for (let c = xa - run + 0.15; c < xb; c += 0.29) {
      const p0 = Math.max(0, (xa - c) / run), p1 = Math.min(1, (xb - c) / run);
      if (p1 - p0 < 0.03) continue;
      const u0 = c + run * p0, u1 = c + run * p1;
      const v0 = ya + h * p0, v1 = ya + h * p1;
      cuad([u0-t,v0,z],[u0+t,v0,z],[u1+t,v1,z],[u1-t,v1,z], 'metal', 0x15161a);
      const m0 = xa + xb - u0, m1 = xa + xb - u1;
      cuad([m0-t,v0,z],[m0+t,v0,z],[m1+t,v1,z],[m1-t,v1,z], 'metal', 0x15161a);
    }
  });
  // small stickers and door handles
  aviso('frente', 5.86, 6.12, 2.28, 2.44, 0.03, '120-25', {fondo: 0x1b1c1f, tinta: 0xffffff});
  pano('frente', 5.87, 6.07, 1.78, 2.0, 0.03, 'liso', 0x3e6da5);
  pano('frente', 12.3, 12.46, 2.2, 2.42, 0.03, 'liso', 0xdfe3e2);
  caja(8.22, 8.26, 0.9, 1.5, -0.09, 0.02, 'metal', 0xa8abad);
  caja(8.46, 8.5, 0.9, 1.5, -0.09, 0.02, 'metal', 0xa8abad);

  // ---------- Photographic mural ----------
  caja(5.4, 12.85, 2.77, 4.32, 0, 0.12, 'liso', 0x9fb3a0);
  const q = (x0,y0,x1,y1,x2,y2,x3,y3,z,c) => cuad([x0,y0,z],[x1,y1,z],[x2,y2,z],[x3,y3,z],'liso',c);
  pano('frente', 5.44, 12.82, 3.45, 4.29, -0.01, 'liso', 0xbccbbd);
  pano('frente', 5.44, 12.82, 2.8, 3.02, -0.01, 'liso', 0x8f9d8d);
  // foliage masses
  const hojas = [[5.5,3.55,0.8,0.5],[6.2,3.8,0.9,0.46],[7.1,3.5,1.0,0.7],[7.9,3.75,0.9,0.5],[8.7,3.35,0.9,0.85],[9.3,3.75,0.85,0.5],[10.9,3.8,0.7,0.42],[11.3,3.55,0.6,0.35]];
  hojas.forEach((f, i) => {
    const [x, y, w, h] = f;
    q(x,y+h*0.25, x+w*0.45,y, x+w,y+h*0.35, x+w*0.6,y+h, -0.02, i % 2 ? 0x6d8762 : 0x57734f);
    q(x+w*0.1,y+h*0.6, x+w*0.5,y+h*0.3, x+w*0.9,y+h*0.7, x+w*0.4,y+h*0.95, -0.027, i % 2 ? 0x8ba27b : 0x78916b);
  });
  q(8.95,2.95, 9.07,2.95, 9.17,4.28, 9.07,4.28, -0.03, 0x4b5040);
  // guard rail behind the car
  pano('frente', 9.2, 12.8, 3.28, 3.32, -0.032, 'liso', 0xdde2dc);
  pano('frente', 9.2, 12.8, 3.13, 3.16, -0.032, 'liso', 0xdde2dc);
  // silver car
  const AUTO = 0xa9b8c1;
  q(9.38,2.93, 11.85,2.97, 11.87,3.3, 9.5,3.2, -0.04, AUTO);
  q(9.5,3.19, 11.87,3.29, 11.55,3.42, 10.2,3.38, -0.041, 0xbdc9cf);
  q(10.1,3.34, 11.75,3.36, 11.35,3.6, 10.7,3.61, -0.044, AUTO);
  q(10.28,3.37, 10.92,3.38, 10.92,3.56, 10.7,3.56, -0.05, 0x3f4d55);
  q(10.97,3.38, 11.55,3.38, 11.3,3.55, 10.97,3.56, -0.05, 0x3f4d55);
  const disco = (cx, cy, r, z, c) => {
    for (let i = 0; i < 4; i++) {
      const p = a => [cx + r*Math.cos(a), cy + r*Math.sin(a), z];
      const a = i * Math.PI / 2, d = Math.PI / 4;
      cuad([cx,cy,z], p(a), p(a+d), p(a+2*d), 'liso', c);
    }
  };
  for (const x of [10.05, 11.55]) {
    disco(x, 3.0, 0.2, -0.052, 0x25292b);
    disco(x, 3.0, 0.135, -0.058, 0x9aa3a7);
    disco(x, 3.0, 0.045, -0.064, 0x34393c);
  }
  // bicycles on the roof rack
  const linea = (x0,y0,x1,y1,c) => q(x0,y0-0.012, x1,y1-0.012, x1,y1+0.012, x0,y0+0.012, -0.05, c);
  linea(10.45,3.65,11.5,3.65,0x25292b);
  for (const x of [10.5, 10.95]) {
    for (const r of [x, x + 0.42])
      for (let i = 0; i < 8; i++) {
        const a = i*Math.PI/4, b = a + Math.PI/4;
        cuad([r+0.15*Math.cos(a),3.82+0.15*Math.sin(a),-0.045],[r+0.15*Math.cos(b),3.82+0.15*Math.sin(b),-0.045],
             [r+0.125*Math.cos(b),3.82+0.125*Math.sin(b),-0.045],[r+0.125*Math.cos(a),3.82+0.125*Math.sin(a),-0.045],'liso',0x30363a);
      }
    linea(x, 3.82, x+0.13, 4.03, 0x30363a);
    linea(x+0.13, 4.03, x+0.36, 4.05, 0x30363a);
    linea(x+0.2, 3.8, x+0.36, 4.05, 0x30363a);
    linea(x+0.36, 4.05, x+0.42, 3.82, 0x30363a);
  }
  // crouching figure
  q(12.1,2.9, 12.55,2.9, 12.45,3.12, 12.15,3.1, -0.045, 0xc6b43e);
  q(12.2,3.08, 12.5,3.08, 12.42,3.4, 12.25,3.42, -0.05, 0xe2e4dc);
  disco(12.3, 3.47, 0.06, -0.052, 0x4b4038);
  aviso('frente', 11.62, 12.58, 3.72, 4.2, -0.06, 'THULE', {fondo: 0x2a2b2e, tinta: 0xffffff});
  aviso('frente', 5.46, 6.5, 2.98, 3.16, -0.04, 'ENJOY', {fondo: 0x9cad9a, tinta: 0xf1f4ee});
  aviso('frente', 5.46, 6.5, 2.82, 2.97, -0.04, 'THE RIDE', {fondo: 0x9cad9a, tinta: 0xf1f4ee});

  // ---------- Sloping canopy ----------
  caja(0, W, 4.34, 4.48, -0.4, 0.12, 'metal', 0x3b3a3b);
  caja(0.2, 5.55, 4.36, 4.5, -0.46, -0.4, 'metal', GRIS);
  inclinado(0, W, 4.485, -0.4, 5.14, 1.8, 'metal', TOLDO);
  cuad([0,4.34,-0.4],[W,4.34,-0.4],[W,4.34,0],[0,4.34,0], 'liso', 0x2b2b2d);
  for (const x of [0, W])
    cuad([x,4.4,-0.4],[x,4.4,1.8],[x,5.14,1.8],[x,4.485,-0.4], 'metal', 0x5b554f);
  for (let i = 1; i < 13; i++)
    cuad([i-0.015,4.495,-0.4],[i+0.015,4.495,-0.4],[i+0.015,5.15,1.8],[i-0.015,5.15,1.8], 'metal', 0x6b625a);

  // ---------- Set-back upper parapet ----------
  const PX0 = 1.1, PX1 = 11.9, SX0 = 4.55, SX1 = 8.05;
  caja(PX0, PX1, 5.0, 6.45, 1.8, 2.05, 'metal', CHAPA);
  caja(PX0, PX1, 6.45, 6.52, 1.75, 2.1, 'metal', 0xd5d7d8);
  caja(PX0, PX1, 5.05, 5.22, 1.75, 1.8, 'metal', 0x4c4d50);
  for (const x of [PX0, PX1 - 0.07]) caja(x, x + 0.07, 5.05, 6.45, 1.76, 1.8, 'metal', 0x707376);
  for (let x = PX0 + 0.2; x < PX1 - 0.1; x += 0.15) {
    if (x > SX0 - 0.05 && x < SX1) continue;
    pano('frente', x, x + 0.03, 5.22, 6.45, 1.785, 'metal', CHAPA2);
  }
  caja(SX0, SX1, 5.2, 6.55, 1.62, 1.8, 'liso', NEGRO);
  aviso('frente', 5.02, 7.65, 5.6, 6.35, 1.605, 'THULE', {fondo: NEGRO, tinta: 0xf4f4f4});
  aviso('frente', 6.9, 7.6, 5.53, 5.68, 1.59, 'SWEDEN', {fondo: 0xf0f0f0, tinta: 0x1d1d1f});
  aviso('frente', 7.68, 7.88, 6.26, 6.45, 1.59, '®', {fondo: NEGRO, tinta: 0xf0f0f0});

  // satellite dish at the right end
  caja(11.9, 11.95, 5.05, 6.95, 1.85, 1.9, 'metal', 0x9b9d9e);
  for (let i = 0; i < 6; i++) {
    const p = a => [11.92 + 0.22*Math.cos(a), 6.96 + 0.22*Math.sin(a), 1.76];
    const a = i*Math.PI/3;
    cuad([11.92,6.96,1.86], p(a), p(a+Math.PI/6), p(a+Math.PI/3), 'metal', 0xb9bbba);
  }

  // ---------- Rear pitched sheet roof ----------
  const R = 6.1, E = 5.12, M = W / 2;
  cuad([0,E,2.05],[M,R,2.05],[M,R,D],[0,E,D], 'metal', 0x8d9091);
  cuad([M,R,2.05],[W,E,2.05],[W,E,D],[M,R,D], 'metal', 0x8d9091);
  for (const z of [2.06, D])
    cuad([0,5.08,z],[W,5.08,z],[M,R,z],[M,R,z], 'concreto', 0x77767a);
  for (let z = 3; z < 30; z += 1.5) {
    cuad([0,E+0.015,z],[M,R+0.015,z],[M,R+0.015,z+0.05],[0,E+0.015,z+0.05], 'metal', 0x737678);
    cuad([M,R+0.015,z],[W,E+0.015,z],[W,E+0.015,z+0.05],[M,R+0.015,z+0.05], 'metal', 0x737678);
  }
  for (let k = 0; k < 4; k++) {
    const z = 6.3 + k * 6;
    const y = x => E + (R - E) * x / M + 0.025;
    cuad([2,y(2),z],[4.6,y(4.6),z],[4.6,y(4.6),z+1.1],[2,y(2),z+1.1], 'vidrio', 0x9fb0b5);
    cuad([W-4.6,y(4.6),z],[W-2,y(2),z],[W-2,y(2),z+1.1],[W-4.6,y(4.6),z+1.1], 'vidrio', 0x9fb0b5);
  }

  // ---------- Party walls and back ----------
  pano('izq', 0.02, 5.9, 0, 4.38, -0.0, 'liso', CARBON);
  for (let z = 6.2; z < 29; z += 4.6) {
    pano('izq', z, z + 0.25, 0, 5.08, 0, 'concreto', 0x646367);
    pano('der', z, z + 0.25, 0, 5.08, W, 'concreto', 0x646367);
  }
  rejilla(0.8, 12.2, 3.0, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: 0x46545a, marco: 0x4a4b4e, nx: 3});
  }, {margenX: 0.3, margenY: 0.05});
  pano('fondo', 5.2, 7.8, 0, 2.6, D, 'metal', 0x55585b);
}
