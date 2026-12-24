export const medidas = { ancho: 59.2, fondo: 32.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // parqueadero en ladrillo de cinco niveles
  const LAD = 0x96543a, LAD2 = 0x7f4530, OSC = 0x24282b, GR = 0x85837c, H = 2.8, T = 5 * H;
  caja(2.9, 48.4, 0, T, 0.6, 31.2, 'ladrillo', LAD);
  caja(48.4, 57, 0, T, 11, 31.2, 'ladrillo', LAD);
  techo(3.1, 48.3, 0.8, 31, T + 0.03, 'concreto', GR);
  techo(48.3, 56.8, 11.2, 31, T + 0.03, 'concreto', GR);
  // cada nivel: vano corrido oscuro entre antepechos, y machones de piso a techo
  const cara = (c, a0, a1, p, n) => {
    const o = c === 'frente' || c === 'izq' ? -1 : 1;
    for (let i = 0; i < 5; i++) pano(c, a0 + 0.6, a1 - 0.6, i * H + (i ? 1.1 : 0.2), i * H + 2.4, p + o * 0.08, 'vidrio', OSC);
    for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0 - 0.8) * k / n; pano(c, a, a + 0.8, 0, T, p + o * 0.16, 'ladrillo', LAD2); }
  };
  cara('frente', 2.9, 48.4, 0.6, 6);
  cara('frente', 48.4, 57, 11, 1);
  cara('fondo', 2.9, 57, 31.2, 7);
  cara('izq', 0.6, 31.2, 2.9, 4);
  cara('der', 11, 31.2, 57, 3);
  // punto fijo
  caja(20.5, 26.5, 0, 17.4, 0.1, 6.5, 'ladrillo', LAD2);
  ventana('frente', 22, 25, 0.1, 2.4, 0.1, { vidrio: OSC, marco: 0x3a3c3e, nx: 2 });
}
