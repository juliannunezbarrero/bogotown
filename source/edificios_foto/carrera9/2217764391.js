export const medidas = { ancho: 12.5, fondo: 18.9, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9a4032, ROJO2 = 0x7f3128, CREMA = 0xc9c4b8, BLANCO = 0xe2e0d8;
  const VID = 0x4d5a60, TEJA = 0x84452f, ZOC = 0x6b3029, GRIS = 0xa8a59c;
  const X0 = 0.2, X1 = 12.3, Z0 = 0.3, Z1 = 18.6, XE = 3.1, ZE = 1.8, H = 6.6;

  // Main volumes, with a recessed entrance bay on the left
  caja(XE, X1, 0, H, Z0, Z1, 'ladrillo', ROJO);
  caja(X0, XE, 0, 3.2, ZE, Z1, 'ladrillo', ROJO);
  caja(X0, XE, 3.2, H, Z0, Z1, 'ladrillo', ROJO);
  caja(X0, 0.5, 0, 3.2, Z0, ZE, 'ladrillo', ROJO2);
  caja(0.5, XE, 0, 0.75, Z0, ZE, 'concreto', GRIS);

  // Entrance steps
  for (let i = 0; i < 5; i++) {
    caja(0.5, XE, 0, 0.15 * (i + 1), -1.2 + i * 0.3, -0.9 + i * 0.3, 'concreto', 0xc2beb3);
  }
  // Stair side walls
  caja(X0, 0.5, 0, 0.95, -1.2, Z0, 'ladrillo', ROJO2);
  caja(XE, XE + 0.25, 0, 0.95, -1.2, Z0, 'ladrillo', ROJO2);
  baranda('der', -1.15, 0.25, 0.95, 0.35, {alto: 0.6, color: 0x35383a, cada: 0.25});
  baranda('der', -1.15, 0.25, 0.95, XE + 0.12, {alto: 0.6, color: 0x35383a, cada: 0.25});

  // Door and glazed side panel
  pano('frente', 0.75, 1.8, 0.75, 2.9, ZE - 0.03, 'liso', 0x4b2d22);
  ventana('frente', 0.95, 1.6, 1.75, 2.7, ZE - 0.04, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  ventana('frente', 1.95, 2.95, 0.8, 2.9, ZE, {vidrio: VID, marco: BLANCO, nx: 2, ny: 3});

  // Plinth
  caja(XE + 0.25, X1 + 0.06, 0, 0.65, Z0 - 0.08, Z0, 'ladrillo', ZOC);
  caja(X0 - 0.06, X0, 0, 0.65, Z0, Z1, 'ladrillo', ZOC);
  caja(X1, X1 + 0.06, 0, 0.65, Z0, Z1, 'ladrillo', ZOC);
  caja(X0, X1, 0, 0.65, Z1, Z1 + 0.06, 'ladrillo', ZOC);

  // Pale band between floors
  caja(X0 - 0.1, X1 + 0.1, 3.15, 3.65, Z0 - 0.2, Z0, 'concreto', CREMA);
  caja(X0 - 0.1, X0, 3.15, 3.65, Z0, Z1, 'concreto', CREMA);
  caja(X1, X1 + 0.1, 3.15, 3.65, Z0, Z1, 'concreto', CREMA);
  caja(X0 - 0.1, X1 + 0.1, 3.15, 3.65, Z1, Z1 + 0.1, 'concreto', CREMA);

  // Front: wide multi-pane windows between brick piers
  const paso = (X1 - XE) / 3;
  for (let i = 0; i < 3; i++) {
    const a = XE + i * paso + 0.38, b = XE + (i + 1) * paso - 0.38;
    ventana('frente', a, b, 1.05, 2.95, Z0, {vidrio: VID, marco: BLANCO, nx: 5, ny: 3});
    caja(a - 0.1, b + 0.1, 0.93, 1.05, Z0 - 0.14, Z0, 'concreto', CREMA);
    ventana('frente', a, b, 4.25, 5.95, Z0, {vidrio: VID, marco: BLANCO, nx: 5, ny: 2});
    caja(a - 0.1, b + 0.1, 4.13, 4.25, Z0 - 0.14, Z0, 'concreto', CREMA);
  }
  ventana('frente', 0.75, 2.75, 4.25, 5.95, Z0, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2});
  caja(0.65, 2.85, 4.13, 4.25, Z0 - 0.14, Z0, 'concreto', CREMA);
  const pil = [XE + 0.25, XE + paso, XE + 2 * paso, X1 - 0.17];
  for (let i = 0; i < pil.length; i++) {
    const c = pil[i];
    caja(c - 0.17, c + 0.17, 0, 3.15, Z0 - 0.12, Z0, 'ladrillo', ROJO2);
    caja(c - 0.17, c + 0.17, 3.65, H, Z0 - 0.12, Z0, 'ladrillo', ROJO2);
  }

  // Side facades
  const pz = (Z1 - Z0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = Z0 + i * pz + 0.75, b = Z0 + (i + 1) * pz - 0.75;
    for (let f = 0; f < 2; f++) {
      const y0 = f ? 4.25 : 1.05, y1 = f ? 5.95 : 2.95;
      ventana('der', a, b, y0, y1, X1, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2});
      caja(X1, X1 + 0.13, y0 - 0.12, y0, a - 0.1, b + 0.1, 'concreto', CREMA);
      if (i > 0) {
        ventana('izq', a, b, y0, y1, X0, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2});
        caja(X0 - 0.13, X0, y0 - 0.12, y0, a - 0.1, b + 0.1, 'concreto', CREMA);
      }
    }
  }

  // Back facade
  const pf = (X1 - X0) / 4;
  for (let i = 0; i < 4; i++) {
    const a = X0 + i * pf + 0.65, b = X0 + (i + 1) * pf - 0.65;
    ventana('fondo', a, b, 4.25, 5.95, Z1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
    if (i === 1) {
      pano('fondo', a + 0.2, b - 0.2, 0, 2.5, Z1 + 0.08, 'metal', 0x4a4d4e);
    } else {
      ventana('fondo', a, b, 1.25, 2.95, Z1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
    }
  }

  // Eaves and hipped tile roof
  caja(0, 12.5, H, 6.82, 0, 18.9, 'liso', CREMA);
  const e = 6.82, r = 8.4, xa = 6.1, xb = 6.4, za = 5.6, zb = 13.3;
  cuad([0, e, 0], [12.5, e, 0], [xb, r, za], [xa, r, za], 'liso', TEJA);
  cuad([12.5, e, 18.9], [0, e, 18.9], [xa, r, zb], [xb, r, zb], 'liso', TEJA);
  cuad([0, e, 18.9], [0, e, 0], [xa, r, za], [xa, r, zb], 'liso', 0x7c402c);
  cuad([12.5, e, 0], [12.5, e, 18.9], [xb, r, zb], [xb, r, za], 'liso', 0x7c402c);
  caja(xa, xb, r - 0.1, r + 0.06, za, zb, 'liso', 0x6d3826);

  // Chimney
  caja(8.6, 9.3, 6.8, 8.6, 11.4, 12.1, 'ladrillo', ROJO2);
  caja(8.5, 9.4, 8.6, 8.75, 11.3, 12.2, 'concreto', GRIS);

  // Downpipes
  caja(X1, X1 + 0.1, 0, H, 0.42, 0.52, 'metal', BLANCO);
  caja(X0 - 0.1, X0, 0, H, 18.3, 18.4, 'metal', BLANCO);
}
