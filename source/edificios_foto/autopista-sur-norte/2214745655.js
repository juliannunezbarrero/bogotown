export const medidas = { ancho: 19.4, fondo: 9.9, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 3.86, X1 = 17.45;
  const NEGRO = 0x1d1e20, OSCURO = 0x2b2623, MADERA = 0x7a5034, ZINC = 0x98a1a7, BLANCO = 0xd6d8d4;

  // ---------- ground slab and main volumes ----------
  caja(X0, X1, 0, 0.1, 0.03, 3.3, 'concreto', 0x77736b);
  caja(X0, X1, 0, 3.46, 3.2, 9.85, 'liso', OSCURO);
  caja(0.25, X0, 0, 2.7, 4.6, 9.85, 'concreto', 0xb9b7af);
  caja(X1, 19.28, 0, 2.7, 6.55, 9.85, 'concreto', 0xb9b7af);
  // low lean-to roofs on the side volumes
  caja(0.22, X0, 2.7, 2.8, 4.56, 9.87, 'metal', 0x737779);
  caja(X1, 19.29, 2.7, 2.8, 6.52, 9.87, 'metal', 0x737779);
  // back and side party walls
  pano('fondo', X0, X1, 0, 3.46, 9.87, 'concreto', 0xc4c2ba);
  pano('izq', 3.2, 4.6, 0, 3.46, X0 - 0.01, 'metal', ZINC);
  pano('izq', 4.6, 9.85, 2.8, 3.46, X0 - 0.01, 'metal', ZINC);
  pano('der', 3.2, 6.55, 0, 3.46, X1 + 0.01, 'concreto', 0xb4b2ab);
  pano('der', 6.55, 9.85, 2.8, 3.46, X1 + 0.01, 'concreto', 0xb4b2ab);
  caja(X1 - 0.12, X1, 0, 2.5, 0.15, 3.2, 'concreto', 0xa9a69e);

  // ---------- shed roofs, made of sheets ----------
  const yIzq = x => 3.7 + (x - X0) * 0.07;
  const n1 = 6, xa = 9.0;
  for (let i = 0; i < n1; i++) {
    const a = X0 + (xa - X0) * i / n1, b = X0 + (xa - X0) * (i + 1) / n1;
    const c = i % 2 ? 0x6a6966 : 0x5d5b58;
    cuad([a, yIzq(a), 0.4], [b, yIzq(b), 0.4], [b, 3.5, 9.85], [a, 3.5, 9.85], 'metal', c);
    cuad([a, yIzq(a) - 0.16, 0.4], [b, yIzq(b) - 0.16, 0.4], [b, yIzq(b), 0.4], [a, yIzq(a), 0.4], 'liso', 0x3b332d);
  }
  const n2 = 10, xb = 8.45;
  for (let i = 0; i < n2; i++) {
    const a = xb + (X1 - xb) * i / n2, b = xb + (X1 - xb) * (i + 1) / n2;
    const c = i % 2 ? 0x74726e : 0x625f5b;
    cuad([a, 4.3, 0.3], [b, 4.3, 0.3], [b, 3.56, 9.85], [a, 3.56, 9.85], 'metal', c);
  }
  caja(xb, X1, 4.16, 4.29, 0.3, 0.42, 'liso', 0x332c28);
  // side closures under the roof edges
  cuad([X0, 3.46, 3.2], [X0, 3.46, 9.85], [X0, 3.5, 9.85], [X0, 3.64, 3.2], 'metal', ZINC);
  cuad([X1, 3.46, 3.2], [X1, 3.46, 9.85], [X1, 3.56, 9.85], [X1, 3.99, 3.2], 'metal', ZINC);
  cuad([xb, 3.46, 3.2], [X1, 3.46, 3.2], [X1, 3.98, 3.2], [xb, 3.98, 3.2], 'liso', 0x241f1c);
  // purlins below the sheets
  caja(X0, X1, 3.38, 3.5, 3.1, 3.2, 'liso', 0x4a382b);

  // posts
  for (const x of [3.95, 6.3]) caja(x, x + 0.13, 0.1, yIzq(x) - 0.02, 0.45, 0.58, 'liso', 0x5a4332);
  for (const x of [9.0, 13.0, 15.2, 17.25]) caja(x, x + 0.13, 0.1, 4.22, 0.43, 0.56, 'liso', 0x4d392c);
  caja(11.75, 11.84, 0.1, 4.22, 0.43, 0.52, 'metal', 0x8d9294);

  // ---------- stored second-hand material ----------
  // grey corrugated sheets, left
  for (let i = 0; i < 9; i++) {
    const a = 4.1 + i * 0.18;
    caja(a, a + 0.18, 0.1, 2.3 + (i % 3) * 0.08, 0.7 + (i % 2) * 0.04, 0.85, 'metal', i % 2 ? 0x8b9091 : 0x747a7c);
  }
  // long galvanised sheet lying along the fence
  for (let i = 0; i < 7; i++) {
    caja(5.8, 9.25, 0.1 + i * 0.155, 0.255 + i * 0.155, 0.36 + (i % 2) * 0.03, 0.43, 'metal', i % 2 ? 0x8f9ca6 : 0xaab5bd);
  }
  // white doors and panels
  for (let i = 0; i < 3; i++) {
    const a = 6.95 + i * 0.53;
    caja(a, a + 0.49, 0.1, 2.4 + (i % 2) * 0.12, 0.8, 0.9, 'liso', i === 1 ? 0xb5babb : BLANCO);
  }
  caja(5.75, 8.6, 1.35, 1.47, 0.68, 0.8, 'liso', 0xbfc0b9);
  // pile of material behind
  caja(5.9, 9.0, 0.1, 2.0, 1.4, 3.2, 'liso', 0x4b443e);
  caja(7.6, 8.9, 2.0, 2.65, 1.5, 3.2, 'liso', 0x35322f);
  // leaning timber
  for (let i = 0; i < 9; i++) {
    const a = 7.05 + i * 0.13, z = 1.05 + (i % 3) * 0.05;
    cuad([a, 0.1, z], [a + 0.1, 0.1, z], [a + 0.62, 3.65 + (i % 4) * 0.06, z + 0.2], [a + 0.52, 3.65 + (i % 4) * 0.06, z + 0.2],
      'liso', [0x8a5a38, 0x6e452c, 0x9a6a45][i % 3]);
  }
  // hanging black tarpaulin
  cuad([8.4, 4.18, 0.44], [9.2, 4.18, 0.44], [9.1, 2.9, 0.55], [8.62, 3.1, 0.6], 'liso', 0x34373b);
  cuad([8.62, 3.1, 0.6], [9.1, 2.9, 0.55], [9.2, 2.2, 0.62], [8.75, 2.0, 0.62], 'liso', 0x2a2d31);
  cuad([8.75, 2.45, 0.6], [9.1, 2.4, 0.6], [8.5, 1.4, 0.64], [7.95, 1.9, 0.64], 'liso', 0x24272a);
  // tilted cream panel with red graffiti
  cuad([8.5, 2.1, 0.3], [9.48, 2.47, 0.3], [10.6, 0.58, 0.24], [9.44, 0.1, 0.24], 'liso', 0xcfc6ad);
  cuad([8.68, 2.04, 0.285], [9.42, 2.31, 0.285], [10.4, 0.64, 0.232], [9.5, 0.27, 0.232], 'liso', 0xbdb397);
  const trazo = (a, b, c, d) => cuad([a, b, 0.225], [a + 0.05, b + 0.04, 0.225], [c + 0.05, d + 0.04, 0.225], [c, d, 0.225], 'liso', 0xb8323f);
  trazo(8.85, 1.65, 9.05, 1.9);
  trazo(8.95, 1.5, 9.2, 1.85);
  trazo(9.12, 1.5, 9.3, 1.85);
  trazo(9.3, 1.5, 9.5, 1.8);
  trazo(9.05, 1.25, 9.4, 1.35);
  trazo(9.15, 1.05, 9.4, 1.35);
  // white slatted frames
  for (const x of [10.35, 10.83, 11.31]) caja(x, x + 0.07, 0.1, 2.85, 0.6, 0.68, 'liso', BLANCO);
  for (let i = 0; i < 17; i++) caja(10.35, 11.38, 0.24 + i * 0.155, 0.31 + i * 0.155, 0.57, 0.62, 'liso', 0xe2e3df);
  // vertical boards beside the frames
  for (let i = 0; i < 6; i++) {
    caja(9.2 + i * 0.18, 9.36 + i * 0.18, 0.1, 2.8 + (i % 2) * 0.1, 0.72, 0.8, 'liso', i % 2 ? 0x6b4630 : MADERA);
  }
  // timber rails on the right half
  caja(9.8, X1, 1.98, 2.12, 0.5, 0.6, 'liso', 0x6d4a35);
  caja(9.8, X1, 1.0, 1.12, 0.5, 0.6, 'liso', 0x6d4a35);

  // salvaged windows standing in the dark bays
  const op = {vidrio: 0x27323a, marco: 0x8b8f90, nx: 2, ny: 2};
  caja(11.95, 17.2, 0.1, 2.9, 1.3, 1.5, 'liso', 0x2f2a27);
  rejilla(12.0, 17.15, 0.2, 2.85, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.06, a1 - 0.06, y0, y1, 1.3, {vidrio: op.vidrio, marco: i % 2 ? 0xb9bbb7 : op.marco, nx: 2, ny: 2 + i % 2});
  });
  ventana('frente', 4.1, 5.7, 0.9, 2.9, 3.2, op);
  ventana('frente', 9.3, 11.6, 0.5, 2.9, 3.2, op);

  // ---------- sign ----------
  const sa = 9.2, sb = 12.9, sz = 0.3;
  caja(sa, sb, 2.86, 4.02, sz, 0.44, 'liso', 0xdfe5e8);
  cuad([sa, 2.87, sz - 0.01], [sa + 0.85, 2.87, sz - 0.01], [sa + 0.5, 3.2, sz - 0.01], [sa, 3.2, sz - 0.01], 'liso', 0x3f659b);
  cuad([sb - 0.85, 2.87, sz - 0.01], [sb, 2.87, sz - 0.01], [sb, 3.2, sz - 0.01], [sb - 0.5, 3.2, sz - 0.01], 'liso', 0x3f659b);
  aviso('frente', 10.35, 11.85, 3.69, 3.99, sz - 0.02, 'DEPOSITO', {fondo: 0xdfe5e8, tinta: 0xd08a3c});
  aviso('frente', 10.1, 12.05, 3.42, 3.69, sz - 0.02, 'Material de Segunda', {fondo: 0xdfe5e8, tinta: 0x24508c});
  aviso('frente', 10.2, 11.95, 3.15, 3.42, sz - 0.02, 'Cel: 320 994 8060', {fondo: 0xe6e27a, tinta: 0x2b4a3c});
  aviso('frente', 10.06, 12.04, 2.9, 3.11, sz - 0.02, 'Calle 159 No. 21B - 93 Barrio estrella del norte', {fondo: 0xdfe5e8, tinta: 0x2a4468});
  // hexagonal logos, left and right
  const hexa = (cx, cy, r, col) => {
    const z = sz - 0.02, h = r * 0.62;
    cuad([cx - r, cy, z], [cx - r / 2, cy - h, z], [cx + r / 2, cy - h, z], [cx + r, cy, z], 'liso', col);
    cuad([cx - r, cy, z], [cx + r, cy, z], [cx + r / 2, cy + h, z], [cx - r / 2, cy + h, z], 'liso', col);
    for (const k of [-0.4, 0, 0.4]) {
      cuad([cx + k * r - 0.012, cy - h * 0.8, z - 0.01], [cx + k * r + 0.012, cy - h * 0.8, z - 0.01],
        [cx + k * r * 0.5 + 0.012, cy + h * 0.8, z - 0.01], [cx + k * r * 0.5 - 0.012, cy + h * 0.8, z - 0.01], 'liso', 0xcfd6da);
    }
  };
  hexa(9.58, 3.72, 0.26, 0x4c5358);
  hexa(9.93, 3.5, 0.17, 0x6b7378);
  hexa(12.25, 3.5, 0.17, 0x6b7378);
  hexa(12.6, 3.72, 0.24, 0x4c5358);

  // ---------- black steel fence ----------
  const zf = 0.06;
  caja(X0, X1, 0.2, 0.26, zf, zf + 0.05, 'metal', NEGRO);
  caja(X0, X1, 2.1, 2.16, zf, zf + 0.05, 'metal', NEGRO);
  const nb = 96;
  for (let i = 0; i <= nb; i++) {
    const x = X0 + (X1 - X0 - 0.03) * i / nb;
    caja(x, x + 0.028, 0.08, 2.36, zf + 0.01, zf + 0.04, 'metal', NEGRO);
  }
  for (let i = 0; i <= 6; i++) {
    const x = X0 + (X1 - X0 - 0.09) * i / 6;
    caja(x, x + 0.09, 0, 2.42, zf - 0.02, zf + 0.07, 'metal', NEGRO);
  }
  // gate braces
  cuad([13.3, 0.25, zf + 0.06], [13.38, 0.25, zf + 0.06], [15.4, 2.1, zf + 0.06], [15.32, 2.1, zf + 0.06], 'metal', NEGRO);
  cuad([4.9, 0.25, zf + 0.06], [4.98, 0.25, zf + 0.06], [6.1, 1.3, zf + 0.06], [6.02, 1.3, zf + 0.06], 'metal', NEGRO);
  // fence return on the left side
  caja(X0, X0 + 0.05, 0.2, 0.26, 0.06, 4.6, 'metal', NEGRO);
  caja(X0, X0 + 0.05, 2.1, 2.16, 0.06, 4.6, 'metal', NEGRO);
  for (let i = 1; i < 22; i++) {
    const z = 0.06 + i * 0.145;
    caja(X0 + 0.01, X0 + 0.04, 0.08, 2.36, z, z + 0.028, 'metal', NEGRO);
  }
  // pale green pennants along the top of the fence
  for (let i = 0; i < 27; i++) {
    const x = X0 + 0.25 + i * 0.49;
    cuad([x - 0.09, 2.32, zf], [x + 0.09, 2.32, zf], [x + 0.02, 2.62, zf], [x - 0.01, 2.62, zf], 'liso', i % 3 ? 0xb9dcb4 : 0xcfe6c6);
  }
}
