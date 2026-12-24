export const medidas = { ancho: 30.4, fondo: 24, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.4, D = 24, R = 1.5;
  const GX0 = 2.6, GX1 = 24.4, GY = 4.7;
  const BASE = 6.2, HL = 6.6, HR = 8.2;
  const gris = 0x929496, grisOsc = 0x7c7f82, junta = 0x6b6e71, marco = 0x4a4e52;
  const vid = 0x4d5b63, claro = 0xc9cccc;
  const top = x => HL + (HR - HL) * x / W;

  // Main volume and front frame around the recessed glazing
  caja(0, W, 0, BASE, R, D, 'concreto', gris);
  caja(0, GX0, 0, BASE, 0, R, 'concreto', gris);
  caja(GX1, W, 0, BASE, 0, R, 'concreto', gris);
  caja(GX0, GX1, GY, BASE, 0, R, 'concreto', gris);
  cuad([GX0, GY, 0], [GX1, GY, 0], [GX1, GY, R], [GX0, GY, R], 'liso', grisOsc);
  techo(GX0, GX1, 0, R, 0.04, 'concreto', 0x8a8984);

  // Front parapet, rising to the right
  const T = 0.35;
  cuad([0, BASE, 0], [W, BASE, 0], [W, HR, 0], [0, HL, 0], 'concreto', gris);
  cuad([0, BASE, T], [W, BASE, T], [W, HR, T], [0, HL, T], 'concreto', grisOsc);
  cuad([0, HL, 0], [W, HR, 0], [W, HR, T], [0, HL, T], 'metal', 0xa6a9ab);
  cuad([0, BASE, 0], [0, BASE, T], [0, HL, T], [0, HL, 0], 'concreto', gris);
  cuad([W, BASE, 0], [W, BASE, T], [W, HR, T], [W, HR, 0], 'concreto', gris);

  // Side and rear parapets
  caja(0, 0.25, BASE, HL, T, D, 'concreto', gris);
  caja(0.25, W - 0.25, BASE, HL, D - 0.25, D, 'concreto', gris);
  caja(W - 0.25, W, BASE, HL, T, D, 'concreto', gris);
  const zb = 9;
  cuad([W, HL, T], [W, HL, zb], [W, HL, zb], [W, HR, T], 'concreto', gris);
  cuad([W - 0.25, HL, T], [W - 0.25, HL, zb], [W - 0.25, HL, zb], [W - 0.25, HR, T], 'concreto', grisOsc);
  cuad([W - 0.25, HR, T], [W, HR, T], [W, HL, zb], [W - 0.25, HL, zb], 'metal', 0xa6a9ab);

  // Cladding joints on the front
  const e = 0.015;
  caja(0, W, 5.42, 5.45, -e, 0, 'liso', junta);
  caja(0, W, 6.15, 6.18, -e, 0, 'liso', junta);
  {
    const y = 6.9, x0 = (y - HL) / (HR - HL) * W + 0.6;
    caja(x0, W, y, y + 0.03, -e, 0, 'liso', junta);
    const y2 = 7.6, x2 = (y2 - HL) / (HR - HL) * W + 0.6;
    caja(x2, W, y2, y2 + 0.03, -e, 0, 'liso', junta);
  }
  const paso = (GX1 - GX0) / 6;
  for (let i = 0; i <= 6; i++) {
    const x = GX0 + i * paso;
    caja(x - 0.012, x + 0.012, GY, top(x) - 0.05, -e, 0, 'liso', junta);
  }
  caja(27.4, 27.424, 0, top(27.4) - 0.05, -e, 0, 'liso', junta);
  for (let y = 0.95; y < 4.8; y += 0.93) {
    caja(0, GX0, y, y + 0.025, -e, 0, 'liso', junta);
    caja(GX1, W, y, y + 0.025, -e, 0, 'liso', junta);
  }

  // Recessed showroom glazing: six bays, tall lower panes and transom lights
  const puerta = 2;
  for (let i = 0; i < 6; i++) {
    const a = GX0 + i * paso + 0.09, b = GX0 + (i + 1) * paso - 0.09;
    ventana('frente', a, b, 3.2, GY - 0.06, R, {vidrio: vid, marco: marco, grosor: 0.07, nx: 2, ny: 1});
    if (i === puerta) {
      const m = (a + b) / 2;
      ventana('frente', a, m - 0.98, 0.12, 3.12, R, {vidrio: vid, marco: marco});
      ventana('frente', m + 0.98, b, 0.12, 3.12, R, {vidrio: vid, marco: marco});
      ventana('frente', m - 0.94, m + 0.94, 2.5, 3.12, R, {vidrio: vid, marco: claro});
      ventana('frente', m - 0.94, m - 0.01, 0.06, 2.45, R, {vidrio: 0x5d6b72, marco: claro, grosor: 0.1});
      ventana('frente', m + 0.01, m + 0.94, 0.06, 2.45, R, {vidrio: 0x5d6b72, marco: claro, grosor: 0.1});
      caja(m - 0.16, m - 0.12, 0.9, 1.5, R - 0.12, R, 'metal', 0xd5d8d8);
      caja(m + 0.12, m + 0.16, 0.9, 1.5, R - 0.12, R, 'metal', 0xd5d8d8);
    } else {
      ventana('frente', a, b, 0.12, 3.12, R, {vidrio: vid, marco: marco, grosor: 0.07, nx: 2, ny: 1});
    }
  }
  // Slim steel posts between bays
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(GX1 - 0.08, Math.max(GX0 + 0.08, GX0 + i * paso));
    caja(x - 0.08, x + 0.08, 0, GY, R - 0.3, R, 'metal', 0x6d7276);
  }
  caja(GX0, GX1, 3.11, 3.21, R - 0.12, R, 'metal', 0x6d7276);

  // Small white notice on the right-hand solid wall
  caja(28.3, 28.95, 1.6, 2.5, -0.04, 0, 'liso', 0xe4e5e2);
  pano('frente', 28.4, 28.85, 1.95, 2.35, -0.05, 'liso', 0x8f9597);

  // Left side: clad wall with joints and high windows toward the back
  for (let y = 0.95; y < 6.3; y += 1.05) {
    pano('izq', 0, D, y, y + 0.025, -0.0 , 'liso', junta);
  }
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 3.8;
    ventana('izq', z, z + 2.4, 3.3, 4.6, 0, {vidrio: vid, marco: marco, nx: 2, ny: 1, saliente: 0.0});
  }

  // Rear: service door, shutter and high windows; right side is a party wall
  rejilla(1.5, W - 1.5, 3.4, 4.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: vid, marco: marco, nx: 3, ny: 1, saliente: 0});
  }, {margenX: 0.7, margenY: 0.05});
  pano('fondo', 4, 7.4, 0, 2.9, D, 'metal', 0x858a8d);
  pano('fondo', 21, 22.1, 0, 2.2, D, 'metal', 0x5c6165);

  // Roof: membrane, skylights and equipment
  techo(0.25, W - 0.25, T, D - 0.25, BASE + 0.03, 'concreto', 0x7d7e7c);
  for (let i = 0; i < 4; i++) {
    const x = 4 + i * 5.6;
    caja(x, x + 1.6, BASE, BASE + 0.25, 7, 15, 'metal', 0x9da1a3);
    techo(x + 0.1, x + 1.5, 7.1, 14.9, BASE + 0.27, 'vidrio', 0x8fa3ad);
  }
  caja(24.5, 26.5, BASE, BASE + 1.1, 17, 18.6, 'metal', 0xb4b7b7);
  caja(21.5, 23.3, BASE, BASE + 0.9, 17.2, 18.5, 'metal', 0xa9adad);
}
