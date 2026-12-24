export const medidas = { ancho: 7.6, fondo: 22.5, alto: 6.88 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const T = 2.8;            // top of the retaining wall / raised lot
  const H = 6.8;            // top of the white wall
  const X0 = 0.12, X1 = 7.58;
  const WHITE = 0xd3d1ca, DARK = 0x2b2c35, RUST = 0x4b3d3a, CONC = 0x99958f;
  const ZW = 2.6;           // white street wall plane

  // ---------- raised lot and retaining wall ----------
  caja(X0, X1, 0, T, 0.12, 20.3, 'concreto', CONC);
  caja(4.55, X1, 0, T, 20.3, 22.3, 'concreto', CONC);
  caja(X0, X1, T, T + 0.07, 0.12, 0.36, 'concreto', 0x6d655c);

  // ---------- mural ----------
  const mx = px => Math.min(X1 - 0.01, Math.max(X0 + 0.01, 3.8 + (px - 270) / 75));
  const my = py => Math.min(T - 0.01, Math.max(0.02, (930 - py) / 98));
  const q = (a, layer, color) => {
    const z = 0.12 - 0.008 * layer;
    const p = i => [mx(a[i]), my(a[i + 1]), z];
    cuad(p(0), p(2), p(4), p(6), 'liso', color);
  };
  const disco = (cx, cy, rx, ry, layer, color) => {
    const n = 16, z = 0.12 - 0.008 * layer;
    const p = i => [mx(cx + rx * Math.cos(i * 2 * Math.PI / n)), my(cy + ry * Math.sin(i * 2 * Math.PI / n)), z];
    for (let i = 0; i < n; i += 2) cuad([mx(cx), my(cy), z], p(i), p(i + 1), p(i + 2), 'liso', color);
  };
  // backgrounds
  q([0, 660, 270, 660, 270, 928, 0, 928], 1, 0xa3a3a4);
  q([270, 660, 545, 660, 545, 928, 270, 928], 1, 0x8f98ab);
  // feathers on the left
  q([30, 712, 120, 664, 150, 672, 48, 732], 2, 0x3d5688);
  q([70, 725, 190, 664, 222, 690, 95, 765], 2, 0x7f9c94);
  q([95, 760, 215, 692, 218, 722, 110, 790], 3, 0x9fae93);
  q([20, 835, 135, 705, 160, 712, 45, 850], 3, 0xb9a68c);
  q([60, 850, 170, 730, 186, 745, 90, 860], 4, 0x86a7a4);
  for (let i = 0; i < 8; i++) {
    const x = 150 + i * 13;
    q([x, 850 - i * 5, x + 42, 712 + i * 3, x + 49, 717 + i * 3, x + 9, 852 - i * 5], 5, i % 2 ? 0xc3c5c9 : 0x74777f);
  }
  // geometric shards
  q([0, 775, 50, 748, 108, 790, 85, 812], 5, 0xc9c5c6);
  q([5, 780, 48, 755, 70, 772, 45, 792], 6, 0x7b2a5b);
  q([50, 790, 75, 776, 102, 795, 84, 808], 6, 0x8d3a68);
  q([0, 800, 40, 795, 105, 880, 60, 850], 6, 0xb49a90);
  q([40, 850, 110, 795, 160, 850, 100, 905], 6, 0x8c909b);
  q([100, 850, 178, 838, 178, 880, 130, 925], 7, 0xc7c9cd);
  q([118, 905, 176, 840, 186, 922, 135, 926], 8, 0x6b2350);
  q([176, 875, 243, 845, 236, 902, 184, 924], 8, 0x792a5c);
  q([244, 860, 260, 852, 250, 905, 236, 912], 9, 0x86b13c);
  q([0, 872, 45, 862, 80, 925, 0, 925], 6, 0x858994);

  // face: skin, blue forehead planes, headband
  q([272, 745, 330, 678, 520, 668, 540, 820], 2, 0xa9adb9);
  q([272, 745, 540, 740, 540, 822, 272, 822], 3, 0xa6abb8);
  q([325, 690, 420, 664, 470, 690, 420, 730], 4, 0x5877b4);
  q([430, 730, 480, 675, 540, 690, 530, 712], 4, 0x4162ad);
  q([395, 700, 425, 725, 440, 810, 385, 810], 4, 0xbfc2ca);
  // beaded arc
  const arco = [[268, 800], [268, 760], [282, 725], [305, 697], [338, 677], [380, 665], [425, 660], [475, 662], [540, 672]];
  for (let i = 0; i < arco.length - 1; i++) {
    const a = arco[i], b = arco[i + 1];
    q([a[0] - 5, a[1] - 5, b[0] - 5, b[1] - 5, b[0] + 8, b[1] + 13, a[0] + 8, a[1] + 13], 5, 0x3a3e4c);
    for (let k = 0; k < 4; k++) {
      const t = (k + 0.5) / 4, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t + 3;
      q([x - 3, y - 4, x + 3, y - 4, x + 3, y + 4, x - 3, y + 4], 6, 0xd8d8d6);
    }
  }
  // eyes
  const ojo = (cx, cy, s) => {
    q([cx - 56 * s, cy + 12, cx - 25 * s, cy - 32, cx + 28 * s, cy - 26, cx + 58 * s, cy + 24], 5, 0x232735);
    q([cx - 52 * s, cy + 10, cx + 50 * s, cy + 18, cx + 20 * s, cy + 46, cx - 28 * s, cy + 42], 5, 0x2746a0);
    q([cx - 38 * s, cy + 4, cx - 5 * s, cy - 15, cx + 40 * s, cy + 12, cx, cy + 18], 6, 0xd5d8de);
    disco(cx, cy, 15, 15, 7, 0x59616f);
    disco(cx, cy, 7, 8, 8, 0x0f1117);
    q([cx - 5, cy - 8, cx - 1, cy - 8, cx - 1, cy - 4, cx - 5, cy - 4], 9, 0xf2f2f2);
  };
  ojo(328, 750, 1);
  ojo(503, 752, -0.75);
  disco(417, 738, 8, 9, 7, 0xc4c8cf);
  disco(403, 751, 4, 4, 7, 0x22242a);

  // lower right planes and lettering
  q([262, 820, 330, 797, 420, 812, 415, 862], 6, 0xb9bcc4);
  q([245, 880, 300, 815, 330, 870, 300, 912], 6, 0x9297a4);
  q([318, 838, 418, 838, 412, 856, 326, 856], 7, 0x565c6c);
  q([330, 856, 350, 856, 345, 905, 322, 905], 7, 0x6a7080);
  q([385, 856, 408, 856, 402, 905, 380, 905], 7, 0x6a7080);
  q([415, 815, 470, 808, 470, 915, 415, 915], 6, 0x7f8798);
  q([472, 785, 540, 792, 540, 915, 472, 915], 6, 0xb4b7bf);
  q([440, 868, 466, 862, 466, 905, 440, 908], 8, 0x4f76b8);
  q([482, 838, 504, 836, 502, 905, 480, 908], 8, 0xb98250);
  q([510, 850, 534, 850, 534, 868, 510, 868], 8, 0x4a4f86);
  q([510, 876, 534, 876, 534, 900, 510, 900], 8, 0xc7a463);
  q([190, 912, 320, 914, 320, 929, 170, 929], 9, 0x3f5e9c);
  q([320, 908, 545, 914, 545, 929, 320, 929], 9, 0x6f7f9c);

  // medallion
  disco(263, 705, 31, 43, 7, 0xc9cacb);
  disco(263, 705, 27, 38, 8, 0x3b3e48);
  disco(263, 705, 22, 31, 9, 0xb7b9be);
  disco(263, 705, 18, 26, 10, 0x25283a);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, x = 263 + 11 * Math.cos(a), y = 705 + 16 * Math.sin(a);
    q([x - 3, y - 4, x + 3, y - 4, x + 3, y + 4, x - 3, y + 4], 11, 0x7c83a0);
  }
  disco(263, 705, 5, 7, 12, 0xd0d1d4);
  // worn plaster along the top edge
  for (let i = 0; i < 9; i++) {
    const x = 5 + i * 60;
    q([x, 655, x + 45, 655, x + 34, 664 + (i * 5) % 7, x + 8, 662 + (i * 3) % 8], 13, 0x625850);
  }

  // ---------- grass strip, access path, rusty railing ----------
  techo(X0, 0.75, 0.36, ZW, T + 0.03, 'liso', 0x5d7438);
  techo(0.75, 4.1, 0.36, ZW, T + 0.03, 'concreto', 0xa29d96);
  techo(4.1, X1, 0.36, ZW, T + 0.03, 'liso', 0x5d7438);
  caja(4.15, X1, T, T + 0.14, 1.7, ZW, 'liso', 0x587035);
  for (let i = 0; i < 11; i++) {
    const x = 4.2 + i * 0.3;
    caja(x, x + 0.18, T, T + 0.2 + (i % 3) * 0.04, 2.38, ZW, 'liso', i % 2 ? 0x6b8340 : 0x4d6530);
  }
  for (const x of [0.16, 2.55, 5.0, 7.46]) caja(x, x + 0.08, T, T + 1.1, 0.2, 0.28, 'metal', RUST);
  caja(X0, X1, T + 1.05, T + 1.13, 0.2, 0.28, 'metal', RUST);
  caja(X0, X1, T + 0.5, T + 0.56, 0.21, 0.27, 'metal', RUST);

  // ---------- white street wall with gate opening ----------
  const G0 = 0.38, G1 = 4.15, GT = 6.4;
  caja(X0, G0, T, H, ZW, 2.9, 'liso', WHITE);
  caja(G1, X1, T, H, ZW, 2.9, 'liso', WHITE);
  caja(G0, G1, GT, H, ZW, 2.9, 'liso', WHITE);
  caja(X0, X1, H, H + 0.07, ZW - 0.03, 2.93, 'concreto', 0xb5b2aa);
  pano('frente', G1, X1, T + 0.14, T + 0.34, ZW - 0.01, 'liso', 0xaaa79d);
  // rain stains
  for (let i = 0; i < 6; i++) {
    const x = 4.4 + i * 0.52;
    pano('frente', x, x + 0.05, H - 0.35 - (i % 3) * 0.16, H, ZW - 0.008, 'liso', 0xc3c0b8);
  }

  // slatted gate
  for (const x of [G0, 1.5, 2.82, G1 - 0.1]) caja(x, x + 0.1, T, 6.18, 2.71, 2.8, 'metal', DARK);
  const ns = 15, paso = (6.18 - T - 0.08) / ns;
  for (let i = 0; i < ns; i++) {
    const y = T + 0.08 + i * paso;
    caja(G0, G1, y, y + paso * 0.62, 2.67, 2.72, 'metal', DARK);
  }
  caja(G0, G1, 6.12, 6.2, 2.66, 2.8, 'metal', DARK);
  caja(2.7, 2.78, 4.2, 4.5, 2.62, 2.68, 'metal', 0x15161a);

  // utility-meter cabinet
  caja(4.55, 5.42, 3.22, 4.72, ZW - 0.06, ZW, 'metal', 0x85898b);
  caja(4.62, 4.96, 3.3, 4.64, ZW - 0.08, ZW - 0.06, 'metal', 0x969a9b);
  caja(5.0, 5.35, 3.3, 4.64, ZW - 0.08, ZW - 0.06, 'metal', 0x969a9b);
  for (let i = 0; i < 3; i++) {
    const y = 3.4 + i * 0.41;
    ventana('frente', 5.04, 5.31, y, y + 0.32, ZW - 0.08, {vidrio: 0x5d6970, marco: 0x74787a, grosor: 0.03, saliente: 0.02});
  }
  caja(4.66, 4.7, 3.85, 4.0, ZW - 0.1, ZW - 0.08, 'metal', 0x2a2b2d);

  // louvred vent
  caja(6.3, 7.22, 3.24, 4.2, ZW - 0.05, ZW, 'metal', 0xb3b2ac);
  for (let k = 0; k < 2; k++) {
    const x = 6.37 + k * 0.41;
    pano('frente', x, x + 0.37, 3.31, 4.13, ZW - 0.055, 'metal', 0x55564f);
    for (let i = 0; i < 9; i++) caja(x, x + 0.37, 3.33 + i * 0.09, 3.375 + i * 0.09, ZW - 0.075, ZW - 0.05, 'metal', 0xa09f98);
  }

  // ---------- patio ----------
  techo(X0, X1, 2.9, 8, T + 0.02, 'liso', 0x6b8440);
  techo(1.0, 3.6, 2.9, 8, T + 0.035, 'concreto', 0xa8a39a);
  caja(X0, 0.32, T, 6.0, 2.9, 8, 'concreto', 0xb9b6ae);
  caja(X1 - 0.2, X1, T, 6.0, 2.9, 8, 'concreto', 0xb9b6ae);

  // ---------- low house hidden behind the wall ----------
  const R = 6.15, BR = 0xa66b50;
  caja(X0, X1, T, R, 8, 20.3, 'ladrillo', BR);
  caja(4.55, X1, T, R, 20.3, 22.3, 'ladrillo', BR);
  techo(X0, X1, 8, 20.3, R + 0.02, 'concreto', 0x8d8a84);
  techo(4.55, X1, 20.3, 22.3, R + 0.02, 'concreto', 0x8d8a84);
  // parapets
  const P = R + 0.3, PC = 0xb8b4ab;
  caja(X0, X1, R, P, 8, 8.18, 'concreto', PC);
  caja(X0, X0 + 0.18, R, P, 8.18, 20.3, 'concreto', PC);
  caja(X1 - 0.18, X1, R, P, 8.18, 22.3, 'concreto', PC);
  caja(X0 + 0.18, 4.73, R, P, 20.12, 20.3, 'concreto', PC);
  caja(4.55, 4.73, R, P, 20.3, 22.3, 'concreto', PC);
  caja(4.73, X1 - 0.18, R, P, 22.12, 22.3, 'concreto', PC);
  // skylight on the roof
  caja(3.0, 4.6, R, R + 0.25, 13, 14.6, 'metal', 0x8b8f92);
  techo(3.1, 4.5, 13.1, 14.5, R + 0.27, 'vidrio', 0x7d98a6);
  // porch
  caja(0.32, X1 - 0.2, 5.75, 5.9, 7.1, 8, 'liso', WHITE);
  // house front: door and windows facing the patio
  ventana('frente', 0.6, 1.7, T + 0.7, 5.4, 8, {vidrio: 0x5f7886, marco: 0xe0ddd5, nx: 2, ny: 2});
  caja(2.0, 3.0, T, 5.1, 7.95, 8, 'liso', 0x5a3a2a);
  caja(2.82, 2.88, 3.85, 3.97, 7.91, 7.95, 'metal', 0xb9b39f);
  ventana('frente', 3.3, 5.1, T + 0.7, 5.4, 8, {vidrio: 0x5f7886, marco: 0xe0ddd5, nx: 3, ny: 2});
  ventana('frente', 5.4, 7.2, T + 0.7, 5.4, 8, {vidrio: 0x5f7886, marco: 0xe0ddd5, nx: 3, ny: 2});
  // rear windows; side party walls stay blank
  ventana('fondo', 0.8, 2.1, T + 0.9, 5.3, 20.3, {vidrio: 0x5f7886, marco: 0xe0ddd5, nx: 2});
  ventana('fondo', 2.7, 4.0, T + 0.9, 5.3, 20.3, {vidrio: 0x5f7886, marco: 0xe0ddd5, nx: 2});
  ventana('fondo', 5.2, 6.9, T + 0.9, 5.3, 22.3, {vidrio: 0x5f7886, marco: 0xe0ddd5, nx: 3});
}
