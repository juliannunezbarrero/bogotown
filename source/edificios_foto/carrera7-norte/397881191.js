export const medidas = { ancho: 22.5, fondo: 14.9, alto: 27 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5641, LAD2 = 0x8a4a38, CON = 0xaaa294, GRIS = 0x77756f;
  const VID = 0x3d4850, CORT = 0xb9bdba, MAR = 0xd0cdc4, OSC = 0x34363a;
  const PB = 3.1, H = 2.75, N = 7;
  const yP = i => i === 0 ? 0 : PB + (i - 1) * H;   // floor level of storey i
  const T = PB + (N - 1) * H;                       // roof slab, 19.6
  const XR = 22.4, ZB = 14.8;
  const hIzq = T + 0.2, hDer = T + 0.9;

  // ---- massing ----
  caja(0, 11.6, 0, hIzq, 1.0, ZB, 'ladrillo', LAD);
  caja(11.6, XR, 0, hDer, 0, ZB, 'ladrillo', LAD);
  // vertical brick shaft between both bodies, rising over the roof
  caja(9.9, 11.9, 0, T + 2.3, 0.4, 2.8, 'ladrillo', LAD2);
  caja(9.8, 12.0, T + 2.3, T + 2.45, 0.3, 2.9, 'concreto', CON);

  // ---- roofs, parapets and copings ----
  techo(0.25, 9.8, 1.25, ZB - 0.25, hIzq + 0.02, 'concreto', GRIS);
  caja(0, 9.9, hIzq, hIzq + 0.35, 1.0, 1.2, 'ladrillo', LAD);
  caja(0, 0.2, hIzq, hIzq + 0.35, 1.2, ZB, 'ladrillo', LAD);
  caja(0.2, 11.6, hIzq, hIzq + 0.35, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(0, 9.9, hIzq + 0.35, hIzq + 0.43, 0.95, 1.25, 'concreto', CON);
  techo(12.0, XR - 0.25, 0.25, ZB - 0.25, hDer + 0.02, 'concreto', GRIS);
  caja(11.9, XR + 0.05, hDer, hDer + 0.1, -0.05, 0.25, 'concreto', CON);
  caja(XR - 0.25, XR + 0.05, hDer, hDer + 0.1, 0.25, ZB, 'concreto', CON);
  caja(11.6, XR - 0.25, hDer, hDer + 0.1, ZB - 0.25, ZB, 'concreto', CON);

  // rooftop machine room
  const rt = hDer + 2.2;
  caja(13.5, 21, hDer, rt, 6, 13, 'ladrillo', LAD2);
  caja(13.4, 21.1, rt, rt + 0.15, 5.9, 13.1, 'concreto', CON);
  ventana('frente', 15, 17, hDer + 0.9, hDer + 1.7, 6, {vidrio: VID, marco: OSC, nx: 2});
  pano('frente', 18.5, 19.4, hDer + 0.02, hDer + 2.0, 5.98, 'metal', 0x5c5f60);
  caja(3, 6.5, hIzq, hIzq + 1.7, 8, 12, 'ladrillo', LAD2);
  caja(2.9, 6.6, hIzq + 1.7, hIzq + 1.82, 7.9, 12.1, 'concreto', CON);

  // ---- cell antennas ----
  const antena = (x, z, y, h) => {
    caja(x - 0.05, x + 0.05, y, y + h, z - 0.05, z + 0.05, 'metal', 0x8d9091);
    caja(x - 0.75, x + 0.75, y + h * 0.45, y + h * 0.45 + 0.07, z - 0.04, z + 0.04, 'metal', 0x8d9091);
    caja(x - 0.75, x + 0.75, y + h * 0.78, y + h * 0.78 + 0.07, z - 0.04, z + 0.04, 'metal', 0x8d9091);
    for (const d of [-0.7, 0, 0.7])
      caja(x + d - 0.11, x + d + 0.11, y + h * 0.35, y + h, z - 0.17, z - 0.03, 'metal', 0xc3c6c5);
  };
  antena(13.2, 1.6, hDer, 3.0);
  antena(15.8, 1.6, hDer, 2.7);
  antena(14.8, 7, rt + 0.15, 2.4);
  antena(19.8, 7, rt + 0.15, 2.9);
  antena(19.8, 12, rt + 0.15, 2.6);
  caja(17.4, 17.46, rt + 0.15, 27, 9, 9.06, 'metal', 0x9a9c9c);

  // ---- main facade: four window columns on each upper floor ----
  const cols = [[1.3, 4.3, 1.0], [5.9, 8.9, 1.0], [12.7, 15.7, 0], [17.7, 21.1, 0]];
  for (let i = 1; i < N; i++) {
    const y = yP(i);
    cols.forEach((c, k) => {
      const y0 = y + 0.85, y1 = y + 2.35;
      ventana('frente', c[0], c[1], y0, y1, c[2],
        {vidrio: (i * 3 + k * 2) % 5 < 2 ? CORT : VID, marco: MAR, nx: k === 3 ? 3 : 2});
      caja(c[0] - 0.1, c[1] + 0.1, y0 - 0.14, y0, c[2] - 0.12, c[2] + 0.02, 'concreto', CON);
      pano('frente', c[0] - 0.1, c[1] + 0.1, y1, y1 + 0.16, c[2] - 0.02, 'ladrillo', LAD2);
    });
  }

  // ---- ground floor ----
  caja(0, 9.9, 0, 0.45, 0.93, 1.0, 'concreto', GRIS);
  caja(16.6, XR, 0, 0.45, -0.07, 0, 'concreto', GRIS);
  caja(0, 9.9, PB - 0.3, PB, 0.9, 1.0, 'concreto', CON);
  caja(11.9, XR, PB - 0.3, PB, -0.1, 0, 'concreto', CON);
  // garage door
  pano('frente', 1.0, 5.2, 0.05, 2.5, 0.92, 'metal', 0x5d5f60);
  for (let k = 1; k < 7; k++)
    caja(1.0, 5.2, 0.05 + k * 0.35, 0.09 + k * 0.35, 0.89, 1.0, 'metal', 0x46484a);
  ventana('frente', 6.1, 8.9, 0.95, 2.35, 1.0, {vidrio: VID, marco: MAR, nx: 2});
  // entrance with canopy
  ventana('frente', 12.7, 15.9, 0.05, 2.5, 0, {vidrio: VID, marco: OSC, nx: 3});
  caja(12.3, 16.3, 2.6, 2.8, -1.1, 0, 'concreto', CON);
  caja(12.5, 16.1, 0, 0.05, -0.8, 0, 'concreto', CON);
  ventana('frente', 17.7, 21.1, 0.95, 2.35, 0, {vidrio: VID, marco: MAR, nx: 3});

  // ---- right side: blank brick panels in an exposed concrete frame ----
  for (const c of [[2.0, 2.6], [7.8, 8.4], [13.6, 14.2]])
    caja(XR, XR + 0.08, 0, T + 0.1, c[0], c[1], 'concreto', CON);
  for (let i = 1; i <= N; i++) {
    const y = i === N ? T : yP(i);
    caja(XR, XR + 0.1, y - 0.35, y + 0.1, 0.7, ZB, 'concreto', CON);
  }
  caja(XR, XR + 0.06, 0, 0.45, 0, ZB, 'concreto', GRIS);

  // ---- back: same rhythm, simpler ----
  for (let i = 0; i < N; i++) {
    const y = yP(i);
    for (const c of [[1.5, 4.3], [6.2, 9.0], [13.2, 16.0], [18, 20.8]])
      ventana('fondo', c[0], c[1], y + 0.95, y + 2.35, ZB,
        {vidrio: (i + Math.floor(c[0])) % 3 === 0 ? CORT : VID, marco: MAR, nx: 2});
    ventana('fondo', 10.5, 11.3, y + 1.4, y + 2.2, ZB, {vidrio: VID, marco: MAR});
    if (i > 0) caja(0, XR, y - 0.25, y, ZB, ZB + 0.06, 'concreto', CON);
  }
}
