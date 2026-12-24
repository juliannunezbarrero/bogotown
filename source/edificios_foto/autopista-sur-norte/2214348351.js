export const medidas = { ancho: 20.1, fondo: 8.2, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x6f625b, LAD2 = 0x5c514c, ROJO = 0xa32a2b, ROJO2 = 0x7d2022;
  const GRIS = 0x8b8782, OSC = 0x34363a, VID = 0x3a4650, MARCO = 0x2b2c2e, CONC = 0x9a938a;
  const X0 = 4.1, X1 = 19.9, ZB = 8.1, H = 8.7, XS = 9.6;

  // Main volumes: recessed ground floor, upper storeys, set-back left wing
  caja(X0, X1, 0, 3.3, 0.5, ZB, 'liso', GRIS);
  caja(X0, X1, 3.3, H, 0, ZB, 'ladrillo', LAD);
  caja(0.15, X0, 0, 6.1, 4.75, ZB, 'ladrillo', LAD2);

  // Roofs
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, H + 0.02, 'concreto', 0x77736d);
  techo(0.35, X0, 4.95, ZB - 0.2, 6.12, 'concreto', 0x77736d);

  // Parapets and copings
  caja(X0, X1, H, 9.1, 0, 0.2, 'ladrillo', LAD);
  caja(X0, X1, H, 9.1, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, H, 9.1, 0.2, ZB - 0.2, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, H, 9.1, 0.2, ZB - 0.2, 'ladrillo', LAD);
  caja(X0, X1, 9.1, 9.2, -0.08, 0.25, 'concreto', CONC);
  caja(X0, X1, 9.1, 9.2, ZB - 0.25, ZB, 'concreto', CONC);
  caja(X0, X0 + 0.25, 9.1, 9.2, 0.25, ZB - 0.25, 'concreto', CONC);
  caja(X1 - 0.25, X1, 9.1, 9.2, 0.25, ZB - 0.25, 'concreto', CONC);
  caja(0.15, X0, 6.1, 6.4, 4.75, 4.95, 'concreto', CONC);
  caja(0.15, X0, 6.1, 6.4, ZB - 0.2, ZB, 'concreto', CONC);
  caja(0.15, 0.35, 6.1, 6.4, 4.95, ZB - 0.2, 'concreto', CONC);

  // Stair head on the roof
  caja(14.5, 17.2, H, 9.8, 5.2, 7.6, 'ladrillo', LAD2);
  caja(14.4, 17.3, 9.8, 9.9, 5.1, 7.7, 'concreto', CONC);

  // Brick piers and floor bands on the main facade
  const piers = [4.1, 9.4, 12.8, 16.2, 19.5];
  for (const x of piers) {
    caja(x, x + 0.4, 3.8, 9.1, -0.14, 0, 'ladrillo', LAD2);
  }
  for (let i = 0; i < 4; i++) {
    caja(piers[i] + 0.4, piers[i + 1], 6.08, 6.3, -0.08, 0, 'concreto', 0x7d756e);
  }

  // Left section: wide, finely divided windows
  for (const y of [4.25, 6.75]) {
    ventana('frente', 4.8, 9.1, y, y + 1.6, 0, {vidrio: VID, marco: MARCO, nx: 5, ny: 2});
    caja(4.7, 9.2, y - 0.12, y, -0.12, 0, 'concreto', CONC);
  }

  // Right section: paired windows with security bars
  for (let i = 1; i < 4; i++) {
    const a = piers[i] + 0.4, w = piers[i + 1] - a;
    for (const y of [4.25, 6.75]) {
      for (let k = 0; k < 2; k++) {
        const c = a + w * (k + 0.5) / 2;
        ventana('frente', c - 0.6, c + 0.6, y, y + 1.6, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
        caja(c - 0.68, c + 0.68, y - 0.12, y, -0.14, 0, 'concreto', CONC);
        baranda('frente', c - 0.6, c + 0.6, y, -0.1, {alto: 0.75, color: 0x25262a, cada: 0.2});
      }
    }
  }

  // Ground-floor columns
  caja(4.1, 4.5, 0, 3.3, 0, 0.5, 'liso', OSC);
  for (const x of [9.4, 12.8, 16.2, 19.5]) {
    caja(x, x + 0.4, 0, 3.3, 0, 0.5, 'liso', ROJO);
  }

  // Left shop: dark fascia with yellow lettering
  caja(4.1, XS, 2.75, 3.8, -0.25, 0.5, 'liso', OSC);
  aviso('frente', 4.6, 9.0, 2.9, 3.65, -0.27, 'Spring', {fondo: 0x34363a, tinta: 0xe2c52f});
  ventana('frente', 4.6, 6.9, 0.35, 2.7, 0.5, {vidrio: 0x2c3a42, marco: MARCO, nx: 2});
  ventana('frente', 7.1, 8.3, 0.05, 2.7, 0.5, {vidrio: 0x25323a, marco: MARCO, nx: 2});
  ventana('frente', 8.45, 9.3, 0.35, 2.7, 0.5, {vidrio: 0x2c3a42, marco: MARCO});

  // Right shops: continuous red fascia
  caja(XS, X1, 2.7, 3.8, -0.3, 0.5, 'liso', ROJO);
  caja(XS, X1, 3.8, 3.88, -0.34, 0, 'metal', ROJO2);
  caja(XS, X1, 2.62, 2.7, -0.34, 0.5, 'metal', ROJO2);

  // Shopfront bay
  ventana('frente', 9.95, 11.5, 0.4, 2.58, 0.5, {vidrio: 0x2c3a42, marco: ROJO2, nx: 2});
  ventana('frente', 11.6, 12.7, 0.05, 2.58, 0.5, {vidrio: 0x25323a, marco: ROJO2, nx: 2});
  pano('frente', 9.85, 11.55, 0, 0.38, 0.47, 'liso', ROJO2);

  // Roller-shutter bay
  caja(13.3, 16.1, 0, 2.55, 0.42, 0.5, 'metal', 0x77787a);
  for (let i = 1; i < 10; i++) {
    caja(13.3, 16.1, i * 0.25, i * 0.25 + 0.04, 0.38, 0.42, 'metal', 0x5b5c5f);
  }

  // Right bay: display window and entrance
  ventana('frente', 16.75, 18.2, 0.4, 2.58, 0.5, {vidrio: 0x2c3a42, marco: ROJO2, nx: 2});
  pano('frente', 16.65, 18.25, 0, 0.38, 0.47, 'liso', ROJO2);
  caja(18.4, 19.4, 0, 2.4, 0.42, 0.5, 'metal', 0x3b3032);
  ventana('frente', 18.6, 19.2, 1.4, 2.2, 0.42, {vidrio: VID, marco: MARCO});

  // Set-back left wing
  caja(0.5, 2.7, 0, 2.5, 4.67, 4.75, 'metal', 0x66686b);
  for (let i = 1; i < 9; i++) {
    caja(0.5, 2.7, i * 0.27, i * 0.27 + 0.04, 4.63, 4.67, 'metal', 0x505255);
  }
  caja(3.0, 3.85, 0, 2.3, 4.67, 4.75, 'metal', 0x3b3032);
  caja(0.15, X0, 2.85, 3.15, 4.6, 4.75, 'concreto', CONC);
  ventana('frente', 0.8, 3.5, 3.9, 5.3, 4.75, {vidrio: VID, marco: MARCO, nx: 3});

  // Exposed left side; the right side remains a blank party wall
  for (const y of [4.25, 6.75]) {
    ventana('izq', 1.5, 3.1, y, y + 1.5, X0, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Rear facade
  for (const y of [1.2, 4.3, 6.8]) {
    for (let i = 0; i < 4; i++) {
      const c = 6.1 + i * 3.9;
      ventana('fondo', c - 0.7, c + 0.7, y, y + 1.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  ventana('fondo', 1.4, 2.8, 3.9, 5.1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
}
