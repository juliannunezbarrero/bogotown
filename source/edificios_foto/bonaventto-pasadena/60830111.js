export const medidas = { ancho: 12.1, fondo: 20.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e0, BL2 = 0xd3d3cd, VERDE = 0x6f9068, VERDE2 = 0x55744f;
  const TEAL = [0x2f5550, 0x2a4d49, 0x345c56, 0x2d524c];
  const MADERA = [0x9a5f2c, 0x8b5427, 0xa66a35, 0x935a2b, 0x7f4c24];
  const TEJA = [0xa8694a, 0x95583e, 0xb57a5a];
  const LADR = 0x8a4a3a, VID = 0x4a5a64, MARCO = 0x4a4844;

  // Oblique street wall: depth of the facade line at each x
  const zf = x => (x - 4.9) / 6;
  function prisma(x0, x1, y0, y1, d0, d1, m, c){
    const a = zf(x0), b = zf(x1);
    cuad([x0,y0,a+d0],[x1,y0,b+d0],[x1,y1,b+d0],[x0,y1,a+d0], m, c);
    cuad([x0,y0,a+d1],[x1,y0,b+d1],[x1,y1,b+d1],[x0,y1,a+d1], m, c);
    cuad([x0,y0,a+d0],[x0,y0,a+d1],[x0,y1,a+d1],[x0,y1,a+d0], m, c);
    cuad([x1,y0,b+d0],[x1,y0,b+d1],[x1,y1,b+d1],[x1,y1,b+d0], m, c);
    cuad([x0,y1,a+d0],[x1,y1,b+d0],[x1,y1,b+d1],[x0,y1,a+d1], m, c);
    cuad([x0,y0,a+d0],[x1,y0,b+d0],[x1,y0,b+d1],[x0,y0,a+d1], m, c);
  }

  // ---------- Street wall with the teal garage gate ----------
  prisma(4.9, 5.35, 0, 3.0, 0.03, 0.95, 'concreto', BL);
  prisma(11.7, 12.1, 0, 3.0, 0.03, 0.6, 'concreto', BL);
  prisma(5.35, 11.7, 2.6, 3.0, 0.03, 0.4, 'concreto', BL);
  prisma(4.9, 12.1, 3.0, 3.05, 0.01, 0.42, 'concreto', 0xb9b8b0);
  prisma(4.9, 5.35, 0, 0.18, 0.0, 0.05, 'ladrillo', LADR);
  prisma(11.7, 12.1, 0, 0.18, 0.0, 0.05, 'ladrillo', LADR);
  prisma(5.35, 11.7, 0, 0.05, 0.03, 0.3, 'ladrillo', LADR);
  prisma(5.35, 11.7, 0, 2.6, 0.26, 0.36, 'liso', 0x152422);
  const n = 24, w = 6.35 / n;
  for (let i = 0; i < n; i++) {
    const a = 5.35 + i * w;
    prisma(a + 0.012, a + w - 0.012, 0.1, 2.57, 0.2, 0.27, 'liso', TEAL[(i * 7 + (i >> 2)) % 4]);
  }
  // Octagonal security badge
  function octo(cx, cy, r, d, c){
    const k = r * 0.414, p = (x, y) => [x, y, zf(x) + d];
    cuad(p(cx-r,cy-k), p(cx+r,cy-k), p(cx+r,cy+k), p(cx-r,cy+k), 'liso', c);
    cuad(p(cx-r,cy+k), p(cx+r,cy+k), p(cx+k,cy+r), p(cx-k,cy+r), 'liso', c);
    cuad(p(cx-k,cy-r), p(cx+k,cy-r), p(cx+r,cy-k), p(cx-r,cy-k), 'liso', c);
  }
  octo(5.68, 2.32, 0.18, 0.19, 0xd9d3b4);
  octo(5.68, 2.32, 0.15, 0.183, 0x26332f);
  prisma(5.58, 5.78, 2.32, 2.38, 0.17, 0.19, 'liso', 0xd9d3b4);
  prisma(5.61, 5.75, 2.22, 2.26, 0.17, 0.19, 'liso', 0xd9d3b4);
  // Number plate over the teal gate
  prisma(8.75, 9.1, 2.76, 2.9, 0.01, 0.04, 'liso', 0x5f8a7c);

  // Low covered garage behind the wall
  caja(4.9, 12.1, 0, 2.6, 1.7, 5.05, 'concreto', BL2);
  cuad([4.9,2.6,0.3],[12.1,2.6,1.5],[12.1,2.6,1.7],[4.9,2.6,1.7], 'concreto', 0x9a9890);
  techo(4.9, 12.1, 1.7, 5.0, 2.62, 'concreto', 0x8f8d85);

  // Thick white pier between the two gates
  caja(3.9, 4.9, 0, 3.0, 1.03, 5.05, 'concreto', BL);
  caja(3.9, 4.9, 3.0, 3.05, 1.01, 5.05, 'concreto', 0xb9b8b0);
  caja(3.9, 4.9, 0, 0.18, 1.0, 1.06, 'ladrillo', LADR);

  // ---------- Left annex with timber gate ----------
  caja(0.1, 4.08, 0, 3.0, 3.25, 11.1, 'concreto', BL);
  caja(0.1, 0.35, 0, 3.0, 2.94, 3.3, 'concreto', BL);
  caja(0.35, 3.95, 2.55, 3.0, 2.94, 3.3, 'concreto', BL);
  caja(0.35, 3.9, 0, 0.06, 2.96, 3.3, 'ladrillo', LADR);
  const nm = 20, wm = 3.55 / nm;
  for (let i = 0; i < nm; i++) {
    const a = 0.35 + i * wm;
    caja(a + 0.006, a + wm - 0.006, 0.1, 2.53, 3.13, 3.27, 'liso', MADERA[(i * 3 + (i >> 1)) % 5]);
    for (const y of [0.18, 0.95, 1.72, 2.4])
      pano('frente', a + wm / 2 - 0.018, a + wm / 2 + 0.018, y, y + 0.036, 3.12, 'metal', 0x4b3524);
  }
  for (const y of [0.95, 1.72]) pano('frente', 0.36, 3.89, y - 0.03, y - 0.018, 3.122, 'liso', 0x59351b);
  aviso('frente', 1.75, 2.15, 2.7, 2.86, 2.925, '49-22', {fondo: 0x2f6b58, tinta: 0xf0f0e8});

  // Annex roof: terracotta edge, weathered corrugated roof behind
  for (const x of [0.1, 4.07])
    cuad([x,3.0,2.95],[x,3.28,3.7],[x,3.88,6.5],[x,3.0,11.1], 'concreto', BL2);
  inclinado(0.1, 4.08, 3.04, 2.92, 3.3, 3.7, 'liso', 0x7c4632);
  inclinado(0.1, 4.08, 3.3, 3.7, 3.9, 6.5, 'concreto', 0x99917d);
  inclinado(0.1, 4.08, 3.9, 6.5, 3.03, 11.12, 'concreto', 0x8c8573);
  const nt = 16, wt = 3.98 / nt;
  for (let i = 0; i < nt; i++) {
    const a = 0.1 + i * wt, b = a + wt / 2, c = a + wt, col = TEJA[(i * 5 + (i >> 1)) % 3];
    cuad([a,3.03,2.91],[b,3.14,2.91],[b,3.42,3.75],[a,3.31,3.75], 'liso', col);
    cuad([b,3.14,2.91],[c,3.03,2.91],[c,3.31,3.75],[b,3.42,3.75], 'liso', col);
    cuad([a,3.02,2.915],[b,3.02,2.915],[c,3.03,2.915],[b,3.13,2.915], 'liso', 0x6b3b2a);
    cuad([b,3.29,3.7],[b,3.35,3.7],[b,3.94,6.5],[b,3.88,6.5], 'liso', 0x746d5c);
  }
  caja(0.1, 4.08, 3.84, 3.96, 6.4, 6.6, 'concreto', 0xa59b85);

  // ---------- Main two-storey house ----------
  const X0 = 4.1, X1 = 12.1, Z0 = 5.0, Z1 = 11.0;
  caja(X0, X1, 0, 5.25, Z0, Z1, 'concreto', BL);
  for (const x of [X0, X1])
    cuad([x,5.25,Z0],[x,6.87,8],[x,5.25,Z1],[x,5.25,8], 'concreto', BL);

  // Green metal gable roof, ridge parallel to the street
  const R0 = 3.7, E0 = 4.6, E1 = 11.2, YE = 5.2, YR = 7.0, g = 0.16;
  inclinado(R0, X1, YE, E0, YR, 8, 'metal', VERDE);
  inclinado(R0, X1, YR, 8, YE, E1, 'metal', VERDE);
  cuad([R0,YE-g,E0],[X1,YE-g,E0],[X1,YR-g,8],[R0,YR-g,8], 'liso', BL2);
  cuad([R0,YE-g,E1],[X1,YE-g,E1],[X1,YR-g,8],[R0,YR-g,8], 'liso', BL2);
  for (const x of [R0, X1]) {
    cuad([x,YE-g,E0],[x,YE,E0],[x,YR,8],[x,YR-g,8], 'liso', 0xeeeeea);
    cuad([x,YE-g,E1],[x,YE,E1],[x,YR,8],[x,YR-g,8], 'liso', 0xeeeeea);
  }
  cuad([R0,YE-g,E0],[X1,YE-g,E0],[X1,YE,E0],[R0,YE,E0], 'liso', 0xeeeeea);
  cuad([R0,YE-g,E1],[X1,YE-g,E1],[X1,YE,E1],[R0,YE,E1], 'liso', 0xeeeeea);
  for (let i = 0; i <= 24; i++) {
    const x = R0 + 0.03 + i * (X1 - R0 - 0.06) / 24;
    cuad([x,YE-0.01,E0],[x,YE+0.05,E0],[x,YR+0.05,8],[x,YR-0.01,8], 'metal', VERDE2);
    cuad([x,YE-0.01,E1],[x,YE+0.05,E1],[x,YR+0.05,8],[x,YR-0.01,8], 'metal', VERDE2);
  }
  caja(R0, X1, YR - 0.05, YR + 0.08, 7.88, 8.12, 'metal', VERDE2);

  // Gutter and downpipe at the street eave
  caja(R0, X1, YE - 0.14, YE - 0.02, E0 - 0.08, E0 + 0.02, 'metal', 0xd8d8d4);
  caja(4.18, 4.27, 2.6, 5.25, 4.91, 5.02, 'metal', 0xd0d0cb);

  // Upper-floor street windows
  for (const [a, b, k] of [[5.0, 6.5, 2], [7.4, 9.0, 3], [9.9, 11.5, 3]]) {
    ventana('frente', a, b, 3.45, 4.75, Z0, {vidrio: VID, marco: MARCO, nx: k, ny: 1});
    caja(a - 0.08, b + 0.08, 3.36, 3.45, Z0 - 0.09, Z0 + 0.02, 'concreto', BL2);
  }
  // Small window in the left gable wall
  ventana('izq', 9.2, 9.75, 3.65, 4.6, X0, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  // Rear upper windows
  for (const [a, b] of [[4.9, 6.3], [7.5, 8.7], [9.9, 11.3]])
    ventana('fondo', a, b, 3.5, 4.7, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Single-storey rear wings around the patio ----------
  function ala(x0, x1, z0, z1){
    caja(x0, x1, 0, 2.8, z0, z1, 'concreto', BL2);
    techo(x0, x1, z0, z1, 2.82, 'concreto', 0x8f8d85);
  }
  ala(4.1, 12.1, 10.95, 12.95);
  ala(8.3, 12.1, 12.9, 17.6);
  ala(4.15, 12.1, 17.55, 20.45);
  caja(4.15, 12.1, 2.8, 3.0, 20.3, 20.45, 'concreto', BL);
  caja(11.95, 12.1, 2.8, 3.0, 10.95, 20.45, 'concreto', BL);
  ventana('fondo', 4.8, 6.0, 1.0, 2.2, 12.95, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(6.7, 7.6, 0, 2.15, 12.93, 12.99, 'liso', 0x6b4a30);
  ventana('izq', 14.0, 16.4, 0.9, 2.2, 8.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 5.0, 7.2, 0.9, 2.2, 17.55, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 5.4, 6.6, 1.3, 2.2, 20.44, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
  ventana('fondo', 9.2, 10.4, 1.3, 2.2, 20.44, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 2, ny: 1});
}
