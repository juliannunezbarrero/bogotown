export const medidas = { ancho: 15.7, fondo: 24.3, alto: 18.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a5c, BR2 = 0x98664c, OSC = 0x3b322c, MAR = 0x4a3b30;
  const VID = 0x59656d, VCL = 0x8f9592, VOS = 0x35424b;
  const VERDE = 0x08793f, BL = 0xe9ebe8, GRIS = 0x8f8a82, FAS = 0x94634d;
  const F = [4.6, 7.4, 10.2, 13.0], H = 1.45;

  // ---------- MASSING ----------
  // ground floor, set back under the brick volume
  caja(0.2, 13.95, 0, 3.3, 1.2, 24.1, 'liso', 0xb9b2a6);
  // left party wall
  caja(0, 0.2, 0, 15.3, 0.2, 24.1, 'ladrillo', BR);
  // brick spandrel bands
  const bandas = [[3.3, 4.6], [6.05, 7.4], [8.85, 10.2], [11.65, 13.0], [14.45, 15.3]];
  for (const [a, b] of bandas) {
    caja(0.2, 13.95, a, b, 0.2, 24.1, 'ladrillo', BR);
    caja(13.95, 15.6, a, b, 2.75, 15.6, 'ladrillo', BR);
  }
  // recessed cores behind the window strips
  for (let i = 0; i < 4; i++) {
    const y0 = F[i], y1 = y0 + H;
    if (i === 0) {
      caja(0.2, 10.7, y0, y1, 0.4, 1.6, 'liso', OSC);
      caja(0.2, 13.75, y0, y1, 1.6, 23.9, 'liso', OSC);
    } else {
      caja(0.2, 13.75, y0, y1, 0.4, 23.9, 'liso', OSC);
    }
    caja(13.75, 15.4, y0, y1, 2.95, 15.4, 'liso', OSC);
  }
  // top band projecting to the right at the front corner
  caja(13.95, 14.35, 14.45, 15.3, 0.22, 2.75, 'ladrillo', BR);
  // parapets
  caja(0, 14.35, 15.3, 15.9, 0.22, 0.42, 'ladrillo', BR);
  caja(0, 0.2, 15.3, 15.9, 0.42, 24.1, 'ladrillo', BR);
  caja(0.2, 13.95, 15.3, 15.9, 23.9, 24.1, 'ladrillo', BR);
  caja(14.15, 14.35, 15.3, 15.9, 0.42, 2.75, 'ladrillo', BR);
  caja(14.15, 15.6, 15.3, 15.9, 2.75, 2.95, 'ladrillo', BR);
  caja(15.4, 15.6, 15.3, 15.9, 2.95, 15.6, 'ladrillo', BR);
  caja(13.75, 15.4, 15.3, 15.9, 15.4, 15.6, 'ladrillo', BR);
  caja(13.75, 13.95, 15.3, 15.9, 15.6, 23.9, 'ladrillo', BR);
  techo(0.2, 13.75, 0.42, 23.9, 15.32, 'concreto', GRIS);
  techo(13.95, 15.4, 2.95, 15.4, 15.32, 'concreto', GRIS);

  // soldier courses along the edges of each band
  for (const [a, b] of [[3.3, 4.6], [6.05, 7.4], [8.85, 10.2], [11.65, 13.0], [14.45, 15.9]]) {
    const top = b > 15;
    const xr = top ? 14.35 : 13.95;
    for (const y of [a, b - 0.14]) {
      pano('frente', 0, xr, y, y + 0.14, 0.18, 'ladrillo', BR2);
      pano('der', 2.75, 15.6, y, y + 0.14, 15.62, 'ladrillo', BR2);
    }
  }

  // ---------- MAIN FACADE WINDOWS ----------
  const op = (vidrio, nx) => ({ vidrio, marco: MAR, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: 1 });
  for (let i = 0; i < 4; i++) {
    const y0 = F[i] + 0.02, y1 = F[i] + H - 0.02, p = 0.38;
    const claro = (i === 1 || i === 3) ? VCL : VID;
    // left bay
    ventana('frente', 0.25, 0.65, y0, y1, p, op(claro));
    ventana('frente', 0.65, 3.9, y0, y1, p, op(claro, i === 1 ? 1 : i === 2 ? 3 : 2));
    ventana('frente', 3.9, 4.35, y0, y1, p, op(claro));
    // pier between bays
    caja(4.35, 4.65, F[i], F[i] + H, 0.28, 0.4, 'liso', 0x5a483b);
    // centre bay
    ventana('frente', 4.65, 5.05, y0, y1, p, op(i === 3 ? VCL : VOS));
    ventana('frente', 5.05, 9.75, y0, y1, p, op(i === 3 ? VCL : i === 0 ? VID : VOS, i === 1 ? 2 : 3));
    ventana('frente', 9.75, 10.2, y0, y1, p, op(VID));
    caja(10.2, 10.45, F[i], F[i] + H, 0.28, 0.4, 'liso', 0x5a483b);
    // right bay
    if (i > 0) {
      ventana('frente', 10.45, 10.85, y0, y1, p, op(VID));
      ventana('frente', 10.85, 13.72, y0, y1, p, op(i === 2 ? VOS : VID, i === 2 ? 3 : 2));
      ventana('der', 0.45, 2.7, y0, y1, 13.77, op(VID, 2));
    }
  }
  // blinds seen as fine lines on the fourth storey
  for (let k = 0; k < 5; k++) {
    const y = F[2] + 0.35 + k * 0.2;
    pano('frente', 0.75, 3.8, y, y + 0.05, 0.345, 'liso', 0xa2a5a3);
  }
  // open casements
  cuad([4.7, F[1] + 0.05, 0.33], [4.85, F[1] + 0.05, -0.1], [4.85, F[1] + 1.4, -0.1], [4.7, F[1] + 1.4, 0.33], 'vidrio', VOS);
  cuad([4.3, F[3] + 0.05, 0.33], [4.05, F[3] + 0.05, -0.05], [4.05, F[3] + 1.4, -0.05], [4.3, F[3] + 1.4, 0.33], 'vidrio', VCL);
  // extractor fans in the narrow panes of the fourth storey
  for (const x of [0.45, 4.12, 4.85]) {
    caja(x - 0.17, x + 0.17, F[2] + 1.0, F[2] + 1.34, 0.22, 0.38, 'metal', 0x25272a);
    pano('frente', x - 0.1, x + 0.1, F[2] + 1.07, F[2] + 1.27, 0.21, 'metal', 0x777b7c);
  }

  // recessed balcony, second storey right
  ventana('frente', 10.8, 13.7, 4.63, 6.03, 1.58, op(VOS, 3));
  caja(12.1, 12.35, 4.6, 6.05, 0.45, 0.7, 'liso', MAR);
  caja(13.7, 13.95, 4.6, 6.05, 0.25, 0.5, 'liso', MAR);
  for (let k = 0; k < 4; k++) {
    caja(10.7, 13.7, 5.1 + k * 0.24, 5.14 + k * 0.24, 0.5, 0.54, 'metal', 0x5a4b3e);
  }
  // its slightly projecting brick apron
  caja(10.95, 13.95, 3.3, 4.6, 0.05, 0.2, 'ladrillo', BR);
  pano('frente', 10.95, 13.95, 4.46, 4.6, 0.03, 'ladrillo', BR2);
  pano('frente', 10.95, 13.95, 3.3, 3.44, 0.03, 'ladrillo', BR2);
  aviso('frente', 13.2, 13.85, 3.5, 3.78, 0.02, 'Calle 85', { fondo: 0x1c3a4a, tinta: 0xffffff });

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 4; i++) {
    const y0 = F[i] + 0.02, y1 = F[i] + H - 0.02;
    for (let k = 0; k < 3; k++) {
      const a = 3.0 + k * 4.15;
      ventana('der', a, a + 0.5, y0, y1, 15.42, op(VID));
      ventana('der', a + 0.5, a + 3.85, y0, y1, 15.42, op(k === 1 ? VOS : VID, 3));
      caja(15.4, 15.52, F[i], F[i] + H, a + 3.85, a + 4.1, 'liso', 0x5a483b);
    }
    ventana('frente', 14.0, 15.35, y0, y1, 2.93, op(VID));
    // rear part of the side
    caja(13.75, 13.95, F[i], F[i] + H, 15.6, 16.6, 'ladrillo', BR);
    caja(13.75, 13.95, F[i], F[i] + H, 19.7, 20.3, 'ladrillo', BR);
    caja(13.75, 13.95, F[i], F[i] + H, 23.3, 24.1, 'ladrillo', BR);
    ventana('der', 16.65, 19.65, y0, y1, 13.77, op(VID, 3));
    ventana('der', 20.35, 23.25, y0, y1, 13.77, op(VID, 3));
  }
  // ground floor of the side: brick, shop glass and columns
  pano('der', 1.2, 24.1, 0, 3.3, 13.97, 'ladrillo', BR);
  for (let k = 0; k < 4; k++) {
    ventana('der', 3.2 + k * 3.1, 5.8 + k * 3.1, 0.5, 2.7, 13.99, op(VOS, 2));
  }
  ventana('der', 17.2, 19.0, 0.05, 2.5, 13.99, op(VOS, 2));
  for (const z of [2.8, 8.9, 15.1]) caja(15.1, 15.55, 0, 3.3, z, z + 0.45, 'ladrillo', BR);

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    const y0 = F[i] + 0.02, y1 = F[i] + H - 0.02;
    for (let k = 0; k < 3; k++) {
      const a = 0.6 + k * 4.45;
      ventana('fondo', a, a + 3.9, y0, y1, 23.92, op(VID, 4));
      if (k < 2) caja(a + 3.95, a + 4.4, F[i], F[i] + H, 23.9, 24.1, 'ladrillo', BR);
    }
  }
  pano('fondo', 0, 13.95, 0, 3.3, 24.12, 'ladrillo', BR);
  ventana('fondo', 1.5, 4.5, 1.0, 2.6, 24.14, op(VOS, 3));
  ventana('fondo', 9.5, 12.5, 1.0, 2.6, 24.14, op(VOS, 3));
  pano('fondo', 6.2, 7.3, 0, 2.3, 24.15, 'metal', 0x55504a);

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  const g = 1.18;
  // residential entrance at the left
  pano('frente', 0.2, 1.85, 0, 3.3, g, 'ladrillo', BR);
  ventana('frente', 0.5, 1.6, 0.03, 2.4, g - 0.02, op(VOS, 2));
  // shop background
  pano('frente', 1.85, 13.95, 0, 2.4, g, 'liso', BL);
  // open entrance and glazing
  ventana('frente', 1.95, 3.7, 0.03, 2.3, g - 0.02, { vidrio: 0x7b8582, marco: 0x4b4d4c, nx: 2, ny: 1 });
  ventana('frente', 3.75, 4.7, 0.03, 2.3, g - 0.02, { vidrio: 0x5e7472, marco: 0x4b4d4c });
  aviso('frente', 3.88, 4.57, 0.7, 1.95, g - 0.1, '20%', { fondo: 0x16877c, tinta: 0xffffff });
  ventana('frente', 5.2, 8.2, 0.35, 2.3, g - 0.02, { vidrio: 0x819596, marco: 0xd9dcda, nx: 3, ny: 1 });
  // product shelves showing through the shopfront
  for (let k = 0; k < 4; k++) {
    pano('frente', 5.3, 8.1, 0.65 + k * 0.4, 0.7 + k * 0.4, g - 0.05, 'liso', 0xdfe5e2);
  }
  // white panels and purple advertisement
  caja(8.25, 9.65, 0.05, 2.35, g - 0.06, g + 0.02, 'liso', 0xe4dfe6);
  cuad([8.65, 0.9, 1.1], [9.65, 0.7, 1.1], [9.65, 1.5, 1.1], [8.65, 1.7, 1.1], 'liso', 0x6d3b91);
  caja(9.7, 13.9, 0.05, 2.35, g - 0.06, g + 0.02, 'liso', 0xe6e2e8);
  aviso('frente', 9.75, 12.3, 1.8, 2.28, 1.09, '+DERMOCOSMÉTICA', { fondo: 0x4d2a78, tinta: 0xffffff });
  aviso('frente', 9.75, 12.0, 1.3, 1.78, 1.09, 'LOS DÍAS VIERNES Y SÁBADO', { fondo: 0x60368d, tinta: 0xffffff });
  aviso('frente', 9.85, 12.0, 0.4, 1.1, 1.09, 'CONCIENCIA EN SALUD', { fondo: 0xe6e2e8, tinta: 0x4d2a78 });
  // simplified portrait on the advertisement
  pano('frente', 12.6, 13.25, 1.15, 2.2, 1.09, 'liso', 0x4a3026);
  pano('frente', 12.74, 13.1, 1.35, 2.05, 1.075, 'liso', 0xc99478);
  cuad([12.2, 0.3, 1.07], [13.65, 0.3, 1.07], [13.3, 1.35, 1.07], [12.6, 1.35, 1.07], 'liso', 0xcfe0e2);
  pano('frente', 13.05, 13.2, 0.85, 1.0, 1.055, 'liso', 0x2c9a57);

  // green fascia sign
  caja(1.85, 13.95, 2.4, 3.3, 0.95, 1.2, 'liso', VERDE);
  aviso('frente', 3.7, 7.0, 2.5, 3.2, 0.93, 'Cruz Verde', { fondo: VERDE, tinta: 0xffffff });
  cuad([7.05, 2.42, 0.93], [7.4, 2.42, 0.93], [8.15, 3.28, 0.93], [7.8, 3.28, 0.93], 'liso', 0xe9c52f);
  cuad([7.4, 2.42, 0.93], [9.35, 2.42, 0.93], [9.95, 3.28, 0.93], [8.15, 3.28, 0.93], 'liso', 0x63ab45);
  pano('frente', 8.5, 8.74, 2.48, 3.22, 0.91, 'liso', 0x086437);
  pano('frente', 8.25, 8.99, 2.73, 2.97, 0.9, 'liso', 0x086437);
  // little pennants hanging from the fascia
  const pen = [0xef8d6b, 0x8fce4a, 0xe9b04c, 0x3aa65c];
  for (let k = 0; k < 32; k++) {
    const x = 1.95 + k * 0.37;
    pano('frente', x, x + 0.22, 2.2, 2.42, 0.94, 'liso', pen[k % 4]);
  }
  // soffit
  caja(0.2, 13.95, 3.24, 3.3, 0.25, 0.95, 'liso', 0xc9c4ba);

  // ---------- TOP STOREY (set back from the left) ----------
  caja(4.7, 14.05, 15.3, 17.2, 0.6, 15.0, 'liso', OSC);
  const yp0 = 15.92, yp1 = 17.18;
  ventana('frente', 4.75, 5.1, yp0, yp1, 0.58, op(VID));
  ventana('frente', 5.1, 9.3, yp0, yp1, 0.58, op(VCL, 3));
  ventana('frente', 9.3, 9.75, yp0, yp1, 0.58, op(VOS));
  ventana('frente', 9.85, 10.25, yp0, yp1, 0.58, op(VOS));
  ventana('frente', 10.25, 14.0, yp0, yp1, 0.58, op(VCL, 2));
  for (let k = 0; k < 4; k++) {
    ventana('der', 0.8 + k * 3.5, 4.0 + k * 3.5, yp0, yp1, 14.07, op(VID, 3));
  }
  for (let k = 0; k < 3; k++) {
    ventana('fondo', 5.0 + k * 3.0, 7.7 + k * 3.0, 15.7, yp1, 15.02, op(VID, 2));
  }
  // brown ribbed metal crown
  caja(4.6, 14.25, 17.2, 18.38, 0.4, 15.2, 'metal', FAS);
  for (let k = 0; k <= 32; k++) {
    const x = 4.62 + k * 0.298;
    caja(x, x + 0.06, 17.2, 18.38, 0.35, 0.4, 'metal', 0x80523f);
  }
  for (let k = 0; k < 30; k++) {
    const z = 0.55 + k * 0.49;
    pano('der', z, z + 0.08, 17.2, 18.38, 14.27, 'metal', 0x80523f);
    pano('izq', z, z + 0.08, 17.2, 18.38, 4.58, 'metal', 0x80523f);
  }
  caja(4.55, 14.3, 18.38, 18.48, 0.3, 15.25, 'metal', 0x554b63);

  // dark sloping glazed annex at the left of the top storey
  caja(3.5, 4.7, 15.3, 16.5, 1.4, 7.0, 'liso', 0x34363d);
  ventana('frente', 3.55, 4.65, 15.7, 16.45, 1.38, op(VOS, 2));
  ventana('izq', 1.7, 6.7, 15.7, 16.45, 3.48, op(VOS, 4));
  cuad([3.35, 16.45, 1.25], [4.7, 17.15, 1.25], [4.7, 17.15, 7.1], [3.35, 16.45, 7.1], 'metal', 0x35363f);
  cuad([3.5, 16.5, 1.4], [4.7, 16.5, 1.4], [4.7, 17.13, 1.4], [3.55, 16.55, 1.4], 'liso', 0x34363d);
  cuad([3.5, 16.5, 7.0], [4.7, 16.5, 7.0], [4.7, 17.13, 7.0], [3.55, 16.55, 7.0], 'liso', 0x34363d);

  // low terrace wall at the left, and rooftop service volumes
  caja(0.8, 3.5, 15.3, 16.25, 1.6, 1.8, 'concreto', 0xa28b7b);
  caja(0.8, 1.0, 15.3, 16.25, 1.8, 7.0, 'concreto', 0xa28b7b);
  caja(5.2, 8.8, 15.3, 17.5, 17.5, 21.5, 'ladrillo', BR);
  techo(5.2, 8.8, 17.5, 21.5, 17.52, 'concreto', GRIS);
  pano('der', 18.6, 19.5, 15.33, 17.3, 8.82, 'metal', 0x55504a);
}
