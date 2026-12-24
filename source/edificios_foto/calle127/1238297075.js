export const medidas = { ancho: 26.5, fondo: 26.0, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd7, BLANCO2 = 0xcfcdc8, OSCURO = 0x3b3d43, GRIS = 0xa9adaf;
  const VIDRIO = 0x46525a, NEGRO = 0x26282b, LOSA = 0x8f8f8c, LADRILLO = 0x99654c;
  const XG0 = 5.6, XG1 = 26.1, XD = 26.4;

  // ---------- main volumes ----------
  caja(0, XG1, 0, 6.5, 1.5, 12, 'liso', BLANCO);              // front hall
  caja(XG0, XG1, 0, 6.5, 0.3, 1.5, 'liso', 0x55595d);         // showroom front
  caja(0, XG0, 3.1, 6.5, 0.05, 1.5, 'liso', BLANCO);          // over the entrance
  caja(XG1, XD, 0, 6.8, 0, 12, 'liso', BLANCO);               // white right side wall
  caja(0, 26.3, 0, 5.6, 12, 20.2, 'liso', BLANCO2);           // rear hall
  caja(0, 4.45, 0, 5.2, 20.2, 25.85, 'liso', BLANCO2);        // rear left wing
  caja(13.05, 26.3, 0, 5.2, 20.2, 25.85, 'liso', BLANCO2);    // rear right wing

  // ---------- dark fascia ----------
  caja(0, XD, 5.4, 6.8, -0.3, 0.05, 'metal', OSCURO);
  caja(0, XG1, 5.4, 5.5, 0.05, 0.32, 'metal', 0x2d2f33);
  caja(0, XD, 6.8, 6.86, -0.32, 0.1, 'metal', 0x54575c);
  for (let i = 1; i < 9; i++) {
    const x = i * XD / 9;
    pano('frente', x - 0.012, x + 0.012, 5.42, 6.78, -0.305, 'liso', 0x2e3034);
  }
  aviso('frente', 1.9, 3.9, 5.75, 6.45, -0.32, 'ARCA', { fondo: OSCURO, tinta: 0xf4f4f2 });

  // ---------- entrance with perforated cladding ----------
  caja(0, 0.75, 0, 5.4, 0, 1.5, 'liso', BLANCO);
  caja(4.2, XG0, 0, 5.4, -0.08, 1.5, 'liso', BLANCO);
  caja(0.75, 4.2, 3.0, 3.2, -0.04, 1.5, 'liso', BLANCO);
  const perforado = (a0, a1, y0, y1, nx, ny, p) => {
    rejilla(a0, a1, y0, y1, nx, ny, (u0, u1, v0, v1, i, j) => {
      const k = (i * 7 + j * 5 + i * j * 3) % 11;
      if (k === 4) return;
      const s = 0.045 + 0.012 * (k % 4);
      const cx = (u0 + u1) / 2 + ((k % 3) - 1) * 0.015, cy = (v0 + v1) / 2;
      pano('frente', cx - s, cx + s, cy - s, cy + s, p, 'liso', 0x4b4d50);
    });
  };
  perforado(0.75, 4.15, 3.25, 5.35, 17, 10, 0.03);
  perforado(0.05, 0.7, 0.3, 5.35, 3, 24, -0.02);
  // recessed glazed door
  ventana('frente', 0.85, 3.2, 0.05, 2.95, 1.5, { vidrio: VIDRIO, marco: NEGRO, grosor: 0.07, nx: 3, ny: 2 });
  pano('frente', 3.45, 3.95, 1.3, 2.0, 1.47, 'liso', 0x6d7073);
  caja(0.75, 4.2, 0, 0.05, 0.05, 1.5, 'concreto', LOSA);

  // ---------- showroom curtain wall: 12 bays, 2 levels ----------
  const N = 12, paso = (XG1 - XG0) / N;
  caja(XG0, XG1, 0, 0.14, 0.05, 0.32, 'concreto', 0xa5a39e);
  for (let i = 0; i < N; i++) {
    const a = XG0 + i * paso, b = a + paso;
    ventana('frente', a, b, 0.14, 2.88, 0.3, { vidrio: VIDRIO, marco: 0x7d8386, grosor: 0.035, saliente: 0.05 });
    ventana('frente', a, b, 3.08, 5.4, 0.3, { vidrio: 0x3d484f, marco: 0x7d8386, grosor: 0.035, saliente: 0.05 });
  }
  caja(XG0, XG1, 2.86, 3.1, 0.14, 0.32, 'metal', GRIS);
  for (const k of [0, 4, 8, 12]) {
    const c = Math.min(Math.max(XG0 + k * paso, XG0 + 0.12), XG1 - 0.12);
    caja(c - 0.12, c + 0.12, 0, 5.4, 0.08, 0.32, 'metal', 0xb9bdbe);
  }

  // orange "coming soon" banner
  caja(13.3, 16.8, 2.8, 5.35, 0.05, 0.16, 'liso', 0xd97b50);
  aviso('frente', 13.4, 16.7, 3.75, 4.45, 0.03, 'PRÓXIMAMENTE', { fondo: 0xd97b50, tinta: 0xffffff });
  pano('frente', 13.6, 15.4, 4.72, 4.8, 0.03, 'liso', 0xf0c4ae);
  pano('frente', 13.6, 15.0, 4.55, 4.62, 0.03, 'liso', 0xf0c4ae);
  pano('frente', 13.6, 14.5, 3.4, 3.58, 0.03, 'liso', 0xffffff);
  pano('frente', 14.8, 15.6, 3.4, 3.58, 0.03, 'liso', 0xffffff);
  pano('frente', 13.6, 15.7, 3.02, 3.18, 0.03, 'liso', 0xf6e4da);
  cuad([15.9, 5.33, 0.03], [16.78, 5.33, 0.03], [16.78, 4.2, 0.03], [16.4, 4.75, 0.03], 'liso', 0x4f6f60);
  cuad([15.5, 5.33, 0.035], [15.95, 5.33, 0.035], [16.45, 4.75, 0.035], [16.2, 4.75, 0.035], 'liso', 0xe6d9c6);

  // white door panel at the right end
  caja(24.95, 25.8, 0.1, 2.35, 0.1, 0.32, 'liso', 0xe8e8e5);
  pano('frente', 25.15, 25.6, 1.35, 1.85, 0.08, 'liso', 0x6f8580);

  // ---------- right side: studs, parking sign, ribbed cladding ----------
  rejilla(0.7, 4.7, 4.1, 6.4, 5, 5, (a0, a1, y0, y1, i, j) => {
    if (i === 4 && j % 2 === 0) return;
    const c = (a0 + a1) / 2 + (j % 2) * 0.2 - 0.1, y = (y0 + y1) / 2;
    pano('der', c - 0.1, c + 0.1, y - 0.1, y + 0.1, XD + 0.015, 'liso', 0x6a6b6c);
    pano('der', c - 0.1, c + 0.02, y - 0.02, y + 0.1, XD + 0.025, 'liso', 0xaaa9a5);
  });
  caja(XD - 0.05, XD + 0.05, 2.95, 3.9, 0.5, 9.6, 'metal', NEGRO);
  aviso('der', 1.0, 9.1, 3.02, 3.83, XD + 0.065, 'P  PARQUEADERO PARA CLIENTES  P', { fondo: NEGRO, tinta: 0xf2f2f0 });
  for (let i = 0; i < 11; i++) {
    const y = 0.3 + i * 0.23;
    pano('der', 1.2, 8.8, y, y + 0.03, XD + 0.012, 'liso', 0xaeada9);
  }
  pano('der', 0.02, 12, 0, 0.18, XD + 0.01, 'liso', 0x9b9a96);
  // rear part of the side: dark garage opening and window
  pano('der', 13.0, 16.6, 0, 3.5, 26.33, 'metal', 0x2f3133);
  for (let i = 1; i < 9; i++) pano('der', 13.0, 16.6, i * 0.39, i * 0.39 + 0.03, 26.345, 'metal', 0x4a4d50);
  caja(26.2, 26.4, 3.5, 3.65, 12.9, 16.7, 'liso', BLANCO);
  ventana('der', 18.4, 21.4, 0.9, 2.8, 26.3, { vidrio: VIDRIO, marco: 0xe5e5e2, nx: 3 });

  // ---------- back ----------
  ventana('fondo', 14.6, 17.6, 2.6, 4.0, 25.85, { vidrio: VIDRIO, marco: GRIS, nx: 3 });
  ventana('fondo', 21.4, 24.4, 2.6, 4.0, 25.85, { vidrio: VIDRIO, marco: GRIS, nx: 3 });
  ventana('fondo', 1.2, 3.2, 2.6, 4.0, 25.85, { vidrio: VIDRIO, marco: GRIS, nx: 2 });
  ventana('fondo', 6.6, 10.6, 2.6, 4.0, 20.2, { vidrio: VIDRIO, marco: GRIS, nx: 4 });
  pano('fondo', 18.8, 20.0, 0, 2.3, 25.87, 'metal', 0x65696c);

  // ---------- roofs and parapets ----------
  techo(0.2, XG1, 0.1, 11.8, 6.52, 'concreto', LOSA);
  caja(0, 0.2, 6.5, 6.8, 0.05, 12, 'liso', BLANCO);
  caja(0.2, XG1, 6.5, 6.8, 11.8, 12, 'liso', BLANCO);
  techo(0.2, 26.1, 12, 20.0, 5.62, 'metal', 0x9a9d9e);
  for (let i = 1; i < 18; i++) {
    const x = i * 26.1 / 18;
    if (x > 4.8 && x < 11.8) continue;
    caja(x - 0.03, x + 0.03, 5.6, 5.68, 12, 20.0, 'metal', 0x85898b);
  }
  caja(0, 0.2, 5.6, 5.85, 12, 20.2, 'liso', BLANCO2);
  caja(26.1, 26.3, 5.6, 5.85, 12, 20.2, 'liso', BLANCO2);
  techo(0.1, 4.35, 20.2, 25.75, 5.22, 'metal', 0x9a9d9e);
  techo(13.15, 26.2, 20.2, 25.75, 5.22, 'metal', 0x9a9d9e);

  // brick rooftop room with its black water tank
  caja(5.0, 11.6, 5.6, 7.8, 13, 18.5, 'ladrillo', LADRILLO);
  caja(4.9, 11.7, 7.8, 7.92, 12.9, 18.6, 'concreto', 0x9c958b);
  const cx = 10.4, cz = 14.2, r = 0.5, L = 10;
  for (let i = 0; i < L; i++) {
    const a = i * 2 * Math.PI / L, b = (i + 1) * 2 * Math.PI / L;
    const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
    const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
    cuad([x0, 7.9, z0], [x1, 7.9, z1], [x1, 8.75, z1], [x0, 8.75, z0], 'liso', 0x232427);
    cuad([x0, 8.75, z0], [x1, 8.75, z1], [cx, 8.88, cz], [cx, 8.88, cz], 'liso', 0x2e3033);
  }
}
