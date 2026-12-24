export const medidas = { ancho: 7.0, fondo: 13.1, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe0662f, NAR2 = 0xd45c28, NEG = 0x26272a, NEG2 = 0x1b1c1f, GRIS = 0x8d8a84;
  const VID = 0x2b3238, MARCO = 0x1d1e20;
  const TEJ = [0xb07a5c, 0xa66f53, 0xbb8768, 0x9c674d, 0xb58063];

  // ---------- Volumes ----------
  // ground floor, left (closed) part and the volume behind the garage
  caja(0, 4.6, 0, 2.6, 0.4, 11.9, 'concreto', GRIS);
  caja(4.6, 7, 0, 2.6, 4.2, 13.0, 'concreto', GRIS);
  caja(6.75, 7, 0, 2.6, 0.4, 4.2, 'concreto', GRIS);
  // upper floor
  caja(0, 7, 2.6, 5.5, 0.1, 11.9, 'concreto', GRIS);
  caja(4, 7, 2.6, 5.2, 11.9, 13.0, 'concreto', GRIS);

  // ---------- Orange facade ----------
  caja(0, 4.6, 0, 2.6, 0.3, 0.4, 'liso', NAR);
  caja(6.75, 7, 0, 2.6, 0.3, 0.4, 'liso', NAR);
  caja(0, 7, 2.6, 5.3, 0, 0.1, 'liso', NAR);
  // slightly projecting piers framing the upper bays
  const pil = [[0, 0.16], [2.3, 2.46], [3.32, 3.86], [4.74, 4.9], [6.84, 7]];
  for (const q of pil) caja(q[0], q[1], 2.95, 5.2, -0.07, 0.02, 'liso', NAR2);

  // black band between floors and black cornice
  caja(0, 7, 2.58, 2.95, -0.25, 0.32, 'liso', NEG);
  caja(0, 7, 5.18, 5.76, -0.5, 0.3, 'liso', NEG);
  caja(0, 7, 5.74, 5.8, -0.54, 0.3, 'liso', NEG2);

  // ---------- Garage entrance ----------
  pano('frente', 4.6, 6.75, 0, 2.6, 4.18, 'liso', 0x202124);
  pano('der', 0.4, 4.2, 0, 2.6, 4.61, 'liso', 0x4a4746);
  pano('izq', 0.4, 4.2, 0, 2.6, 6.74, 'liso', 0x5a5755);
  techo(4.6, 6.75, 0.3, 4.2, 0.02, 'concreto', 0x77787a);
  caja(4.6, 6.75, 2.2, 2.6, 1.1, 1.3, 'liso', 0xcfccc4);
  caja(4.6, 4.68, 0, 2.58, 0.27, 0.42, 'metal', NEG2);
  caja(6.67, 6.75, 0, 2.58, 0.27, 0.42, 'metal', NEG2);
  caja(4.68, 4.74, 0, 2.3, 0.45, 1.5, 'metal', 0x2a2b2e);
  ventana('frente', 5.2, 6.1, 0.05, 2.1, 4.17, {vidrio: 0x2a2f33, marco: 0x111214, nx: 2, ny: 1});

  // ---------- Printed graphics on the windows ----------
  const disco = (cx, cy, r, z, color) => {
    const n = 12, P = [];
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n;
      P.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    for (let k = 0; k < 5; k++) cuad(P[0], P[2 * k + 1], P[2 * k + 2], P[2 * k + 3], 'liso', color);
  };
  const carro = (x, y, w, h, z, color) => {
    const X = t => x + t * w, Y = t => y + t * h;
    cuad([X(0), Y(0.2), z], [X(1), Y(0.2), z], [X(0.98), Y(0.62), z], [X(0.02), Y(0.6), z], 'liso', color);
    cuad([X(0.12), Y(0.6), z], [X(0.8), Y(0.6), z], [X(0.66), Y(1), z], [X(0.2), Y(1), z], 'liso', color);
    cuad([X(0.19), Y(0.63), z - 0.006], [X(0.72), Y(0.63), z - 0.006], [X(0.63), Y(0.93), z - 0.006], [X(0.24), Y(0.93), z - 0.006], 'liso', 0x22272c);
    pano('frente', X(0.43), X(0.46), Y(0.62), Y(0.95), z - 0.01, 'liso', color);
    for (const t of [0.22, 0.79]) {
      disco(X(t), Y(0.2), h * 0.2, z - 0.01, 0x121315);
      disco(X(t), Y(0.2), h * 0.11, z - 0.016, 0x9a9da0);
    }
  };

  // ---------- Upper windows: wide, narrow, narrow, wide ----------
  const y0 = 3.82, y1 = 5.14;
  const vent = [[0.24, 2.24], [2.5, 3.28], [3.92, 4.7], [4.96, 6.78]];
  for (const v of vent) {
    ventana('frente', v[0], v[1], y0, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    caja(v[0] - 0.02, v[1] + 0.02, y0 - 0.07, y0, -0.09, 0.02, 'liso', NAR2);
  }
  const zu = -0.05;
  // white SUV poster
  pano('frente', 0.32, 2.16, 3.9, 4.1, zu, 'liso', 0x686b6d);
  pano('frente', 0.32, 2.16, 4.72, 5.06, zu, 'liso', 0x7d8990);
  carro(0.52, 4.0, 1.5, 0.78, zu - 0.01, 0xdfe2e3);
  // brand emblems, first narrow window
  disco(2.89, 4.86, 0.13, zu, 0xc4c7c9);
  disco(2.89, 4.86, 0.09, zu - 0.008, 0x2b3036);
  aviso('frente', 2.58, 3.2, 4.45, 4.62, zu, 'LEXUS', {fondo: 0x24292e, tinta: 0xd8dadb});
  cuad([2.89, 3.96, zu], [3.05, 4.16, zu], [3.03, 4.34, zu], [2.89, 4.37, zu], 'liso', 0xc2c4c5);
  cuad([2.89, 3.96, zu], [2.73, 4.16, zu], [2.75, 4.34, zu], [2.89, 4.37, zu], 'liso', 0xc2c4c5);
  disco(2.89, 4.2, 0.07, zu - 0.008, 0x3a3d40);
  // brand emblems, second narrow window
  disco(4.31, 4.86, 0.16, zu, 0xc4c7c9);
  disco(4.31, 4.86, 0.13, zu - 0.008, 0x24292e);
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + k * Math.PI * 2 / 3, c = Math.cos(a), s = Math.sin(a), g = 0.02, z = zu - 0.015;
    cuad([4.31 - s * g, 4.86 + c * g, z], [4.31 + c * 0.14, 4.86 + s * 0.14, z], [4.31 + s * g, 4.86 - c * g, z], [4.31, 4.86, z], 'liso', 0xd5d7d8);
  }
  cuad([4.08, 4.48, zu], [4.3, 4.42, zu], [4.54, 4.56, zu], [4.3, 4.58, zu], 'liso', 0xb9bcbe);
  disco(4.31, 4.13, 0.16, zu, 0xc4c7c9);
  disco(4.31, 4.13, 0.125, zu - 0.008, 0x24292e);
  pano('frente', 4.22, 4.4, 4.16, 4.2, zu - 0.015, 'liso', 0xd5d7d8);
  pano('frente', 4.29, 4.33, 4.02, 4.2, zu - 0.015, 'liso', 0xd5d7d8);
  // dark car poster
  pano('frente', 5.04, 6.7, 3.9, 4.08, zu, 'liso', 0x55585a);
  pano('frente', 5.04, 6.7, 4.8, 5.06, zu, 'liso', 0x59636a);
  carro(5.18, 3.98, 1.38, 0.72, zu - 0.01, 0x8b9296);

  // ---------- Ground floor display window ----------
  ventana('frente', 0.95, 3.75, 1.2, 2.52, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.06});
  const zb = 0.25;
  pano('frente', 1.03, 3.67, 1.28, 1.52, zb, 'liso', 0x85837e);
  pano('frente', 1.03, 3.67, 2.14, 2.44, zb, 'liso', 0x6f828e);
  carro(1.12, 1.42, 1.25, 0.86, zb - 0.01, 0x34383c);
  carro(2.45, 1.42, 1.14, 0.7, zb - 0.01, 0x474c51);
  caja(0, 4.6, 0, 0.1, 0.27, 0.32, 'liso', 0xa94a25);

  // ---------- Pitched clay tile roof ----------
  const zF = 0.2, yF = 5.7, zR = 6.3, yR = 7.9, zB = 11.95, mB = 0.386;
  const yFr = z => yF + (z - zF) * (yR - yF) / (zR - zF);
  const yBk = z => yR - (z - zR) * mB;
  // gable walls
  for (const x of [0.02, 6.98]) {
    cuad([x, 5.45, 0.2], [x, yF, 0.2], [x, yR, zR], [x, 5.45, zR], 'concreto', 0x7c7872);
    const ze = x < 1 ? 11.9 : 13.0, yb = x < 1 ? 5.45 : 5.15;
    cuad([x, yb, zR], [x, yR, zR], [x, yBk(ze), ze], [x, yb, ze], 'concreto', 0x7c7872);
  }
  cuad([4, 5.15, 11.9], [4, yBk(11.9), 11.9], [4, yBk(13.0), 13.0], [4, 5.15, 13.0], 'concreto', 0x7c7872);
  pano('fondo', 0, 4, 5.45, yBk(11.9), 11.9, 'concreto', 0x7c7872);
  pano('fondo', 4, 7, 5.15, yBk(13.0), 13.0, 'concreto', 0x7c7872);
  // tile columns, ridged in section
  const nc = 28, w = 7 / nc, filas = 8, r = 0.07;
  for (let i = 0; i < nc; i++) {
    const a = i * w, m = a + w / 2, b = a + w;
    for (let j = 0; j < filas; j++) {
      const z0 = zF + (zR - zF) * j / filas, z1 = zF + (zR - zF) * (j + 1) / filas;
      const h0 = yFr(z0) + 0.03, h1 = yFr(z1);
      const c = TEJ[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
      cuad([a, h0, z0], [m, h0 + r, z0], [m, h1 + r, z1], [a, h1, z1], 'liso', c);
      cuad([m, h0 + r, z0], [b, h0, z0], [b, h1, z1], [m, h1 + r, z1], 'liso', c);
    }
    const ze = m < 4 ? zB : 13.05, ye = yBk(ze), c = TEJ[(i * 3) % 5];
    cuad([a, yR, zR], [m, yR + r, zR], [m, ye + r, ze], [a, ye, ze], 'liso', c);
    cuad([m, yR + r, zR], [b, yR, zR], [b, ye, ze], [m, ye + r, ze], 'liso', c);
  }
  caja(0, 7, 7.82, 8.02, zR - 0.12, zR + 0.12, 'liso', 0x9c674d);

  // translucent skylight sheet
  inclinado(3.75, 4.6, yFr(4.3) + 0.12, 4.3, yFr(5.4) + 0.12, 5.4, 'liso', 0xd3d2c8);
  for (const x of [3.75, 4.17, 4.56])
    inclinado(x, x + 0.04, yFr(4.3) + 0.135, 4.3, yFr(5.4) + 0.135, 5.4, 'liso', 0xaeada4);

  // ---------- Chimney ----------
  caja(5.75, 6.45, 7.0, 8.55, 4.9, 5.6, 'liso', 0x2c2d30);
  pano('frente', 5.9, 6.3, 8.24, 8.44, 4.89, 'liso', 0x0c0c0d);
  pano('izq', 5.05, 5.45, 8.24, 8.44, 5.74, 'liso', 0x0c0c0d);
  pano('der', 5.05, 5.45, 8.24, 8.44, 6.46, 'liso', 0x0c0c0d);
  caja(5.63, 6.57, 8.53, 8.63, 4.78, 5.72, 'liso', 0xa66f53);
  const A = [5.63, 8.63, 4.78], B = [6.57, 8.63, 4.78], C = [6.57, 8.63, 5.72], D = [5.63, 8.63, 5.72];
  const E = [5.9, 8.92, 5.25], F = [6.3, 8.92, 5.25];
  cuad(A, B, F, E, 'liso', 0xb07a5c);
  cuad(D, C, F, E, 'liso', 0xa66f53);
  cuad(A, [5.63, 8.63, 5.25], D, E, 'liso', 0x9c674d);
  cuad(B, [6.57, 8.63, 5.25], C, F, 'liso', 0x9c674d);

  // ---------- Rear facade (inferred) ----------
  ventana('fondo', 0.7, 1.9, 3.7, 4.9, 11.9, {vidrio: 0x55646c, marco: 0xb9b7b0, nx: 2});
  ventana('fondo', 2.4, 3.5, 3.7, 4.9, 11.9, {vidrio: 0x55646c, marco: 0xb9b7b0, nx: 2});
  ventana('fondo', 4.7, 6.3, 3.6, 4.8, 13.0, {vidrio: 0x55646c, marco: 0xb9b7b0, nx: 3});
  ventana('fondo', 0.8, 2.2, 1.0, 2.2, 11.9, {vidrio: 0x55646c, marco: 0xb9b7b0, nx: 2});
  pano('fondo', 5.0, 5.95, 0, 2.1, 13.02, 'metal', 0x4b4d50);
}
