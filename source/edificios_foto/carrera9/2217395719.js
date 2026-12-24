export const medidas = { ancho: 31.2, fondo: 25.9, alto: 36.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb96f4b, LAD2 = 0xa8623f, CON = 0xb3aea2, CON2 = 0x98948a;
  const VID = 0x3d4a52, MAR = 0xd6d4cc, OSC = 0x4a4a48, ROOF = 0x8c8881;
  const H = 2.7, N = 12, TOP = H * N;

  // Stepped massing: left wing, taller central body, right wing set back
  caja(0, 10.5, 0, TOP, 4, 18, 'ladrillo', LAD);
  caja(10.5, 21, 0, TOP + 1.5, 0, 17, 'ladrillo', LAD);
  caja(21, 31.2, 0, TOP, 9, 25.9, 'ladrillo', LAD);

  // Parapets with a pale concrete coping
  function pretil(x0, x1, z0, z1, y, h) {
    const t = 0.25;
    const lados = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const [a, b, c, d] of lados) {
      caja(a, b, y, y + h, c, d, 'ladrillo', LAD);
      caja(a, b, y + h, y + h + 0.18, c, d, 'concreto', CON);
    }
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', ROOF);
  }
  pretil(0, 10.5, 4, 18, TOP, 0.8);
  pretil(21, 31.2, 9, 25.9, TOP, 0.8);

  // Heavy concrete crown over the central body
  caja(10.3, 21.2, TOP + 1.5, TOP + 2.3, -0.5, 17.2, 'concreto', CON);
  techo(10.5, 21, 0, 17, TOP + 2.33, 'concreto', ROOF);

  // Lift and stair core, tank and vents on the roofs
  caja(13.2, 18.3, TOP + 2.3, TOP + 4.0, 7, 12.5, 'ladrillo', LAD2);
  caja(13, 18.5, TOP + 4.0, TOP + 4.2, 6.8, 12.7, 'concreto', CON);
  pano('frente', 14, 14.9, TOP + 2.35, TOP + 3.95, 6.97, 'metal', OSC);
  caja(3.5, 6.5, TOP, TOP + 1.5, 10, 13, 'concreto', CON2);
  caja(25, 28, TOP, TOP + 1.5, 16, 19, 'concreto', CON2);

  // Detailed windows on the visible faces
  function win(cara, a0, a1, y0, y1, p, nx, alf) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1});
    if (alf) caja(a0 - 0.1, a1 + 0.1, y0 - 0.13, y0, p - 0.14, p, 'concreto', CON);
  }
  // Cheap windows for the rear faces: s is the outward direction
  function simple(cara, a0, a1, y0, y1, p, s) {
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'liso', MAR);
    const m = (a0 + a1) / 2;
    pano(cara, a0 + 0.08, m - 0.03, y0 + 0.08, y1 - 0.08, p + s * 0.05, 'vidrio', VID);
    pano(cara, m + 0.03, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.05, 'vidrio', VID);
  }

  for (let i = 0; i < N; i++) {
    const y = i * H, a = y + 0.95, b = y + 2.35;

    // Left wing
    win('frente', 0.9, 2.9, a, b, 4, 2, true);
    win('frente', 4.3, 5.5, a, b, 4, 1, true);
    win('frente', 7.0, 9.4, a, b, 4, 2, true);
    win('izq', 5.4, 7.4, a, b, 0, 2, false);
    win('izq', 10.3, 11.5, a, b, 0, 1, false);
    win('izq', 14.4, 16.4, a, b, 0, 2, false);

    // Central body: wide living room window between bedrooms
    if (i > 0) {
      win('frente', 11.3, 13.0, a, b, 0, 2, true);
      win('frente', 14.1, 17.4, y + 0.6, b, 0, 3, true);
      win('frente', 18.5, 20.2, a, b, 0, 2, true);
    }
    win('izq', 1.2, 2.8, a, b, 10.5, 2, false);
    win('der', 1.3, 3.3, a, b, 21, 2, false);
    win('der', 5.4, 7.4, a, b, 21, 2, false);

    // Right wing
    win('frente', 21.9, 24.2, a, b, 9, 2, true);
    win('frente', 25.6, 26.8, a, b, 9, 1, true);
    win('frente', 28.2, 30.2, a, b, 9, 2, true);
    win('der', 10.4, 12.4, a, b, 31.2, 2, false);
    win('der', 14.6, 15.8, a, b, 31.2, 1, false);
    win('der', 18.6, 19.8, a, b, 31.2, 1, false);
    win('der', 22.4, 24.4, a, b, 31.2, 2, false);

    // Rear faces
    simple('fondo', 1.2, 3.2, a, b, 18, 1);
    simple('fondo', 4.8, 5.9, a, b, 18, 1);
    simple('fondo', 7.4, 9.4, a, b, 18, 1);
    simple('fondo', 11.7, 13.5, a, b, 17, 1);
    simple('fondo', 15.2, 16.3, a, b, 17, 1);
    simple('fondo', 18.0, 19.8, a, b, 17, 1);
    simple('fondo', 22.2, 24.2, a, b, 25.9, 1);
    simple('fondo', 25.6, 26.7, a, b, 25.9, 1);
    simple('fondo', 28.0, 30.0, a, b, 25.9, 1);
    simple('izq', 18.8, 20.4, a, b, 21, -1);
    simple('izq', 22.6, 24.4, a, b, 21, -1);
  }

  // Top glazing strip immediately below the central crown
  win('frente', 11.3, 20.2, TOP + 0.35, TOP + 1.4, 0, 6, false);

  // Ground floor: glazed lobby, entrance frame and canopy
  win('frente', 11.2, 13.4, 0.5, 2.35, 0, 2, false);
  win('frente', 14.3, 17.2, 0.05, 2.4, 0, 3, false);
  win('frente', 18.1, 20.3, 0.5, 2.35, 0, 2, false);
  caja(13.8, 14.1, 0, 2.6, -1.1, 0, 'concreto', CON);
  caja(17.4, 17.7, 0, 2.6, -1.1, 0, 'concreto', CON);
  caja(13.5, 18.0, 2.6, 2.85, -1.3, 0, 'concreto', CON);

  // Low concrete base
  caja(0, 10.5, 0, 0.35, 3.92, 4, 'concreto', CON2);
  caja(10.5, 13.8, 0, 0.35, -0.08, 0, 'concreto', CON2);
  caja(17.7, 21, 0, 0.35, -0.08, 0, 'concreto', CON2);
  caja(21, 31.2, 0, 0.35, 8.92, 9, 'concreto', CON2);
}
