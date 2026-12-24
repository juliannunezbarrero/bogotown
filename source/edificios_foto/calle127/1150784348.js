export const medidas = { ancho: 18.0, fondo: 27.1, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18, ZB = 26.9, H = 7.8;
  const BLANCO = 0xd3d5d6, PANEL = 0xc6c9cb, JUNTA = 0x9da2a6, MURO = 0xc9c8c3;
  const OSCURO = 0x3a3d40, ZOCALO = 0x77777a, CUBIERTA = 0xa4a9ac;
  const AMARILLO = 0xe3c52c, AZUL = 0x2459a8, VIDRIO = 0x55707c;

  // ---- Main volume: low, deep commercial shed ----
  caja(0, W, 0, 6.9, 0.4, ZB, 'concreto', MURO);

  // Tall front fascia in light panels, flying over the recessed shopfronts
  caja(0, W, 3.5, H, 0, 0.4, 'liso', PANEL);

  // Side and rear parapets
  caja(0, 0.22, 6.9, H - 0.15, 0.4, ZB, 'concreto', BLANCO);
  caja(W - 0.22, W, 6.9, H - 0.15, 0.4, ZB, 'concreto', BLANCO);
  caja(0.22, W - 0.22, 6.9, H - 0.15, ZB - 0.22, ZB, 'concreto', BLANCO);

  // ---- Low-pitched metal roof behind the parapet ----
  const zr = 13.6, yr = 7.55;
  inclinado(0.22, W - 0.22, 6.92, 0.4, yr, zr, 'metal', CUBIERTA);
  inclinado(0.22, W - 0.22, yr, zr, 6.92, ZB - 0.22, 'metal', CUBIERTA);
  caja(0.22, W - 0.22, 6.9, yr + 0.05, zr - 0.12, zr + 0.12, 'metal', 0x8d9396);
  // translucent roof lights
  for (let i = 0; i < 4; i++) {
    const x = 2.4 + i * 3.9;
    inclinado(x, x + 1.1, 7.09, 3, 7.47, 11, 'vidrio', 0xb4c3c7);
    inclinado(x, x + 1.1, 7.47, 16.1, 7.09, 24.1, 'vidrio', 0xb4c3c7);
  }

  // Metal coping
  caja(0, W, H, H + 0.08, -0.06, 0.46, 'metal', 0xaeb3b6);
  // Lifted flashing on top of the facade
  cuad([9.2, 7.86, 0.05], [10.3, 8.0, 0.05], [10.3, 8.0, 0.4], [9.2, 7.86, 0.4], 'metal', 0x858a8c);
  cuad([10.3, 8.0, 0.05], [11.8, 7.88, 0.05], [11.8, 7.88, 0.4], [10.3, 8.0, 0.4], 'metal', 0x969b9d);
  caja(10.25, 10.35, H, 7.99, 0.1, 0.35, 'metal', 0x777c7e);

  // Vertical seams of the fascia panels
  for (let i = 1; i < 15; i++) {
    const x = i * 1.2;
    caja(x - 0.02, x + 0.02, 3.72, H, -0.025, 0, 'metal', JUNTA);
  }
  // Base trim of the fascia
  caja(0, W, 3.5, 3.72, -0.08, 0, 'metal', 0x8c9195);

  // ---- Ground floor: five bays ----
  const n = 5, b = W / n;
  for (let i = 0; i <= n; i++) {
    const c = i * b;
    const x0 = Math.max(0, c - 0.2), x1 = Math.min(W, c + 0.2);
    caja(x0, x1, 0, 3.5, 0, 0.4, 'concreto', BLANCO);
    caja(x0, x1, 0, 0.45, -0.03, 0, 'liso', ZOCALO);
  }

  const cortina = (x0, x1) => {
    caja(x0, x1, 2.95, 3.5, 0.15, 0.4, 'metal', 0x777d80);
    pano('frente', x0, x1, 0, 2.95, 0.36, 'metal', 0x9ba1a3);
    for (let k = 1; k < 14; k++) {
      const y = k * 0.21;
      caja(x0, x1, y - 0.015, y + 0.015, 0.33, 0.4, 'metal', 0x7f8588);
    }
  };
  const vitrina = (x0, x1, nx) => {
    caja(x0, x1, 0, 0.35, 0.2, 0.4, 'liso', ZOCALO);
    ventana('frente', x0, x1, 0.35, 2.75, 0.38, {vidrio: VIDRIO, marco: OSCURO, nx: nx, ny: 1});
    caja(x0, x1, 2.75, 3.5, 0.2, 0.4, 'liso', BLANCO);
  };
  const puerta = (x0, x1) => {
    ventana('frente', x0, x1, 0.02, 2.75, 0.38, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1});
    const m = (x0 + x1) / 2;
    caja(m - 0.13, m - 0.09, 0.9, 1.6, 0.28, 0.4, 'metal', 0xc3c7c9);
    caja(m + 0.09, m + 0.13, 0.9, 1.6, 0.28, 0.4, 'metal', 0xc3c7c9);
  };

  // Bay 1: shop window and door
  vitrina(0.2, 2.0, 2);
  puerta(2.0, 3.4);
  caja(2.0, 3.4, 2.75, 3.5, 0.2, 0.4, 'liso', BLANCO);
  // Bay 2: roller shutter with painted graffiti strokes
  cortina(3.8, 7.0);
  const trazos = [
    [4.1, 0.8, 4.5, 1.7], [4.5, 1.7, 4.8, 0.8], [5.0, 0.8, 5.2, 1.6],
    [5.2, 1.6, 5.7, 1.3], [5.7, 1.3, 5.5, 0.7], [6.0, 0.8, 6.5, 1.7]
  ];
  for (const t of trazos) {
    cuad([t[0], t[1], 0.325], [t[0] + 0.09, t[1], 0.325],
         [t[2] + 0.09, t[3], 0.325], [t[2], t[3], 0.325], 'liso', 0x3d4145);
  }
  // Bay 3: main entrance between glass panes
  vitrina(7.4, 8.2, 1);
  puerta(8.2, 9.8);
  caja(8.2, 9.8, 2.75, 3.5, 0.2, 0.4, 'liso', BLANCO);
  vitrina(9.8, 10.6, 1);
  // Bay 4: roller shutter
  cortina(11.0, 14.2);
  // Bay 5: wide shop window
  vitrina(14.6, 17.8, 3);

  // Blue awning on the right-hand side
  inclinado(13.0, 15.4, 2.95, -0.9, 3.5, 0, 'liso', AZUL);
  caja(13.0, 15.4, 2.8, 2.96, -0.92, -0.87, 'liso', AZUL);
  cuad([13.0, 2.95, -0.9], [13.0, 3.5, 0], [13.0, 2.95, 0], [13.0, 2.95, -0.9], 'liso', AZUL);
  cuad([15.4, 2.95, -0.9], [15.4, 3.5, 0], [15.4, 2.95, 0], [15.4, 2.95, -0.9], 'liso', AZUL);

  // ---- Yellow panels on the fascia ----
  caja(3.6, 5.0, 5.7, 6.7, -0.07, 0, 'liso', AMARILLO);
  caja(15.6, 17.4, 5.0, 6.0, -0.07, 0, 'liso', AMARILLO);

  // Projecting blue and yellow blade sign
  caja(10.9, 11.06, 5.4, 6.25, -1.0, -0.12, 'liso', AZUL);
  caja(10.9, 11.06, 6.25, 6.8, -1.0, -0.12, 'liso', AMARILLO);
  caja(10.95, 11.01, 5.65, 5.72, -0.14, 0, 'metal', OSCURO);
  caja(10.95, 11.01, 6.45, 6.52, -0.14, 0, 'metal', OSCURO);

  // Downpipe at the right end
  caja(17.72, 17.84, 3.72, 7.6, -0.1, 0, 'metal', 0x45494c);

  // ---- Rear facade ----
  rejilla(1.2, 16.8, 4.3, 5.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDRIO, marco: 0x6c7174, nx: 3});
  }, {margenX: 0.5, margenY: 0.05});
  caja(7.2, 10.6, 0, 3.0, ZB, ZB + 0.06, 'metal', 0x858b8e);
  for (let k = 1; k < 7; k++) {
    caja(7.2, 10.6, k * 0.42, k * 0.42 + 0.03, ZB + 0.06, ZB + 0.09, 'metal', 0x6d7376);
  }
  caja(13.2, 14.2, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x565c60);
}
