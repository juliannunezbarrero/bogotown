export const medidas = { ancho: 8.0, fondo: 17.4, alto: 5.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c20, NEGRO2 = 0x25262a, AMARILLO = 0xc99a2b, BLANCO = 0xd9d9da;
  const BRONCE = 0x7d705c, ROSA = 0xc58a9c, ROSA2 = 0xb27788, VIDRIO = 0x2b3338;
  const ROJO = 0xa52a32, VERDE = 0x6f9a35, TURQ = 0x2a9385, NARANJA = 0xdc9a2a;
  const zB = 6.0;            // end of the restaurant's front volume
  const yF = 2.95, yT = 5.25;

  // ---------- helpers ----------
  const punto = (cara, u, v, p) => cara === 'frente' ? [u, v, p] : [p, v, u];
  function linea(cara, u0, v0, u1, v1, p, w, mat, color){
    const dx = u1 - u0, dy = v1 - v0, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 0.005) return;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(punto(cara, u0 + nx, v0 + ny, p), punto(cara, u1 + nx, v1 + ny, p),
         punto(cara, u1 - nx, v1 - ny, p), punto(cara, u0 - nx, v0 - ny, p), mat, color);
  }
  function flor(cara, cu, cv, r, p, color, uMin, uMax){
    const dentro = (u, v) => u > uMin + 0.03 && u < uMax - 0.03 && v > yF + 0.03 && v < yT - 0.03;
    const seg = (a, b, w) => {
      if (dentro(a[0], a[1]) && dentro(b[0], b[1])) linea(cara, a[0], a[1], b[0], b[1], p, w, 'liso', color);
    };
    const pol = (rr, a) => [cu + rr * Math.cos(a), cv + rr * Math.sin(a)];
    const n = 12, d = Math.PI / n;
    for (let i = 0; i < n; i++){
      const a = (i + 0.5) * 2 * d;
      const A = pol(r * 0.45, a - d * 0.7), B = pol(r * 0.76, a - d * 0.85), C = pol(r, a);
      const D = pol(r * 0.76, a + d * 0.85), E = pol(r * 0.45, a + d * 0.7);
      seg(A, B, r * 0.055); seg(B, C, r * 0.055); seg(C, D, r * 0.055); seg(D, E, r * 0.055);
      seg(pol(r * 0.5, a), pol(r * 0.8, a), r * 0.09);
      seg(pol(r * 0.4, a - d), pol(r * 0.4, a + d), r * 0.06);
      seg(pol(r * 0.14, a), pol(r * 0.33, a), r * 0.08);
    }
  }
  function celosia(cara, a0, a1, y0, y1, p, s){
    // s: outward direction of the face
    const g = 0.05, q = p + s * 0.06;
    const bloque = (u0, u1, v0, v1) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, Math.min(p, q), Math.max(p, q), 'metal', BRONCE);
      else caja(Math.min(p, q), Math.max(p, q), v0, v1, u0, u1, 'metal', BRONCE);
    };
    pano(cara, a0, a1, y0, y1, p + s * 0.01, 'liso', 0x24221f);
    bloque(a0, a0 + g, y0, y1); bloque(a1 - g, a1, y0, y1);
    bloque(a0 + g, a1 - g, y0, y0 + g); bloque(a0 + g, a1 - g, y1 - g, y1);
    const nx = 5, ny = 9, cw = (a1 - a0 - 2 * g) / nx, ch = (y1 - y0 - 2 * g) / ny, k = p + s * 0.035;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++){
      const u = a0 + g + i * cw, v = y0 + g + j * ch;
      const P = [[u, v + ch * 0.5], [u + cw * 0.28, v + ch], [u + cw * 0.72, v + ch],
                 [u + cw, v + ch * 0.5], [u + cw * 0.72, v], [u + cw * 0.28, v]];
      for (let m = 0; m < 6; m++){
        if (m === 4 && j > 0) continue;
        const A = P[m], B = P[(m + 1) % 6];
        linea(cara, A[0], A[1], B[0], B[1], k, 0.026, 'metal', BRONCE);
      }
    }
  }

  // ---------- front volume: ground floor ----------
  caja(0.1, 7.88, 0, yF, 0.9, zB, 'liso', NEGRO);
  caja(0.1, 0.7, 0, yF, 0, 0.9, 'liso', NEGRO);
  caja(1.9, 7.88, 0, yF, 0, 0.9, 'liso', NEGRO);

  // entrance: white perforated portal, recessed blue arch
  ventana('frente', 0.12, 0.36, 0.1, 2.9, 0, {vidrio: VIDRIO, marco: NEGRO2, grosor: 0.04});
  caja(0.38, 0.72, 0, yF, -0.1, 0.9, 'liso', BLANCO);
  caja(1.88, 2.6, 0, yF, -0.1, 0.9, 'liso', BLANCO);
  caja(0.72, 1.88, 2.6, yF, -0.1, 0.9, 'liso', BLANCO);
  for (let j = 0; j < 19; j++){
    const y = 0.1 + j * 0.15;
    pano('frente', 0.4, 0.7, y, y + 0.02, -0.105, 'liso', 0xa9abb0);
    pano('frente', 1.9, 2.58, y, y + 0.02, -0.105, 'liso', 0xa9abb0);
  }
  for (let i = 0; i < 5; i++){
    const x = 1.96 + i * 0.14;
    pano('frente', x, x + 0.018, 0.05, 2.9, -0.107, 'liso', 0xa9abb0);
  }
  pano('frente', 0.4 + 0.14, 0.4 + 0.158, 0.05, 2.9, -0.107, 'liso', 0xa9abb0);
  pano('frente', 0.72, 1.88, 0, 2.6, 0.89, 'liso', 0x244f86);
  ventana('frente', 0.9, 1.7, 0.05, 1.85, 0.88, {vidrio: 0x1c2733, marco: 0x2f6aa5, grosor: 0.06, nx: 2});
  cuad([0.9, 1.85, 0.87], [1.7, 1.85, 0.87], [1.56, 2.17, 0.87], [1.04, 2.17, 0.87], 'vidrio', 0x1c2733);
  cuad([1.04, 2.17, 0.87], [1.56, 2.17, 0.87], [1.32, 2.42, 0.87], [1.28, 2.42, 0.87], 'vidrio', 0x1c2733);

  // rough yellow plinth
  caja(2.6, 7.97, 0, 0.95, -0.12, 0, 'concreto', AMARILLO);
  caja(7.88, 7.97, 0, 0.95, 0, 1.9, 'concreto', AMARILLO);
  caja(2.6, 7.98, 0, 0.1, -0.14, -0.12, 'liso', 0x6b3a2c);
  caja(6.55, 7.25, 0.1, 0.7, -0.17, -0.12, 'metal', 0x4d3c24);

  // glass / lattice rhythm: G L G L G + black pier
  const tramos = [[2.62, 3.5], [4.5, 5.4], [6.4, 7.3]];
  for (const t of tramos){
    ventana('frente', t[0], t[1], 0.95, 2.93, 0, {vidrio: VIDRIO, marco: 0x3b3833, grosor: 0.05});
    caja(t[0] + 0.04, t[1] - 0.04, 2.55, 2.585, -0.04, 0, 'metal', 0x9a9c9e);
  }
  celosia('frente', 3.5, 4.5, 0.95, 2.93, 0, -1);
  celosia('frente', 5.4, 6.4, 0.95, 2.93, 0, -1);
  caja(7.32, 7.9, 0.95, yF, -0.06, 0, 'liso', NEGRO);

  // right side, ground floor
  celosia('der', 0.3, 1.25, 0.95, 2.93, 7.88, 1);
  ventana('der', 1.35, 1.95, 0.95, 2.93, 7.88, {vidrio: VIDRIO, marco: NEGRO2, grosor: 0.05});
  for (let i = 0; i < 4; i++){
    const z = 2.05 + i * 0.98;
    caja(7.88, 7.92, 0.08, 2.9, z, z + 0.93, 'liso', NEGRO2);
  }

  // ---------- black sign box ----------
  caja(0, 7.98, yF, 5.0, -0.15, zB, 'liso', NEGRO);
  caja(0, 7.98, 5.0, yT, -0.15, 0, 'liso', NEGRO);
  caja(0, 7.98, 5.0, yT, zB - 0.12, zB, 'liso', NEGRO);
  caja(0, 0.12, 5.0, yT, 0, zB - 0.12, 'liso', NEGRO);
  caja(7.86, 7.98, 5.0, yT, 0, zB - 0.12, 'liso', NEGRO);
  techo(0.12, 7.86, 0, zB - 0.12, 5.01, 'concreto', 0x4a4b4d);
  caja(3.2, 4.1, 5.0, 5.2, 3.2, 4.1, 'metal', 0x85888a);

  aviso('frente', 0.4, 6.7, 4.05, 4.62, -0.17, 'BOMBAY LOUNGE', {fondo: NEGRO, tinta: 0xe2e3e6});
  aviso('frente', 4.0, 6.75, 3.77, 3.99, -0.17, 'INDIAN CUISINE & BAR', {fondo: NEGRO, tinta: 0xc9cace});
  const pf = -0.16;
  flor('frente', 2.6, 5.2, 0.5, pf, VERDE, 0, 7.98);
  flor('frente', 4.95, 5.2, 0.54, pf, ROJO, 0, 7.98);
  flor('frente', 7.6, 5.1, 0.68, pf, ROJO, 0, 7.98);
  flor('frente', 1.25, 3.5, 0.4, pf, TURQ, 0, 7.98);
  flor('frente', 3.4, 3.0, 0.62, pf, ROJO, 0, 7.98);
  flor('frente', 7.35, 3.35, 0.62, pf, NARANJA, 0, 7.98);
  flor('frente', 0.05, 3.75, 0.36, pf, ROJO, 0, 7.98);

  aviso('der', 0.35, 2.55, 4.1, 4.56, 7.99, 'BOMBAY', {fondo: NEGRO, tinta: 0xe2e3e6});
  aviso('der', 0.35, 2.55, 3.64, 4.1, 7.99, 'LOUNGE', {fondo: NEGRO, tinta: 0xe2e3e6});
  aviso('der', 0.4, 2.5, 3.44, 3.61, 7.99, 'INDIAN CUISINE & BAR', {fondo: NEGRO, tinta: 0xc9cace});
  flor('der', 0.4, 4.87, 0.3, 7.988, TURQ, -0.15, zB);
  flor('der', 2.6, 3.05, 0.34, 7.988, NARANJA, -0.15, zB);

  // ---------- rear volume: pink container, terrace and black enclosure ----------
  const zF = 17.4;
  caja(1.5, 7.92, 0, 5.0, zB, 17.3, 'metal', NEGRO);
  caja(0.05, 1.5, 0, 2.6, zB, 17.3, 'metal', ROSA);
  caja(0, 1.5, 2.6, 2.75, zB, 17.36, 'metal', NEGRO2);
  caja(0, 7.98, 5.0, 5.15, zB, zF, 'metal', NEGRO2);

  // left side: corrugated container
  for (let z = zB + 0.12; z < 16.2; z += 0.3)
    caja(0, 0.05, 0.12, 2.5, z, z + 0.14, 'metal', ROSA2);
  caja(0, 0.05, 0, 0.12, zB, 17.3, 'metal', ROSA2);
  caja(0, 0.05, 2.5, 2.6, zB, 17.3, 'metal', ROSA2);
  caja(0, 0.05, 0.12, 2.5, 16.4, 17.3, 'liso', 0xd2a02c);
  aviso('izq', 6.4, 7.7, 1.2, 2.2, -0.01, 'JW*', {fondo: ROSA, tinta: 0xb01828});
  caja(-0.005 + 0.005, 0.05, 1.15, 2.25, 6.35, 7.75, 'metal', ROSA);
  ventana('izq', 8.3, 9.7, 1.1, 2.1, 0.05, {vidrio: VIDRIO, marco: 0x8f5566, grosor: 0.07, saliente: 0.05});

  // terrace: posts, railing, black screens and furniture
  for (let i = 0; i <= 5; i++){
    const z = zB + 0.02 + i * 2.23;
    caja(0.02, 0.12, 2.75, 5.0, z, z + 0.1, 'metal', NEGRO2);
  }
  caja(0.04, 0.1, 3.75, 5.0, zB + 0.05, 17.25, 'liso', 0x222327);
  caja(0.02, 0.12, 3.7, 3.76, zB + 0.05, 17.25, 'metal', 0x55585b);
  baranda('izq', zB + 0.05, 17.25, 2.75, 0.08, {alto: 0.85, color: 0x18191b, cada: 0.35});
  for (let i = 0; i < 9; i++){
    const z = 6.7 + i * 1.15, c = i % 3 === 1 ? 0x5b2f52 : 0xd9a520;
    caja(0.5, 0.9, 3.16, 3.21, z, z + 0.4, 'liso', c);
    caja(0.86, 0.9, 3.21, 3.6, z, z + 0.4, 'liso', c);
    caja(0.5, 0.54, 2.75, 3.16, z, z + 0.04, 'metal', c);
    caja(0.5, 0.54, 2.75, 3.16, z + 0.36, z + 0.4, 'metal', c);
    caja(0.86, 0.9, 2.75, 3.16, z, z + 0.04, 'metal', c);
    caja(0.86, 0.9, 2.75, 3.16, z + 0.36, z + 0.4, 'metal', c);
  }

  // right side: black ribbed sheet
  for (let z = zB + 0.1; z < 17.2; z += 0.4)
    caja(7.92, 7.96, 0, 5.0, z, z + 0.08, 'metal', NEGRO2);

  // back: black corrugated sheet, steel frame and red sheet cladding below
  caja(0.05, 1.5, 2.75, 5.0, 17.24, 17.3, 'metal', NEGRO);
  for (let x = 0.15; x < 7.85; x += 0.3)
    caja(x, x + 0.07, 2.75, 5.0, 17.3, 17.34, 'metal', NEGRO2);
  for (const x of [0.05, 2.65, 5.25, 7.78])
    caja(x, x + 0.14, 0, 5.0, 17.3, 17.38, 'metal', NEGRO2);
  caja(0.05, 7.92, 4.72, 5.0, 17.3, 17.38, 'metal', NEGRO2);
  caja(0.05, 7.92, 2.65, 2.77, 17.3, 17.38, 'metal', 0x565d60);
  caja(2.79, 7.78, 0, 2.65, 17.3, 17.33, 'metal', 0x9c3838);
  for (let x = 2.9; x < 7.7; x += 0.32)
    caja(x, x + 0.06, 0, 2.65, 17.33, 17.37, 'metal', 0xb04444);
  caja(0.19, 2.65, 0, 0.9, 17.3, 17.36, 'concreto', 0xa3a5a5);
}
