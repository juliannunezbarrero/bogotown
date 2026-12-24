export const medidas = { ancho: 12.6, fondo: 19.3, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbb891, PIEDRA2 = 0xbba67e, FRANJA = 0xb3a27f, JUNTA = 0x9c8a68;
  const MARCO = 0x3b2821, VIDRIO = 0x59656b, OSCURO = 0x2e2522;
  const BARRA = 0xb9b9b2, BLANCO = 0xc9d0d2, LATERAL = 0xb9b0a0, CUBIERTA = 0x8b8880;
  const R = 12.5, F = 13.4, B = 19.1;

  // ---------- Ground floor ----------
  caja(0, R, 0, 3.3, 1.0, F, 'concreto', LATERAL);
  caja(0, 5.9, 0, 3.3, 0.25, 1.0, 'concreto', PIEDRA);
  caja(7.3, 7.9, 0, 3.3, 0.25, 1.0, 'concreto', PIEDRA);
  caja(12.2, R, 0, 3.3, 0.25, 1.0, 'concreto', PIEDRA);
  caja(5.9, 7.3, 2.85, 3.3, 0.25, 1.0, 'concreto', PIEDRA2);
  caja(7.9, 12.2, 2.95, 3.3, 0.25, 1.0, 'concreto', PIEDRA2);
  caja(0, 5.9, 0, 0.35, 0.18, 0.25, 'concreto', 0x8f8571);

  // ---------- Upper floor: solid left bay, recessed balcony on the right ----------
  caja(0, R, 3.3, 6.05, 1.5, F, 'concreto', PIEDRA);
  caja(0, 5.3, 3.3, 6.05, 0, 1.5, 'concreto', PIEDRA);
  caja(12.25, R, 3.5, 6.05, 0.1, 1.5, 'concreto', PIEDRA);
  caja(5.3, R, 3.3, 3.5, 0, 1.5, 'concreto', PIEDRA2);
  caja(0, 5.3, 3.3, 3.45, -0.05, 0, 'concreto', PIEDRA2);

  // Rear wing of the L-shaped plan
  caja(7.3, R, 0, 6.05, F, B, 'concreto', LATERAL);

  // ---------- Roof slab, deep stone fascia and kerbs ----------
  caja(0, R, 6.05, 6.5, -0.35, F, 'concreto', FRANJA);
  caja(7.3, R, 6.05, 6.5, F, B, 'concreto', FRANJA);
  caja(0, R, 6.5, 6.58, -0.42, -0.1, 'concreto', 0x85796a);
  techo(0.15, R - 0.15, -0.1, F - 0.15, 6.51, 'concreto', CUBIERTA);
  techo(7.45, R - 0.15, F - 0.15, B - 0.15, 6.51, 'concreto', CUBIERTA);
  caja(0, 0.15, 6.5, 6.65, -0.1, F, 'concreto', FRANJA);
  caja(R - 0.15, R, 6.5, 6.65, -0.1, B, 'concreto', FRANJA);
  caja(0.15, 7.3, 6.5, 6.65, F - 0.15, F, 'concreto', FRANJA);
  caja(7.3, 7.45, 6.5, 6.65, F - 0.15, B, 'concreto', FRANJA);
  caja(7.45, R - 0.15, 6.5, 6.65, B - 0.15, B, 'concreto', FRANJA);
  // Low skylight and vents
  caja(4.6, 6.4, 6.5, 6.8, 6.5, 8.3, 'concreto', 0xa39c8d);
  techo(4.7, 6.3, 6.6, 8.2, 6.81, 'vidrio', 0x71868d);
  caja(6.7, 7.2, 6.5, 6.75, 1.2, 1.6, 'concreto', 0x77736b);
  caja(10.3, 10.8, 6.5, 7.1, 11, 11.5, 'concreto', 0x9b9486);

  // ---------- Stone cladding joints ----------
  for (let i = 1; i < 10; i++) {
    const x = i * 1.25;
    pano('frente', x - 0.01, x + 0.01, 6.06, 6.49, -0.36, 'liso', JUNTA);
  }
  for (let i = 1; i < 5; i++) {
    const x = i * 1.06;
    pano('frente', x - 0.01, x + 0.01, 3.46, 4.38, -0.01, 'liso', JUNTA);
    pano('frente', x - 0.01, x + 0.01, 0.36, 1.18, 0.24, 'liso', JUNTA);
  }
  pano('frente', 0, 5.3, 3.94, 3.96, -0.01, 'liso', JUNTA);
  pano('frente', 0, 0.65, 5.1, 5.12, -0.01, 'liso', JUNTA);
  pano('frente', 0, 0.65, 2.1, 2.12, 0.24, 'liso', JUNTA);

  // ---------- Security grille helper ----------
  function reja(a0, a1, y0, y1, p, nx, ny, color) {
    for (let i = 1; i < nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.05, p, 'metal', color);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.055, p, 'metal', color);
    }
  }
  const vent = { vidrio: VIDRIO, marco: MARCO, grosor: 0.08, saliente: 0.07 };
  const op = (nx, ny) => ({ ...vent, nx: nx, ny: ny });

  // ---------- Upper left window: side lights, wide centre, side lights ----------
  ventana('frente', 0.7, 1.35, 4.45, 5.9, 0, op(1, 1));
  caja(0.7, 1.35, 5.4, 5.47, -0.07, 0, 'liso', MARCO);
  ventana('frente', 1.35, 3.4, 4.45, 5.9, 0, op(1, 1));
  ventana('frente', 3.4, 4.05, 4.45, 5.9, 0, op(1, 1));
  ventana('frente', 4.05, 4.8, 4.45, 5.9, 0, op(1, 1));
  caja(4.05, 4.8, 5.4, 5.47, -0.07, 0, 'liso', MARCO);
  reja(1.43, 3.32, 4.53, 5.82, 0, 12, 5, 0x9b9a92);
  reja(3.48, 3.97, 4.53, 5.82, 0, 4, 5, 0x9b9a92);
  caja(0.6, 4.9, 4.36, 4.45, -0.1, 0, 'concreto', PIEDRA2);

  // ---------- Balcony windows on the recessed wall ----------
  ventana('frente', 6.3, 8.85, 3.6, 5.9, 1.5, op(3, 1));
  ventana('frente', 9.3, 12.0, 3.6, 5.9, 1.5, op(3, 1));
  reja(6.38, 8.77, 3.68, 5.82, 1.5, 15, 8, 0x76726a);
  reja(9.38, 11.92, 3.68, 5.82, 1.5, 16, 8, 0x76726a);
  caja(8.98, 9.16, 5.15, 5.4, 1.38, 1.5, 'metal', 0x403c36);

  // ---------- Balcony planter with the shadow gap below it ----------
  pano('frente', 5.35, 12.45, 3.5, 3.76, 0.14, 'liso', 0x4b4237);
  caja(5.3, R, 3.5, 3.76, 0.15, 0.3, 'concreto', 0x5a5042);
  caja(5.15, R, 3.76, 4.25, -0.35, 0.3, 'concreto', PIEDRA2);
  caja(5.15, R, 4.25, 4.31, -0.39, 0.32, 'concreto', 0xa89775);
  for (let i = 0; i < 5; i++) {
    const x = 5.4 + i * 1.68;
    caja(x, x + 0.22, 3.5, 3.76, -0.25, 0.15, 'concreto', PIEDRA2);
  }
  caja(5.3, R, 3.3, 3.5, -0.2, 0, 'concreto', PIEDRA);
  for (let i = 1; i < 6; i++) {
    const x = 5.15 + i * 1.22;
    pano('frente', x - 0.01, x + 0.01, 3.77, 4.24, -0.36, 'liso', JUNTA);
  }
  // Shrubs in the planter
  const matas = [[5.6, 0.7, 0.3], [6.4, 0.55, 0.22], [7.2, 0.4, 0.18], [8.5, 0.8, 0.45], [9.8, 0.85, 0.42], [11.0, 0.6, 0.3], [11.7, 0.4, 0.25]];
  matas.forEach((m, i) => {
    const c = i % 2 ? 0x68705a : 0x696575;
    caja(m[0], m[0] + m[1], 4.31, 4.31 + m[2] * 0.7, -0.22, 0.2, 'liso', c);
    caja(m[0] + m[1] * 0.2, m[0] + m[1] * 0.75, 4.31, 4.31 + m[2], -0.13, 0.12, 'liso', 0x5c654d);
  });
  caja(7.25, 7.36, 4.31, 4.53, -0.24, -0.12, 'liso', 0xb84a3a);
  caja(6.65, 6.75, 4.31, 4.56, -0.24, -0.12, 'liso', 0xb84a3a);

  // ---------- Ground floor: left window with white grille ----------
  ventana('frente', 0.75, 4.8, 1.25, 3.0, 0.25, op(5, 1));
  reja(0.83, 4.72, 1.33, 2.92, 0.25, 26, 6, BARRA);
  caja(0.65, 4.9, 1.16, 1.25, 0.14, 0.25, 'concreto', PIEDRA2);

  // ---------- Recessed entrance ----------
  caja(5.9, 7.3, 0, 0.12, 0.25, 1.0, 'concreto', 0x8c7c6c);
  caja(6.0, 6.95, 0.12, 2.35, 0.93, 1.0, 'liso', 0x4a2f25);
  for (let i = 0; i < 4; i++) {
    const x = 6.1 + i * 0.21;
    caja(x, x + 0.13, 0.28, 2.2, 0.9, 0.93, 'liso', 0x5d3b2d);
  }
  caja(6.8, 6.85, 1.05, 1.3, 0.86, 0.93, 'metal', 0xb09a62);
  ventana('frente', 6.95, 7.27, 0.12, 2.35, 1.0, op(1, 3));
  ventana('frente', 6.0, 7.27, 2.35, 2.82, 1.0, op(3, 1));
  caja(7.46, 7.74, 2.35, 2.52, 0.22, 0.25, 'liso', 0x39352f);
  caja(7.53, 7.67, 1.25, 1.5, 0.21, 0.25, 'metal', 0x8b8d8b);

  // ---------- Garage: dark door with pale vertical slats ----------
  caja(7.9, 12.2, 0, 2.95, 0.6, 1.0, 'liso', OSCURO);
  const n = 20, paso = 4.3 / n;
  for (let i = 0; i < n; i++) {
    const x = 7.9 + paso * (i + 0.5);
    caja(x - 0.048, x + 0.048, 0.08, 2.9, 0.51, 0.6, 'metal', BLANCO);
  }
  caja(7.9, 12.2, 2.05, 2.13, 0.54, 0.6, 'metal', 0x57443a);
  caja(7.9, 12.2, 0.9, 0.98, 0.54, 0.6, 'metal', 0x57443a);
  caja(10.0, 10.1, 0, 2.95, 0.49, 0.6, 'metal', MARCO);

  // ---------- Rear elevations ----------
  ventana('fondo', 0.8, 3.2, 4.3, 5.7, F, op(3, 1));
  ventana('fondo', 4.1, 6.5, 4.3, 5.7, F, op(3, 1));
  ventana('fondo', 0.8, 3.2, 1.0, 2.6, F, op(3, 1));
  ventana('fondo', 4.1, 6.5, 0.1, 2.6, F, op(3, 1));
  ventana('der', 15.0, 15.01 + 0.6, 4.9, 5.5, R, op(1, 1));
  ventana('izq', 14.4, 16.0, 4.3, 5.7, 7.3, op(2, 1));
  ventana('izq', 16.8, 18.4, 4.3, 5.7, 7.3, op(2, 1));
  ventana('izq', 14.4, 16.0, 1.0, 2.6, 7.3, op(2, 1));
  caja(7.24, 7.3, 0, 2.3, 17.0, 17.95, 'liso', 0x4a2f25);
  ventana('fondo', 8.0, 9.7, 4.3, 5.7, B, op(2, 1));
  ventana('fondo', 10.3, 12.0, 4.3, 5.7, B, op(2, 1));
  ventana('fondo', 8.0, 9.7, 1.0, 2.6, B, op(2, 1));
  ventana('fondo', 10.3, 12.0, 1.0, 2.6, B, op(2, 1));
  // Storey bands on the rear faces
  caja(0, 7.3, 3.2, 3.4, F, F + 0.03, 'concreto', FRANJA);
  caja(7.3, R, 3.2, 3.4, B, B + 0.05, 'concreto', FRANJA);
}
