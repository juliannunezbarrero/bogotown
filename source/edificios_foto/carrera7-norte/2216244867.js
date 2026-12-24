export const medidas = { ancho: 7, fondo: 8, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7, D = 8;
  const MURO = 3.5, BASE = 3.75, LAD = 4.75, REJA = 6.9, PISO = 4.0;

  // ---------- Retaining wall and raised terrace ----------
  caja(0, W, 0, MURO, 0, D, 'liso', 0x34383f);
  caja(0, W, MURO, BASE, 0, D, 'concreto', 0x77736a);
  caja(0, W, MURO + 0.04, BASE - 0.03, -0.07, 0, 'concreto', 0x6b675e);
  caja(0, W, BASE, PISO, 0.2, D, 'concreto', 0x7b7a70);
  pano('izq', 0, D, 0, MURO, -0.0, 'concreto', 0x66655f);
  pano('der', 0, D, 0, MURO, W, 'concreto', 0x66655f);
  pano('fondo', 0, W, 0, MURO, D, 'concreto', 0x66655f);

  // ---------- Brick parapet with concrete piers ----------
  caja(0, W, BASE, LAD, 0, 0.2, 'ladrillo', 0x9a5540);
  caja(0, W, LAD - 0.05, LAD + 0.02, -0.02, 0.22, 'ladrillo', 0x7d4435);
  const pilares = [1.5, 6.0];
  for (const x of pilares) {
    caja(x - 0.17, x + 0.17, MURO, LAD + 0.05, -0.05, 0.25, 'concreto', 0x918c80);
  }

  // ---------- Chain-link fence ----------
  const gris = 0x8b938f, zf = 0.1;
  const tubo = (x) => caja(x - 0.03, x + 0.03, LAD - 0.05, REJA, zf - 0.03, zf + 0.03, 'metal', gris);
  tubo(0.04);
  tubo(W - 0.04);
  for (const x of pilares) { tubo(x - 0.1); tubo(x + 0.1); }
  tubo(3.75);
  caja(0, W, REJA - 0.05, REJA, zf - 0.025, zf + 0.025, 'metal', gris);
  caja(0, W, LAD + 0.07, LAD + 0.11, zf - 0.02, zf + 0.02, 'metal', gris);
  const y0 = LAD + 0.08, y1 = REJA - 0.03, h = y1 - y0, t = 0.011;
  for (let c = -h + 0.1; c < W - 0.05; c += 0.17) {
    const a = Math.max(0.02, c), b = Math.min(W - 0.02, c + h);
    if (b - a < 0.05) continue;
    const ya = y0 + (a - c), yb = y0 + (b - c);
    cuad([a, ya - t, zf], [b, yb - t, zf], [b, yb + t, zf], [a, ya + t, zf], 'metal', 0x7d8583);
    const yc = y1 - (a - c), yd = y1 - (b - c);
    cuad([a, yc - t, zf + 0.01], [b, yd - t, zf + 0.01], [b, yd + t, zf + 0.01], [a, yc + t, zf + 0.01], 'metal', 0x7d8583);
  }

  // ---------- Blue curved canopy pavilion behind the fence ----------
  const cx0 = 0.03, cx1 = 4.5;
  const perfil = [[2.4, 6.9], [3.4, 6.82], [4.4, 6.62], [5.4, 6.32], [6.4, 5.95], [7.2, 5.6]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    cuad([cx0, ya, za], [cx1, ya, za], [cx1, yb, zb], [cx0, yb, zb], i % 2 ? 'liso' : 'vidrio', i % 2 ? 0x24509a : 0x2c5cab);
    for (const x of [0.06, 1.5, 3.0, 4.44]) {
      cuad([x - 0.03, ya - 0.03, za], [x + 0.03, ya - 0.03, za], [x + 0.03, yb - 0.03, zb], [x - 0.03, yb - 0.03, zb], 'metal', 0x4c5560);
    }
  }
  caja(cx0, cx1, 6.8, 6.95, 2.34, 2.44, 'metal', 0xc3c5c2);
  for (const x of [0.12, 2.2, 4.3]) {
    caja(x - 0.05, x + 0.05, PISO, 6.85, 2.42, 2.52, 'metal', 0x59615f);
  }
  caja(0.05, 4.45, PISO, 5.6, 6.9, 7.2, 'liso', 0x4b4e50);
  rejilla(0.15, 4.35, 4.45, 5.5, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 6.9, {vidrio: 0x34434f, marco: 0x8d9492, nx: 3, ny: 1});
  }, {margenX: 0.1, margenY: 0.02});

  // ---------- Blue house at the right, with rising roof ----------
  const hx = 5.3, hz = 4.6, azul = 0x2c57a5;
  caja(hx, W, PISO, 6.3, hz, D, 'liso', azul);
  for (const z of [hz, D]) {
    cuad([hx, 6.3, z], [W, 6.3, z], [W, 7.32, z], [hx, 6.42, z], 'liso', azul);
  }
  cuad([W, 6.3, hz], [W, 6.3, D], [W, 7.32, D], [W, 7.32, hz], 'liso', azul);
  cuad([hx, 6.3, hz], [hx, 6.3, D], [hx, 6.42, D], [hx, 6.42, hz], 'liso', azul);
  cuad([hx, 6.42, hz], [W, 7.32, hz], [W, 7.32, D], [hx, 6.42, D], 'metal', 0x858a8b);
  cuad([hx, 6.42, hz - 0.03], [W, 7.32, hz - 0.03], [W, 7.4, hz - 0.03], [hx, 6.5, hz - 0.03], 'liso', 0x5c7fb8);
  cuad([hx, 6.5, hz - 0.03], [W, 7.4, hz - 0.03], [W, 7.32, hz + 0.05], [hx, 6.42, hz + 0.05], 'metal', 0x858a8b);
  ventana('frente', 5.45, 6.2, 4.9, 6.0, hz, {vidrio: 0x34434f, marco: 0x27394f, nx: 2, ny: 2});
  ventana('frente', 6.35, 6.88, 4.9, 6.0, hz, {vidrio: 0x34434f, marco: 0x27394f, nx: 1, ny: 2});
  caja(hx, 6.6, 6.12, 6.22, hz - 0.45, hz, 'concreto', 0xb0b2ae);
  ventana('izq', 5.3, 6.5, 4.9, 5.9, hx, {vidrio: 0x34434f, marco: 0x27394f, nx: 2});
  // Black and white barrier on the terrace
  for (let i = 0; i < 4; i++) {
    const a = 4.7 + i * 0.57;
    caja(a, a + 0.57, PISO, 5.0, 1.6, 1.72, 'liso', i % 2 ? 0xd8d8d2 : 0x25272a);
  }

  // ---------- Mural ----------
  const poli = (pts, capa, color) => {
    const z = -0.01 * capa;
    const q = pts.map(p => [p[0], p[1], z]);
    for (let i = 1; i < q.length - 2; i += 2) cuad(q[0], q[i], q[i + 1], q[i + 2], 'liso', color);
  };
  const Y = py => (820 - py) / 54;
  const A = px => 1.9 + (px - 190) * 0.0208;
  const B = px => 4.42 + (px - 305) * 0.0137;
  const forma = (M, pts, capa, color) => poli(pts.map(p => [M(p[0]), Y(p[1])]), capa, color);
  const oval = (M, cx, cy, rx, ry, capa, color, n = 12, giro = 0) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const g = i * 2 * Math.PI / n, u = rx * Math.cos(g), v = ry * Math.sin(g);
      pts.push([cx + u * Math.cos(giro) - v * Math.sin(giro), cy + u * Math.sin(giro) + v * Math.cos(giro)]);
    }
    forma(M, pts, capa, color);
  };

  // Pale haze around both figures
  oval(A, 192, 730, 91, 84, 1, 0x424a50, 20);
  oval(B, 402, 725, 82, 88, 1, 0x4a5056, 20);

  // Left figure: screaming face with a cap
  oval(A, 189, 735, 82, 80, 2, 0x354740, 24);
  oval(A, 190, 728, 68, 72, 3, 0x435950, 20);
  oval(A, 135, 735, 20, 34, 4, 0x506a5e, 12);
  oval(A, 243, 738, 18, 34, 4, 0x4d665a, 12);
  oval(A, 190, 795, 36, 14, 4, 0x546d61, 12);
  // eyes and brows
  for (const [ex, s] of [[153, 1], [222, -1]]) {
    oval(A, ex, 692, 20, 12, 5, 0x1c2726, 12);
    oval(A, ex, 693, 13, 6.5, 6, 0xb9c2b6, 10);
    oval(A, ex + 2 * s, 693, 5, 5.5, 7, 0x1a1f1f, 8);
    forma(A, [[ex - 21, 680 - 6 * s], [ex + 21, 680 + 6 * s], [ex + 20, 673 + 6 * s], [ex - 20, 673 - 6 * s]], 6, 0x6b8374);
  }
  // nose
  oval(A, 185, 700, 11, 21, 5, 0x5f796b, 10);
  oval(A, 185, 715, 20, 8, 6, 0x546c60, 10);
  oval(A, 177, 717, 5, 3, 7, 0x141a1a, 8);
  oval(A, 194, 717, 5, 3, 7, 0x141a1a, 8);
  // mouth
  forma(A, [[153, 772], [164, 738], [180, 724], [204, 725], [222, 745], [228, 774], [208, 781], [170, 781]], 5, 0x657a70);
  forma(A, [[160, 768], [169, 741], [182, 731], [202, 732], [216, 747], [222, 770], [206, 775], [173, 775]], 6, 0x15100f);
  oval(A, 191, 758, 18, 8, 7, 0x5b2f30, 10);
  for (let i = 0; i < 6; i++) {
    const x = 171 + i * 7;
    const dy = Math.abs(i - 2.5) * 1.6;
    forma(A, [[x, 736 + dy], [x + 6, 736 + dy], [x + 5.5, 745 + dy], [x + 0.5, 745 + dy]], 8, 0xc9c0a8);
    forma(A, [[x - 1, 763], [x + 5, 763], [x + 5, 772], [x - 1, 772]], 8, 0xb9ae96);
  }
  // hands holding the head
  for (let i = 0; i < 4; i++) {
    oval(A, 112 + i * 8, 785 + i * 5, 4.5, 25 - i * 3, 5, i % 2 ? 0x5a7065 : 0x49605a, 10, -0.2);
    oval(A, 251 + i * 5, 704 + i * 15, 17 - i, 5.5, 5, i % 2 ? 0x5c7165 : 0x465b54, 10, 0.55);
  }
  oval(A, 120, 703, 14, 6, 5, 0x5c7165, 10, -0.6);
  oval(A, 124, 716, 11, 5, 5, 0x49605a, 10, -0.5);
  oval(A, 250, 645, 9, 8, 5, 0x40524c, 10);
  oval(A, 254, 659, 8, 7, 5, 0x53665d, 10);
  // cap
  forma(A, [[101, 647], [118, 640], [150, 637], [158, 664], [130, 662], [110, 656]], 7, 0x57303a);
  forma(A, [[132, 660], [140, 643], [158, 634], [185, 632], [204, 640], [208, 666], [180, 667], [150, 665]], 8, 0xc58a42);
  forma(A, [[184, 632], [208, 633], [228, 642], [240, 656], [238, 665], [205, 667]], 9, 0x5f7a45);
  forma(A, [[205, 655], [242, 654], [243, 664], [206, 667]], 10, 0x23282c);
  aviso('frente', A(145), A(187), Y(662), Y(647), -0.105, 'LEOSU', {fondo: 0xc58a42, tinta: 0xf0eadb});

  // Right figure: grinning horned demon
  oval(B, 455, 765, 34, 48, 2, 0x25292e, 16);
  oval(B, 405, 710, 66, 80, 3, 0x3f4b40, 22);
  oval(B, 400, 708, 53, 69, 4, 0x596650, 20);
  oval(B, 393, 662, 35, 18, 5, 0x707b5d, 12);
  oval(B, 402, 638, 48, 11, 5, 0x20262a, 12);
  oval(B, 333, 710, 9, 16, 4, 0x56634f, 10, -0.35);
  oval(B, 477, 706, 11, 26, 5, 0x5d6954, 10, 0.4);
  oval(B, 476, 709, 5, 16, 6, 0x2c342f, 8, 0.4);
  // curled horn
  oval(B, 438, 650, 20, 23, 6, 0x4b4d57, 12);
  oval(B, 459, 641, 23, 13, 6, 0x5b5d66, 12, 0.35);
  oval(B, 476, 660, 9, 23, 6, 0x484a54, 10, -0.2);
  oval(B, 452, 661, 13, 11, 7, 0x24282d, 10);
  for (let i = 0; i < 4; i++) oval(B, 429 + i * 12, 642 - i * 2, 1.7, 11, 8, 0x30333b, 8, 0.2);
  // eyes, nose
  for (const [ex, s] of [[368, 1], [421, -1]]) {
    oval(B, ex, 710, 21, 11, 6, 0x252e29, 10, 0.16 * s);
    oval(B, ex, 712, 14, 4, 7, 0xaeb8a7, 10, 0.16 * s);
    forma(B, [[ex - 22, 699 - 7 * s], [ex + 22, 699 + 7 * s], [ex + 21, 691 + 7 * s], [ex - 21, 691 - 7 * s]], 7, 0x7b866a);
  }
  oval(B, 391, 727, 17, 13, 6, 0x778064, 10);
  oval(B, 384, 733, 4, 3, 7, 0x1d2421, 8);
  oval(B, 400, 733, 4, 3, 7, 0x1d2421, 8);
  // toothy grin
  forma(B, [[363, 748], [380, 753], [408, 752], [430, 743], [422, 765], [405, 773], [382, 771], [369, 762]], 6, 0x171817);
  for (let i = 0; i < 7; i++) {
    const x = 372 + i * 7;
    forma(B, [[x, 755], [x + 6, 755], [x + 5, 761], [x + 1, 761]], 7, 0xd0cbb5);
    forma(B, [[x + 1, 763], [x + 5, 763], [x + 5, 768], [x + 1, 768]], 7, 0xbdb79f);
  }
  // goatee
  forma(B, [[380, 782], [414, 782], [407, 798], [398, 809]], 6, 0x202629);
  // clawed hands
  for (let i = 0; i < 4; i++) {
    oval(B, 316 + i * 14, 782 + (i % 2) * 6, 7, 28, 5, i % 2 ? 0x555166 : 0x3d4247, 10, 0.15);
    oval(B, 424 + i * 14, 789 + (i % 2) * 5, 7, 24, 5, i % 2 ? 0x59614f : 0x424a42, 10, -0.15);
    oval(B, 314 + i * 14, 761 + (i % 2) * 6, 3, 6, 6, 0x8b8791, 8);
    oval(B, 426 + i * 14, 770 + (i % 2) * 5, 3, 6, 6, 0x8c927e, 8);
  }
  oval(B, 343, 803, 27, 14, 6, 0x4a4857, 12);
  oval(B, 447, 806, 27, 12, 6, 0x4d5548, 12);

  // Small wall drain and weathered base
  oval(A, 302, 746, 3, 3, 3, 0x111315, 8);
  caja(0, W, 0, 0.07, -0.03, 0, 'concreto', 0x55534e);
}
