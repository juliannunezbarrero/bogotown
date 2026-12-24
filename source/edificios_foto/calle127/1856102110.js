export const medidas = { ancho: 37.3, fondo: 15.0, alto: 20.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa39b8f, BEIGE = 0xb3a48d, LADR = 0x9c755a, CLARO = 0xc2beb4;
  const OSC = 0x2b2a2b, VID = 0x33404a, LAMA = 0x4a3932, VERDE = 0x54703a, TECHO = 0x85817a;
  const B = 4.4, P = 3.35, H = 2.45, TOP = 17.9, ALTO = 18.4;
  const zi = 0.7;

  // Main volumes (upper floors)
  caja(2.6, 12, 3.2, TOP, zi, 8.5, 'concreto', BEIGE);
  caja(12, 28.9, 3.2, TOP, zi, 14.9, 'concreto', GRIS);
  caja(28.9, 37.2, 3.2, TOP, zi, 8.5, 'concreto', GRIS);

  // Recessed ground floor
  caja(2.6, 12, 0, 3.2, 2.6, 8.5, 'concreto', 0x8d8376);
  caja(12, 28.9, 0, 3.2, 2.6, 14.9, 'concreto', 0x8d8376);
  caja(28.9, 37.2, 0, 3.2, 6.3, 8.5, 'concreto', 0x6f6a63);

  // Long concrete fascia over the ground floor
  caja(2.6, 28.9, 3.1, 4.4, -0.9, zi, 'concreto', BEIGE);

  // Bays with deep recessed windows and planters
  function cuerpo(x0, w0, w1, x1, color){
    caja(x0, w0, 3.2, TOP, 0, zi, 'concreto', color);
    caja(w1, x1, 3.2, TOP, 0, zi, 'concreto', color);
    caja(w0, w1, 3.2, B, 0, zi, 'concreto', color);
    for (let f = 0; f < 4; f++){
      const y = B + f * P;
      const sup = f < 3 ? y + P : TOP;
      caja(w0, w1, y + H, sup, 0, zi, 'concreto', color);
      ventana('frente', w0 + 0.03, w1 - 0.03, y + 0.05, y + 1.65, zi, {vidrio: VID, marco: OSC, nx: 5});
      ventana('frente', w0 + 0.03, w1 - 0.03, y + 1.65, y + H - 0.03, zi, {vidrio: VID, marco: OSC, nx: 5});
      caja(w0 + 0.05, w1 - 0.05, y, y + 0.22, 0.12, 0.5, 'concreto', 0x6d665c);
      for (let k = 0; k < 9; k++){
        const s = (w1 - w0 - 0.4) / 9, a = w0 + 0.2 + k * s;
        caja(a, a + s * 0.8, y + 0.2, y + 0.38 + ((k * 5 + f * 3) % 4) * 0.07, 0.18, 0.44, 'liso', VERDE);
      }
    }
  }
  cuerpo(2.6, 5.0, 9.8, 11.2, BEIGE);
  cuerpo(28.9, 29.3, 34.6, 37.2, GRIS);

  // Centre-left brick section with ribbon windows
  caja(11.2, 16.8, 4.4, 17.0, 0.3, zi, 'ladrillo', LADR);
  for (let f = 0; f < 4; f++){
    const y = B + f * P;
    ventana('frente', 11.8, 16.3, y + 0.55, y + 2.35, 0.3, {vidrio: VID, marco: OSC, nx: 4});
  }

  // Louvred box, with glazing above and below
  caja(16.8, 23.4, 7.5, 15.2, -0.3, zi, 'metal', LAMA);
  for (let k = 0; k < 25; k++){
    const y = 7.55 + k * 0.305;
    caja(16.8, 23.4, y, y + 0.13, -0.45, -0.3, 'metal', 0x5d483d);
  }
  for (let k = 0; k <= 6; k++){
    const x = 16.8 + k * 1.085;
    caja(x, x + 0.09, 7.5, 15.2, -0.5, -0.3, 'metal', 0x382b26);
  }
  ventana('frente', 16.9, 23.3, 4.6, 7.3, zi, {vidrio: VID, marco: OSC, nx: 6, ny: 2});
  ventana('frente', 16.9, 23.3, 15.35, 16.95, zi, {vidrio: VID, marco: OSC, nx: 6});

  // Narrow vertical strip of dark windows
  for (let f = 0; f < 4; f++){
    const y = B + f * P;
    ventana('frente', 23.5, 24.6, y + 0.15, y + 2.55, zi, {vidrio: VID, marco: OSC, ny: 2});
    if (f > 0) pano('frente', 23.45, 24.65, y - 0.75, y + 0.1, zi - 0.03, 'liso', 0x6e6257);
  }

  // Brick tower with slit windows
  caja(24.7, 28.9, 4.4, 17.0, 0.1, zi, 'ladrillo', LADR);
  for (let f = 0; f < 4; f++){
    const y = B + f * P;
    ventana('frente', 27.6, 28.85, y + 1.7, y + 2.2, 0.1, {vidrio: 0x20262b, marco: OSC, grosor: 0.05});
  }

  // Continuous top concrete beam over the centre
  caja(11.2, 28.9, 17.0, TOP, 0, zi, 'concreto', GRIS);

  // Left end: open concrete frames with diagonal stairs
  const niveles = [3.2, 4.4 + P - 0.6, 4.4 + 2 * P - 0.6, 4.4 + 3 * P - 0.6, 17.3];
  for (const z of [0.8, 4.1, 7.4]){
    caja(0.1, 0.65, 0, 17.3, z, z + 0.55, 'concreto', CLARO);
  }
  for (let i = 0; i < niveles.length; i++){
    const y = niveles[i];
    caja(0.1, 2.6, y, y + 0.5, 0.8, 7.95, 'concreto', CLARO);
    if (i < 4){
      const y2 = niveles[i + 1];
      baranda('izq', 1.35, 4.1, y + 0.5, 0.35, {alto: 0.95, color: OSC, cada: 0.35});
      baranda('izq', 4.65, 7.4, y + 0.5, 0.35, {alto: 0.95, color: OSC, cada: 0.35});
      baranda('frente', 0.65, 2.6, y + 0.5, 1.0, {alto: 0.95, color: OSC, cada: 0.35});
      // stair flights
      cuad([0.8, y + 0.5, 1.4], [2.6, y + 0.5, 1.4], [2.6, y2, 7.2], [0.8, y2, 7.2], 'concreto', 0x77726a);
      cuad([0.8, y + 0.5, 1.4], [0.8, y + 1.2, 1.4], [0.8, y2 + 0.5, 7.2], [0.8, y2, 7.2], 'liso', 0x3a3836);
      ventana('izq', 3.0, 6.0, y + 0.7, y + 2.5, 2.6, {vidrio: VID, marco: OSC, nx: 3});
    }
  }
  caja(0.1, 2.6, 0, 1.1, 1.35, 7.4, 'concreto', 0x969085);

  // Ground floor glazing, columns and entrance
  for (let k = 0; k < 8; k++){
    const a = 3.0 + k * 3.2;
    if (k === 5) continue;
    ventana('frente', a, a + 2.9, 0.45, 2.95, 2.6, {vidrio: 0x27313a, marco: OSC, nx: 3, ny: 2});
  }
  ventana('frente', 19.0, 20.4, 0.05, 2.7, 2.6, {vidrio: 0x3a4a55, marco: 0x6b6862, grosor: 0.09});
  ventana('frente', 20.4, 21.8, 0.05, 2.7, 2.6, {vidrio: 0x3a4a55, marco: 0x6b6862, grosor: 0.09});
  caja(18.6, 22.2, 0, 0.14, 1.2, 2.6, 'concreto', 0x9a948a);
  caja(18.6, 22.2, 2.75, 2.95, 1.6, 2.6, 'metal', 0x4a4541);
  for (const x of [2.7, 9.2, 15.6, 22.4, 28.4]){
    caja(x, x + 0.45, 0, 3.2, 0.2, 0.75, 'concreto', BEIGE);
  }

  // Right end: open ground level on columns, tied to the rear wall by ceiling beams
  for (const x of [29.0, 32.9, 36.65]){
    caja(x, x + 0.5, 0, 3.2, 0.2, 0.9, 'concreto', GRIS);
    caja(x, x + 0.5, 0, 3.2, 4.4, 5.0, 'concreto', GRIS);
    caja(x, x + 0.5, 2.8, 3.2, 0.9, 4.4, 'concreto', GRIS);
    caja(x, x + 0.5, 2.8, 3.2, 5.0, 6.35, 'concreto', GRIS);
  }
  ventana('frente', 30.0, 32.6, 0.9, 2.7, 6.3, {vidrio: 0x27313a, marco: OSC, nx: 3});
  pano('frente', 33.6, 36.3, 0, 2.6, 6.27, 'metal', 0x4c4a47);

  // Right side: mostly blank concrete with floor joints
  for (let f = 0; f < 4; f++){
    const y = B + f * P;
    pano('der', 0, 8.5, y - 0.06, y, 37.22, 'liso', 0x7f786e);
    ventana('der', 5.6, 7.0, y + 0.9, y + 2.2, 37.2, {vidrio: VID, marco: OSC, nx: 2});
  }

  // Back facades
  for (let f = 0; f < 4; f++){
    const y = B + f * P;
    rejilla(3.0, 11.6, y + 0.6, y + 2.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 8.5, {vidrio: VID, marco: OSC, nx: 3});
    }, {margenX: 0.3, margenY: 0});
    rejilla(12.4, 28.5, y + 0.6, y + 2.4, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 14.9, {vidrio: VID, marco: OSC, nx: 3});
    }, {margenX: 0.3, margenY: 0});
    rejilla(29.3, 36.8, y + 0.6, y + 2.4, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 8.5, {vidrio: VID, marco: OSC, nx: 3});
    }, {margenX: 0.4, margenY: 0});
    ventana('izq', 10.2, 13.2, y + 0.6, y + 2.4, 12, {vidrio: VID, marco: OSC, nx: 3});
    ventana('der', 10.2, 13.2, y + 0.6, y + 2.4, 28.9, {vidrio: VID, marco: OSC, nx: 3});
  }
  for (let k = 0; k < 4; k++){
    ventana('fondo', 13 + k * 4, 15.6 + k * 4, 0.9, 2.7, 14.9, {vidrio: VID, marco: OSC, nx: 2});
  }

  // Roof surfaces and parapets
  techo(2.6, 12, 0.2, 8.4, TOP + 0.02, 'concreto', TECHO);
  techo(12, 28.9, 0.2, 14.8, TOP + 0.02, 'concreto', TECHO);
  techo(28.9, 37.1, 0.2, 8.4, TOP + 0.02, 'concreto', TECHO);
  caja(2.6, 11.2, TOP, ALTO, 0, 0.25, 'concreto', BEIGE);
  caja(11.2, 37.2, TOP, ALTO, 0, 0.25, 'concreto', GRIS);
  caja(2.6, 2.85, TOP, ALTO, 0.25, 8.5, 'concreto', BEIGE);
  caja(2.85, 12, TOP, ALTO, 8.25, 8.5, 'concreto', BEIGE);
  caja(12, 12.25, TOP, ALTO, 8.5, 14.9, 'concreto', GRIS);
  caja(12.25, 28.9, TOP, ALTO, 14.65, 14.9, 'concreto', GRIS);
  caja(28.65, 28.9, TOP, ALTO, 8.5, 14.65, 'concreto', GRIS);
  caja(28.9, 37.2, TOP, ALTO, 8.25, 8.5, 'concreto', GRIS);
  caja(36.95, 37.2, TOP, ALTO, 0.25, 8.25, 'concreto', GRIS);
  baranda('frente', 11.4, 28.7, ALTO, 0.12, {alto: 0.5, color: 0x77746e, cada: 1.2});

  // Set-back stair head and rooftop equipment
  caja(20.5, 25.5, TOP, 19.9, 8.5, 13, 'concreto', GRIS);
  techo(20.5, 25.5, 8.5, 13, 19.92, 'concreto', TECHO);
  pano('frente', 21.2, 22.2, TOP + 0.05, 19.7, 8.47, 'metal', 0x55524e);
  caja(14.5, 16.5, TOP, 19.0, 9, 10.6, 'metal', 0x9a9a96);
  caja(17.2, 18.6, TOP, 18.9, 9, 10.6, 'metal', 0x8b8b88);
}
