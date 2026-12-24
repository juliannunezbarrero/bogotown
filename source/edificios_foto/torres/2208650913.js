// Edificio comunal y comercial de tres pisos frente a las torres, Calle 128A Bis con Avenida Carrera 91.
export const medidas = { ancho: 50, fondo: 9.9, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8583a, CRE = 0xb5ad9b, VID = 0x343f46, OSC = 0x2a2c2e, ROJ = 0xa32a2c;
  // cuerpo de la esquina, crujía crema y ala izquierda
  caja(24.5, 49.7, 3.4, 10.8, 0.3, 9.7, 'ladrillo', LAD);
  caja(24.8, 49.3, 0, 3.4, 0.6, 9.4, 'concreto', CRE);
  caja(16, 24.5, 0, 10.2, 0.6, 9.6, 'concreto', CRE);
  caja(0, 16, 0, 9.6, 0.3, 6.6, 'ladrillo', LAD);
  caja(17.5, 21, 10.2, 12.4, 5, 8.2, 'concreto', 0x9c968a);
  [4.4, 7.7].forEach((y, f) => {
    // ventanas corridas que doblan la esquina
    pano('frente', 36, 49.75, y, y + 1.9, 0.2, 'vidrio', VID); pano('der', 0.3, 7.4, y, y + 1.9, 49.8, 'vidrio', VID);
    for (let i = 0; i <= 7; i++) pano('frente', 36 + i * 1.95 - 0.05, 36 + i * 1.95 + 0.05, y, y + 1.9, 0.12, 'metal', OSC);
    for (let i = 0; i <= 4; i++) pano('der', 0.3 + i * 1.75, 0.4 + i * 1.75, y, y + 1.9, 49.88, 'metal', OSC);
    [27.5, 30, 32.5].forEach(x => pano('frente', x, x + 0.9, y + 0.9, y + 1.6, 0.2, 'vidrio', VID));
    pano('frente', 18.6, 21.2, y - 0.2, y + 2, 0.5, 'vidrio', VID);
    pano('frente', 1.5, 14, y, y + 1.6, 0.2, 'vidrio', VID);
    for (let i = 1; i < 5; i++) pano('frente', 1.5 + i * 2.5 - 0.15, 1.5 + i * 2.5 + 0.15, y, y + 1.6, 0.1, 'ladrillo', LAD);
    pano('fondo', 27, 47, y, y + 1.5, 9.8, 'vidrio', VID); pano('fondo', 2, 14, y, y + 1.5, 6.7, 'vidrio', VID);
  });
  // locales del primer piso
  ventana('frente', 34.5, 48.9, 0.1, 2.5, 0.6, { vidrio: VID, marco: OSC, nx: 8 });
  ventana('der', 1.2, 8.6, 0.1, 2.5, 49.3, { vidrio: VID, marco: OSC, nx: 4 });
  aviso('frente', 34.5, 48.9, 2.6, 3.3, 0.5, 'SUPERMERCADO', { fondo: ROJ, tinta: 0xf0e6d8 });
  pano('der', 1.2, 8.6, 2.6, 3.3, 49.4, 'liso', ROJ);
  ventana('frente', 28, 31.5, 1, 2.4, 0.6, { vidrio: VID, marco: OSC, nx: 2 });
  ventana('frente', 18.4, 21.4, 0.1, 2.6, 0.6, { vidrio: VID, marco: OSC, nx: 2 });
  pano('frente', 3, 13, 0.9, 2.4, 0.2, 'vidrio', VID);
  baranda('frente', 40, 49.6, 10.8, 0.4, { alto: 1.2, color: 0x3a3c3e, cada: 1.2 });
  baranda('der', 0.4, 9.6, 10.8, 49.6, { alto: 1.2, color: 0x3a3c3e, cada: 1.2 });
}
