export const medidas = { ancho: 23.4, fondo: 12.9, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2c4a78, AZUL2 = 0x243c66, GRIS = 0x8d8980, CREMA = 0xc2ae84, LADR = 0x9a5f46;
  const NEGRO = 0x2b2c2e, LONA = 0xe2e0da, TUBO = 0x6b665f, ZINC = 0x85817a;
  const H = 4.0;

  // ---------- Base slab following the lot outline ----------
  caja(0.1, 15.2, 0, 0.12, 0, 5.25, 'concreto', 0x77765f);
  caja(15.2, 23.15, 0, 0.12, 1.9, 5.25, 'concreto', 0x77765f);
  caja(3.5, 23.15, 0, 0.12, 5.25, 8.95, 'concreto', 0x77765f);
  caja(11.55, 23.15, 0, 0.12, 8.95, 10.35, 'concreto', 0x77765f);
  caja(18.55, 23.15, 0, 0.12, 10.35, 12.85, 'concreto', 0x77765f);

  // ---------- Painted street wall, with its real step ----------
  caja(0.05, 15.2, 0, H, 0, 0.25, 'liso', AZUL);
  caja(14.95, 15.2, 0, H, 0.25, 2.15, 'liso', AZUL);
  caja(15.2, 23.15, 0, H, 1.9, 2.15, 'liso', AZUL);
  caja(0.05, 15.2, H, H + 0.07, 0, 0.27, 'concreto', 0x6f7683);
  caja(14.93, 15.2, H, H + 0.07, 0.27, 2.17, 'concreto', 0x6f7683);
  caja(15.2, 23.15, H, H + 0.07, 1.9, 2.17, 'concreto', 0x6f7683);
  pano('frente', 0.05, 15.2, 0, 0.22, -0.012, 'concreto', 0x9a8f7c);
  pano('frente', 15.2, 23.15, 0, 0.22, 1.888, 'concreto', 0x9a8f7c);
  pano('frente', 0.05, 6.5, 3.1, H, -0.006, 'liso', 0x3d5475);

  // ---------- Mural ----------
  const plano = (x) => (x < 15.2 ? 0 : 1.9);
  function trazo(x0, y0, x1, y1, w0, w1, capa, color, base){
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l / 2, ny = dx / l / 2;
    const z = base - 0.008 * capa;
    const lim0 = base > 1 ? 15.22 : 0.08, lim1 = base > 1 ? 23.13 : 15.18;
    const P = (x, y) => [Math.min(lim1, Math.max(lim0, x)), Math.min(H - 0.02, Math.max(0.12, y)), z];
    cuad(P(x0 + nx * w0, y0 + ny * w0), P(x0 - nx * w0, y0 - ny * w0),
         P(x1 - nx * w1, y1 - ny * w1), P(x1 + nx * w1, y1 + ny * w1), 'liso', color);
  }
  // diagonal light-blue bands
  trazo(3.2, 0.35, 10.2, 3.95, 0.55, 0.7, 2, 0x6f93cc, 0);
  trazo(6.2, 0.3, 11.6, 3.95, 0.7, 0.7, 2, 0x9db8de, 0);
  // turquoise spikes
  const tonos = [0x4fa3a8, 0x78c0c0, 0x35808c, 0x5fb2b5, 0x94cfca];
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    const x0 = 0.3 + ((i * 7) % 11) * 0.42;
    const y0 = 1.35 + ((i * 5) % 9) * 0.15;
    const largo = 2.6 + ((i * 3) % 7) * 0.38;
    const ang = -0.55 + 1.05 * ((i * 13) % 34) / 33;
    trazo(x0, y0, x0 + largo * Math.cos(ang), y0 + largo * Math.sin(ang), 0.32 - 0.08 * t, 0.02,
          3 + (i % 4), i % 9 === 4 ? 0xd8b56a : tonos[i % 5], 0);
  }
  for (let i = 0; i < 7; i++) {
    trazo(1.8 + i * 0.3, 1.5 + (i % 3) * 0.4, 0.15, 0.7 + i * 0.42, 0.28, 0.02, 4 + (i % 3), tonos[(i + 2) % 5], 0);
  }
  // large pale-green lettering: dark halo, white outline, navy line, fill
  const letras = [
    [11.0, 3.9, [[0, 0.55, 0.55, 0.3], [0.1, 0.1, 0.55, 0.95], [0.5, 0.95, 0.95, 0.05], [0.15, 0.4, 0.85, 0.45]]],
    [13.1, 2.0, [[0.9, 0.9, 0.15, 0.65], [0.15, 0.65, 0.9, 0.4], [0.9, 0.4, 0.05, 0.12]]],
    [15.5, 2.3, [[0.15, 0.1, 0.2, 0.9], [0.2, 0.88, 0.95, 0.95], [0.15, 0.5, 0.85, 0.55], [0.15, 0.14, 0.95, 0.08]]],
    [17.8, 2.5, [[0.1, 0.05, 0.3, 0.95], [0.3, 0.92, 0.95, 0.7], [0.95, 0.7, 0.2, 0.45], [0.35, 0.5, 0.95, 0.05]]],
    [20.3, 2.6, [[0.05, 0.05, 0.5, 0.95], [0.5, 0.95, 0.95, 0.05], [0.2, 0.38, 0.85, 0.42]]]
  ];
  const estilos = [[0.92, 0x1b2a48], [0.74, 0xdde4ea], [0.6, 0x25365c], [0.48, 0xa9bfa2]];
  letras.forEach((L, li) => {
    const ancho = li === 0 ? 2.1 : L[1];
    const base = plano(L[0]);
    estilos.forEach((e, k) => {
      L[2].forEach((s) => {
        trazo(L[0] + s[0] * ancho, 0.55 + s[1] * 2.9, L[0] + s[2] * ancho, 0.55 + s[3] * 2.9,
              e[0], e[0] * 0.75, 7 + k, e[1], base);
      });
    });
    L[2].forEach((s, k) => {
      const mx = L[0] + (s[0] * 0.6 + s[2] * 0.4) * ancho;
      const my = 0.55 + (s[1] * 0.6 + s[3] * 0.4) * 2.9;
      trazo(mx - 0.2, my, mx + 0.2, my + 0.08, 0.28, 0.2, 11, k % 2 ? 0x5fa391 : 0xa9c3dc, base);
    });
  });

  // ---------- Chain-link fence over the wall ----------
  function malla(xa, xb, z){
    const y0 = H + 0.05, y1 = 6.5, h = y1 - y0, paso = 0.42, w = 0.018;
    for (let x = xa - h; x < xb; x += paso) {
      const a = Math.max(xa, x), b = Math.min(xb - w, x + h);
      if (b - a < 0.1) continue;
      const ya = y0 + (a - x), yb = y0 + (b - x);
      cuad([a, ya, z], [a + w, ya, z], [b + w, yb, z], [b, yb, z], 'metal', 0x8b8d8c);
      const yc = y1 - (a - x), yd = y1 - (b - x);
      cuad([a, yc, z], [a + w, yc, z], [b + w, yd, z], [b, yd, z], 'metal', 0x8b8d8c);
    }
    caja(xa, xb, y1 - 0.03, y1 + 0.01, z - 0.02, z + 0.02, 'metal', TUBO);
  }
  malla(0.1, 15.1, 0.13);
  malla(15.1, 23.1, 2.03);
  [0.1, 3.8, 7.5, 11.2].forEach((x) => caja(x, x + 0.08, H, 6.6, 0.09, 0.17, 'metal', TUBO));
  caja(14.55, 14.67, 0.1, 8.0, 0.25, 0.37, 'metal', 0x4f4a45);
  caja(15.05, 15.13, H, 6.6, 0.09, 0.17, 'metal', TUBO);
  caja(15.05, 15.13, H, 6.6, 1.99, 2.07, 'metal', TUBO);
  caja(15.05, 15.13, 6.46, 6.51, 0.13, 2.03, 'metal', TUBO);
  [19.0, 23.03].forEach((x) => caja(x, x + 0.08, H, 6.6, 1.99, 2.07, 'metal', TUBO));

  // ---------- Side and rear boundary walls ----------
  caja(0.1, 0.3, 0, 3.2, 0.25, 5.25, 'ladrillo', LADR);
  caja(22.95, 23.15, 0, 3.4, 2.15, 12.85, 'ladrillo', LADR);
  caja(0.3, 3.5, 0, 3.0, 5.05, 5.25, 'ladrillo', LADR);
  caja(3.5, 3.7, 0, 3.0, 5.05, 8.95, 'ladrillo', LADR);
  caja(3.7, 8.0, 0, 3.0, 8.75, 8.95, 'ladrillo', LADR);

  // ---------- Small brick shed, left ----------
  caja(0.3, 2.5, 0, 4.7, 2.4, 5.05, 'ladrillo', 0x8f5a43);
  inclinado(0.15, 2.65, 4.72, 2.1, 5.1, 5.2, 'metal', ZINC);
  cuad([0.3, 4.7, 2.4], [0.3, 4.7, 5.05], [0.3, 5.08, 5.05], [0.3, 4.76, 2.4], 'ladrillo', 0x8f5a43);
  cuad([2.5, 4.7, 2.4], [2.5, 4.7, 5.05], [2.5, 5.08, 5.05], [2.5, 4.76, 2.4], 'ladrillo', 0x8f5a43);
  pano('fondo', 0.3, 2.5, 4.7, 5.07, 5.05, 'ladrillo', 0x8f5a43);
  for (let i = 0; i < 9; i++) {
    const x = 0.2 + i * 0.29;
    inclinado(x, x + 0.07, 4.75, 2.1, 5.13, 5.2, 'metal', 0x65625d);
  }
  ventana('frente', 0.8, 1.9, 3.3, 4.4, 2.4, {vidrio: 0x3a464c, marco: 0x5b5148, nx: 2});

  // ---------- Black tarpaulin shed ----------
  const tx0 = 2.7, tx1 = 7.5, tz0 = 1.3, tz1 = 4.8;
  caja(tx0, 10.1, 0, 5.4, tz1 - 0.12, tz1, 'liso', 0x4a4038);
  caja(tx0, tx0 + 0.12, 0, 5.6, tz0 + 0.3, tz1, 'liso', NEGRO);
  [tx0, 5.0, tx1 - 0.12].forEach((x) => caja(x, x + 0.12, 0, 5.75, tz0, tz0 + 0.12, 'metal', 0x5a4a3a));
  const arco = [[2.6, 5.45], [3.0, 6.1], [3.9, 6.4], [5.2, 6.5], [6.6, 6.35], [7.5, 6.1]];
  for (let i = 0; i < arco.length - 1; i++) {
    const A = arco[i], B = arco[i + 1], col = i % 2 ? 0x34363a : 0x2c2e31;
    cuad([A[0], A[1], tz0 - 0.1], [B[0], B[1], tz0 - 0.1], [B[0], B[1], tz1], [A[0], A[1], tz1], 'liso', col);
    const f = i % 2 ? 5.5 : 5.35, g = i % 2 ? 5.35 : 5.5;
    cuad([A[0], Math.min(f, A[1]), tz0 - 0.1], [B[0], g, tz0 - 0.1], [B[0], B[1], tz0 - 0.1], [A[0], A[1], tz0 - 0.1], 'liso', NEGRO);
    cuad([A[0], 5.3, tz1], [B[0], 5.3, tz1], [B[0], B[1], tz1], [A[0], A[1], tz1], 'liso', NEGRO);
  }
  // hanging curtain and lower tarp to the right
  const cort = [[7.5, 6.1], [8.2, 5.9], [8.9, 5.75], [9.5, 5.65], [10.1, 5.55]];
  for (let i = 0; i < cort.length - 1; i++) {
    const A = cort[i], B = cort[i + 1];
    const za = tz0 - 0.1 + (i % 2) * 0.14, zb = tz0 - 0.1 + ((i + 1) % 2) * 0.14;
    cuad([A[0], 0.1, za], [B[0], 0.1, zb], [B[0], B[1], zb], [A[0], A[1], za], 'liso', i % 2 ? 0x3b3d40 : 0x303235);
    cuad([A[0], A[1], za], [B[0], B[1], zb], [B[0], B[1], tz1], [A[0], A[1], tz1], 'liso', 0x35373a);
    cuad([A[0], 5.3, tz1], [B[0], 5.3, tz1], [B[0], B[1], tz1], [A[0], A[1], tz1], 'liso', NEGRO);
  }
  cuad([10.1, 0.1, tz0 - 0.1], [10.1, 0.1, tz1], [10.1, 5.55, tz1], [10.1, 5.55, tz0 - 0.1], 'liso', NEGRO);

  // ---------- Low rendered house at the rear ----------
  function cubierta(x0, x1, z0, z1, y0, y1, color){
    inclinado(x0 - 0.04, x1 + 0.04, y0 + 0.03, z0 - 0.3, y1 + 0.03, z1, 'metal', color);
    caja(x0 - 0.04, x1 + 0.04, y0 - 0.1, y0 + 0.02, z0 - 0.3, z0, 'metal', 0x5f5a53);
    [x0, x1].forEach((x) => cuad([x, y0 - 0.02, z0], [x, y0 - 0.02, z1], [x, y1, z1], [x, y0, z0], 'liso', CREMA));
    pano('fondo', x0, x1, y0 - 0.02, y1 + 0.02, z1, 'liso', CREMA);
    const n = Math.floor((x1 - x0) / 0.45);
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * (x1 - x0 - 0.08) / n;
      inclinado(x, x + 0.08, y0 + 0.055, z0 - 0.3, y1 + 0.055, z1, 'metal', 0x66625b);
    }
  }
  caja(8.0, 11.6, 0, 5.4, 7.6, 8.95, 'ladrillo', LADR);
  cubierta(8.0, 11.6, 7.6, 8.95, 5.4, 5.7, 0x7d776e);
  caja(11.6, 22.9, 0, 6.2, 7.6, 10.3, 'liso', CREMA);
  cubierta(11.6, 22.9, 7.6, 10.3, 6.2, 6.75, ZINC);
  caja(18.6, 22.9, 0, 5.0, 10.3, 12.8, 'ladrillo', LADR);
  caja(18.6, 22.9, 5.0, 5.12, 10.3, 12.8, 'concreto', GRIS);
  // slab line and concrete columns
  caja(11.6, 22.9, 3.1, 3.35, 7.52, 7.6, 'concreto', GRIS);
  [11.6, 14.3, 17.1, 19.9, 22.65].forEach((x) => caja(x, x + 0.25, 0, 6.1, 7.54, 7.6, 'concreto', 0xa3987f));
  const vo = {vidrio: 0x44545c, marco: 0xd0cabb, nx: 3};
  ventana('frente', 8.7, 10.9, 3.9, 5.0, 7.6, vo);
  rejilla(11.85, 22.65, 0, 6.2, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.45, a1 - 0.45, 4.2, 5.6, 7.6, vo);
    if (i === 1) {
      caja(a0 + 0.7, a0 + 1.7, 0.1, 2.3, 7.55, 7.6, 'metal', 0x54483d);
    } else {
      ventana('frente', a0 + 0.45, a1 - 0.45, 1.1, 2.5, 7.6, vo);
    }
  });
  ventana('fondo', 12.4, 14.0, 4.2, 5.4, 10.3, vo);
  ventana('fondo', 15.6, 17.2, 4.2, 5.4, 10.3, vo);
  ventana('fondo', 19.2, 20.5, 3.4, 4.5, 12.8, vo);
  ventana('fondo', 21.1, 22.4, 3.4, 4.5, 12.8, vo);
  ventana('izq', 8.95, 10.0, 4.2, 5.4, 11.6, {vidrio: 0x44545c, marco: 0xd0cabb, nx: 2});

  // ---------- White marquee tent ----------
  const cx0 = 13.8, cx1 = 22.9, cz0 = 2.4, cz1 = 7.15, ye = 5.5, yp = 8.3, px = 19.9, pz = 4.8;
  const esq = [[cx0, cz0], [cx1, cz0], [cx1, cz1], [cx0, cz1]];
  const tonosLona = [LONA, 0xd3d1cb, 0xcfcdc7, 0xdad8d2];
  for (let i = 0; i < 4; i++) {
    const A = esq[i], B = esq[(i + 1) % 4], k = 0.52, ym = ye + (yp - ye) * 0.46;
    const Am = [A[0] + (px - A[0]) * k, ym, A[1] + (pz - A[1]) * k];
    const Bm = [B[0] + (px - B[0]) * k, ym, B[1] + (pz - B[1]) * k];
    const At = [px + (A[0] - px) * 0.01, yp, pz + (A[1] - pz) * 0.01];
    const Bt = [px + (B[0] - px) * 0.01, yp, pz + (B[1] - pz) * 0.01];
    cuad([A[0], ye, A[1]], [B[0], ye, B[1]], Bm, Am, 'liso', tonosLona[i]);
    cuad(Am, Bm, Bt, At, 'liso', tonosLona[i]);
    cuad([A[0], ye - 0.38, A[1]], [B[0], ye - 0.38, B[1]], [B[0], ye, B[1]], [A[0], ye, A[1]], 'liso', 0xc9c7c0);
  }
  [cx0, 16.8, px, cx1 - 0.1].forEach((x) => {
    caja(x, x + 0.1, 0.1, ye, cz0, cz0 + 0.1, 'metal', 0x77736c);
    caja(x, x + 0.1, 0.1, ye, cz1 - 0.1, cz1, 'metal', 0x77736c);
  });
  caja(cx0, cx1, ye - 0.46, ye - 0.39, cz0, cz0 + 0.08, 'metal', 0x5c5751);
  caja(cx0, cx1, ye - 0.46, ye - 0.39, cz1 - 0.08, cz1, 'metal', 0x5c5751);
}
