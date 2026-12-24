export const medidas = { ancho: 20.4, fondo: 12.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The house is hidden by the hedge in every photo: low two-storey volume, inferred.
  const LAD = 0x9a6248, CON = 0xb5ada0, TEJA = 0x7d4a38, MAR = 0xe4e0d6, VID = 0x33424a, MAD = 0x5b3d2a;
  const op = (nx, ny) => ({ vidrio: VID, marco: MAR, nx: nx, ny: ny });

  // Volumes, following the cadastral outline
  const H = 5.3;
  caja(0.2, 17.0, 0, H, 0, 8.8, 'ladrillo', LAD);
  caja(0.45, 3.6, 0, 5.1, 8.8, 9.85, 'ladrillo', LAD);
  caja(6.95, 9.4, 0, 2.9, 8.8, 9.15, 'ladrillo', LAD);
  caja(13.1, 16.6, 0, 5.1, 8.8, 9.8, 'ladrillo', LAD);
  caja(17.0, 20.1, 0, 3.0, 2.0, 12.3, 'ladrillo', LAD);
  caja(16.6, 17.0, 0, 3.0, 8.8, 12.3, 'ladrillo', LAD);

  // Copings of the flat-roofed volumes
  caja(0.45, 3.6, 5.1, 5.25, 8.8, 9.88, 'concreto', CON);
  caja(6.95, 9.4, 2.9, 3.0, 8.8, 9.17, 'concreto', CON);
  caja(13.1, 16.6, 5.1, 5.25, 8.8, 9.8, 'concreto', CON);
  caja(17.0, 20.1, 3.0, 3.2, 2.0, 12.3, 'concreto', CON);
  caja(16.6, 17.0, 3.0, 3.2, 8.8, 12.3, 'concreto', CON);

  // Eaves and gabled tile roof
  const yE = 5.45, yR = 7.0, zR = 4.2;
  caja(0.2, 17.0, H, yE, -0.4, 8.8, 'liso', MAR);
  cuad([0.2, yE, -0.4], [17.0, yE, -0.4], [17.0, yR, zR], [0.2, yR, zR], 'liso', TEJA);
  cuad([0.2, yR, zR], [17.0, yR, zR], [17.0, yE, 8.8], [0.2, yE, 8.8], 'liso', TEJA);
  for (const x of [0.2, 17.0]) {
    cuad([x, yE, -0.4], [x, yR, zR], [x, yE, 8.8], [x, yE, zR], 'ladrillo', LAD);
  }
  caja(0.2, 17.0, 6.93, 7.07, 4.08, 4.32, 'liso', 0x6b3d2e);
  for (let i = 1; i < 28; i++) {
    const x = 0.2 + i * 0.6;
    cuad([x - 0.04, yE + 0.03, -0.38], [x + 0.04, yE + 0.03, -0.38],
         [x + 0.04, yR + 0.03, zR], [x - 0.04, yR + 0.03, zR], 'liso', 0x6b3d2e);
  }

  // Chimney
  caja(12.6, 13.5, 5.45, 7.45, 5.0, 5.7, 'ladrillo', LAD);
  caja(12.5, 13.6, 7.45, 7.6, 4.9, 5.8, 'concreto', CON);

  // Main facade: plinth and floor band
  caja(0.2, 17.0, 0, 0.35, -0.05, 0, 'concreto', CON);
  caja(0.2, 17.0, 2.65, 2.85, -0.06, 0, 'concreto', CON);

  // Main facade: five bays
  const paso = 16.8 / 5;
  for (let i = 0; i < 5; i++) {
    const c = 0.2 + paso * (i + 0.5);
    ventana('frente', c - 1.0, c + 1.0, 3.6, 4.9, 0, op(3, 1));
    caja(c - 1.1, c + 1.1, 3.5, 3.6, -0.12, 0, 'concreto', CON);
    if (i !== 2) {
      ventana('frente', c - 1.0, c + 1.0, 0.95, 2.35, 0, op(3, 1));
      caja(c - 1.1, c + 1.1, 0.85, 0.95, -0.12, 0, 'concreto', CON);
    }
  }

  // Entrance
  caja(7.9, 9.0, 0, 2.2, -0.08, 0, 'liso', MAD);
  caja(8.78, 8.86, 0.9, 1.2, -0.13, -0.08, 'metal', 0xb8b8b0);
  ventana('frente', 9.05, 9.5, 0.2, 2.2, 0, op(1, 3));
  caja(7.5, 9.7, 2.4, 2.55, -0.9, 0, 'concreto', CON);
  caja(7.6, 9.6, 0, 0.14, -0.8, 0, 'concreto', CON);

  // Set-back side wing with garage door
  caja(17.4, 19.8, 0, 2.3, 1.94, 2.0, 'liso', MAD);
  for (let i = 1; i < 6; i++) {
    caja(17.4, 19.8, i * 0.38, i * 0.38 + 0.04, 1.91, 1.94, 'liso', 0x442c1e);
  }

  // Left side
  ventana('izq', 1.6, 3.0, 3.6, 4.9, 0.2, op(2, 1));
  ventana('izq', 5.6, 7.0, 3.6, 4.9, 0.2, op(2, 1));
  ventana('izq', 1.6, 3.0, 0.95, 2.35, 0.2, op(2, 1));
  ventana('izq', 5.6, 7.0, 0.95, 2.35, 0.2, op(2, 1));

  // Right side
  ventana('der', 3.4, 4.8, 3.7, 4.9, 17.0, op(2, 1));
  ventana('der', 6.2, 7.6, 3.7, 4.9, 17.0, op(2, 1));
  ventana('der', 4.5, 5.9, 1.1, 2.3, 20.1, op(2, 1));
  ventana('der', 8.5, 9.9, 1.1, 2.3, 20.1, op(2, 1));

  // Back
  ventana('fondo', 1.2, 2.8, 3.5, 4.7, 9.85, op(2, 1));
  ventana('fondo', 1.2, 2.8, 0.95, 2.35, 9.85, op(2, 1));
  ventana('fondo', 4.3, 6.2, 3.6, 4.9, 8.8, op(3, 1));
  ventana('fondo', 4.3, 6.2, 0.95, 2.35, 8.8, op(3, 1));
  ventana('fondo', 7.3, 9.0, 3.6, 4.9, 8.8, op(2, 1));
  ventana('fondo', 7.3, 9.0, 0.95, 2.35, 9.15, op(2, 1));
  ventana('fondo', 10.2, 12.2, 3.6, 4.9, 8.8, op(3, 1));
  ventana('fondo', 10.2, 12.2, 0.1, 2.3, 8.8, op(3, 1));
  ventana('fondo', 14.0, 15.7, 3.5, 4.7, 9.8, op(2, 1));
  ventana('fondo', 14.0, 15.7, 0.95, 2.35, 9.8, op(2, 1));
  caja(17.5, 18.4, 0, 2.1, 12.3, 12.35, 'liso', MAD);
}
