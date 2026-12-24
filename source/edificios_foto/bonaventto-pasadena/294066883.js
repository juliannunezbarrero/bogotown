export const medidas = { ancho: 13.2, fondo: 22.4, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3dc, BLANCO2 = 0xd8d5cd, MORADO = 0x35286f, VERDE = 0x1f5a4a;
  const LADR = 0x7d4a3b, PIEDRA = 0x6b5d4c, TURQ = 0x2ba3a5, VID = 0x35474d;
  const TM = [0x5b3f8c, 0x674a9a, 0x513780, 0x705299];
  const TB = [0x9a6a50, 0x8a5c46, 0xa8785c, 0x7d5644];
  const W = 12.8, G = 0.35;

  // Barrel tiles: O = eave origin, U = along the eave, V = up the slope
  function tejas(O, U, V, cols, seg, filas, alto, colores, tapa){
    const pt = (u, v, h) => [O[0] + U[0]*u + V[0]*v, O[1] + U[1]*u + V[1]*v + h, O[2] + U[2]*u + V[2]*v];
    for (let i = 0; i < cols; i++){
      for (let s = 0; s < seg; s++){
        const f0 = s/seg, f1 = (s + 1)/seg;
        const u0 = (i + f0)/cols, u1 = (i + f1)/cols;
        const h0 = alto*Math.sin(Math.PI*f0), h1 = alto*Math.sin(Math.PI*f1);
        for (let j = 0; j < filas; j++){
          const c = colores[(i*7 + j*3 + (i % 3)) % colores.length];
          const l = filas > 1 ? 0.035 : 0.01;
          cuad(pt(u0, j/filas, h0 + l), pt(u1, j/filas, h1 + l), pt(u1, (j + 1)/filas, h1 + 0.005), pt(u0, (j + 1)/filas, h0 + 0.005), 'liso', c);
        }
        if (tapa) cuad(pt(u0, 0, -0.03), pt(u1, 0, -0.03), pt(u1, 0, h1 + 0.035), pt(u0, 0, h0 + 0.035), 'liso', colores[(i + 2) % colores.length]);
      }
    }
  }

  // ---------- Patio floor and side walls ----------
  caja(0, 6.4, 0, 0.06, G, 8, 'concreto', 0x9a8f84);
  caja(6.4, W, 0, 0.07, G, 4.5, 'liso', 0x5f7d3a);
  caja(0, 0.2, 0, 2.6, G, 8, 'liso', BLANCO2);
  caja(W - 0.2, W, 0, 2.6, G, 4.5, 'liso', BLANCO2);

  // ---------- Street wall ----------
  const pilares = [[0, 0.6], [2.9, 3.6], [5.2, 6.2], [8.7, 9.5], [12.1, W]];
  for (const [a, b] of pilares){
    caja(a, b, 0, 2.7, 0, G, 'liso', BLANCO);
    caja(a, b, 1.6, 1.74, -0.07, 0, 'liso', BLANCO);
    caja(a, b, 1.54, 1.6, -0.035, 0, 'liso', BLANCO2);
  }
  caja(W, W + 0.06, 1.6, 1.74, -0.07, G, 'liso', BLANCO);

  // Lintels over the two gates
  caja(0.6, 2.9, 2.4, 2.7, 0, G, 'liso', BLANCO);
  caja(3.6, 5.2, 2.42, 2.7, 0, G, 'liso', BLANCO);
  caja(3.4, 5.4, 2.3, 2.46, -0.08, G, 'liso', 0x2a2038);

  // Wide arches with rounded shoulders
  const YS = 1.68, YT = 2.4, EX = 0.75;
  function arco(a, b){
    const c = (a + b)/2, hw = (b - a)/2, h = YT - YS, N = 16;
    caja(a, b, 0, 0.68, 0, G, 'liso', BLANCO);
    caja(a, b, 0.68, 0.76, -0.05, G, 'ladrillo', LADR);
    caja(a, b, 2.46, 2.7, 0, G, 'liso', BLANCO);
    const p = [];
    for (let i = 0; i <= N; i++){
      const t = Math.PI*(1 - i/N), co = Math.cos(t), si = Math.max(0, Math.sin(t));
      p.push([c + hw*Math.sign(co)*Math.pow(Math.abs(co), EX), YS + h*Math.pow(si, EX)]);
    }
    for (let i = 0; i < N; i++){
      const [x0, y0] = p[i], [x1, y1] = p[i + 1];
      cuad([x0, y0, 0], [x1, y1, 0], [x1, 2.46, 0], [x0, 2.46, 0], 'liso', BLANCO);
      cuad([x0, y0, G], [x1, y1, G], [x1, 2.46, G], [x0, 2.46, G], 'liso', BLANCO);
      cuad([x0, y0, 0], [x1, y1, 0], [x1, y1, G], [x0, y0, G], 'liso', BLANCO2);
    }
    // Wrought-iron grille
    const e = 2/EX, n = Math.round((b - a)/0.165);
    for (let i = 1; i < n; i++){
      const x = a + (b - a)*i/n, u = Math.abs(x - c)/hw;
      const lim = YS + h*Math.pow(Math.max(0, 1 - Math.pow(u, e)), 1/e) - 0.03;
      const top = Math.min(i % 2 ? 2.06 : 1.96, lim);
      caja(x - 0.013, x + 0.013, 0.76, top, 0.1, 0.126, 'metal', MORADO);
      caja(x - 0.028, x + 0.028, top - 0.13, top - 0.07, 0.09, 0.136, 'metal', MORADO);
    }
    for (const y of [0.88, 1.3, 1.66]) caja(a, b, y, y + 0.035, 0.095, 0.131, 'metal', MORADO);
  }
  arco(6.2, 8.7);
  arco(9.5, 12.1);

  // Gates
  function reja(a, b, y0, y1, hojas){
    const n = Math.round((b - a)/0.15);
    for (let i = 1; i < n; i++){
      const x = a + (b - a)*i/n;
      caja(x - 0.013, x + 0.013, y0, y1 - (i % 2 ? 0 : 0.08), 0.12, 0.146, 'metal', MORADO);
    }
    for (const y of [y0 + 0.06, y0 + 0.75, y0 + 1.15, y1 - 0.25]) caja(a, b, y, y + 0.045, 0.11, 0.155, 'metal', MORADO);
    for (let k = 0; k <= hojas; k++){
      const x = a + 0.03 + (b - a - 0.06)*k/hojas;
      caja(x - 0.03, x + 0.03, y0, y1, 0.1, 0.165, 'metal', MORADO);
    }
  }
  caja(3.6, 5.2, 0, 0.16, -0.12, G, 'ladrillo', LADR);
  reja(3.6, 5.2, 0.16, 2.12, 2);
  caja(0.6, 2.9, 0, 0.07, 0, G, 'concreto', 0x8d857b);
  reja(0.6, 2.9, 0.07, 1.95, 2);
  caja(0.6, 2.9, 1.95, 2.4, 0.13, 0.17, 'liso', 0xe8e8ec);
  aviso('frente', 0.65, 2.85, 1.98, 2.37, 0.12, 'EGATRI', {fondo: 0xe8e8ec, tinta: 0x35286f});

  // Purple plaque with QR code
  caja(5.48, 5.94, 1.8, 2.36, -0.03, 0, 'liso', 0x35296b);
  pano('frente', 5.6, 5.82, 1.88, 2.1, -0.036, 'liso', 0xe9e9ee);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++){
    if ((i*3 + j*5 + i*j) % 3 !== 1) continue;
    pano('frente', 5.615 + i*0.039, 5.647 + i*0.039, 1.895 + j*0.039, 1.927 + j*0.039, -0.041, 'liso', 0x35296b);
  }
  pano('frente', 5.56, 5.86, 2.2, 2.25, -0.036, 'liso', 0xe9e9ee);

  // Moulding beneath the eaves
  caja(0, W, 2.5, 2.57, -0.05, 0, 'liso', BLANCO);
  caja(0, W, 2.62, 2.7, -0.09, 0, 'liso', BLANCO2);

  // Decorative stones at the base
  function piedra(x, w, h, punta){
    caja(x - w/2, x + w/2, 0, h, -0.05, 0, 'concreto', PIEDRA);
    if (punta) cuad([x - w/2, h, -0.05], [x + w/2, h, -0.05], [x + w*0.12, h + punta, -0.02], [x - w*0.1, h + punta*0.9, -0.02], 'concreto', 0x75664f);
  }
  piedra(0.3, 0.36, 0.35, 0.22);
  piedra(3.25, 0.36, 0.38, 0.26);
  piedra(5.7, 0.62, 0.38, 0.4);
  piedra(9.1, 0.6, 0.45, 0.42);
  piedra(12.42, 0.46, 0.35, 0.28);
  caja(7.3, 7.65, 0.2, 0.52, -0.05, 0, 'concreto', PIEDRA);
  caja(10.7, 11.05, 0.2, 0.54, -0.05, 0, 'concreto', PIEDRA);

  // Purple tiled coping
  const RX = 13.0;
  inclinado(0, RX, 2.74, -0.45, 3.2, 0.32, 'liso', TM[2]);
  inclinado(0, RX, 2.78, 0.95, 3.2, 0.32, 'liso', TM[2]);
  cuad([0, 2.72, -0.44], [RX, 2.72, -0.44], [RX, 2.7, 0], [0, 2.7, 0], 'liso', 0x3b2b58);
  cuad([0, 2.76, 0.94], [RX, 2.76, 0.94], [RX, 2.7, G], [0, 2.7, G], 'liso', 0x3b2b58);
  for (const x of [0, RX]) cuad([x, 2.7, 0], [x, 2.74, -0.45], [x, 3.2, 0.32], [x, 2.78, 0.95], 'liso', TM[2]);
  tejas([0, 2.75, -0.45], [RX, 0, 0], [0, 0.45, 0.77], 46, 4, 2, 0.085, TM, true);
  tejas([0, 2.79, 0.95], [RX, 0, 0], [0, 0.41, -0.63], 46, 3, 1, 0.08, TM, false);
  caja(0, RX, 3.17, 3.32, 0.25, 0.4, 'liso', TM[1]);
  for (let i = 0; i < 13; i++){
    const x = 0.35 + i*1.01;
    caja(x - 0.035, x + 0.035, 2.62, 2.74, -0.3, 0, 'liso', VERDE);
  }

  // ---------- Main house, right ----------
  const HX = 7.0, HZ = 4.5, HF = 14.2, HY = 3.8;
  caja(HX, W, 0, HY, HZ, HF, 'liso', BLANCO);
  caja(HX, W, 0.07, 0.4, HZ - 0.04, HZ, 'concreto', PIEDRA);
  caja(HX - 0.12, 13.0, 3.62, 3.8, HZ - 0.42, HZ, 'liso', 0xeceae5);
  ventana('frente', 7.4, 12.5, 2.75, 3.45, HZ, {vidrio: VID, marco: VERDE, grosor: 0.09, nx: 8, ny: 1});
  ventana('frente', 7.5, 9.1, 0.45, 2.3, HZ, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
  ventana('frente', 9.5, 10.6, 0.1, 2.3, HZ, {vidrio: VID, marco: VERDE, nx: 2, ny: 3});
  ventana('frente', 11.0, 12.4, 0.45, 2.3, HZ, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
  aviso('frente', 9.7, 11.6, 2.38, 2.68, HZ - 0.03, 'EGATRI', {fondo: 0xe8e8ec, tinta: 0x35286f});
  pano('frente', 11.5, 11.8, 2.95, 3.2, HZ - 0.075, 'liso', 0xd8a040);
  ventana('izq', 4.9, 6.0, 2.5, 3.3, HX, {vidrio: VID, marco: VERDE, nx: 2, ny: 1});

  const RZ = 9.3, RY = 4.9;
  inclinado(HX - 0.15, 13.0, HY, 4.0, RY, RZ, 'liso', TB[1]);
  inclinado(HX - 0.15, 13.0, HY, 14.28, RY, RZ, 'liso', TB[1]);
  for (const x of [HX, W]) cuad([x, HY, HZ], [x, HY, HF], [x, RY - 0.01, RZ], [x, HY + 0.1, HZ], 'liso', BLANCO);
  tejas([HX - 0.15, HY + 0.01, 4.0], [6.15, 0, 0], [0, RY - HY, RZ - 4.0], 23, 4, 3, 0.08, TB, true);
  tejas([HX - 0.15, HY + 0.01, 14.28], [6.15, 0, 0], [0, RY - HY, RZ - 14.28], 23, 2, 1, 0.08, TB, false);
  caja(HX - 0.15, 13.0, RY - 0.06, RY + 0.1, RZ - 0.1, RZ + 0.1, 'liso', TB[2]);

  // Chimney with a tiled cap
  caja(11.95, 12.5, 4.3, 5.3, 8.2, 8.8, 'liso', BLANCO);
  caja(11.88, 12.57, 5.22, 5.32, 8.13, 8.87, 'liso', BLANCO2);
  for (const x of [11.95, 12.38]) for (const z of [8.2, 8.68]) caja(x, x + 0.12, 5.32, 5.54, z, z + 0.12, 'ladrillo', 0x9a6a50);
  caja(12.03, 12.42, 5.32, 5.54, 8.28, 8.72, 'liso', 0x2b2522);
  caja(11.86, 12.59, 5.54, 5.61, 8.11, 8.89, 'liso', TB[0]);
  caja(12.0, 12.45, 5.61, 5.7, 8.25, 8.75, 'liso', TB[2]);

  // ---------- Lower middle section ----------
  caja(4.35, HX, 0, 3.4, 6.5, HF, 'liso', 0xded5cb);
  ventana('frente', 5.3, 5.95, 2.35, 3.0, 6.5, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
  cuad([5.3, 3.0, 6.44], [5.95, 3.0, 6.44], [5.78, 3.2, 6.44], [5.47, 3.2, 6.44], 'liso', VERDE);
  cuad([5.3, 3.0, 6.44], [5.47, 3.2, 6.44], [5.47, 3.2, 6.5], [5.3, 3.0, 6.5], 'liso', VERDE);
  cuad([5.95, 3.0, 6.44], [5.78, 3.2, 6.44], [5.78, 3.2, 6.5], [5.95, 3.0, 6.5], 'liso', VERDE);
  ventana('frente', 6.3, 6.8, 2.35, 3.1, 6.5, {vidrio: VID, marco: VERDE, nx: 1, ny: 2});
  inclinado(4.35, HX, 3.42, 6.1, 4.25, 10.2, 'liso', TB[1]);
  inclinado(4.35, HX, 3.42, 14.25, 4.25, 10.2, 'liso', TB[1]);
  cuad([4.35, 3.4, 6.5], [4.35, 3.4, HF], [4.35, 4.24, 10.2], [4.35, 3.5, 6.5], 'liso', BLANCO2);
  tejas([4.35, 3.43, 6.1], [2.65, 0, 0], [0, 0.83, 4.1], 10, 4, 2, 0.08, TB, true);
  tejas([4.35, 3.43, 14.25], [2.65, 0, 0], [0, 0.83, -4.05], 10, 2, 1, 0.08, TB, false);
  caja(4.35, HX, 4.2, 4.35, 10.1, 10.3, 'liso', TB[2]);

  // Turquoise patio wall and brick stairs
  caja(3.3, 5.0, 0, 2.4, 6.3, 6.5, 'liso', TURQ);
  caja(3.3, 3.5, 0, 2.4, 6.5, 8, 'liso', TURQ);
  caja(5.0, 7.0, 0, 2.25, 6.4, 6.5, 'liso', TURQ);
  for (let i = 0; i < 7; i++) caja(5.0 + i*0.28, 7.0, i*0.2, (i + 1)*0.2, 5.1, 6.4, 'ladrillo', 0x9b5a45);
  cuad([4.95, 0, 5.08], [7.0, 0, 5.08], [7.0, 2.0, 5.08], [4.95, 0.55, 5.08], 'liso', BLANCO);
  cuad([4.95, 0.55, 5.08], [7.0, 2.0, 5.08], [7.0, 2.0, 5.2], [4.95, 0.55, 5.2], 'liso', BLANCO);

  // ---------- Left wing, gable facing the street ----------
  const LX = 4.35, LF = 22.2, LC = 2.18, LY = 3.2, LR = 4.2;
  caja(0, LX, 0, LY, 8, LF, 'liso', BLANCO);
  ventana('frente', 0.6, 1.7, 0.95, 2.35, 8, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
  ventana('frente', 2.1, 3.1, 0.08, 2.35, 8, {vidrio: VID, marco: VERDE, nx: 2, ny: 3});
  for (const z of [8, LF]) cuad([0, LY, z], [LC, LY, z], [LX, LY, z], [LC, LR, z], 'liso', BLANCO);
  const L0 = 7.75, LL = 14.5;
  cuad([0, LY + 0.01, L0], [0, LY + 0.01, L0 + LL], [LC, LR + 0.01, L0 + LL], [LC, LR + 0.01, L0], 'liso', TB[1]);
  cuad([4.4, LY + 0.01, L0], [4.4, LY + 0.01, L0 + LL], [LC, LR + 0.01, L0 + LL], [LC, LR + 0.01, L0], 'liso', TB[1]);
  tejas([0, LY + 0.02, L0], [0, 0, LL], [LC, LR - LY, 0], 38, 3, 1, 0.08, TB, false);
  tejas([4.4, LY + 0.02, L0], [0, 0, LL], [LC - 4.4, LR - LY, 0], 38, 3, 1, 0.08, TB, false);
  caja(LC - 0.1, LC + 0.1, LR - 0.05, LR + 0.12, L0, L0 + LL, 'liso', TB[2]);

  // ---------- Rear: service volume and openings ----------
  caja(11.85, W, 0, 2.6, HF, 17.6, 'liso', BLANCO2);
  caja(11.85, W, 2.6, 2.7, HF, 17.6, 'concreto', 0x9b958b);
  ventana('fondo', 12.05, 12.6, 1.3, 2.1, 17.6, {vidrio: VID, marco: VERDE});
  ventana('fondo', 7.6, 9.0, 0.95, 2.3, HF, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
  ventana('fondo', 9.8, 11.2, 0.95, 2.3, HF, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
  ventana('fondo', 5.2, 6.2, 0.05, 2.2, HF, {vidrio: VID, marco: VERDE, nx: 2, ny: 3});
  ventana('fondo', 1.4, 3.0, 0.95, 2.3, LF, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
}
