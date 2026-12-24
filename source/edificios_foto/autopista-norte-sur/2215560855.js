export const medidas = { ancho: 16.0, fondo: 23.3, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272b, NEGRO2 = 0x1b1d20, MARCO = 0x34373a, VID = 0x59636a;
  const LAD = 0x80503c, CORT = 0x77725a, CORT2 = 0x625e49, BEIGE = 0x9c9282, GRIS = 0x77787a;
  const L = 8.6, R = 15.9, H = 7.3, B = 2.6, G0 = 3.3, G1 = 5.6;

  // ---------- Front volume (corner building) ----------
  caja(L, 15.3, 0, B, 0.4, 11.2, 'liso', NEGRO2);          // recessed ground floor
  caja(L, 15.7, B, 7.0, 0.2, 11.2, 'liso', NEGRO);         // upper core
  caja(L, R, B, G0, 0, 11.2, 'liso', NEGRO);               // lower projecting band
  caja(L, R, G1, 7.0, 0, 11.2, 'liso', NEGRO);             // tall upper fascia
  caja(L, 9.0, G0, G1, 0, 0.3, 'liso', NEGRO);             // left edge of the frame
  caja(15.4, R, G0, G1, 10.8, 11.2, 'liso', NEGRO);        // rear edge of the side frame

  // Middle section, set back from the side street
  caja(L, 15.3, 0, 7.0, 11.2, 14.8, 'liso', NEGRO);

  // Rear section on the side street and wing behind the neighbour
  caja(8.4, R, 0, 7.0, 14.8, 22.6, 'liso', NEGRO);
  caja(0.15, 8.4, 0, 6.4, 15.65, 22.6, 'concreto', BEIGE);

  // ---------- Parapets and roofs ----------
  caja(L, R, 7.0, H, 0, 0.18, 'liso', NEGRO);
  caja(L, L + 0.18, 7.0, H, 0.18, 14.8, 'liso', NEGRO);
  caja(R - 0.18, R, 7.0, H, 0.18, 11.2, 'liso', NEGRO);
  caja(15.12, R, 7.0, H, 11.02, 11.2, 'liso', NEGRO);
  caja(15.12, 15.3, 7.0, H, 11.2, 14.8, 'liso', NEGRO);
  caja(15.12, R, 7.0, H, 14.8, 14.98, 'liso', NEGRO);
  caja(R - 0.18, R, 7.0, H, 14.98, 22.6, 'liso', NEGRO);
  caja(8.4, R - 0.18, 7.0, H, 22.42, 22.6, 'liso', NEGRO);
  caja(8.4, 8.58, 7.0, H, 14.8, 22.42, 'liso', NEGRO);
  techo(L + 0.18, 15.12, 0.18, 14.8, 7.02, 'concreto', GRIS);
  techo(8.58, 15.72, 14.98, 22.42, 7.02, 'concreto', GRIS);
  // low-pitched sheet roof of the rear wing
  inclinado(0.15, 8.4, 6.45, 15.65, 6.9, 19.1, 'metal', 0x9a9c9b);
  inclinado(0.15, 8.4, 6.9, 19.1, 6.45, 22.6, 'metal', 0x8e908f);
  cuad([0.15, 6.4, 15.65], [0.15, 6.4, 22.6], [0.15, 6.45, 22.6], [0.15, 6.9, 19.1], 'concreto', BEIGE);
  cuad([0.15, 6.4, 15.65], [0.15, 6.45, 15.65], [0.15, 6.9, 19.1], [0.15, 6.4, 22.6], 'concreto', BEIGE);
  pano('frente', 0.15, 8.4, 6.4, 6.45, 15.65, 'concreto', BEIGE);
  pano('fondo', 0.15, 8.4, 6.4, 6.45, 22.6, 'concreto', BEIGE);
  // metal coping
  caja(L, R, H, H + 0.04, 0, 0.18, 'metal', 0x3b3e42);
  caja(R - 0.18, R, H, H + 0.04, 0.18, 11.2, 'metal', 0x3b3e42);

  // ---------- Upper glazing, wrapping the corner ----------
  const fx = [9.0, 11.5, 14.1, 15.7];
  for (let i = 0; i < 3; i++)
    ventana('frente', fx[i], fx[i + 1], G0, G1, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.05});
  const n = 5, z0 = 0.2, dz = (10.8 - z0) / n;
  for (let i = 0; i < n; i++)
    ventana('der', z0 + i * dz, z0 + (i + 1) * dz, G0, G1, 15.7, {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.05});
  caja(15.66, 15.76, G0, G1, 0.14, 0.24, 'metal', MARCO);

  // ---------- Main ground floor: brick piers and roller shutters ----------
  caja(L, 9.05, 0, B, 0.2, 0.45, 'ladrillo', LAD);
  caja(14.88, 15.38, 0, B, 0.2, 0.75, 'ladrillo', LAD);
  caja(9.05, 14.88, 2.28, B, 0.28, 0.4, 'metal', 0x4b4939);
  caja(11.36, 11.48, 0, 2.28, 0.28, 0.4, 'metal', 0x45463e);
  const cortinaF = (a, b, c) => {
    pano('frente', a, b, 0, 2.28, 0.39, 'metal', CORT2);
    for (let k = 0; k < 19; k++)
      caja(a, b, 0.02 + k * 0.119, 0.1 + k * 0.119, 0.34, 0.4, 'metal', c);
  };
  cortinaF(9.05, 11.36, 0x696249);
  cortinaF(11.48, 14.88, CORT);
  caja(9.05, 14.88, 0, 0.05, 0.3, 0.4, 'metal', 0x4a4a42);

  // Flat polygon painted on the front shutters
  const mancha = (cx, cy, rx, ry, z, color) => {
    const m = 12;
    for (let k = 0; k < m; k += 2) {
      const p = q => [cx + rx * Math.cos(q * 2 * Math.PI / m), cy + ry * Math.sin(q * 2 * Math.PI / m), z];
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', color);
    }
  };
  // Dark red faded graffiti on the left shutter
  mancha(9.75, 1.35, 0.5, 0.48, 0.336, 0x4e3029);
  mancha(10.65, 1.35, 0.5, 0.48, 0.336, 0x4e3029);
  mancha(10.2, 0.75, 0.75, 0.42, 0.333, 0x3d392c);
  // White "1084" graffiti and cartoon face on the right shutter
  aviso('frente', 11.55, 13.75, 0.2, 1.85, 0.335, '1084', {fondo: 0x77725a, tinta: 0xe6e6e2});
  mancha(14.2, 1.38, 0.5, 0.47, 0.335, 0x202020);
  mancha(14.2, 1.38, 0.46, 0.43, 0.331, 0xd0cec5);
  mancha(14.66, 1.28, 0.14, 0.17, 0.328, 0xd0cec5);
  mancha(14.08, 1.48, 0.05, 0.06, 0.326, 0x181818);
  mancha(14.36, 1.48, 0.05, 0.06, 0.326, 0x181818);
  cuad([14.05, 1.2, 0.326], [14.4, 1.16, 0.326], [14.4, 1.2, 0.326], [14.05, 1.24, 0.326], 'liso', 0x181818);

  // ---------- Side street ground floor ----------
  const cortinaD = (a, b, p) => {
    pano('der', a, b, 0, 2.28, p + 0.01, 'metal', CORT2);
    for (let k = 0; k < 16; k++)
      caja(p, p + 0.05, 0.02 + k * 0.142, 0.115 + k * 0.142, a, b, 'metal', CORT);
    caja(p, p + 0.1, 2.28, B, a, b, 'metal', 0x4b4939);
  };
  const pil = [0.75, 3.9, 7.3, 10.75];
  for (let i = 0; i < 3; i++) {
    const a = pil[i] + (i ? 0.45 : 0), b = pil[i + 1];
    if (i === 1) {
      ventana('der', a, b, 0.1, 2.45, 15.3, {vidrio: 0x30373b, marco: MARCO, nx: 3, ny: 1});
    } else cortinaD(a, b, 15.3);
    caja(15.2, 15.42, 0, B, b, b + 0.45, 'ladrillo', LAD);
  }
  aviso('der', 1.0, 3.6, 0.3, 1.8, 15.358, 'KSR', {fondo: 0x77725a, tinta: 0xdedfdc});

  // Set-back section: service door and small window
  caja(15.3, 15.35, 0, 2.2, 12.2, 13.2, 'metal', 0x3d4144);
  ventana('der', 11.9, 14.1, 3.7, 5.4, 15.3, {vidrio: VID, marco: MARCO, nx: 2});

  // Rear section on the side street
  for (let i = 0; i < 3; i++)
    ventana('der', 15.3 + i * 2.35, 17.45 + i * 2.35, G0, G1, 15.9, {vidrio: VID, marco: MARCO, saliente: 0.05});
  pano('der', 15.2, 18.4, 0, 2.3, 15.91, 'metal', CORT);
  for (let k = 0; k < 15; k++)
    caja(15.88, 15.94, 0.03 + k * 0.15, 0.12 + k * 0.15, 15.2, 18.4, 'metal', CORT2);
  pano('der', 19.0, 22.2, 0, 2.3, 15.91, 'metal', CORT);
  for (let k = 0; k < 15; k++)
    caja(15.88, 15.94, 0.03 + k * 0.15, 0.12 + k * 0.15, 19.0, 22.2, 'metal', CORT2);

  // ---------- Rear and inner faces ----------
  for (let f = 0; f < 2; f++) {
    const y = f ? 4.0 : 1.0;
    for (let i = 0; i < 3; i++)
      ventana('fondo', 9.3 + i * 2.2, 10.7 + i * 2.2, y, y + 1.3, 22.6, {vidrio: VID, marco: MARCO, nx: 2});
    for (let i = 0; i < 3; i++)
      ventana('fondo', 1.0 + i * 2.5, 2.5 + i * 2.5, y, y + 1.3, 22.6, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let i = 0; i < 3; i++)
    ventana('frente', 1.0 + i * 2.5, 2.5 + i * 2.5, 4.0, 5.2, 15.65, {vidrio: VID, marco: MARCO, nx: 2});

  // Small rooftop access and tank
  caja(9.4, 11.4, 7.0, 7.3, 16.0, 18.0, 'concreto', GRIS);
}
