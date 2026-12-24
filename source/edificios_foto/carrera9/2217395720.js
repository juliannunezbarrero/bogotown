export const medidas = { ancho: 31.2, fondo: 25.8, alto: 37.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb0714f, BRICK2 = 0x9c6145, CONC = 0xb5b1a6, CONC2 = 0x9a978e;
  const WHITE = 0xd8d6cd, GLASS = 0x4a5a66, FRAME = 0xdedcd4, DARK = 0x3c4146;
  const H = 2.65, N = 13, T = N * H, P = 1.1;
  const op = { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 };
  const op3 = { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 };

  // Staggered blocks: x0, x1, front z, back z, balcony range, window range
  const wings = [
    { x0: 0.15, x1: 10.4, z0: 1.2, z1: 15.5, b: [0.7, 5.5], w: [6.9, 8.9] },
    { x0: 10.4, x1: 20.8, z0: 4.0, z1: 18.5, b: [11.0, 15.8], w: [17.2, 19.2] },
    { x0: 20.8, x1: 31.05, z0: 2.6, z1: 17.5, b: [25.7, 30.5], w: [22.3, 24.3] }
  ];

  for (const g of wings) {
    // Main brick mass
    caja(g.x0, g.x1, 0, T, g.z0, g.z1, 'ladrillo', BRICK);
    techo(g.x0, g.x1, g.z0, g.z1, T + 0.02, 'concreto', CONC2);

    // Concrete crown and parapet
    const t = 0.25;
    caja(g.x0, g.x1, T, T + P, g.z0, g.z0 + t, 'concreto', CONC);
    caja(g.x0, g.x1, T, T + P, g.z1 - t, g.z1, 'concreto', CONC);
    caja(g.x0, g.x0 + t, T, T + P, g.z0 + t, g.z1 - t, 'concreto', CONC);
    caja(g.x1 - t, g.x1, T, T + P, g.z0 + t, g.z1 - t, 'concreto', CONC);
    caja(g.x0 + 0.02, g.x1 - 0.02, T - 0.3, T + 0.12, g.z0 - 0.12, g.z0, 'concreto', WHITE);

    // Plinth
    caja(g.x0 + 0.02, g.x1 - 0.02, 0, 0.45, g.z0 - 0.08, g.z0, 'concreto', CONC2);

    // Pale vertical concrete strip behind the balcony stack
    pano('frente', g.b[0], g.b[1], H, T - 0.3, g.z0 - 0.02, 'concreto', CONC);

    for (let i = 0; i < N; i++) {
      const y = i * H;
      const central = g === wings[1];

      // Bedroom window with sill
      ventana('frente', g.w[0], g.w[1], y + 0.9, y + 2.25, g.z0, op);
      caja(g.w[0] - 0.1, g.w[1] + 0.1, y + 0.75, y + 0.85, g.z0 - 0.12, g.z0, 'concreto', WHITE);

      if (i > 0) {
        // Projecting balcony: slab, solid concrete parapet, handrail
        const a = g.b[0], b = g.b[1], zf = g.z0 - 1.2;
        caja(a, b, y - 0.1, y + 0.1, zf, g.z0, 'concreto', WHITE);
        caja(a, b, y + 0.1, y + 0.75, zf, zf + 0.12, 'concreto', CONC);
        caja(a, a + 0.12, y + 0.1, y + 0.75, zf + 0.12, g.z0, 'concreto', CONC);
        caja(b - 0.12, b, y + 0.1, y + 0.75, zf + 0.12, g.z0, 'concreto', CONC);
        caja(a, b, y + 0.75, y + 1.0, zf + 0.04, zf + 0.08, 'vidrio', DARK);
        ventana('frente', a + 0.5, b - 0.5, y + 0.12, y + 2.3, g.z0 - 0.02, op3);
      } else if (!central) {
        ventana('frente', g.b[0] + 0.5, g.b[1] - 0.5, 0.7, 2.25, g.z0, op3);
      }
    }

    // Roof slab above the top balcony
    caja(g.b[0], g.b[1], T - 0.2, T, g.z0 - 1.2, g.z0, 'concreto', WHITE);
  }

  // Main entrance in the recessed centre
  ventana('frente', 11.5, 15.3, 0.05, 2.3, 4.0, { vidrio: 0x34434c, marco: DARK, nx: 4, ny: 1 });
  caja(11.0, 15.8, 0, 0.12, 2.6, 4.0, 'concreto', CONC2);
  caja(11.05, 11.3, 0.12, H - 0.1, 2.85, 3.1, 'concreto', WHITE);
  caja(15.5, 15.75, 0.12, H - 0.1, 2.85, 3.1, 'concreto', WHITE);

  // Side facades
  for (let i = 0; i < N; i++) {
    const y = i * H;
    ventana('izq', 4.0, 5.8, y + 0.9, y + 2.25, 0.15, op);
    ventana('izq', 10.4, 12.2, y + 0.9, y + 2.25, 0.15, op);
    ventana('der', 5.4, 7.2, y + 0.9, y + 2.25, 31.05, op);
    ventana('der', 11.8, 13.6, y + 0.9, y + 2.25, 31.05, op);
  }

  // Rear facade
  for (let i = 0; i < N; i++) {
    const y = i * H;
    ventana('fondo', 1.6, 3.8, y + 0.9, y + 2.25, 15.5, op);
    ventana('fondo', 6.4, 8.6, y + 0.9, y + 2.25, 15.5, op);
    ventana('fondo', 11.0, 12.5, y + 0.9, y + 2.25, 18.5, op);
    ventana('fondo', 18.7, 20.2, y + 0.9, y + 2.25, 18.5, op);
    ventana('fondo', 22.6, 24.8, y + 0.9, y + 2.25, 17.5, op);
    ventana('fondo', 27.4, 29.6, y + 0.9, y + 2.25, 17.5, op);
  }

  // Rear stair and lift tower
  caja(13.2, 18.0, 0, T + 0.6, 18.5, 25.65, 'ladrillo', BRICK2);
  caja(13.15, 18.05, T + 0.6, T + 0.9, 18.5, 25.7, 'concreto', CONC);
  for (let i = 0; i < N; i++) {
    const y = i * H;
    ventana('fondo', 14.9, 16.3, y + 1.0, y + 2.1, 25.65, { vidrio: GLASS, marco: FRAME });
  }

  // Rooftop machine room and water tank housing
  caja(12.8, 18.4, T, T + 2.85, 10.5, 16.5, 'ladrillo', BRICK2);
  caja(12.6, 18.6, T + 2.85, T + 3.1, 10.3, 16.7, 'concreto', CONC);
  ventana('frente', 14.4, 16.8, T + 1.4, T + 2.3, 10.5, op);
  caja(3.5, 6.5, T, T + 1.7, 7.5, 10.5, 'concreto', CONC2);
  caja(24.7, 27.7, T, T + 1.7, 8.5, 11.5, 'concreto', CONC2);
}
