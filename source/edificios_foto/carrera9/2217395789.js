export const medidas = { ancho: 6.4, fondo: 36.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87a58, LAD2 = 0xa96c4c, CONC = 0xa9a49a, BLANCO = 0xd9d8d2;
  const VID = 0x7f8c94, CORT = 0xaab2b5, OSC = 0x3b3d3f, TEJA = 0x8a7a6e;
  const H = 7.5;

  // ---------- Volumes (following the lot outline) ----------
  caja(1.4, 6.4, 0, H, 0.1, 14.4, 'ladrillo', LAD);
  caja(0.2, 1.4, 0, H, 2.5, 9.2, 'ladrillo', LAD);
  caja(0.1, 6.4, 0, H, 14.4, 21.4, 'ladrillo', LAD);
  caja(1.4, 6.4, 0, 5.1, 21.4, 26.4, 'ladrillo', LAD2);
  caja(1.2, 6.4, 0, H, 26.4, 36.3, 'ladrillo', LAD);
  caja(0.1, 1.2, 0, H, 26.4, 33.4, 'ladrillo', LAD);

  // Oblique front left corner
  cuad([0.2, 0, 2.5], [1.4, 0, 0.1], [1.4, H, 0.1], [0.2, H, 2.5], 'ladrillo', LAD);
  cuad([0.2, H, 2.5], [1.4, H, 2.5], [1.4, H, 0.1], [0.8, H, 1.3], 'concreto', TEJA);
  // Oblique back left corner
  cuad([0.1, 0, 33.4], [1.2, 0, 36.3], [1.2, H, 36.3], [0.1, H, 33.4], 'ladrillo', LAD);
  cuad([0.1, H, 33.4], [1.2, H, 33.4], [1.2, H, 36.3], [0.65, H, 34.85], 'concreto', TEJA);

  // ---------- Sloped roof of the front volume ----------
  const px = 2.5, py = 8.15, zf = 0.1, zb = 9.2;
  for (const z of [zf, zb]) {
    cuad([1.4, H, z], [6.4, H, z], [4.45, H + (py - H) / 2, z], [px, py, z], 'ladrillo', LAD);
  }
  cuad([1.4, H, zf], [px, py, zf], [px, py, zb], [1.4, H, zb], 'liso', TEJA);
  cuad([px, py, zf], [6.4, H, zf], [6.4, H, zb], [px, py, zb], 'liso', TEJA);
  // Metal flashing along the sloped front edge
  cuad([1.4, H - 0.08, 0.07], [px, py - 0.08, 0.07], [px, py + 0.02, 0.07], [1.4, H + 0.02, 0.07], 'metal', 0x6f655d);
  cuad([px, py - 0.08, 0.07], [6.4, H - 0.08, 0.07], [6.4, H + 0.02, 0.07], [px, py + 0.02, 0.07], 'metal', 0x6f655d);

  // Brick chimney
  caja(1.6, 2.4, 7.3, 9.0, 2.7, 3.5, 'ladrillo', LAD2);
  caja(1.54, 2.46, 9.0, 9.1, 2.64, 3.56, 'concreto', CONC);

  // ---------- Flat roofs and parapets ----------
  const antepecho = (x0, x1, z0, z1, y) => {
    techo(x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, y + 0.02, 'concreto', 0x85807a);
    caja(x0, x1, y, y + 0.35, z0, z0 + 0.15, 'ladrillo', LAD2);
    caja(x0, x1, y, y + 0.35, z1 - 0.15, z1, 'ladrillo', LAD2);
    caja(x0, x0 + 0.15, y, y + 0.35, z0 + 0.15, z1 - 0.15, 'ladrillo', LAD2);
    caja(x1 - 0.15, x1, y, y + 0.35, z0 + 0.15, z1 - 0.15, 'ladrillo', LAD2);
  };
  antepecho(1.4, 6.4, 9.25, 14.4, H);
  antepecho(0.1, 6.4, 14.4, 21.4, H);
  antepecho(1.2, 6.4, 26.4, 36.3, H);
  techo(1.4, 6.4, 21.4, 26.4, 5.12, 'concreto', 0x85807a);
  techo(0.1, 1.2, 26.4, 33.4, H + 0.02, 'concreto', 0x85807a);
  techo(0.2, 1.4, 2.5, 9.2, H + 0.02, 'concreto', TEJA);
  // Skylight and water tank housing
  caja(3.0, 4.4, H, 7.95, 11.0, 12.6, 'metal', 0x8f9496);
  techo(3.1, 4.3, 11.1, 12.5, 7.97, 'vidrio', VID);
  caja(3.6, 5.6, H, 8.8, 17.0, 19.4, 'ladrillo', LAD2);
  techo(3.6, 5.6, 17.0, 19.4, 8.82, 'concreto', CONC);

  // ---------- Main facade ----------
  // Tall slit at the right, just above the wide white window
  ventana('frente', 5.2, 5.7, 5.35, 7.1, 0.1, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
  ventana('frente', 4.35, 5.8, 3.45, 5.1, 0.1, {vidrio: CORT, marco: BLANCO, nx: 3, ny: 1});
  caja(4.25, 5.9, 3.35, 3.45, 0.02, 0.1, 'concreto', CONC);
  // Vertical pale strip with window
  pano('frente', 2.1, 2.75, 2.7, 7.2, 0.08, 'concreto', CONC);
  ventana('frente', 2.18, 2.67, 5.2, 7.1, 0.08, {vidrio: VID, marco: BLANCO, saliente: 0.04, ny: 2});
  ventana('frente', 2.18, 2.67, 2.85, 4.7, 0.08, {vidrio: VID, marco: BLANCO, saliente: 0.04, ny: 2});
  // Ground floor, hidden by the fence
  ventana('frente', 3.9, 5.8, 0.75, 2.25, 0.1, {vidrio: CORT, marco: BLANCO, nx: 3});
  caja(3.8, 5.9, 0.65, 0.75, 0.02, 0.1, 'concreto', CONC);
  pano('frente', 1.95, 2.95, 0, 2.2, 0.08, 'metal', 0x55483e);
  ventana('frente', 2.05, 2.85, 1.65, 2.1, 0.08, {vidrio: VID, marco: OSC, saliente: 0.03});

  // ---------- Windows on the oblique corner ----------
  const ob = (t, y, d) => [0.2 + 1.2 * t - 0.894 * d, y, 2.5 - 2.4 * t - 0.447 * d];
  const vob = (t0, t1, y0, y1) => {
    cuad(ob(t0, y0, 0.012), ob(t1, y0, 0.012), ob(t1, y1, 0.012), ob(t0, y1, 0.012), 'metal', OSC);
    const tm = (t0 + t1) / 2, g = 0.025;
    cuad(ob(t0 + g, y0 + 0.07, 0.025), ob(tm - 0.01, y0 + 0.07, 0.025), ob(tm - 0.01, y1 - 0.07, 0.025), ob(t0 + g, y1 - 0.07, 0.025), 'vidrio', VID);
    cuad(ob(tm + 0.01, y0 + 0.07, 0.025), ob(t1 - g, y0 + 0.07, 0.025), ob(t1 - g, y1 - 0.07, 0.025), ob(tm + 0.01, y1 - 0.07, 0.025), 'vidrio', VID);
  };
  vob(0.3, 0.72, 5.2, 6.8);
  vob(0.3, 0.72, 2.9, 4.4);

  // ---------- Left side ----------
  const lateral = [[3.2, 4.3], [5.3, 6.4], [7.5, 8.5]];
  for (const [a, b] of lateral) {
    ventana('izq', a, b, 5.2, 6.6, 0.2, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('izq', a, b, 2.9, 4.2, 0.2, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('izq', a, b, 0.9, 2.1, 0.2, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  for (const y of [0.9, 2.9, 5.2]) {
    ventana('izq', 10.6, 12.8, y, y + 1.3, 1.4, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('izq', 15.5, 16.7, y, y + 1.3, 0.1, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('izq', 18.8, 20.0, y, y + 1.3, 0.1, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('izq', 27.5, 28.7, y, y + 1.3, 0.1, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('izq', 30.8, 32.0, y, y + 1.3, 0.1, {vidrio: CORT, marco: BLANCO, nx: 2});
  }
  ventana('izq', 22.6, 25.0, 0.3, 2.2, 1.4, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('izq', 22.6, 25.0, 2.9, 4.3, 1.4, {vidrio: VID, marco: BLANCO, nx: 3});
  baranda('izq', 21.5, 26.3, 5.1, 1.45, {alto: 0.9, color: OSC, cada: 0.15});

  // ---------- Back ----------
  for (const y of [2.9, 5.2]) {
    ventana('fondo', 1.9, 3.3, y, y + 1.4, 36.3, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('fondo', 4.3, 5.7, y, y + 1.4, 36.3, {vidrio: CORT, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 1.9, 3.7, 0.1, 2.2, 36.3, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 4.5, 5.7, 0.9, 2.2, 36.3, {vidrio: VID, marco: BLANCO, nx: 2});
  // The right side is a blank brick party wall
}
