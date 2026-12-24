export const medidas = { ancho: 30.5, fondo: 13, alto: 10 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const LAD = 0xa85f45, LAD2 = 0x8d4f3a, GRI = 0x8a867f, OSC = 0x35322f, VID = 0x4c6070, MAR = 0x2e3033, PISO = 0x8d8a82;
  // Casa club: ladrillo, banda alta de vidrio y terraza cubierta en la esquina
  caja(0, 30.5, 0, 6.2, 0, 13, 'ladrillo', LAD);
  caja(6.5, 30.5, 6.2, 10, 0, 13, 'ladrillo', LAD);
  caja(0, 0.3, 6.2, 7.2, 0, 13, 'ladrillo', LAD2);
  caja(0.3, 6.5, 6.2, 7.2, 0, 0.3, 'ladrillo', LAD2);
  caja(0.3, 6.5, 6.2, 7.2, 12.7, 13, 'ladrillo', LAD2);
  caja(3, 6.6, 9.4, 9.9, 1, 12, 'concreto', GRI);
  pano('izq', 1.5, 11.5, 6.3, 9.3, 6.45, 'vidrio', VID);
  pano('frente', 8.5, 28.5, 6.6, 9, -0.04, 'vidrio', VID);
  pano('fondo', 8.5, 28.5, 6.6, 9, 13.04, 'vidrio', VID);
  for (let i = 0; i <= 8; i++) ['frente', 'fondo'].forEach(c =>
    pano(c, 8.4 + i * 2.5, 8.6 + i * 2.5, 6.6, 9, c === 'frente' ? -0.09 : 13.09, 'metal', MAR));
  for (let i = 0; i < 4; i++) ventana('frente', 2.5 + i * 7, 6 + i * 7, i === 1 ? 0.1 : 1, 3, -0.02, { vidrio: VID, marco: MAR, nx: 2 });
  pano('izq', 2, 11, 1, 3, -0.04, 'vidrio', VID);
}
