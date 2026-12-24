export const medidas = { ancho: 22.9, fondo: 13.0, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Unfinished concrete frame on a fenced corner lot. The photos show no windows:
  // the only 'vidrio' is the glossy black backing of the dark street posters.
  const CON = 0xa39e92, CON2 = 0x8f8a7e, LAM = 0xa9aeab, LAM2 = 0x8d9491;
  const LAD = 0x96604a, LAD2 = 0x7d4a3a, HUECO = 0xb9674a, OXI = 0xa4492e, MAD = 0x7c6a4c;

  // thin oblique bar made of two crossed strips
  const barra = (p, q, w, color) => {
    const h = w / 2;
    cuad([p[0], p[1] - h, p[2]], [q[0], q[1] - h, q[2]], [q[0], q[1] + h, q[2]], [p[0], p[1] + h, p[2]], 'metal', color);
    if (Math.abs(q[0] - p[0]) > Math.abs(q[2] - p[2]))
      cuad([p[0], p[1], p[2] - h], [q[0], q[1], q[2] - h], [q[0], q[1], q[2] + h], [p[0], p[1], p[2] + h], 'metal', color);
    else
      cuad([p[0] - h, p[1], p[2]], [q[0] - h, q[1], q[2]], [q[0] + h, q[1], q[2]], [p[0] + h, p[1], p[2]], 'metal', color);
  };

  // ---------- ground slab ----------
  caja(0, 21.92, 0, 0.12, 0, 12.95, 'concreto', 0x85807a);

  // ---------- rear walls ----------
  caja(0, 4.2, 0, 5.0, 12.6, 12.95, 'ladrillo', LAD2);
  caja(0, 4.2, 5.0, 5.1, 12.55, 12.95, 'concreto', CON2);
  caja(4.2, 11.6, 0, 6.5, 12.5, 12.95, 'concreto', 0x9b917c);
  caja(4.2, 11.6, 6.4, 6.55, 12.45, 12.95, 'concreto', 0x6d675b);
  caja(11.6, 22.5, 0, 6.45, 12.6, 12.95, 'ladrillo', LAD);
  caja(11.6, 22.5, 6.45, 6.55, 12.55, 12.95, 'concreto', CON2);
  caja(11.6, 22.5, 3.4, 3.6, 12.55, 12.62, 'concreto', 0x9a8473);
  caja(15.6, 15.9, 0.1, 6.45, 12.54, 12.62, 'concreto', 0x94806f);
  // stains and patches on the plaster
  pano('frente', 4.3, 11.5, 5.95, 6.4, 12.485, 'concreto', 0x7d7566);
  pano('frente', 4.3, 11.5, 0.12, 3.0, 12.485, 'concreto', 0x6f685c);
  pano('frente', 8.7, 10.2, 4.1, 4.8, 12.48, 'liso', 0x7f8084);
  pano('frente', 5.0, 5.6, 3.6, 4.5, 12.48, 'liso', 0x8b8a80);
  pano('frente', 8.3, 8.7, 3.8, 4.1, 12.475, 'liso', 0xb9b7ae);

  // ---------- left boundary wall ----------
  caja(0, 0.2, 0, 3.0, 0.06, 12.65, 'ladrillo', LAD);
  caja(0, 0.24, 3.0, 3.1, 0.06, 12.65, 'concreto', CON2);

  // ---------- new hollow-brick wall just behind the hoarding ----------
  caja(0.1, 3.5, 0, 3.15, 3.45, 3.62, 'ladrillo', HUECO);
  caja(3.5, 9.2, 0, 3.05, 3.45, 3.62, 'ladrillo', HUECO);
  caja(9.2, 14.9, 0, 2.85, 3.45, 3.62, 'ladrillo', HUECO);
  for (let i = 0; i < 14; i++) {
    const x = 3.95 + i * 0.75;
    const t = x < 9.2 ? 3.05 : 2.85;
    caja(x, x + 0.03, 2.4, t + 0.01, 3.43, 3.5, 'liso', 0xd0a48e);
  }
  caja(3.8, 14.7, 2.62, 2.65, 3.43, 3.5, 'liso', 0xd0a48e);

  // ---------- concrete frame ----------
  const cols = [3.6, 9.2, 14.8, 20.4];
  const Z = 3.4;
  for (const x of cols) {
    caja(x - 0.19, x + 0.19, 0, 5.68, Z, Z + 0.38, 'concreto', CON);
    caja(x - 0.21, x + 0.21, 5.45, 5.5, Z - 0.02, Z + 0.4, 'concreto', CON2);
  }
  caja(3.38, 20.9, 5.65, 6.0, Z, Z + 0.38, 'concreto', 0xaaa598);
  // rear columns and beams of the right bay
  for (const x of [14.8, 20.4]) {
    for (const z of [7.4, 11.2]) caja(x - 0.18, x + 0.18, 0, 5.68, z, z + 0.36, 'concreto', CON2);
    caja(x - 0.16, x + 0.16, 5.62, 5.92, Z + 0.3, 11.56, 'concreto', CON2);
  }
  caja(14.7, 20.5, 5.62, 5.92, 7.4, 7.72, 'concreto', CON2);
  caja(14.7, 20.5, 5.62, 5.92, 11.2, 11.52, 'concreto', CON2);

  // starter bars above the right columns
  for (const z of [Z, 7.4])
    for (let i = 0; i < 3; i++)
      for (let k = 0; k < 2; k++) {
        const x = 20.26 + i * 0.12, zz = z + 0.08 + k * 0.18;
        caja(x, x + 0.03, 5.6, 6.88 - i * 0.07, zz, zz + 0.03, 'metal', 0x5d4638);
      }

  // ---------- timber formwork deck over the right bay ----------
  caja(14.9, 21.7, 5.92, 6.03, 3.15, 7.7, 'liso', MAD);
  for (let i = 0; i < 17; i++) {
    const x = 15.0 + i * 0.4;
    caja(x, x + 0.09, 5.78, 5.94, 2.95, 7.8, 'liso', i % 2 ? 0x8d7853 : 0x665539);
  }
  for (let i = 0; i < 6; i++) {
    const x = 15.2 + i * 1.08;
    caja(x, x + 0.7, 6.02, 6.08, 3.05 + (i % 3) * 0.12, 3.5 + (i % 2) * 0.3, 'liso', i % 2 ? 0x9a8560 : 0x6e6048);
  }

  // ---------- rusty scaffolding and lattice joists ----------
  const px = [15.35, 17.0, 18.7, 19.8, 21.55];
  const pz = [3.1, 5.2, 7.2];
  for (const z of pz) {
    for (const x of px) {
      caja(x - 0.03, x + 0.03, 0.1, 5.82, z - 0.03, z + 0.03, 'metal', OXI);
      caja(x - 0.09, x + 0.09, 5.68, 5.8, z - 0.09, z + 0.09, 'metal', OXI);
    }
    for (const y of [2.1, 3.9]) caja(15.32, 21.58, y - 0.025, y + 0.025, z - 0.025, z + 0.025, 'metal', OXI);
    // lattice joist
    caja(15.32, 21.58, 5.36, 5.41, z - 0.03, z + 0.03, 'metal', OXI);
    caja(15.32, 21.58, 5.7, 5.75, z - 0.03, z + 0.03, 'metal', OXI);
    for (let i = 0; i < 18; i++) {
      const a = 15.35 + i * 0.344;
      barra([a, i % 2 ? 5.72 : 5.38, z], [a + 0.344, i % 2 ? 5.38 : 5.72, z], 0.03, OXI);
    }
    for (let i = 1; i < 4; i++) {
      barra([px[i], 2.1, z], [px[i + 1], 3.9, z], 0.045, 0xb5583a);
      barra([px[i], 3.9, z], [px[i + 1], 2.1, z], 0.045, 0xb5583a);
      barra([px[i], 3.9, z], [px[i + 1], 5.38, z], 0.04, OXI);
    }
  }
  for (const x of px) {
    for (const y of [2.1, 3.9, 5.38]) caja(x - 0.025, x + 0.025, y - 0.025, y + 0.025, 3.1, 7.2, 'metal', OXI);
    barra([x, 2.1, 3.1], [x, 3.9, 5.2], 0.045, 0xb5583a);
    barra([x, 3.9, 5.2], [x, 5.38, 7.2], 0.045, 0xb5583a);
    barra([x, 3.9, 3.1], [x, 2.1, 5.2], 0.045, 0xb5583a);
  }
  // working planks
  caja(17.0, 19.8, 3.92, 3.98, 5.1, 5.6, 'liso', 0x8f7b58);
  caja(18.7, 21.5, 2.12, 2.18, 3.1, 3.5, 'liso', 0x8f7b58);

  // ---------- yellow licence sign on posts ----------
  caja(20.55, 20.61, 0.1, 4.35, 2.0, 2.06, 'metal', 0x4c4a46);
  caja(21.7, 21.76, 0.1, 4.6, 2.0, 2.06, 'metal', 0x3c3b39);
  caja(20.5, 21.8, 3.35, 4.2, 1.95, 2.0, 'liso', 0xc9bd2c);
  aviso('frente', 20.55, 21.75, 3.4, 4.15, 1.94, 'LICENCIA DE CONSTRUCCION', {fondo: 0xcfc331, tinta: 0x4d4a20});

  // ---------- street hoarding: corrugated sheet on a rough base ----------
  caja(0, 21.92, 0, 0.3, -0.03, 0.12, 'concreto', 0x9c988b);
  caja(0, 21.92, 0.25, 2.62, 0, 0.06, 'metal', LAM);
  for (let i = 0; i < 73; i++) {
    const x = 0.05 + i * 0.3;
    const h = 2.62 + ((i >> 2) % 3) * 0.03;
    caja(x, x + 0.13, 0.28, h, -0.015, 0.05, 'metal', i % 7 === 3 ? LAM2 : 0xb7bbb6);
  }
  for (let i = 0; i < 9; i++) {
    const x = 0.3 + i * 2.65;
    caja(x, x + 0.08, 0, 2.6, 0.05, 0.14, 'liso', MAD);
  }
  caja(0.1, 21.85, 2.2, 2.28, 0.05, 0.12, 'liso', MAD);

  // posters: three rows, dark lettering sheets alternating with portraits
  const cw = 19.5 / 44, ch = 0.67;
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 44; i++) {
      const a = 1.05 + i * cw, b = a + cw - 0.015;
      const y = 0.4 + j * ch, t = y + ch - 0.015;
      if ((i + j) % 2 === 0) {
        pano('frente', a, b, y, t, -0.025, 'vidrio', 0x17151a);
        aviso('frente', a + 0.02, b - 0.02, y + 0.2, y + 0.5, -0.032, 'TUTTO PASSA', {fondo: 0x19171b, tinta: 0xf0eeee});
      } else {
        pano('frente', a, b, y, t, -0.025, 'liso', 0xa58c92);
        pano('frente', a, b, y, y + 0.27, -0.029, 'liso', 0x3b2430);
        pano('frente', a + 0.1, b - 0.06, y + 0.25, y + 0.38, -0.031, 'liso', 0x2c2028);
        pano('frente', a + 0.16, b - 0.12, y + 0.36, y + 0.55, -0.033, 'liso', 0x6d4c48);
        pano('frente', a + 0.15, b - 0.11, y + 0.52, y + 0.58, -0.035, 'liso', 0x211a1e);
        pano('frente', a + 0.15, b - 0.12, y + 0.45, y + 0.48, -0.036, 'liso', 0x1b1719);
        aviso('frente', a + 0.04, b - 0.04, y + 0.06, y + 0.2, -0.034, 'TUTTO PASSA', {fondo: 0x4a2c3a, tinta: 0xe9dfe2});
      }
    }
  }
  // blue notices at both ends
  for (const x of [0.12, 20.58]) {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const a = x + i * 0.4, y = 0.45 + j * 0.98;
      pano('frente', a, a + 0.38, y, y + 0.94, -0.025, 'liso', 0x5d9fda);
      pano('frente', a + 0.05, a + 0.33, y + 0.58, y + 0.82, -0.03, 'liso', 0xa9cdeb);
      pano('frente', a + 0.05, a + 0.33, y + 0.15, y + 0.2, -0.03, 'liso', 0xd5e6f3);
      pano('frente', a + 0.05, a + 0.28, y + 0.3, y + 0.35, -0.03, 'liso', 0xd5e6f3);
    }
  }
  // scribbled corner sheet
  for (let i = 0; i < 5; i++) {
    const y = 0.6 + i * 0.36;
    cuad([21.42, y, -0.03], [21.84, y + 0.24, -0.03], [21.84, y + 0.29, -0.03], [21.42, y + 0.05, -0.03], 'liso', 0x25272a);
    cuad([21.42, y + 0.27, -0.03], [21.84, y + 0.06, -0.03], [21.84, y + 0.1, -0.03], [21.42, y + 0.32, -0.03], 'liso', 0x25272a);
  }

  // ---------- side-street hoarding ----------
  caja(21.8, 21.94, 0, 0.25, 0, 12.65, 'concreto', 0x9c988b);
  caja(21.84, 21.9, 0.2, 2.62, 0, 12.65, 'metal', LAM);
  for (let i = 0; i < 42; i++) {
    const z = 0.05 + i * 0.3;
    caja(21.86, 21.92, 0.22, 2.64, z, z + 0.13, 'metal', i < 5 ? 0xa8696a : 0xb4bbb8);
  }
  for (let i = 0; i < 5; i++) caja(21.74, 21.85, 0, 2.6, 0.4 + i * 2.9, 0.48 + i * 2.9, 'liso', MAD);
  // mural and lettering seen from the side street
  aviso('der', 7.2, 11.2, 0.6, 2.2, 21.935, 'ESTO', {fondo: 0xb4bbb8, tinta: 0x174f49});
  pano('der', 4.6, 6.8, 0.35, 2.45, 21.93, 'liso', 0xc9c4bd);
  pano('der', 5.0, 5.8, 0.5, 1.9, 21.936, 'liso', 0x8c5a4e);
  pano('der', 5.9, 6.5, 0.9, 2.2, 21.936, 'liso', 0x3a3a40);
  pano('der', 2.6, 4.4, 0.35, 2.45, 21.93, 'liso', 0x26262a);
}
