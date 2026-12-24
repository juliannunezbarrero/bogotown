// Edificio comunal de ladrillo en la esquina de las torres de la Calle 171: dos pisos y terraza.
export const medidas = { ancho: 21.8, fondo: 21.1, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.5, X1 = 20.4, Z0 = 0.9, Z1 = 20.4, N = 2, P = 3.5, H = N * P;
  const LAD = 0x9a5a42, CRE = 0xaaa08b, VID = 0x47565f, MAR = 0x2b2e30;
  caja(X0, X1, 0, H + 0.5, Z0, Z1, 'ladrillo', LAD);
  techo(X0 + 0.3, X1 - 0.3, Z0 + 0.3, Z1 - 0.3, H + 0.56, 'concreto', 0x7d786d);
  const L = X1 - X0, F = Z1 - Z0;
  // ventanales corridos en la esquina, con repisa crema debajo de cada uno
  for (let f = 0; f < N; f++) {
    const y = f * P + 0.7, y1 = f * P + 2.9;
    ventana('frente', X0 + L * 0.12, X0 + L * 0.72, y, y1, Z0, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
    ventana('izq', Z0 + F * 0.12, Z0 + F * 0.55, y, y1, X0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('der', Z0 + F * 0.3, Z0 + F * 0.7, y, y1, X1, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    if (f) {
      caja(X0 - 0.0, X0 + L * 0.8, y - 0.6, y - 0.2, Z0 - 0.35, Z0, 'concreto', CRE);
      caja(X0 - 0.35, X0, y - 0.6, y - 0.2, Z0 - 0.35, Z0 + F * 0.62, 'concreto', CRE);
    }
  }
  // terraza con baranda de vidrio
  baranda('frente', X0, X1, H + 0.5, Z0 + 0.1, { alto: 1.1, color: 0x9aa0a0, vidrio: 0x9fb0b2 });
  baranda('izq', Z0, Z1, H + 0.5, X0 + 0.1, { alto: 1.1, color: 0x9aa0a0, vidrio: 0x9fb0b2 });
  baranda('der', Z0, Z1, H + 0.5, X1 - 0.1, { alto: 1.1, color: 0x9aa0a0, vidrio: 0x9fb0b2 });
}
