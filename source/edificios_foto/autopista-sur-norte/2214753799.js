// NOTE: in all four photos the building is hidden behind trees and vegetation.
// Only the lot outline is known (cadastre). Height, storeys, windows, materials
// and colours below are a plausible inference, not a reading of the real facade.
export const medidas = { ancho: 23.3, fondo: 32.9, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96604a, CON = 0xb5afa3, ZOC = 0x77736c, MAR = 0x3a3b3c, VID = 0x56656d, TEC = 0x85827c;
  const H = 9.3, P = 10.1, F = 3.1;
  const ov = { vidrio: VID, marco: MAR, nx: 2 };

  // Main volumes, following the stepped lot outline
  const vols = [
    [0.2, 13.1, 5.0, 30.2],
    [3.7, 13.1, 30.2, 32.7],
    [13.1, 23.1, 0.2, 28.6]
  ];
  for (const [x0, x1, z0, z1] of vols) {
    caja(x0, x1, 0, H, z0, z1, 'ladrillo', LAD);
    techo(x0, x1, z0, z1, H + 0.01, 'concreto', TEC);
  }

  // Trim along each exposed wall: plinth, slab bands, parapet and coping
  function borde(cara, a0, a1, p) {
    const b = (y0, y1, s, t, mat, col) => {
      if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + t, mat, col);
      else if (cara === 'fondo') caja(a0, a1, y0, y1, p - t, p + s, mat, col);
      else if (cara === 'izq') caja(p - s, p + t, y0, y1, a0, a1, mat, col);
      else caja(p - t, p + s, y0, y1, a0, a1, mat, col);
    };
    b(0, 0.45, 0.04, 0.1, 'concreto', ZOC);
    b(F - 0.15, F + 0.1, 0.05, 0.1, 'concreto', CON);
    b(2 * F - 0.15, 2 * F + 0.1, 0.05, 0.1, 'concreto', CON);
    b(H - 0.15, H + 0.1, 0.05, 0.1, 'concreto', CON);
    b(H, P - 0.12, 0, 0.18, 'ladrillo', LAD);
    b(P - 0.12, P, 0.05, 0.22, 'concreto', CON);
  }
  borde('frente', 0.2, 13.1, 5.0);
  borde('frente', 13.1, 23.1, 0.2);
  borde('izq', 0.2, 5.0, 13.1);
  borde('izq', 5.0, 30.2, 0.2);
  borde('izq', 30.2, 32.7, 3.7);
  borde('der', 0.2, 28.6, 23.1);
  borde('der', 28.6, 32.7, 13.1);
  borde('fondo', 0.2, 3.7, 30.2);
  borde('fondo', 3.7, 13.1, 32.7);
  borde('fondo', 13.1, 23.1, 28.6);

  // Main facade, right wing (forward)
  for (let j = 0; j < 3; j++) {
    const y = j * F;
    for (let i = 0; i < 3; i++) {
      const c = 14.9 + i * 3.2;
      ventana('frente', c - 1.05, c + 1.05, y + 0.95, y + 2.5, 0.2, ov);
      caja(c - 1.15, c + 1.15, y + 0.83, y + 0.94, 0.08, 0.3, 'concreto', CON);
    }
  }

  // Main facade, left wing (set back); the entrance takes the third bay
  for (let j = 0; j < 3; j++) {
    const y = j * F;
    for (let i = 0; i < 4; i++) {
      const c = 1.85 + i * 3.15;
      if (j === 0 && i === 2) continue;
      ventana('frente', c - 1.0, c + 1.0, y + 0.95, y + 2.5, 5.0, ov);
      caja(c - 1.1, c + 1.1, y + 0.83, y + 0.94, 4.92, 5.1, 'concreto', CON);
    }
  }

  // Entrance: step, glazed double door and canopy
  caja(6.7, 9.6, 0, 0.15, 4.95, 5.1, 'concreto', CON);
  ventana('frente', 7.05, 9.25, 0.15, 2.5, 5.0, { vidrio: 0x3f4b51, marco: MAR, nx: 2, grosor: 0.09 });
  caja(6.7, 9.6, 2.62, 2.8, 4.92, 5.2, 'concreto', CON);

  // Return wall between both wings
  for (let j = 0; j < 3; j++)
    ventana('izq', 2.0, 3.4, j * F + 0.95, j * F + 2.5, 13.1, ov);

  // Side facades
  for (let j = 0; j < 3; j++) {
    const y = j * F;
    for (let i = 0; i < 6; i++) {
      const c = 7.2 + i * 4.15;
      ventana('izq', c - 0.8, c + 0.8, y + 1.0, y + 2.4, 0.2, ov);
    }
    for (let i = 0; i < 6; i++) {
      const c = 2.8 + i * 4.6;
      ventana('der', c - 0.8, c + 0.8, y + 1.0, y + 2.4, 23.1, ov);
    }
  }

  // Back facades
  for (let j = 0; j < 3; j++) {
    const y = j * F;
    ventana('fondo', 1.2, 2.7, y + 1.0, y + 2.4, 30.2, ov);
    for (let i = 0; i < 3; i++) {
      const c = 5.3 + i * 3.1;
      ventana('fondo', c - 0.85, c + 0.85, y + 1.0, y + 2.4, 32.7, ov);
    }
    for (let i = 0; i < 3; i++) {
      const c = 14.9 + i * 3.2;
      ventana('fondo', c - 0.85, c + 0.85, y + 1.0, y + 2.4, 28.6, ov);
    }
  }

  // Roof: stair housing, water tank plinth and skylight
  caja(9.6, 13.0, H, 11.75, 14, 18.5, 'ladrillo', LAD);
  caja(9.5, 13.1, 11.75, 11.9, 13.9, 18.6, 'concreto', CON);
  pano('izq', 15.2, 16.1, H + 0.05, 11.4, 9.57, 'metal', 0x6d7072);
  caja(16.5, 19.5, H, 10.7, 17, 20, 'concreto', CON);
  caja(4.5, 6.5, H, 9.7, 14, 17, 'concreto', CON);
  techo(4.65, 6.35, 14.15, 16.85, 9.72, 'vidrio', VID);
}
