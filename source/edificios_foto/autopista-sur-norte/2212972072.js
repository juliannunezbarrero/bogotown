export const medidas = { ancho: 8.0, fondo: 18.0, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x8f553d, CON = 0xc9c2b4, BLANCO = 0xe4e2dc;
  const TEJA = 0x8a4b38, VID = 0x55646e, ZOC = 0x7d776d, PUERTA = 0x5a3d2b, MET = 0x4a4d4f;
  const H = 7.8, P = 2.6;
  // Massing: front right volume and long rear volume (L-shaped / stepped lot)
  const fx0 = 3.45, fx1 = 7.9, fz0 = 0, fz1 = 6.2;
  const rx0 = 0.1, rx1 = 5.9, rz0 = 2.75, rz1 = 17.9;
  caja(fx0, fx1, 0, H, fz0, fz1, 'ladrillo', LAD);
  caja(rx0, rx1, 0, H, rz0, rz1, 'ladrillo', LAD);

  // Front volume roof: ridge parallel to the street
  const fm = (fz0 + fz1) / 2, FR = 9.25;
  const eave = H - 0.25 * (FR - H) / (fm - fz0);
  inclinado(fx0, fx1, eave, -0.25, FR, fm, 'liso', TEJA);
  inclinado(fx0, fx1, FR, fm, H, fz1, 'liso', TEJA);
  for (const x of [fx0, fx1]) {
    cuad([x, H, fz0], [x, H, fm], [x, H, fz1], [x, FR, fm], 'ladrillo', LAD);
  }
  caja(fx0, fx1, 7.56, eave, -0.25, 0.04, 'liso', BLANCO);
  caja(fx0, fx1, FR - 0.08, FR + 0.05, fm - 0.1, fm + 0.1, 'liso', LAD2);

  // Rear volume roof: ridge running into the lot
  const rm = (rx0 + rx1) / 2, RR = 8.95;
  cuad([rx0, H, rz0], [rm, RR, rz0], [rm, RR, rz1], [rx0, H, rz1], 'liso', TEJA);
  cuad([rm, RR, rz0], [rx1, H, rz0], [rx1, H, rz1], [rm, RR, rz1], 'liso', TEJA);
  for (const z of [rz0, rz1]) {
    cuad([rx0, H, z], [rm, H, z], [rx1, H, z], [rm, RR, z], 'ladrillo', LAD);
  }
  caja(rm - 0.1, rm + 0.1, RR - 0.08, RR + 0.05, rz0, rz1, 'liso', LAD2);

  // Plinths and floor bands on the street-facing walls
  caja(fx0, fx1, 0, 0.35, -0.05, 0.05, 'concreto', ZOC);
  caja(rx0, fx0, 0, 0.35, rz0 - 0.05, rz0 + 0.05, 'concreto', ZOC);
  for (let k = 1; k < 3; k++) {
    caja(fx0, fx1, k * P - 0.1, k * P + 0.1, -0.06, 0.05, 'concreto', CON);
    caja(rx0, fx0, k * P - 0.1, k * P + 0.1, rz0 - 0.06, rz0 + 0.05, 'concreto', CON);
  }
  caja(rx0, fx0, H - 0.15, H + 0.02, rz0 - 0.08, rz0 + 0.05, 'liso', BLANCO);

  const op = { vidrio: VID, marco: BLANCO };
  // Main facade, ground floor: garage door and window
  caja(3.75, 6.05, 0, 2.2, -0.07, 0.05, 'metal', BLANCO);
  for (let i = 1; i < 6; i++) {
    caja(3.8, 6.0, i * 0.36, i * 0.36 + 0.03, -0.09, -0.05, 'metal', 0xb5b4af);
  }
  ventana('frente', 6.4, 7.55, 0.95, 2.15, 0, { ...op, nx: 2 });
  caja(6.3, 7.65, 0.84, 0.94, -0.12, 0.05, 'concreto', CON);
  // Upper storeys
  for (let k = 1; k < 3; k++) {
    const y = k * P;
    ventana('frente', 3.85, 5.45, y + 0.85, y + 2.15, 0, { ...op, nx: 3 });
    ventana('frente', 5.95, 7.55, y + 0.85, y + 2.15, 0, { ...op, nx: 3 });
    for (const x of [3.85, 5.95]) {
      caja(x - 0.08, x + 1.68, y + 0.74, y + 0.84, -0.12, 0.05, 'concreto', CON);
    }
  }

  // Recessed left section: entrance, canopy and windows
  caja(2.1, 3.1, 0, 2.15, rz0 - 0.07, rz0 + 0.05, 'liso', PUERTA);
  caja(2.88, 2.95, 0.95, 1.15, rz0 - 0.11, rz0 - 0.05, 'metal', MET);
  caja(1.9, 3.4, 2.24, 2.36, rz0 - 0.8, rz0 + 0.05, 'concreto', CON);
  caja(1.95, 3.25, 0, 0.12, rz0 - 0.5, rz0 + 0.05, 'concreto', ZOC);
  ventana('frente', 0.5, 1.7, 0.95, 2.15, rz0, { ...op, nx: 2 });
  for (let k = 1; k < 3; k++) {
    const y = k * P;
    ventana('frente', 0.75, 2.75, y + 0.85, y + 2.15, rz0, { ...op, nx: 3 });
    caja(0.67, 2.83, y + 0.74, y + 0.84, rz0 - 0.12, rz0 + 0.05, 'concreto', CON);
  }

  // Side facades
  for (let k = 0; k < 3; k++) {
    const y = k * P;
    if (k > 0) {
      ventana('der', 2.4, 3.8, y + 0.9, y + 2.1, fx1, { ...op, nx: 2 });
      ventana('izq', 0.8, 1.8, y + 0.9, y + 2.1, fx0, { ...op });
      for (const z of [5.0, 9.0, 13.5]) {
        ventana('izq', z, z + 1.4, y + 0.9, y + 2.1, rx0, { ...op, nx: 2 });
      }
    }
    for (const z of [7.6, 11.0, 14.6]) {
      ventana('der', z, z + 1.5, y + 0.9, y + 2.1, rx1, { ...op, nx: 2 });
    }
    // Back facade
    ventana('fondo', 0.8, 2.4, y + 0.9, y + 2.1, rz1, { ...op, nx: 2 });
    if (k > 0) ventana('fondo', 3.5, 5.1, y + 0.9, y + 2.1, rz1, { ...op, nx: 2 });
  }
  caja(3.8, 4.75, 0, 2.1, rz1 - 0.05, rz1 + 0.05, 'metal', MET);
  for (let k = 1; k < 3; k++) {
    caja(rx0, rx1, k * P - 0.1, k * P + 0.1, rz1 - 0.05, rz1 + 0.05, 'concreto', CON);
    caja(fx1 - 0.05, fx1 + 0.05, k * P - 0.1, k * P + 0.1, fz0, fz1, 'concreto', CON);
    caja(rx0 - 0.05, rx0 + 0.05, k * P - 0.1, k * P + 0.1, rz0, rz1, 'concreto', CON);
  }

  // Downpipe at the inner corner
  caja(3.3, 3.4, 2.36, 7.65, rz0 - 0.1, rz0 + 0.02, 'metal', BLANCO);
}
