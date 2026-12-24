export const medidas = { ancho: 21.8, fondo: 37.6, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e2, W2 = 0xd6d7d6, CAP = 0xc3c5c4, ROOF = 0xc9cccb;
  const GRIS = 0x8b9093, OSC = 0x3c4043, VID = 0x55626a, MARCO = 0xb9bdbf;

  // Horizontal louvres: dark backing plus light slats
  function persiana(cara, a0, a1, y0, y1, p, n, color){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', OSC);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      pano(cara, a0, a1, y0 + i * h + h * 0.3, y0 + (i + 1) * h, p + s * 0.05, 'metal', color);
  }

  // ---------- Left volume with the sign and the terrace ----------
  caja(2.5, 5.1, 0, 3.5, 1.8, 14.1, 'liso', W);
  techo(2.55, 5, 1.85, 14, 3.52, 'concreto', 0xa9aba9);
  baranda('frente', 2.55, 5, 3.5, 1.9, {alto: 1.1, color: 0xd9dcdc, cada: 0.22});
  baranda('izq', 1.9, 14, 3.5, 2.6, {alto: 1.1, color: 0xd9dcdc, cada: 0.25});
  pano('frente', 2.8, 3.2, 2.5, 2.95, 1.77, 'liso', 0x1f5f92);
  aviso('frente', 3.28, 4.85, 2.5, 2.95, 1.77, 'Juan Bustos', {fondo: 0xe4e4e2, tinta: 0x26323c});
  persiana('izq', 5.2, 7.8, 1.1, 2.2, 2.5, 8, GRIS);

  // ---------- Main volume with the sloping roof ----------
  const xa = 5, xb = 12.2;
  caja(xa, xb, 0, 3.8, 2, 18, 'liso', W);
  for (const x of [xa, xb])
    cuad([x, 3.8, 2], [x, 6.4, 5.8], [x, 5.2, 18], [x, 3.8, 18], 'liso', W);
  inclinado(xa, xb, 3.8, 2, 6.4, 5.8, 'concreto', ROOF);
  inclinado(xa, xb, 6.4, 5.8, 5.2, 18, 'concreto', 0xb9bcbb);
  pano('fondo', xa, xb, 3.8, 5.2, 18, 'liso', W2);
  // Roof sheet joints
  for (let i = 1; i < 6; i++){
    const x = xa + (xb - xa) * i / 6;
    inclinado(x - 0.02, x + 0.02, 3.83, 2, 6.42, 5.8, 'liso', 0xaeb2b2);
  }
  // Pale edges of the slope
  inclinado(xa, xa + 0.18, 3.84, 2, 6.43, 5.8, 'liso', W);
  inclinado(xb - 0.18, xb, 3.84, 2, 6.43, 5.8, 'liso', W);
  // Upper window band facing the terrace
  ventana('izq', 9, 16, 3.95, 5.1, xa, {vidrio: VID, marco: 0xe8e8e6, nx: 5, ny: 1, grosor: 0.09});
  // Two narrow vents near the ridge
  pano('izq', 6.5, 6.65, 5.35, 5.75, xa - 0.02, 'liso', OSC);
  pano('izq', 6.9, 7.05, 5.35, 5.75, xa - 0.02, 'liso', OSC);
  ventana('der', 9, 15, 4.1, 5.0, xb, {vidrio: VID, marco: MARCO, nx: 4});

  // ---------- Projecting front box ----------
  caja(5.6, 13.1, 0, 0.28, 0.3, 2.1, 'concreto', 0x55585a);      // shadowed base
  caja(5.2, 11.1, 0.25, 1.25, 0, 0.18, 'liso', W);               // planter front
  caja(5.2, 5.38, 0.25, 1.25, 0.18, 2, 'liso', W);               // planter end
  caja(5.38, 11.1, 0.25, 1.08, 0.18, 1.35, 'concreto', 0x5d5145);// soil
  caja(5.5, 11, 1.05, 1.32, 0.3, 0.75, 'liso', 0x53663c);        // low planting
  caja(5.42, 5.95, 1.05, 1.95, 0.75, 1.25, 'liso', 0x4b6237);
  caja(6.2, 11.2, 0.25, 3.85, 1.3, 2.2, 'liso', W2);             // recessed wall
  caja(6.2, 11.1, 2.75, 3.95, 0.45, 2.3, 'liso', W);             // deep lintel
  caja(11.1, 13.3, 0.2, 3.95, 0, 4, 'liso', W);                  // solid right-hand mass
  caja(6.2, 6.42, 1.2, 2.8, 0.6, 1.4, 'liso', W);                // left jamb
  ventana('frente', 6.45, 11.05, 1.25, 2.72, 1.3, {vidrio: 0x707b81, marco: 0x9da2a4, nx: 3, ny: 1});
  for (let i = 0; i < 8; i++)
    pano('frente', 6.52, 10.98, 1.36 + i * 0.165, 1.43 + i * 0.165, 1.22, 'metal', 0x989da0);
  techo(6.25, 11.05, 0.5, 2.1, 3.97, 'concreto', CAP);

  // ---------- Louvred gate between the box and the garage ----------
  caja(13.2, 14.9, 0, 3.45, 3, 17.9, 'liso', W2);
  persiana('frente', 13.32, 14.78, 0.05, 3.3, 3, 18, GRIS);

  // ---------- Garage volume ----------
  caja(14.8, 21.5, 0, 3.6, 2.6, 17.8, 'liso', W);
  caja(14.75, 21.55, 3.55, 3.75, 2.52, 2.8, 'liso', CAP);
  caja(21.3, 21.55, 3.55, 3.75, 2.8, 17.8, 'liso', CAP);
  techo(14.9, 21.3, 2.8, 17.7, 3.62, 'concreto', 0xa3a5a3);
  pano('frente', 16.7, 21.1, 0, 2.5, 2.57, 'metal', 0x6f7476);
  rejilla(16.75, 21.05, 0.05, 2.45, 6, 4, (a0, a1, y0, y1, i, j) => {
    if (y0 > 1.8) ventana('frente', a0, a1, y0, y1, 2.55, {vidrio: 0x6d7a80, marco: 0xc2c5c5, grosor: 0.04, saliente: 0.03});
    else pano('frente', a0, a1, y0, y1, 2.53, 'metal', 0xa9adae);
  }, {margenX: 0.04, margenY: 0.04});
  pano('frente', 15.3, 16.2, 0.03, 2.15, 2.57, 'metal', 0xb4b8b9);
  // Rooflight set back on the garage roof
  caja(16, 19.5, 3.6, 4.1, 9, 12, 'liso', W2);
  techo(16.2, 19.3, 9.2, 11.8, 4.12, 'vidrio', VID);

  // ---------- Set-back left wing and entrance ----------
  caja(0.5, 5.3, 0, 3.7, 14, 25, 'liso', W);
  techo(0.6, 5, 14.1, 24.9, 3.72, 'concreto', 0xa9aba9);
  persiana('frente', 0.65, 1.45, 0.9, 2.9, 14, 12, GRIS);
  ventana('frente', 1.6, 2.4, 0.6, 2.8, 14, {vidrio: 0x3d484e, marco: 0x5a5f61});
  for (let i = 0; i < 4; i++)
    caja(0.7, 2.55, 0, 0.15 * (i + 1), 11.6 + i * 0.4, 14.05, 'concreto', 0xb5b3ac);
  persiana('izq', 16, 18.5, 1.1, 2.3, 0.5, 8, GRIS);
  ventana('izq', 20, 23, 1.1, 2.5, 0.5, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- Rear body (inferred) ----------
  caja(5.2, 21, 0, 4.1, 17.7, 32, 'liso', W2);
  techo(5.4, 20.8, 18.1, 31.8, 4.12, 'concreto', 0xa3a5a3);
  caja(5.2, 21, 4.05, 4.3, 31.8, 32.02, 'liso', CAP);
  caja(5.18, 5.4, 4.05, 4.3, 18.1, 31.8, 'liso', CAP);
  caja(20.8, 21.02, 4.05, 4.3, 17.8, 31.8, 'liso', CAP);
  rejilla(6, 20.2, 1, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  rejilla(25.8, 31.2, 1, 2.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 5.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  // The right side stays a blank party wall
}
