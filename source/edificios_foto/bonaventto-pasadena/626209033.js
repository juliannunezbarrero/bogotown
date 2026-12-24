export const medidas = { ancho: 21.1, fondo: 9.5, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a4f3c, BLA = 0xe4e1d8, TEJ = 0x4a3a34, BOR = 0x352b27;
  const VID = 0x27323a, MAR = 0x2e2a28, MAD = 0x4b3224, GRI = 0x8d8a84;

  // Volume with a sloping top (height changes along x)
  function prisma(x0, x1, yb, y0, y1, z0, z1, mat, col){
    cuad([x0,yb,z0],[x1,yb,z0],[x1,y1,z0],[x0,y0,z0], mat, col);
    cuad([x1,yb,z1],[x0,yb,z1],[x0,y0,z1],[x1,y1,z1], mat, col);
    cuad([x0,yb,z1],[x0,yb,z0],[x0,y0,z0],[x0,y0,z1], mat, col);
    cuad([x1,yb,z0],[x1,yb,z1],[x1,y1,z1],[x1,y1,z0], mat, col);
  }
  // Sloping roof slab with thickness
  function losa(x0, x1, y0, y1, z0, z1, t){
    cuad([x0,y0+t,z0],[x1,y1+t,z0],[x1,y1+t,z1],[x0,y0+t,z1], 'liso', TEJ);
    cuad([x0,y0,z0],[x1,y1,z0],[x1,y1,z1],[x0,y0,z1], 'liso', BOR);
    cuad([x0,y0,z0],[x1,y1,z0],[x1,y1+t,z0],[x0,y0+t,z0], 'liso', BOR);
    cuad([x0,y0,z1],[x1,y1,z1],[x1,y1+t,z1],[x0,y0+t,z1], 'liso', BOR);
    cuad([x0,y0,z0],[x0,y0,z1],[x0,y0+t,z1],[x0,y0+t,z0], 'liso', BOR);
    cuad([x1,y1,z0],[x1,y1,z1],[x1,y1+t,z1],[x1,y1+t,z0], 'liso', BOR);
    // tile seams
    const n = Math.max(2, Math.round((x1 - x0) / 0.8));
    for (let i = 1; i < n; i++){
      const f = i / n, x = x0 + (x1-x0)*f, y = y0 + (y1-y0)*f + t;
      const g = 0.06, dy = (y1-y0)/(x1-x0)*g;
      cuad([x,y+0.015,z0],[x+g,y+dy+0.015,z0],[x+g,y+dy+0.015,z1],[x,y+0.015,z1], 'liso', BOR);
    }
  }
  // Underside height of the main roof
  const P = x => x < 11.5 ? 2.9 + (x - 3.2) * 4.9 / 8.3 : 7.8 - (x - 11.5) * 2.1 / 8.9;

  // ---- Main volume ----
  caja(3.2, 20.4, 0, 2.8, 0, 8.7, 'ladrillo', LAD);
  prisma(3.2, 9, 2.8, P(3.2), P(9), 0, 8.7, 'ladrillo', LAD);
  prisma(9, 11.5, 2.8, P(9), P(11.5), 1.0, 8.7, 'ladrillo', LAD);
  prisma(11.5, 20.4, 2.8, P(11.5), P(20.4), 1.0, 8.7, 'ladrillo', LAD);
  losa(3.2, 11.5, P(3.2), P(11.5), -0.6, 8.7, 0.2);
  losa(11.5, 20.5, P(11.5), P(20.5), -0.6, 8.7, 0.2);
  caja(11.35, 11.65, 7.85, 8.08, -0.6, 8.7, 'liso', BOR);

  // ---- Low set-back left wing ----
  caja(0.3, 3.2, 0, 2.3, 3.5, 8.7, 'ladrillo', LAD);
  prisma(0.3, 3.2, 2.3, 2.3, 2.85, 3.5, 8.7, 'ladrillo', LAD);
  losa(0.3, 3.2, 2.3, 2.85, 3.5, 8.7, 0.15);
  ventana('frente', 0.9, 2.6, 0.9, 2.0, 3.5, {vidrio: VID, marco: MAR, nx: 2});
  ventana('izq', 5.0, 7.2, 0.9, 2.0, 0.3, {vidrio: VID, marco: MAR, nx: 3});

  // ---- White upper volume with its own sloping roof, and chimney ----
  prisma(3.7, 7.2, 2.9, 5.0, 6.9, 2.6, 8.4, 'liso', BLA);
  losa(3.4, 7.4, 4.84, 7.01, 2.2, 8.6, 0.18);
  ventana('frente', 5.3, 6.5, 4.75, 5.65, 2.6, {vidrio: VID, marco: MAR, nx: 2});
  ventana('izq', 4.0, 5.4, 3.75, 4.6, 3.7, {vidrio: VID, marco: MAR, nx: 2});
  ventana('izq', 6.2, 7.6, 3.75, 4.6, 3.7, {vidrio: VID, marco: MAR, nx: 2});
  caja(7.4, 8.3, 4.8, 8.3, 3.6, 4.5, 'liso', BLA);
  caja(7.3, 8.4, 8.3, 8.45, 3.5, 4.6, 'concreto', GRI);

  // ---- White band and upper balcony ----
  caja(9, 20.4, 2.65, 3.0, -0.35, 1.05, 'liso', BLA);
  caja(9, 20.4, 3.0, 3.55, -0.35, -0.2, 'liso', BLA);
  caja(20.25, 20.4, 3.0, 3.55, -0.2, 1.0, 'liso', BLA);
  baranda('frente', 9.2, 20.2, 3.55, -0.28, {alto: 0.3, color: MAR, cada: 0.6});
  caja(3.2, 9, 2.65, 2.85, -0.08, 0.02, 'liso', BLA);

  // ---- White full-height piers ----
  for (const x of [8.8, 14.4, 20.0]){
    const h = Math.min(P(x), P(x + 0.4)) + 0.02;
    caja(x, x + 0.4, 0, h, -0.42, 0.12, 'liso', BLA);
  }
  // brick cheek closing the balcony on the left
  prisma(8.9, 9.1, 2.8, P(8.9), P(9.1), 0, 1.0, 'ladrillo', LAD);

  // ---- Main facade, ground floor ----
  ventana('frente', 4.0, 5.8, 0.9, 2.2, 0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 6.5, 8.3, 0.9, 2.2, 0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 9.6, 11.6, 0.6, 2.4, 0, {vidrio: VID, marco: MAR, nx: 2});
  // entrance
  caja(12.2, 13.3, 0, 2.3, -0.06, 0.02, 'liso', MAD);
  for (let i = 1; i < 4; i++)
    caja(12.2 + i*0.275 - 0.015, 12.2 + i*0.275 + 0.015, 0.1, 2.2, -0.08, -0.05, 'liso', BOR);
  caja(13.1, 13.16, 0.95, 1.25, -0.12, -0.05, 'metal', 0xb0aca4);
  ventana('frente', 13.4, 14.1, 0.1, 2.3, 0, {vidrio: VID, marco: MAR, ny: 2});
  caja(12.0, 14.3, 0, 0.12, -0.7, 0.02, 'concreto', GRI);
  // large dark window on the right
  ventana('frente', 15.7, 19.2, 0.6, 2.4, 0, {vidrio: VID, marco: MAR, nx: 4});
  caja(15.6, 19.3, 0.48, 0.6, -0.1, 0.02, 'concreto', GRI);

  // ---- Main facade, upper floor ----
  ventana('frente', 6.9, 8.4, 3.4, 4.55, 0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 9.5, 11.3, 3.1, 5.4, 1.0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 12.0, 14.0, 3.1, 5.4, 1.0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 15.3, 17.2, 3.1, 5.2, 1.0, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 17.8, 19.7, 3.1, 5.2, 1.0, {vidrio: VID, marco: MAR, nx: 2});
  caja(14.45, 14.75, 3.0, P(14.75), 0.9, 1.05, 'liso', BLA);

  // ---- Left side of the main volume ----
  ventana('izq', 0.9, 2.6, 0.9, 2.2, 3.2, {vidrio: VID, marco: MAR, nx: 2});

  // ---- Right side ----
  caja(20.38, 20.46, 2.65, 2.95, 0.1, 8.7, 'liso', BLA);
  ventana('der', 1.6, 3.2, 0.9, 2.2, 20.4, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
  ventana('der', 5.0, 6.0, 0.9, 2.2, 20.4, {vidrio: VID, marco: MAR, saliente: 0.05});
  ventana('der', 1.8, 3.4, 3.7, 5.0, 20.4, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
  ventana('der', 4.4, 5.8, 3.7, 5.0, 20.4, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});

  // ---- Back ----
  caja(12.6, 20.3, 2.65, 2.95, 8.68, 8.78, 'liso', BLA);
  rejilla(12.8, 20.2, 0.9, 2.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.7, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  rejilla(12.8, 20.2, 3.7, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.7, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 5.0, 6.8, 0.9, 2.2, 8.7, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.03});
  ventana('fondo', 8.8, 10.8, 3.6, 5.0, 8.7, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.03});
  pano('fondo', 9.2, 10.2, 0, 2.2, 8.72, 'liso', MAD);
}
