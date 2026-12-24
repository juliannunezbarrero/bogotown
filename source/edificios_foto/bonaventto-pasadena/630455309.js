export const medidas = { ancho: 10.4, fondo: 23.9, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, GRIS = 0xb9bbb9, NEGRO = 0x17171b, REJA = 0x2b2a2c;
  const VID = 0x39434a, ALU = 0xc3c8ca;
  const PAL = [0x3f6fc4, 0xe9e9ee, 0x7a55b0, 0xe58a4a, 0x86b83c, 0x2f4f9e, 0xf0efec,
               0xb79ad6, 0xd9694a, 0x6fa6dc, 0xe8c25a, 0x5b3f96, 0xe6b3b8];
  const XP = 3.15, XD = 10.35, ZF = 0.9, ZV = 1.12, ZB = 23.7;

  // ---------- main volumes ----------
  caja(XP, XD, 0, 4.95, ZV, 14, 'liso', BLANCO);
  caja(0.1, XD, 0, 4.95, 14, ZB, 'liso', BLANCO);
  techo(XP + 0.15, XD - 0.15, ZV + 0.3, 14, 4.97, 'concreto', 0x9a9b98);
  techo(0.25, XD - 0.15, 14, ZB - 0.15, 4.97, 'concreto', 0x9a9b98);
  // roof parapets
  caja(XD - 0.15, XD, 4.95, 5.35, 1.3, ZB, 'liso', BLANCO);
  caja(XP, XP + 0.15, 4.95, 5.35, 1.3, 14, 'liso', BLANCO);
  caja(0.1, XD - 0.15, 4.95, 5.35, ZB - 0.15, ZB, 'liso', BLANCO);
  caja(0.1, 0.25, 4.95, 5.35, 14, ZB - 0.15, 'liso', BLANCO);
  caja(0.25, XP, 4.95, 5.35, 14, 14.15, 'liso', BLANCO);

  // ---------- painted portal around the shopfront ----------
  caja(XP, 4.2, 0, 4.4, ZF, ZV, 'liso', BLANCO);
  caja(10.1, XD, 0, 4.4, ZF, ZV, 'liso', BLANCO);
  caja(XP, XD, 4.4, 5.55, ZF, 1.3, 'liso', BLANCO);

  // black glyphs made of thin strokes
  function trazo(x0, y0, x1, y1, g, z){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', NEGRO);
  }
  const GL = [
    [[-1,-1,0,0.2],[1,-1,0,0.2],[0,0.2,0,1],[-0.8,0.9,0.8,0.9]],
    [[-1,0.9,0,0],[1,0.9,0,0],[0,0,0,-1]],
    [[-0.8,-1,-0.8,1],[-0.8,1,0.7,0.5],[0.7,0.5,-0.8,0],[-0.8,0,0.9,-1]],
    [[-0.9,0.8,0.9,0.8],[0.9,0.8,-0.7,-0.8],[-0.7,-0.8,0.9,-0.8]],
    [[0,-1,0,1],[-0.8,0.2,0.8,0.2],[-0.8,0.2,-0.8,0.9],[0.8,0.2,0.8,0.9]],
    [[-0.7,-0.7,-0.7,0.6],[-0.7,0.6,0.7,0.6],[0.7,0.6,0.7,-0.7],[-0.1,0.1,0.2,-0.2]]
  ];
  function glifo(k, x, y, sx, sy, z){
    for (const s of GL[k % GL.length]) trazo(x + s[0] * sx, y + s[1] * sy, x + s[2] * sx, y + s[3] * sy, 0.045, z);
  }

  // fascia: colour checks above, whiter line of figures below
  const zc = ZF - 0.015, zg = ZF - 0.03;
  rejilla(XP, XD, 5.02, 5.55, 26, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, zc, 'liso', PAL[(Math.floor(i / 2) * 5 + i * 3 + j * 7) % PAL.length]);
  });
  rejilla(XP, XD, 4.42, 4.9, 26, 2, (a0, a1, y0, y1, i, j) => {
    if ((i * 5 + j * 3 + Math.floor(i / 4)) % 5 < 3)
      pano('frente', a0, a1, y0, y1, zc, 'liso', PAL[(i * 4 + j * 5 + 3) % PAL.length]);
  });
  for (let i = 0; i < 18; i++) {
    const x = XP + 0.22 + i * 0.397;
    glifo(i * 5 + 1, x, 5.28, 0.13, 0.19, zg);
    glifo(i * 7 + 2, x, 4.66, 0.11, 0.16, zg);
  }
  caja(XP, XD, 4.92, 5.0, 0.84, ZF, 'liso', 0xf3f3f1);
  caja(XP, XD, 5.55, 5.6, 0.86, 1.32, 'liso', 0xdcdde0);

  // left pillar, front and patio side
  rejilla(XP, 4.2, 0, 4.4, 4, 17, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, zc, 'liso', PAL[(i * 5 + j * 3 + Math.floor(j / 3) * 4) % PAL.length]);
  });
  for (let j = 0; j < 9; j++) {
    glifo(j * 5, XP + 0.29, 0.28 + j * 0.48, 0.16, 0.16, zg);
    glifo(j * 7 + 3, XP + 0.77, 0.28 + j * 0.48, 0.16, 0.16, zg);
  }
  rejilla(10.1, XD, 0, 4.4, 1, 16, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, zc, 'liso', PAL[(j * 4 + 2) % PAL.length]);
  });

  // ---------- full-height glass shopfront ----------
  const V = [4.2, 6.17, 8.14, 10.1];
  for (let i = 0; i < 3; i++)
    ventana('frente', V[i], V[i + 1], 0.1, 4.4, ZV, {vidrio: VID, marco: ALU, grosor: 0.045, saliente: 0.05});
  caja(4.2, 10.1, 0, 0.1, 0.98, ZV, 'metal', 0x8d9294);
  // floor fittings and pulls on the glass doors
  for (const x of [6.02, 6.32]) {
    caja(x - 0.02, x + 0.02, 0.95, 1.6, 1.02, ZV, 'metal', 0xd8dcde);
    caja(x - 0.08, x + 0.08, 0.1, 0.2, 1.04, ZV, 'metal', 0xd8dcde);
  }
  // yellow-green diamond sticker
  cuad([4.5, 2.95, 1.05], [4.68, 3.13, 1.05], [4.86, 2.95, 1.05], [4.68, 2.77, 1.05], 'liso', 0xb9cf52);

  // ---------- blue panelled upper box ----------
  const bx0 = 3.2, bx1 = 6.9, bz = 3.2, bz1 = 8.6;
  caja(bx0, bx1, 4.95, 8.0, bz, bz1, 'liso', 0xdfe3e6);
  caja(bx0, bx1, 6.55, 8.0, bz - 0.18, bz, 'liso', 0x3f78b4);
  const AZ = [0x3f7dbb, 0x4a87c2, 0x3873ae, 0x5590c8];
  rejilla(bx0, bx1, 6.55, 8.0, 9, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, bz - 0.195, 'metal', AZ[(i * 3 + j * 5 + Math.floor(i / 3)) % 4]);
  }, {margenX: 0.015, margenY: 0.015});
  rejilla(bx0, bx1, 4.97, 6.52, 6, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, bz - 0.015, 'liso', (i + j) % 2 ? 0x8fbce4 : 0x9ac5ea);
  }, {margenX: 0.015, margenY: 0.015});
  rejilla(bz, bz1, 6.55, 8.0, 10, 3, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, bx0 - 0.015, 'metal', AZ[(i + j * 3) % 4]);
  }, {margenX: 0.015, margenY: 0.015});
  caja(bx0, bx1, 8.0, 8.1, bz - 0.18, bz1, 'metal', 0x7f97ad);
  techo(bx0 + 0.1, bx1 - 0.1, bz, bz1 - 0.1, 8.1, 'concreto', 0xa3a6a7);

  // white rear upper volume
  caja(bx1, XD, 4.95, 7.3, 5.4, 13.5, 'liso', 0xe2e4e5);
  caja(bx0, bx1, 4.95, 7.3, bz1, 13.5, 'liso', 0xe2e4e5);
  caja(bx1, XD, 7.3, 7.42, 5.35, 13.5, 'concreto', GRIS);
  caja(bx0, bx1, 7.3, 7.42, bz1, 13.5, 'concreto', GRIS);
  for (let k = 1; k < 4; k++) pano('frente', bx1, XD, 5.0 + k * 0.58, 5.015 + k * 0.58, 5.385, 'liso', GRIS);
  rejilla(3.7, 9.9, 5.6, 6.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.5, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.3});

  // ---------- side passage with mural wall ----------
  caja(0.1, XP, 0, 0.05, 0.95, 14, 'concreto', 0x8b8a86);
  const XM = 0.25;
  caja(0.1, XM, 0, 5.6, 0.95, 14, 'liso', 0xe6e7e8);
  caja(0.1, XM + 0.05, 5.6, 5.68, 0.95, 14, 'concreto', 0x85878a);
  const xm = n => XM + 0.012 * n;
  function disco(z, y, rz, ry, color, n){
    const P = [], N = 12;
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) / N * Math.PI * 2;
      P.push([xm(n), y + Math.sin(a) * ry, z + Math.cos(a) * rz]);
    }
    for (let i = 0; i < N / 2 - 1; i++) cuad(P[i], P[i + 1], P[N - 2 - i], P[N - 1 - i], 'liso', color);
  }
  const mp = (z0, z1, y0, y1, color, n) => pano('der', z0, z1, y0, y1, xm(n), 'liso', color);
  // blue bird with cap
  disco(2.35, 4.65, 0.95, 0.72, 0xe7a9bd, 1);
  disco(1.75, 4.2, 0.5, 0.35, 0xa9dcd9, 2);
  disco(2.2, 4.45, 0.62, 0.52, NEGRO, 3);
  disco(2.2, 4.45, 0.56, 0.46, 0x3d8fdc, 4);
  disco(2.5, 4.6, 0.32, 0.3, 0xf4f4f4, 5);
  disco(2.55, 4.6, 0.13, 0.15, NEGRO, 6);
  disco(2.3, 5.05, 0.5, 0.2, 0xc7383f, 5);
  disco(1.75, 4.45, 0.2, 0.14, 0xf0b52e, 5);
  // black figure on green
  disco(4.6, 4.5, 0.95, 0.85, 0x8cc05a, 1);
  disco(4.6, 4.6, 0.6, 0.62, NEGRO, 2);
  disco(4.5, 4.8, 0.3, 0.2, 0xe9efe6, 3);
  disco(4.75, 4.35, 0.25, 0.12, 0xe9efe6, 3);
  for (let i = 0; i < 6; i++) mp(3.95 + i * 0.24, 4.03 + i * 0.24, 3.6 + (i % 3) * 0.12, 4.3, NEGRO, 3);
  // cartoon mouse
  disco(7.0, 4.5, 1.0, 0.75, 0x86cbe0, 1);
  disco(7.4, 4.2, 0.6, 0.4, 0xe58fae, 2);
  disco(6.45, 5.0, 0.32, 0.27, NEGRO, 3);
  disco(7.5, 5.0, 0.32, 0.27, NEGRO, 3);
  disco(7.0, 4.55, 0.58, 0.48, NEGRO, 4);
  disco(7.05, 4.42, 0.42, 0.32, 0xf2f0ee, 5);
  disco(7.2, 4.45, 0.12, 0.08, NEGRO, 6);
  mp(6.75, 7.35, 3.75, 3.98, 0xc9353b, 6);
  // lower murals
  mp(1.05, 3.4, 0.1, 3.2, 0xe6ac2c, 1);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    const z = 1.25 + i * 0.36 + (j % 2) * 0.12, y = 0.35 + j * 0.48;
    cuad([xm(2), y, z], [xm(2), y + 0.24, z + 0.1], [xm(2), y + 0.12, z + 0.25], [xm(2), y - 0.08, z + 0.13],
      'liso', (i + j) % 3 ? NEGRO : 0x4c7a4c);
  }
  mp(3.4, 7.4, 0.1, 3.3, 0xb5ac7c, 1);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) {
    const z = 3.5 + i * 0.44, y = 0.1 + j * 0.8, d = j % 2 ? 0.12 : 0, e = 0.12 - d;
    cuad([xm(2), y, z + d], [xm(2), y, z + d + 0.1], [xm(2), y + 0.8, z + e + 0.1], [xm(2), y + 0.8, z + e], 'liso', 0x55512f);
  }
  disco(4.9, 2.7, 0.75, 0.65, NEGRO, 3);
  mp(4.15, 4.6, 1.2, 2.7, NEGRO, 3);
  disco(5.05, 2.5, 0.42, 0.48, 0xf0e6e2, 4);
  mp(4.65, 5.5, 0.4, 2.05, 0xefe5e2, 4);
  mp(5.1, 5.45, 0.6, 1.6, 0xb8323a, 5);
  mp(7.4, 9.2, 0.1, 3.2, 0x8fce74, 1);
  mp(9.2, 11.5, 0.1, 3.2, 0xa584cc, 1);
  // fence posts on top of the wall
  for (let i = 0; i < 4; i++) caja(0.15, 0.19, 5.68, 6.6, 1.2 + i * 3, 1.24 + i * 3, 'metal', 0x55585a);
  for (let k = 0; k < 3; k++) caja(0.16, 0.18, 5.95 + k * 0.27, 5.965 + k * 0.27, 1.2, 10.24, 'metal', 0x6a6d6f);

  // passage: shop side wall and end wall
  for (let i = 0; i < 3; i++)
    ventana('izq', 4 + i * 3.2, 5.6 + i * 3.2, 1.4, 2.9, XP, {vidrio: VID, marco: ALU, nx: 2});
  caja(1.1, 2.1, 0, 2.2, 13.94, 14, 'metal', 0x5a5e62);
  ventana('frente', 0.8, 2.5, 3.0, 4.2, 14, {vidrio: VID, marco: ALU, nx: 2});

  // ---------- black two-leaf gate ----------
  const g0 = 0.25, g1 = XP, gz = 0.98, gm = (g0 + g1) / 2;
  for (const x of [g0, gm - 0.04, g1 - 0.08]) caja(x, x + 0.08, 0, 3.5, gz - 0.04, gz + 0.04, 'metal', REJA);
  for (const y of [0.1, 1.75, 3.35]) caja(g0, g1, y, y + 0.06, gz - 0.025, gz + 0.025, 'metal', REJA);
  for (let i = 1; i < 22; i++) {
    const x = g0 + i * (g1 - g0) / 22;
    caja(x - 0.015, x + 0.015, 0.08, 3.5, gz - 0.015, gz + 0.015, 'metal', REJA);
  }
  caja(1.0, 1.25, 1.6, 1.95, gz - 0.04, gz, 'metal', 0x8f9293);

  // ---------- back facade ----------
  rejilla(0.5, 10, 2.9, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.35});
  ventana('fondo', 5.6, 9.2, 0.1, 2.3, ZB, {vidrio: VID, marco: ALU, nx: 4});
  caja(1.4, 2.4, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x6d7174);
}
