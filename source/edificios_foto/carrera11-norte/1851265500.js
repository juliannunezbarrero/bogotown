export const medidas = { ancho: 18, fondo: 22.4, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d2bd, GRIS = 0x8b8e99, LADR = 0x5b3a33, MARCO = 0x4a4238;
  const VID = 0x66717a, VOSC = 0x3c444b, PISO = 0x9c9788, ESC = 0xa8926f, SOF = 0xc4bda9;
  const Y0 = 4.0, PITCH = 2.6, SILL = 1.2, HV = 1.5, YR = 15.3, YT = 15.9, YP = 1.2;

  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- Brick podium and planters ----------
  caja(2, 18, 0, YP, 0.2, 9, 'ladrillo', LADR);
  caja(2, 13.6, 0, YP, 9, 13.9, 'ladrillo', LADR);
  caja(2, 18, 0, YP, 13.9, 22.3, 'ladrillo', LADR);
  caja(0, 2, 0, YP, 0.2, 3.3, 'ladrillo', LADR);
  caja(0, 2, 0, YP, 5.1, 22.3, 'ladrillo', LADR);
  caja(0, 18, 0, YP, -1.2, 0.2, 'ladrillo', LADR);
  techo(0.15, 17.9, -1.05, 1.1, YP + 0.015, 'concreto', 0x8f8a80);
  techo(0.15, 3.6, 1.1, 3.3, YP + 0.015, 'concreto', PISO);
  techo(2, 3.6, 3.3, 5.2, YP + 0.015, 'concreto', PISO);
  techo(0.15, 1.1, 5.25, 22.2, YP + 0.015, 'concreto', 0x8f8a80);

  // Entrance stairs, rising from the side street
  for (let i = 0; i < 8; i++) {
    caja(i * 0.25, 2, i * 0.15, (i + 1) * 0.15, 3.3, 5.1, 'concreto', ESC);
  }
  baranda('frente', 0.05, 2, YP, 3.24, { alto: 0.85, color: 0x222222, cada: 0.16 });
  baranda('frente', 0.05, 1.1, YP, 5.16, { alto: 0.85, color: 0x222222, cada: 0.16 });

  // ---------- Recessed ground floor ----------
  caja(3.6, 18, YP, Y0, 1.1, 5.2, 'liso', CREMA);
  caja(1.1, 18, YP, Y0, 5.2, 9, 'liso', CREMA);
  caja(1.1, 13.6, YP, Y0, 9, 13.9, 'liso', CREMA);
  caja(1.1, 18, YP, Y0, 13.9, 22.3, 'liso', CREMA);
  pano('frente', 3.6, 18, YP, YP + 0.12, 1.085, 'liso', 0x26231f);

  // Open corner porch: column, low walls, glazed entrance
  caja(1.9, 2.5, YP, Y0, 1.3, 1.9, 'liso', CREMA);
  caja(0.9, 3.6, YP, 2.1, 1.0, 1.2, 'liso', CREMA);
  caja(0.9, 1.1, YP, 2.1, 1.2, 3.15, 'liso', CREMA);
  ventana('izq', 2.1, 4.9, YP + 0.02, 3.7, 3.6, { vidrio: VOSC, marco: 0x30231c, nx: 4, ny: 2 });

  // Ground floor windows, main facade
  ventana('frente', 3.9, 7.9, 2.15, 3.8, 1.1, { vidrio: VOSC, marco: MARCO, nx: 4, ny: 6, grosor: 0.05 });
  ventana('frente', 8.7, 11.3, 2.15, 3.8, 1.1, { vidrio: VID, marco: MARCO, nx: 9, ny: 3, grosor: 0.04 });
  ventana('frente', 11.65, 13.1, 2.3, 3.8, 1.1, { vidrio: VOSC, marco: MARCO, nx: 6, ny: 7, grosor: 0.04 });
  ventana('frente', 13.4, 14.45, 2.3, 3.8, 1.1, { vidrio: VOSC, marco: MARCO, nx: 5, ny: 7, grosor: 0.04 });
  ventana('frente', 15.0, 16.8, 2.3, 3.8, 1.1, { vidrio: VOSC, marco: MARCO, nx: 7, ny: 7, grosor: 0.04 });

  // Utility cabinet with mesh doors
  caja(15.9, 17.5, YP, 2.2, 0.75, 1.1, 'liso', CREMA);
  pano('frente', 16.05, 17.35, 1.35, 2.08, 0.74, 'metal', 0x77756c);
  for (let i = 0; i <= 10; i++) {
    const x = 16.05 + i * 0.127;
    pano('frente', x, x + 0.03, 1.35, 2.08, 0.73, 'liso', 0xd8d4c6);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 1.35 + j * 0.14;
    pano('frente', 16.05, 17.35, y, y + 0.03, 0.725, 'liso', 0xd8d4c6);
  }

  // Ground floor windows, side street
  ventana('izq', 5.5, 6.0, 2.2, 3.7, 1.1, { vidrio: VOSC, marco: MARCO });
  ventana('izq', 7.0, 9.6, 2.2, 3.75, 1.1, { vidrio: VID, marco: MARCO, nx: 6, ny: 2, grosor: 0.05 });
  ventana('izq', 9.9, 12.9, 2.2, 3.75, 1.1, { vidrio: VOSC, marco: MARCO, nx: 6, ny: 2, grosor: 0.05 });
  ventana('izq', 13.9, 15.9, 2.2, 3.75, 1.1, { vidrio: VOSC, marco: MARCO, nx: 4, ny: 2, grosor: 0.05 });
  ventana('izq', 17.8, 20.5, 2.2, 3.75, 1.1, { vidrio: VOSC, marco: MARCO, nx: 4, ny: 2, grosor: 0.05 });

  // ---------- Upper four storeys: core ----------
  caja(0.4, 18, Y0, YR, 0.35, 9, 'liso', CREMA);
  caja(0.4, 13.6, Y0, YR, 9, 13.9, 'liso', CREMA);
  caja(0.4, 18, Y0, YR, 13.9, 22.3, 'liso', CREMA);
  techo(0.4, 18, 0.35, 9, YR + 0.015, 'concreto', 0x85827a);
  techo(0.4, 13.6, 9, 13.9, YR + 0.015, 'concreto', 0x85827a);
  techo(0.4, 18, 13.9, 22.3, YR + 0.015, 'concreto', 0x85827a);

  // Underside of the overhang
  soffit(0.25, 18, 0.2, 5.2, Y0 - 0.01, SOF);
  soffit(0.25, 1.1, 5.2, 22.3, Y0 - 0.01, SOF);
  for (const x of [5.9, 10, 14.2]) {
    soffit(x, x + 0.25, 0.55, 0.7, Y0 - 0.025, 0x4a4a48);
  }

  // Facade skin: horizontal bands and piers leave the windows truly recessed
  const vF = [[0.4, 1.4, 1], [4.15, 4.6, 1], [4.95, 7.3, 3], [8.2, 10.7, 3], [13.3, 14.95, 2], [15.15, 17.3, 3]];
  const vI = [[0.35, 1.3, 1], [4.4, 4.8, 1], [5.0, 7.3, 3], [8.3, 10.8, 3], [12.65, 14.3, 2], [14.9, 16.0, 2], [16.5, 17.6, 2], [21.4, 22.1, 1]];

  for (let k = 0; k <= 4; k++) {
    const b0 = k === 0 ? Y0 : Y0 + SILL + (k - 1) * PITCH + HV;
    const b1 = k === 4 ? YT : Y0 + SILL + k * PITCH;
    caja(0.25, 18, b0, b1, 0.2, 0.35, 'liso', CREMA);
    caja(0.25, 0.4, b0, b1, 0.35, 22.3, 'liso', CREMA);
    if (k > 0) {
      soffit(0.25, 18, 0.2, 0.35, b0, SOF);
      soffit(0.25, 0.4, 0.35, 22.3, b0, SOF);
    }
  }

  const cortinas = [0x8b949a, 0x66717a, 0x4c565f, 0x9a9f9f];
  for (let f = 0; f < 4; f++) {
    const y0 = Y0 + SILL + f * PITCH, y1 = y0 + HV;
    for (let i = 0; i < vF.length; i++) {
      const w = vF[i];
      const next = i + 1 < vF.length ? vF[i + 1][0] : 18;
      caja(w[1], next, y0, y1, 0.2, 0.35, 'liso', CREMA);
      ventana('frente', w[0], w[1], y0, y1, 0.35, {
        vidrio: cortinas[(f * 3 + i) % 4], marco: MARCO, nx: w[2], ny: 1, grosor: 0.06, saliente: 0.05
      });
    }
    for (let i = 0; i < vI.length; i++) {
      const w = vI[i];
      const next = i + 1 < vI.length ? vI[i + 1][0] : 22.3;
      caja(0.25, 0.4, y0, y1, w[1], next, 'liso', CREMA);
      ventana('izq', w[0], w[1], y0, y1, 0.4, {
        vidrio: cortinas[(f + i * 3 + 1) % 4], marco: MARCO, nx: w[2], ny: 1, grosor: 0.06, saliente: 0.05
      });
    }
  }

  // ---------- Projecting grey vertical panels ----------
  const YG = Y0 - 0.1;
  for (const g of [[1.5, 4.0], [10.8, 13.2]]) {
    caja(g[0], g[1], YG, YT, 0, 0.21, 'liso', GRIS);
    soffit(g[0], g[1], 0, 0.21, YG, 0x73767f);
    pano('frente', g[0], g[1], 15.1, 15.13, -0.01, 'liso', 0x6f727c);
  }
  for (const g of [[1.45, 4.3], [11.1, 12.5], [18.0, 21.0]]) {
    caja(0, 0.26, YG, YT, g[0], g[1], 'liso', GRIS);
    soffit(0, 0.26, g[0], g[1], YG, 0x73767f);
  }
  // Small bathroom windows in the first grey panel
  for (let f = 0; f < 4; f++) {
    const y = Y0 + SILL + f * PITCH + 0.7;
    ventana('frente', 2.5, 2.98, y, y + 0.55, 0, { vidrio: VOSC, marco: 0x6b6d75, nx: 1, ny: 2, grosor: 0.05, saliente: 0.03 });
  }

  // Shallow joint line below the parapet
  for (const s of [[0.25, 1.5], [4.0, 10.8], [13.2, 18]]) {
    pano('frente', s[0], s[1], 15.1, 15.13, 0.19, 'liso', 0xaea792);
  }
  for (const s of [[0.2, 1.45], [4.3, 11.1], [12.5, 18], [21, 22.3]]) {
    pano('izq', s[0], s[1], 15.1, 15.13, 0.24, 'liso', 0xaea792);
  }
  // Downpipe at the right end
  caja(17.82, 17.9, Y0, 15.6, 0.12, 0.2, 'metal', 0xc9c2ae);

  // ---------- Remaining parapets ----------
  caja(17.85, 18, YR, YT, 0.35, 9, 'liso', CREMA);
  caja(17.85, 18, YR, YT, 13.9, 22.3, 'liso', CREMA);
  caja(0.4, 17.85, YR, YT, 22.15, 22.3, 'liso', CREMA);
  caja(13.45, 13.6, YR, YT, 9, 13.9, 'liso', CREMA);
  caja(13.45, 17.85, YR, YT, 8.85, 9, 'liso', CREMA);
  caja(13.45, 17.85, YR, YT, 13.9, 14.05, 'liso', CREMA);

  // Security fence around the roof edge
  baranda('frente', 0.3, 17.9, YT, 0.28, { alto: 0.8, color: 0xb9bcbd, cada: 0.35 });
  baranda('izq', 0.3, 22.2, YT, 0.33, { alto: 0.8, color: 0xb9bcbd, cada: 0.35 });

  // ---------- Grey rooftop volume ----------
  caja(4.5, 11, YR, 18.05, 6, 14, 'liso', 0x7d818b);
  caja(4.4, 11.1, 18.05, 18.2, 5.9, 14.1, 'concreto', 0x72757d);
  ventana('fondo', 6, 9, 16.3, 17.5, 14, { vidrio: VOSC, marco: MARCO, nx: 3 });

  // ---------- Rear facade and light well (inferred) ----------
  const vB = [[1.2, 3.4, 3], [4.4, 6.2, 2], [7.4, 8.2, 1], [9.6, 10.4, 1], [11.6, 13.4, 2], [14.6, 16.8, 3]];
  for (let f = 0; f < 4; f++) {
    const y0 = Y0 + SILL + f * PITCH;
    for (const w of vB) {
      ventana('fondo', w[0], w[1], y0, y0 + HV, 22.3, { vidrio: VID, marco: MARCO, nx: w[2] });
    }
    ventana('der', 9.7, 11.1, y0, y0 + HV, 13.6, { vidrio: VOSC, marco: MARCO, nx: 2 });
    ventana('der', 11.8, 13.2, y0, y0 + HV, 13.6, { vidrio: VOSC, marco: MARCO, nx: 2 });
  }
  for (const w of vB) {
    ventana('fondo', w[0] + 0.1, w[1], 2.2, 3.7, 22.3, { vidrio: VOSC, marco: MARCO, nx: w[2] });
  }
}
