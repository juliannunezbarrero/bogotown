export const medidas = { ancho: 10, fondo: 20, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb7b6b2, BLANCO = 0xd3d1cb, SUCIO = 0x9b9a95, CUB = 0x85837e;
  const OSC = 0x24262a, VID = 0x2c3842, MARCO = 0x3a3c3f;
  const H = 10.8, T = 11.3;

  // ---------- rear and side volumes, following the lot ----------
  caja(0.05, 3.15, 0, 11.5, 5.75, 19.5, 'liso', BLANCO);
  caja(3.15, 6.25, 0, H, 5.7, 16.9, 'liso', BLANCO);
  caja(6.25, 10, 0, H, 5.7, 19.7, 'liso', GRIS);

  // ---------- front volume with its oblique facade ----------
  caja(8.5, 10, 0, H, 0.1, 5.7, 'liso', GRIS);
  const ax = 2.6, az = 3.98, L = 7.06;
  const ux = 0.8357, uz = -0.5496, nx = -0.5496, nz = -0.8357;
  // point on the oblique facade: s along it, y height, o outwards
  const P = (s, y, o) => [ax + ux * s + nx * o, y, az + uz * s + nz * o];
  const plano = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  const bloque = (s0, s1, y0, y1, o0, o1, mat, col) => {
    plano(s0, s1, y0, y1, o1, mat, col);
    plano(s0, s1, y0, y1, o0, mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
  };
  const ventanaObl = (s0, s1, y0, y1, div, trav) => {
    const g = 0.07;
    plano(s0, s1, y0, y1, 0.02, 'vidrio', VID);
    bloque(s0, s1, y0, y0 + g, 0, 0.05, 'metal', MARCO);
    bloque(s0, s1, y1 - g, y1, 0, 0.05, 'metal', MARCO);
    bloque(s0, s0 + g, y0, y1, 0, 0.05, 'metal', MARCO);
    bloque(s1 - g, s1, y0, y1, 0, 0.05, 'metal', MARCO);
    for (let i = 1; i < div; i++) {
      const c = s0 + (s1 - s0) * i / div;
      bloque(c - 0.025, c + 0.025, y0, y1, 0, 0.045, 'metal', MARCO);
    }
    for (let j = 1; j < trav; j++) {
      const c = y0 + (y1 - y0) * j / trav;
      bloque(s0, s1, c - 0.025, c + 0.025, 0, 0.045, 'metal', MARCO);
    }
  };

  // walls up to the parapet and roof deck
  plano(0, L, 0, T, 0, 'liso', GRIS);
  cuad([2.6, 0, 3.98], [2.6, 0, 5.76], [2.6, T, 5.76], [2.6, T, 3.98], 'liso', BLANCO);
  cuad([2.6, H, 3.98], [8.5, H, 0.1], [8.5, H, 5.7], [2.6, H, 5.7], 'concreto', CUB);
  techo(6.3, 9.8, 5.7, 19.5, H + 0.02, 'concreto', CUB);
  techo(8.5, 9.8, 0.3, 5.7, H + 0.02, 'concreto', CUB);

  // parapets
  bloque(0, L, H - 0.1, T, -0.18, 0, 'liso', GRIS);
  bloque(0, L, T, T + 0.06, -0.2, 0.04, 'concreto', SUCIO);
  caja(8.5, 10, H, T, 0.1, 0.28, 'liso', GRIS);
  caja(8.48, 10, T, T + 0.06, 0.06, 0.3, 'concreto', SUCIO);
  caja(9.82, 10, H, T, 0.28, 19.7, 'liso', GRIS);
  caja(9.8, 10, T, T + 0.06, 0.3, 19.7, 'concreto', SUCIO);
  caja(6.25, 9.82, H, T, 19.52, 19.7, 'liso', GRIS);
  caja(6.25, 6.43, H, T, 16.9, 19.52, 'liso', GRIS);
  caja(2.6, 2.78, H, T, 3.98, 5.75, 'liso', BLANCO);

  // ---------- windows of the oblique facade ----------
  ventanaObl(2.85, 4.1, 7.65, 8.8, 2, 1);
  ventanaObl(2.85, 4.1, 4.95, 6.2, 2, 1);
  ventanaObl(4.5, 5.8, 4.95, 6.2, 2, 1);
  bloque(2.8, 4.15, 7.57, 7.65, 0, 0.06, 'concreto', SUCIO);
  bloque(2.8, 4.15, 4.87, 4.95, 0, 0.06, 'concreto', SUCIO);
  bloque(4.45, 5.85, 4.87, 4.95, 0, 0.06, 'concreto', SUCIO);

  // black sign above the entrance, with pale lettering and emblem
  bloque(2.0, 6.75, 3.3, 4.65, 0, 0.09, 'metal', OSC);
  plano(2.35, 2.95, 3.68, 4.28, 0.1, 'liso', 0xc9c6bc);
  plano(2.5, 2.8, 3.83, 4.13, 0.105, 'liso', OSC);
  for (let i = 0; i < 7; i++) {
    const s = 3.3 + i * 0.44;
    plano(s, s + 0.09, 3.85, 4.25, 0.1, 'liso', 0xd6d4cc);
    plano(s + 0.09, s + 0.29, i % 2 ? 3.85 : 4.16, i % 2 ? 3.94 : 4.25, 0.1, 'liso', 0xd6d4cc);
  }
  plano(3.3, 6.2, 3.56, 3.62, 0.1, 'liso', 0xa8a69f);

  // ground floor: dark shopfront, entrance and shutter
  plano(0, 2.0, 0, 0.7, 0.012, 'concreto', SUCIO);
  plano(2.0, 6.75, 0, 3.3, 0.012, 'liso', OSC);
  ventanaObl(2.15, 3.75, 0.55, 3.1, 2, 1);
  ventanaObl(3.9, 5.15, 0.05, 3.1, 2, 1);
  bloque(4.44, 4.48, 1.0, 1.6, 0.04, 0.08, 'metal', 0xb0b0ac);
  plano(5.3, 6.6, 0.05, 3.1, 0.025, 'metal', 0x55585b);
  for (let i = 0; i < 9; i++) {
    const y = 0.3 + i * 0.32;
    bloque(5.3, 6.6, y, y + 0.03, 0.01, 0.05, 'metal', 0x3d4043);
  }
  bloque(0.45, 1.45, 0.05, 2.35, 0, 0.04, 'metal', 0x6b6c6b);

  // ---------- short front section: tall vertical windows ----------
  ventana('frente', 8.78, 9.72, 7.0, 8.65, 0.1, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 2});
  ventana('frente', 8.78, 9.72, 3.45, 6.2, 0.1, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 3});
  pano('frente', 8.78, 9.72, 6.2, 7.0, 0.085, 'liso', 0x8c8c89);
  ventana('frente', 8.78, 9.72, 0.05, 2.7, 0.1, {vidrio: 0x20272d, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  pano('frente', 8.5, 8.78, 0, 0.7, 0.085, 'concreto', SUCIO);
  pano('frente', 9.72, 10, 0, 0.7, 0.085, 'concreto', SUCIO);

  // ---------- set-back white wall on the left ----------
  pano('frente', 0.05, 2.6, 0, 0.8, 5.735, 'concreto', SUCIO);
  caja(0.05, 3.15, 11.5, 11.56, 5.7, 5.95, 'concreto', SUCIO);
  caja(2.4, 2.5, 0, 11.4, 5.65, 5.75, 'metal', 0x9a9994);
  techo(0.05, 3.15, 5.95, 19.5, 11.51, 'concreto', CUB);

  // ---------- curved roof visible above the white wall ----------
  const vx0 = 0.2, vx1 = 6.1, vz0 = 6.2, vz1 = 16.7, yb = 11.5, r = 1.1, N = 12;
  caja(vx0, vx1, H, yb, vz0, vz1, 'liso', BLANCO);
  const cx = (vx0 + vx1) / 2, rx = (vx1 - vx0) / 2;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * (1 - i / N), b = Math.PI * (1 - (i + 1) / N);
    const xa = cx + rx * Math.cos(a), xb = cx + rx * Math.cos(b);
    const ya = yb + r * Math.sin(a), y2 = yb + r * Math.sin(b);
    cuad([xa, ya, vz0], [xb, y2, vz0], [xb, y2, vz1], [xa, ya, vz1], 'metal', 0xaaa9a4);
    cuad([xa, yb, vz0], [xb, yb, vz0], [xb, y2, vz0], [xa, ya, vz0], 'liso', BLANCO);
    cuad([xa, yb, vz1], [xb, yb, vz1], [xb, y2, vz1], [xa, ya, vz1], 'liso', BLANCO);
  }

  // roof access and small railing
  caja(7.2, 9.0, H, 12.5, 11, 13.6, 'liso', GRIS);
  pano('frente', 7.7, 8.5, H, 12.3, 10.98, 'metal', 0x606366);
  baranda('frente', 8.55, 9.95, T + 0.06, 0.18, {alto: 0.5, color: 0x77797a, cada: 0.35});

  // ---------- party walls: slab lines and weathering ----------
  for (const y of [3.4, 6.6, 9.6]) {
    pano('izq', 5.75, 19.5, y, y + 0.1, 0.035, 'concreto', 0xbab8b1);
    pano('fondo', 0.05, 3.15, y, y + 0.1, 19.515, 'concreto', 0xbab8b1);
    pano('fondo', 6.25, 10, y, y + 0.1, 19.715, 'concreto', SUCIO);
  }
  pano('izq', 5.75, 19.5, 0, 0.8, 0.035, 'concreto', SUCIO);

  // ---------- back facade and small rear courtyard ----------
  for (let k = 0; k < 3; k++) {
    const y = 1.1 + k * 3.2;
    ventana('fondo', 0.9, 2.3, y, y + 1.3, 19.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.9, 5.5, y, y + 1.3, 16.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 7.2, 9.1, y, y + 1.3, 19.7, {vidrio: VID, marco: MARCO, nx: 3});
  }
}
