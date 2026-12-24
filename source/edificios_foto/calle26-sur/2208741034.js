export const medidas = { ancho: 31.3, fondo: 35.3, alto: 29.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x88857a, CON2 = 0x77756b, BR = 0xa4664a, BR2 = 0x94614a;
  const GL = 0xa9b7c0, GD = 0x6f7c84, MA = 0xd3d4cf, RAIL = 0x7f8584, ROOF = 0x8d8b84;
  const N = 10, F = 2.65, H = 26.9, T = 27.6;
  const con = (a, b, c, d) => caja(a, b, 0, H, c, d, 'concreto', CON);
  const bri = (a, b, c, d, col) => caja(a, b, 0, H, c, d, 'ladrillo', col || BR);

  // ---------- Main volumes ----------
  bri(1.8, 12.3, 4.4, 17.6, BR2);
  bri(0.9, 1.8, 5.6, 14.9, BR2);
  bri(12.3, 15.5, 4.4, 15.7, BR2);
  bri(15.5, 28.7, 3.9, 13.8, BR2);
  bri(21.3, 28.7, 13.8, 20.4, BR2);
  bri(13.4, 28.9, 20.4, 33.4, BR2);
  bri(17, 25.5, 33.4, 34.5, BR2);

  // Front, left half (stepped to follow the oblique outline)
  bri(1.8, 6.3, 1.3, 4.4, BR2);
  bri(10.6, 15.5, 3.4, 4.4, BR2);
  // Front, right half
  con(15.5, 15.9, 1.6, 4.4);
  bri(20, 26.1, 1.9, 3.9, BR2);
  con(29.6, 30.3, 1.5, 2.3);
  // Right side, first block
  con(29.6, 30.3, 2.3, 3.9);
  con(28.7, 30.3, 3.9, 5.1);
  bri(28.7, 30.3, 5.1, 9.5);
  con(28.7, 30.7, 9.5, 9.9);
  con(28.7, 30.7, 14.6, 14.9);
  con(28.7, 30.3, 14.9, 19.7);
  // Right side, second block
  con(28.7, 30.7, 19.7, 20.8);
  con(28.9, 30.7, 24.9, 33.4);

  // Concrete lids over the balcony recesses
  caja(26.1, 29.6, 26.2, H, 1.4, 3.9, 'concreto', CON);
  caja(15.9, 20, 26.2, H, 1.6, 3.9, 'concreto', CON);
  caja(6.3, 10.6, 26.2, H, 2.2, 4.4, 'concreto', CON);
  caja(28.7, 30.7, 25.9, H, 9.9, 14.6, 'concreto', CON);
  caja(28.7, 30.7, 25.9, H, 20.8, 24.9, 'concreto', CON);

  // Rear walls of the recesses
  pano('frente', 26.1, 29.6, 0, 26.2, 3.88, 'concreto', CON2);
  pano('frente', 15.9, 20, 0, 26.2, 3.88, 'concreto', CON2);
  pano('frente', 6.3, 10.6, 0, 26.2, 4.38, 'concreto', CON2);
  pano('der', 9.9, 14.6, 0, 25.9, 28.72, 'concreto', CON2);
  pano('der', 20.8, 24.9, 0, 25.9, 28.92, 'concreto', CON2);

  // ---------- Roof surfaces ----------
  techo(1.8, 12.3, 4.4, 17.6, H + 0.02, 'concreto', ROOF);
  techo(0.9, 1.8, 5.6, 14.9, H + 0.02, 'concreto', ROOF);
  techo(12.3, 15.5, 4.4, 15.7, H + 0.02, 'concreto', ROOF);
  techo(15.5, 28.7, 3.9, 13.8, H + 0.02, 'concreto', ROOF);
  techo(21.3, 28.7, 13.8, 20.4, H + 0.02, 'concreto', ROOF);
  techo(13.4, 28.9, 20.4, 33.4, H + 0.02, 'concreto', ROOF);
  techo(17, 25.5, 33.4, 34.5, H + 0.02, 'concreto', ROOF);
  techo(1.8, 6.3, 1.3, 4.4, H + 0.02, 'concreto', ROOF);
  techo(20, 26.1, 1.9, 3.9, H + 0.02, 'concreto', ROOF);
  techo(28.7, 30.3, 5.1, 9.5, H + 0.02, 'concreto', ROOF);

  // ---------- Parapets ----------
  const w = 0.25;
  const px = (a, b, z, br) => caja(a, b, H, T, z, z + w, br ? 'ladrillo' : 'concreto', br ? BR2 : CON);
  const pz = (x, a, b, br) => caja(x, x + w, H, T, a, b, br ? 'ladrillo' : 'concreto', br ? BR : CON);
  px(1.8, 6.3, 1.3, 1);
  px(6.3, 10.6, 2.2);
  px(10.6, 15.5, 3.4, 1);
  px(15.5, 20, 1.6);
  px(20, 26.1, 1.9, 1);
  px(26.1, 30.3, 1.5);
  pz(6.05, 1.55, 2.2, 1);
  pz(10.35, 2.45, 3.4);
  pz(15.5, 1.85, 3.4);
  pz(30.05, 1.75, 5.1);
  pz(30.05, 5.1, 9.5, 1);
  pz(30.45, 9.5, 14.9);
  px(30.05, 30.45, 9.5);
  px(30.05, 30.45, 14.65);
  pz(30.05, 14.9, 19.7);
  px(30.05, 30.45, 19.7);
  pz(30.45, 19.7, 33.4);
  px(25.5, 30.45, 33.15);
  px(17, 25.5, 34.25);
  pz(17, 33.4, 34.25);
  pz(25.25, 33.4, 34.25);
  px(13.4, 17, 33.15);
  pz(13.4, 20.4, 33.15);
  px(13.65, 21.3, 20.4);
  pz(21.3, 13.8, 20.4);
  px(15.5, 21.3, 13.55);
  pz(15.25, 13.8, 15.7);
  px(12.3, 15.25, 15.45);
  pz(12.05, 15.7, 17.6);
  px(1.8, 12.05, 17.35);
  pz(1.8, 14.9, 17.35);
  pz(0.9, 5.6, 14.9);
  px(1.15, 1.8, 5.6);
  px(1.15, 1.8, 14.65);
  pz(1.8, 1.55, 5.6);

  // ---------- Chimney and rooftop rooms ----------
  caja(26, 26.9, H, 28.9, 6.6, 7.5, 'concreto', 0x8f7d6d);
  caja(26.2, 26.7, 28.9, 29.3, 6.8, 7.3, 'metal', 0x35332f);
  caja(25.9, 27, 29.3, 29.6, 6.5, 7.6, 'metal', 0x35332f);
  caja(27.2, 27.7, H, 28.2, 11.6, 12.1, 'metal', 0x45433f);
  caja(21.8, 25.4, H, 29, 14.4, 18.4, 'concreto', CON);
  caja(8, 11, H, 28.8, 9, 12.4, 'concreto', CON);

  // ---------- Windows, floor by floor ----------
  for (let i = 0; i < N; i++) {
    const b = i * F, y0 = b + 0.92, y1 = b + 2.35;
    const g = (i % 3 === 1) ? 0xb9c4ca : GL;
    const o = (nx, v) => ({ vidrio: v || g, marco: MA, nx: nx, ny: 1 });
    const s0 = i === 0 ? 0 : b - 0.3;

    // Front brick bays
    ventana('frente', 21.7, 25.1, y0, y1, 1.9, o(3));
    ventana('frente', 11.4, 14.7, y0, y1, 3.4, o(3));
    ventana('frente', 2.5, 5.7, y0, y1, 1.3, o(3));

    // Right side, first block
    ventana('der', 2.4, 4.75, y0, y1, 30.3, o(2));
    ventana('der', 5.3, 7.0, y0, y1, 30.3, o(2));
    ventana('der', 7.35, 8.45, y0, y1, 30.3, o(1));
    ventana('der', 15.05, 16.4, y0, y1, 30.3, o(1));
    ventana('der', 17.4, 19.1, y0, y1, 30.3, o(2));
    // Right side, second block
    ventana('der', 26.4, 32.3, y0, y1, 30.7, o(4));

    // Brick spandrels within the concrete frames
    pano('der', 2.35, 5.1, s0, y0, 30.32, 'ladrillo', BR);
    pano('der', 14.95, 16.5, s0, y0, 30.32, 'ladrillo', BR);
    pano('der', 17.3, 19.2, s0, y0, 30.32, 'ladrillo', BR);
    pano('der', 26.3, 32.4, s0, y0, 30.72, 'ladrillo', BR);

    // Glass doors in the balcony recesses
    const d = { vidrio: GD, marco: 0xa9aba6 };
    ventana('frente', 26.6, 29.2, b + 0.15, y1, 3.88, d);
    ventana('frente', 16.4, 19.5, b + 0.15, y1, 3.88, d);
    ventana('frente', 6.9, 10, b + 0.15, y1, 4.38, d);
    ventana('der', 10.5, 14, b + 0.15, y1, 28.72, d);
    ventana('der', 21.3, 24.4, b + 0.15, y1, 28.92, d);

    // Balcony slabs and railings
    if (i > 0) {
      const s = b - 0.2, t = b + 0.08;
      const r = { alto: 0.95, color: RAIL, cada: 1.1 };
      caja(26.1, 29.6, s, t, 1.4, 3.9, 'concreto', CON);
      baranda('frente', 26.1, 29.6, t, 1.5, r);
      caja(15.9, 20, s, t, 2, 3.9, 'concreto', CON);
      baranda('frente', 15.9, 20, t, 2.1, r);
      caja(6.3, 10.6, s, t, 2.4, 4.4, 'concreto', CON);
      baranda('frente', 6.3, 10.6, t, 2.5, r);
      caja(28.7, 30.6, s, t, 9.9, 14.6, 'concreto', CON);
      baranda('der', 9.9, 14.6, t, 30.5, r);
      caja(28.9, 30.6, s, t, 20.8, 24.9, 'concreto', CON);
      baranda('der', 20.8, 24.9, t, 30.5, r);
    }

    // Left side and rear (inferred, same rhythm)
    ventana('izq', 6.6, 9.2, y0, y1, 0.9, o(1));
    ventana('izq', 11.2, 13.8, y0, y1, 0.9, o(1));
    ventana('fondo', 3.2, 6, y0, y1, 17.6, o(1));
    ventana('fondo', 8, 10.8, y0, y1, 17.6, o(1));
    ventana('fondo', 18.2, 20.8, y0, y1, 34.5, o(1));
    ventana('fondo', 22, 24.6, y0, y1, 34.5, o(1));
    pano('fondo', 26.5, 29.3, y0, y1, 33.43, 'vidrio', g);
    pano('fondo', 14.2, 16.2, y0, y1, 33.43, 'vidrio', g);
    pano('fondo', 16.8, 19.8, y0, y1, 13.83, 'vidrio', g);
    pano('izq', 22, 24.6, y0, y1, 13.37, 'vidrio', g);
    pano('izq', 28, 30.8, y0, y1, 13.37, 'vidrio', g);
    pano('izq', 15.6, 18.4, y0, y1, 21.27, 'vidrio', g);
    pano('frente', 14.6, 17.6, y0, y1, 20.37, 'vidrio', g);
  }

  // Entrance canopy at the central recess of the front
  caja(15.9, 20, 2.45, 2.65, 1.65, 3.9, 'concreto', CON2);
}
