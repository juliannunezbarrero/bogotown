export const medidas = { ancho: 13.6, fondo: 26.2, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dfcc, BLANCO = 0xe9e8e2, AMARILLO = 0xd9ae55, VERDE = 0x2c5a48;
  const VERDE_OSC = 0x1f4236, TEJA_ROJA = 0xa9584a, TEJA_TAN = 0xb5805a;
  const LAD = 0xa8623f, VID = 0x35424a, GRIS = 0x8f8b82, OSC = 0x2a2b2a;

  // Sloped tile plane with raised tile courses
  function tejado(x0, x1, y0, z0, y1, z1, col, rib, paso){
    inclinado(x0, x1, y0, z0, y1, z1, 'ladrillo', col);
    const n = Math.floor((x1 - x0) / paso);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.3;
      inclinado(a, a + w * 0.42, y0 + 0.035, z0, y1 + 0.035, z1, 'liso', rib);
    }
  }

  // Striped green gate with pale vertical bars
  function porton(a0, a1, p){
    pano('frente', a0, a1, 0.05, 2.55, p - 0.02, 'metal', VERDE);
    const n = Math.max(3, Math.round((a1 - a0) / 0.27));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + (i + 0.5) * w;
      caja(c - 0.045, c + 0.045, 0.05, 2.5, p - 0.07, p, 'metal', 0xc9cfbd);
    }
    caja(a0, a1, 0.05, 0.17, p - 0.09, p, 'metal', VERDE_OSC);
    caja(a0, a1, 1.2, 1.3, p - 0.09, p, 'metal', VERDE_OSC);
    caja(a0, a1, 2.43, 2.55, p - 0.09, p, 'metal', VERDE_OSC);
  }

  // ---------- Front single-storey body ----------
  caja(0.1, 7.75, 0, 3.05, 0.35, 5.5, 'liso', CREMA);
  caja(7.75, 13.45, 0, 3.05, 2.05, 5.5, 'liso', CREMA);

  // Left front: piers, lintel and gates
  caja(0.1, 1.15, 0, 3.05, 0, 0.35, 'liso', BLANCO);
  caja(3.95, 4.3, 0, 2.6, 0, 0.35, 'liso', CREMA);
  caja(7.35, 7.75, 0, 3.05, 0, 0.35, 'liso', CREMA);
  caja(1.15, 7.35, 2.6, 3.05, 0, 0.35, 'liso', AMARILLO);
  porton(1.15, 3.95, 0.35);
  porton(4.3, 7.35, 0.35);

  // Right front, set back
  caja(7.75, 8.05, 0, 3.05, 1.75, 2.05, 'liso', CREMA);
  caja(10.45, 10.8, 0, 2.6, 1.75, 2.05, 'liso', CREMA);
  caja(13.1, 13.45, 0, 3.05, 1.75, 2.05, 'liso', CREMA);
  caja(8.05, 13.1, 2.6, 3.05, 1.75, 2.05, 'liso', AMARILLO);
  porton(8.05, 10.45, 2.05);
  caja(10.8, 13.1, 0, 0.9, 1.85, 2.05, 'ladrillo', LAD);
  pano('frente', 11.95, 12.9, 0.05, 2.45, 1.83, 'metal', OSC);
  ventana('frente', 10.95, 11.8, 1.0, 2.4, 2.05, {vidrio: VID, marco: 0xe8e6de, nx: 2, ny: 2});
  pano('frente', 11.95, 12.9, 0.9, 2.45, 2.02, 'metal', OSC);
  ventana('frente', 12.1, 12.75, 1.5, 2.3, 2.02, {vidrio: VID, marco: 0x4a4a46, nx: 2});

  // Front tiled roofs, red on the left and tan on the right
  tejado(0.1, 7.78, 2.95, -0.5, 4.6, 5.5, TEJA_ROJA, 0xbd7160, 0.36);
  tejado(7.78, 13.48, 3.02, 1.45, 4.5, 5.5, TEJA_TAN, 0xc99a72, 0.36);
  caja(0.1, 7.78, 2.83, 2.97, -0.5, -0.4, 'liso', 0x7c4a3a);
  caja(7.78, 13.48, 2.9, 3.04, 1.45, 1.55, 'liso', 0x85583c);
  cuad([0.1, 2.93, -0.45], [7.78, 2.93, -0.45], [7.78, 3.05, 0.02], [0.1, 3.05, 0.02], 'liso', 0xd8cdb4);
  cuad([7.78, 3.0, 1.5], [13.48, 3.0, 1.5], [13.48, 3.05, 1.77], [7.78, 3.05, 1.77], 'liso', 0xd8cdb4);
  // Side walls beneath the slopes
  cuad([0.1, 3.0, 0], [0.1, 3.0, 5.5], [0.1, 4.6, 5.5], [0.1, 3.08, 0], 'liso', BLANCO);
  cuad([7.75, 3.0, 0], [7.75, 3.0, 5.5], [7.75, 4.58, 5.5], [7.75, 3.08, 0], 'liso', CREMA);
  cuad([13.45, 3.0, 1.75], [13.45, 3.0, 5.5], [13.45, 4.5, 5.5], [13.45, 3.12, 1.75], 'ladrillo', LAD);

  // ---------- Two-storey body, set back ----------
  caja(0.1, 13.45, 0, 6.1, 5.5, 13.0, 'liso', AMARILLO);
  caja(0.1, 13.45, 5.9, 6.1, 5.42, 5.5, 'liso', BLANCO);
  rejilla(0.5, 13.05, 4.78, 5.78, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.5, {vidrio: VID, marco: 0xf0eee6, nx: 3});
  }, {margenX: 0.3, margenY: 0});

  // Gabled tile roof
  const zr = 9.25;
  tejado(0.1, 13.48, 6.05, 5.1, 7.2, zr, TEJA_TAN, 0xc58f69, 0.42);
  tejado(0.1, 13.48, 6.05, 13.05, 7.2, zr, TEJA_TAN, 0xc58f69, 0.42);
  caja(0.1, 13.48, 7.12, 7.28, zr - 0.12, zr + 0.12, 'ladrillo', 0x9a5a40);
  caja(0.1, 13.48, 5.95, 6.07, 5.1, 5.2, 'liso', 0x7c4a3a);
  cuad([0.1, 6.05, 5.1], [13.48, 6.05, 5.1], [13.48, 6.08, 5.5], [0.1, 6.08, 5.5], 'liso', 0xd8cdb4);
  for (const x of [0.1, 13.45]) {
    cuad([x, 6.05, 5.5], [x, 6.05, zr], [x, 7.2, zr], [x, 6.15, 5.5], 'liso', CREMA);
    cuad([x, 6.05, 13.0], [x, 6.05, zr], [x, 7.2, zr], [x, 6.08, 13.0], 'liso', CREMA);
  }
  // Party walls
  pano('izq', 5.5, 13.0, 0, 6.05, 0.09, 'liso', BLANCO);
  pano('der', 5.5, 13.0, 0, 6.05, 13.46, 'ladrillo', LAD);

  // Rear windows on the upper floor
  rejilla(0.5, 13.05, 4.1, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.0, {vidrio: VID, marco: 0xe8e6de, nx: 2});
  }, {margenX: 0.65, margenY: 0});

  // ---------- Low rear wings around the side patio ----------
  caja(3.2, 13.4, 0, 3.0, 13.0, 16.9, 'liso', CREMA);
  caja(3.2, 7.35, 0, 3.0, 16.9, 19.6, 'liso', CREMA);
  caja(0.15, 7.35, 0, 3.0, 19.6, 23.8, 'liso', CREMA);
  caja(0.15, 11.5, 0, 2.8, 23.8, 26.0, 'liso', BLANCO);
  techo(3.2, 13.4, 13.0, 16.9, 3.02, 'concreto', GRIS);
  techo(3.2, 7.35, 16.9, 19.6, 3.02, 'concreto', GRIS);
  techo(0.15, 7.35, 19.6, 23.8, 3.02, 'concreto', GRIS);
  techo(0.15, 11.5, 23.8, 26.0, 2.82, 'concreto', GRIS);

  // Parapets
  caja(13.25, 13.4, 3.0, 3.3, 13.0, 16.9, 'ladrillo', LAD);
  caja(7.35, 13.25, 3.0, 3.3, 16.75, 16.9, 'ladrillo', LAD);
  caja(3.2, 3.35, 3.0, 3.3, 13.0, 19.6, 'ladrillo', LAD);
  caja(7.2, 7.35, 3.0, 3.3, 16.9, 23.8, 'ladrillo', LAD);
  caja(0.15, 0.3, 3.0, 3.3, 19.6, 23.8, 'ladrillo', LAD);
  caja(0.15, 11.5, 2.8, 3.1, 25.85, 26.0, 'ladrillo', LAD);

  // Patio and rear openings
  ventana('izq', 13.8, 15.4, 1.0, 2.3, 3.2, {vidrio: VID, marco: 0xe8e6de, nx: 2});
  ventana('izq', 16.6, 18.4, 1.0, 2.3, 3.2, {vidrio: VID, marco: 0xe8e6de, nx: 2});
  ventana('der', 18.0, 19.8, 1.0, 2.3, 7.35, {vidrio: VID, marco: 0xe8e6de, nx: 2});
  ventana('der', 21.0, 22.6, 1.0, 2.3, 7.35, {vidrio: VID, marco: 0xe8e6de, nx: 2});
  ventana('fondo', 8.4, 10.0, 1.0, 2.3, 16.9, {vidrio: VID, marco: 0xe8e6de, nx: 2});
  pano('fondo', 11.0, 11.9, 0.05, 2.2, 16.92, 'metal', VERDE);

  // Rooftop water tank on the rear slab
  caja(10.8, 12.0, 3.0, 3.25, 14.4, 15.6, 'concreto', GRIS);
  caja(10.95, 11.85, 3.25, 4.2, 14.55, 15.45, 'liso', 0x3b4246);
}
