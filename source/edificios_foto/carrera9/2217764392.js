export const medidas = { ancho: 25.2, fondo: 21.6, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a42, LAD2 = 0x87482f, OSC = 0x6b3d2e, GRIS = 0x85867f, GRIS2 = 0x74756f;
  const MARCO = 0x3a3029, NEGRO = 0x1d1d1f, NUCLEO = 0x4a4a48, CUB = 0x77736c;
  const VID = [0x8d999f, 0xb9bdbb, 0x75838a, 0xa7adac, 0x66747c];
  const N = 6, P = 2.7, YB = 3.0;          // floors, storey pitch, underside of the overhang
  const W0 = 4.2, WH = 1.55;               // first window sill and window height
  const vid = (i, k) => VID[(i * 3 + k * 2 + i * k) % VID.length];
  const soffit = (x0, x1, z0, z1) =>
    cuad([x0, YB, z0], [x1, YB, z0], [x1, YB, z1], [x0, YB, z1], 'liso', OSC);
  const remate = (x0, x1, z0, z1, y) => caja(x0, x1, y, y + 0.08, z0, z1, 'concreto', 0x5e4a40);

  // ---------- Rear and central mass ----------
  const T = 19.9;
  caja(0.3, 25.1, YB, T, 8, 15.4, 'ladrillo', LAD);
  caja(0.1, 25.1, YB, T, 15.4, 17.7, 'ladrillo', LAD);
  caja(0.1, 24.7, YB, T, 17.7, 20.2, 'ladrillo', LAD);
  caja(0.1, 24.3, YB, T, 20.2, 21.5, 'ladrillo', LAD);
  caja(0.3, 5.2, YB, T, 3, 8, 'ladrillo', LAD);
  // Roof surface
  techo(0.4, 25.0, 8, 17.6, T + 0.02, 'concreto', CUB);
  techo(0.4, 24.2, 17.6, 21.4, T + 0.02, 'concreto', CUB);
  techo(0.4, 5.2, 3.1, 8, T + 0.02, 'concreto', CUB);
  // Parapets
  const pret = (x0, x1, z0, z1, h) => {
    caja(x0, x1, T, T + h, z0, z1, 'ladrillo', LAD);
    remate(x0, x1, z0, z1, T + h);
  };
  pret(0.3, 0.5, 3, 15.4, 0.35);
  pret(0.1, 0.3, 15.4, 21.5, 0.35);
  pret(24.9, 25.1, 8, 17.7, 0.5);
  pret(24.5, 24.7, 17.7, 20.2, 0.35);
  pret(24.1, 24.3, 20.2, 21.5, 0.2);
  pret(0.3, 24.1, 21.3, 21.5, 0.2);
  pret(24.3, 24.9, 17.5, 17.7, 0.35);
  pret(20.4, 24.9, 8, 8.2, 0.5);
  // Lift and stair housing, set back
  caja(9, 13.5, T, 21.3, 10, 14.5, 'ladrillo', LAD2);
  caja(8.9, 13.6, 21.3, 21.4, 9.9, 14.6, 'concreto', GRIS2);

  // ---------- Ground floor ----------
  const G = YB + 0.05;
  caja(1.0, 25.1, 0, G, 8, 17.7, 'ladrillo', LAD);
  caja(1.0, 24.3, 0, G, 17.7, 21.4, 'ladrillo', LAD);
  caja(0.8, 2.4, 0, G, 1.0, 3.2, 'ladrillo', LAD);       // corner pier
  caja(1.0, 10, 0, G, 2.2, 8, 'ladrillo', LAD);
  caja(10, 11.4, 0, G, 4.0, 8, 'ladrillo', LAD);
  caja(11.4, 12.6, 0, G, 3.2, 8, 'ladrillo', LAD);
  caja(12.6, 15.2, 0, G, 3.8, 8, 'ladrillo', LAD);
  caja(15.2, 20.2, 0, G, 5.2, 8, 'ladrillo', LAD);
  caja(20.2, 20.7, 0, G, 5.7, 8, 'ladrillo', LAD);
  caja(20.7, 24.2, 0, G, 7.0, 8, 'ladrillo', LAD);
  caja(24.2, 24.7, 0, G, 5.7, 8, 'ladrillo', LAD);
  // Painted plinth
  pano('frente', 0.8, 2.4, 0, 0.45, 0.98, 'liso', 0x8f98a3);
  pano('izq', 1.0, 3.2, 0, 0.45, 0.78, 'liso', 0x8f98a3);
  pano('frente', 2.4, 10, 0, 0.35, 2.18, 'liso', 0x8f98a3);
  pano('frente', 15.2, 20.2, 0, 0.35, 5.18, 'liso', 0x8f98a3);
  // Dark opening with bars
  ventana('frente', 4.6, 8.0, 0.5, 2.85, 2.2, {vidrio: 0x23282b, marco: NEGRO, nx: 3});
  baranda('frente', 4.6, 8.0, 0.5, 2.12, {alto: 2.3, color: NEGRO, cada: 0.17});
  aviso('frente', 8.2, 9.9, 2.3, 2.75, 2.17, 'PARQUES DE CAPRI', {fondo: LAD, tinta: 0x1c1512});
  // Entrance
  caja(10, 11.4, 0, 0.14, 2.4, 4.0, 'ladrillo', LAD2);
  ventana('frente', 10.1, 11.3, 0.14, 2.7, 4.0, {vidrio: 0x26352f, marco: 0x2c4a3c, nx: 2, ny: 2});
  baranda('frente', 10.15, 10.7, 0.14, 3.93, {alto: 2.45, color: 0x2c4a3c, cada: 0.11});
  // Lobby glazing with corner return
  ventana('frente', 12.7, 15.15, 0.45, 2.85, 3.8, {vidrio: 0x7e8a8d, marco: MARCO, nx: 2});
  ventana('der', 3.85, 5.15, 0.45, 2.85, 15.2, {vidrio: 0x7e8a8d, marco: MARCO});
  ventana('frente', 17.5, 18.7, 0.4, 2.85, 5.2, {vidrio: 0x7e8a8d, marco: MARCO, ny: 2});
  // Garage
  pano('frente', 20.75, 24.15, 0, 1.85, 6.97, 'liso', 0x151517);
  baranda('frente', 20.75, 24.15, 0, 6.9, {alto: 1.85, color: NEGRO, cada: 0.16});
  caja(20.7, 24.2, 1.85, 2.1, 6.8, 7.0, 'concreto', GRIS);
  ventana('frente', 20.75, 24.15, 2.1, 2.95, 7.0, {vidrio: 0x5d6a6c, marco: MARCO, nx: 4});
  // Ground floor sides and back
  ventana('der', 11, 12.3, 1.0, 2.4, 25.1, {vidrio: 0x56636a, marco: MARCO});
  ventana('der', 14.2, 17.2, 1.0, 2.4, 25.1, {vidrio: 0x56636a, marco: MARCO, nx: 3});
  ventana('izq', 4.5, 9.5, 0.7, 2.7, 1.0, {vidrio: 0x23282b, marco: NEGRO, nx: 5});
  ventana('izq', 13, 15, 1.0, 2.4, 1.0, {vidrio: 0x56636a, marco: MARCO, nx: 2});
  [3, 8, 13, 18].forEach(x =>
    ventana('fondo', x, x + 2, 1.0, 2.4, 21.4, {vidrio: 0x56636a, marco: MARCO, nx: 2}));

  // ---------- Stepped main facade ----------
  // Brick bay: continuous bands, glazing between them, optional corner returns
  function bahia(x0, x1, zf, zr, wx0, wx1, izq, der, top, nx, k){
    if (zr < 8) caja(x0, x1, YB, top, zr, 8.1, 'ladrillo', LAD);
    const gx0 = izq ? wx0 + 0.1 : wx0, gx1 = der ? wx1 - 0.1 : wx1;
    caja(gx0, gx1, YB + 0.1, top - 0.1, zf + 0.1, zr, 'liso', NUCLEO);
    if (wx0 > x0) caja(x0, wx0, YB, top, zf, zr, 'ladrillo', LAD);
    if (wx1 < x1) caja(wx1, x1, YB, top, zf, zr, 'ladrillo', LAD);
    for (let i = 0; i <= N; i++) {
      const b0 = i === 0 ? YB : W0 + (i - 1) * P + WH;
      const b1 = i === N ? top : W0 + i * P;
      caja(wx0, wx1, b0, b1, zf, zr, 'ladrillo', LAD);
      pano('frente', wx0, wx1, b0, b0 + 0.2, zf - 0.012, 'ladrillo', LAD2);
      if (i < N) pano('frente', wx0, wx1, b1 - 0.12, b1, zf - 0.012, 'ladrillo', LAD2);
      if (i < N) {
        const y0 = W0 + i * P, y1 = y0 + WH, c = vid(i, k);
        ventana('frente', gx0, gx1, y0, y1, zf + 0.1, {vidrio: c, marco: MARCO, nx: nx});
        if (izq) ventana('izq', zf + 0.1, zr, y0, y1, gx0, {vidrio: c, marco: MARCO});
        if (der) ventana('der', zf + 0.1, zr, y0, y1, gx1,
          {vidrio: c, marco: MARCO, nx: zr - zf > 1.5 ? 2 : 1});
      }
    }
    soffit(x0, x1, zf, 8);
    remate(x0, x1, zf, zr, top);
  }
  // Enclosed balcony stack with grey concrete bands
  function balcon(x0, x1, zf, zr, der, nx, k){
    const top = 19.75, s = der ? 0.12 : 0;
    caja(x0, x1, YB, top, zr, 8.1, 'ladrillo', LAD);
    caja(x0, x1 - s, YB + 0.1, top - 0.1, zf + 0.12, zr, 'liso', NUCLEO);
    for (let i = 0; i <= N; i++) {
      const y = YB + i * P;
      caja(x0, x1 + s, y, y + 0.55, zf, zr, 'concreto', GRIS);
      if (i < N) {
        const a = y + 0.55, m = a + 0.72, b = y + P, c = vid(i, k);
        ventana('frente', x0, x1 - s, a, m, zf + 0.12, {vidrio: c, marco: MARCO, nx: nx * 2});
        ventana('frente', x0, x1 - s, m, b, zf + 0.12, {vidrio: c, marco: MARCO, nx: nx});
        if (der) {
          const n = zr - zf > 1.5 ? 2 : 1;
          ventana('der', zf + 0.12, zr, a, m, x1 - s, {vidrio: c, marco: MARCO, nx: n * 2});
          ventana('der', zf + 0.12, zr, m, b, x1 - s, {vidrio: c, marco: MARCO, nx: n});
        }
      }
    }
    soffit(x0, x1 + s, zf, 8);
  }
  // Plain brick strip
  function lienzo(x0, x1, zf, top){
    caja(x0, x1, YB, top, zf, 8.1, 'ladrillo', LAD);
    pano('frente', x0, x1, YB, YB + 0.2, zf - 0.012, 'ladrillo', LAD2);
    soffit(x0, x1, zf, 8);
    remate(x0, x1, zf, zf + 0.3, top);
  }

  // Corner pier, running down to the ground
  caja(0.8, 1.4, YB, 20.3, 1.0, 3.1, 'ladrillo', LAD);
  remate(0.8, 1.4, 1.0, 3.1, 20.3);
  bahia(1.4, 5.2, 0, 1.0, 1.4, 4.3, true, false, 20.2, 2, 0);
  bahia(5.2, 7.3, 0.8, 1.5, 5.95, 7.3, false, true, 20.0, 1, 1);
  balcon(7.3, 10, 1.5, 3.4, true, 2, 2);
  balcon(10, 11.3, 3.4, 3.8, false, 1, 3);
  lienzo(11.3, 12, 3.2, 19.85);
  balcon(12, 14.9, 2.7, 3.6, true, 2, 1);
  lienzo(14.9, 16.7, 3.6, 20.4);
  bahia(16.7, 18.6, 4.2, 5.0, 17.0, 18.6, false, true, 20.0, 2, 4);
  lienzo(18.6, 20.4, 5.0, 20.4);
  for (let i = 0; i < N; i++)
    ventana('frente', 19.0, 19.6, W0 + i * P, W0 + i * P + WH, 5.0,
      {vidrio: 0x5b676c, marco: MARCO, ny: 2});
  bahia(20.4, 24.7, 5.6, 8, 20.4, 24.7, false, true, 20.0, 3, 2);

  // ---------- Side and back windows ----------
  for (let i = 0; i < N; i++) {
    const y0 = W0 + i * P, y1 = y0 + WH;
    // Right side
    ventana('der', 10.9, 12.2, y0, y1, 25.1, {vidrio: vid(i, 1), marco: MARCO, nx: 2});
    ventana('der', 14.2, 17.2, y0, y1, 25.1, {vidrio: vid(i, 2), marco: MARCO, nx: 2});
    ventana('der', 18.2, 19.7, y0, y1, 24.7, {vidrio: vid(i, 3), marco: MARCO, nx: 2});
    ventana('der', 20.3, 21.45, y0, y1, 24.3, {vidrio: vid(i, 4), marco: MARCO});
    // Left side
    ventana('izq', 4.0, 4.5, y0 + 0.3, y1, 0.3, {vidrio: 0x4f5a5f, marco: MARCO, ny: 2});
    ventana('izq', 5.5, 6.0, y0 + 0.3, y1, 0.3, {vidrio: 0x4f5a5f, marco: MARCO, ny: 2});
    ventana('izq', 7.1, 9.6, y0, y1, 0.3, {vidrio: vid(i, 1), marco: MARCO, nx: 2});
    ventana('izq', 13.5, 14.2, y0, y1, 0.3, {vidrio: 0x5b676c, marco: MARCO});
    ventana('izq', 16.6, 18.3, y0, y1, 0.1, {vidrio: vid(i, 3), marco: MARCO, nx: 2});
    ventana('izq', 19.4, 19.9, y0 + 0.3, y1, 0.1, {vidrio: 0x4f5a5f, marco: MARCO});
    // Grey balcony stack on the left side
    const g = YB + i * P;
    caja(0.12, 0.3, g, g + 0.55, 10.2, 12.3, 'concreto', GRIS);
    ventana('izq', 10.2, 12.3, g + 0.55, g + 1.27, 0.3, {vidrio: vid(i, 2), marco: MARCO, nx: 3});
    ventana('izq', 10.2, 12.3, g + 1.27, g + P, 0.3, {vidrio: vid(i, 2), marco: MARCO, nx: 2});
    // Back
    ventana('fondo', 22.8, 24.25, y0, y1, 21.5, {vidrio: vid(i, 4), marco: MARCO});
    ventana('fondo', 18.4, 21.2, y0, y1, 21.5, {vidrio: vid(i, 0), marco: MARCO, nx: 2});
    ventana('fondo', 15.6, 16.2, y0 + 0.3, y1, 21.5, {vidrio: 0x4f5a5f, marco: MARCO});
    ventana('fondo', 11.0, 13.6, y0, y1, 21.5, {vidrio: vid(i, 2), marco: MARCO, nx: 2});
    ventana('fondo', 8.2, 8.8, y0 + 0.3, y1, 21.5, {vidrio: 0x4f5a5f, marco: MARCO});
    ventana('fondo', 3.0, 5.8, y0, y1, 21.5, {vidrio: vid(i, 3), marco: MARCO, nx: 2});
  }
  caja(0.12, 0.3, YB + N * P, 19.75, 10.2, 12.3, 'concreto', GRIS);
  // Underside of the left overhang
  soffit(0.3, 1.0, 3, 15.4);
  soffit(0.1, 1.0, 15.4, 21.5);
}
