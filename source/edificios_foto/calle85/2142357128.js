export const medidas = { ancho: 13.7, fondo: 10.1, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8c90, PILAR = 0x9a9b9f, CLARO = 0xb0b1b4, MURO = 0x929293;
  const OSC = 0x55575b, VID = 0x5d6b70, MARCO = 0x9fa1a5;
  const R = 13.6, G = 0.45, B = 9.98, H = 7.05;

  // Main volumes (L-shaped plan)
  caja(0, R, 0, 6.4, G, 5.88, 'concreto', MURO);
  caja(8.62, R, 0, 6.4, 5.88, B, 'concreto', MURO);

  // Front fascia, projecting beyond the glass line
  caja(0, R, 5.6, H, -0.12, G + 0.15, 'liso', GRIS);
  caja(0, R, 5.52, 5.6, -0.06, G, 'metal', CLARO);
  caja(0, R, H - 0.06, H, -0.15, -0.12, 'metal', CLARO);
  // Fascia panel joints
  for (const x of [3.1, 10.4]) {
    pano('frente', x, x + 0.025, 5.62, H - 0.07, -0.128, 'liso', 0x77787c);
  }

  // Two-colour sign
  aviso('frente', 3.4, 5.5, 5.82, 6.78, -0.14, 'Euro', {fondo: GRIS, tinta: 0xc9252c});
  aviso('frente', 5.5, 9.7, 5.82, 6.78, -0.14, 'Mattress', {fondo: GRIS, tinta: 0xf0f0f0});

  // Full-height piers
  caja(0, 0.48, 0, 5.52, 0, G, 'liso', PILAR);
  caja(8.2, 8.58, 0, 5.52, 0, G, 'liso', PILAR);
  caja(8.58, 8.68, 0, 5.52, 0.12, G, 'liso', OSC);
  caja(8.68, 9.1, 0, 5.52, 0, G, 'liso', PILAR);
  caja(12.95, R, 0, 5.52, 0, G, 'liso', PILAR);
  pano('frente', 13.18, 13.21, 0.1, 5.5, -0.01, 'liso', 0x7b7c80);

  // Base plinth
  caja(0.48, 8.2, 0, 0.14, 0.15, G, 'concreto', 0x7d7d7c);
  caja(9.1, 12.95, 0, 0.1, 0.15, G, 'concreto', 0x7d7d7c);

  // Timber-clad section between the left glazed bays
  caja(3.3, 5.0, 0.14, 5.52, 0.2, G, 'liso', 0x4b3027);
  for (let i = 0; i < 27; i++) {
    const y = 0.2 + i * 0.197;
    caja(3.3, 5.0, y, y + 0.14, 0.16, 0.2, 'liso', i % 3 === 0 ? 0x74493a : (i % 3 === 1 ? 0x65402f : 0x7d5544));
  }

  // Spandrel bands between storeys
  for (const [a, b] of [[0.48, 3.3], [5.0, 8.2], [9.1, 12.95]]) {
    caja(a, b, 2.86, 3.46, 0.26, G, 'liso', PILAR);
    caja(a, b, 2.82, 2.88, 0.22, G, 'metal', CLARO);
    caja(a, b, 3.44, 3.5, 0.22, G, 'metal', CLARO);
  }

  const op = (nx, ny) => ({vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: nx, ny: ny});
  // Upper floor glazing
  ventana('frente', 0.48, 3.3, 3.5, 5.52, G, op(2, 1));
  ventana('frente', 5.0, 8.2, 3.5, 5.52, G, op(2, 1));
  ventana('frente', 9.1, 12.95, 3.5, 5.52, G, op(2, 1));
  // Ground floor shopfronts
  ventana('frente', 0.48, 3.3, 0.14, 2.82, G, op(2, 1));
  ventana('frente', 5.0, 8.2, 0.14, 2.82, G, op(2, 1));
  ventana('frente', 10.9, 12.95, 0.1, 2.82, G, op(1, 1));
  // Glass double door with transom
  ventana('frente', 9.1, 10.9, 2.3, 2.82, G, op(1, 1));
  ventana('frente', 9.1, 9.45, 0.1, 2.3, G, op(1, 1));
  ventana('frente', 9.45, 10.9, 0.1, 2.3, G, {vidrio: 0x4f5c61, marco: 0x85878b, grosor: 0.08, saliente: 0.1, nx: 2, ny: 1});
  caja(10.04, 10.08, 0.85, 1.5, 0.31, G, 'metal', 0xd0d0d0);
  caja(10.27, 10.31, 0.85, 1.5, 0.31, G, 'metal', 0xd0d0d0);

  // Roof parapets
  const P = 6.8, T = 0.18;
  caja(0, T, 6.4, P, 0.6, 5.88, 'concreto', MURO);
  caja(R - T, R, 6.4, P, 0.6, B, 'concreto', MURO);
  caja(T, 8.62, 6.4, P, 5.88 - T, 5.88, 'concreto', MURO);
  caja(8.62, 8.62 + T, 6.4, P, 5.88 - T, B, 'concreto', MURO);
  caja(8.62 + T, R - T, 6.4, P, B - T, B, 'concreto', MURO);
  // Parapet copings
  caja(0, T + 0.03, P, P + 0.05, 0.6, 5.88, 'metal', GRIS);
  caja(R - T - 0.03, R, P, P + 0.05, 0.6, B, 'metal', GRIS);
  caja(T, 8.62, P, P + 0.05, 5.88 - T - 0.03, 5.88, 'metal', GRIS);
  caja(8.62, 8.62 + T, P, P + 0.05, 5.88 - T, B, 'metal', GRIS);
  caja(8.62 + T, R - T, P, P + 0.05, B - T - 0.03, B, 'metal', GRIS);

  // Roof surface, seams and discreet rooflights
  techo(T, R - T, 0.6, 5.7, 6.42, 'liso', 0x77797a);
  techo(8.8, R - T, 5.7, 9.8, 6.42, 'liso', 0x77797a);
  for (let i = 1; i < 11; i++) {
    const x = T + i * 1.2;
    caja(x, x + 0.04, 6.4, 6.46, 0.6, x > 8.8 ? 9.8 : 5.7, 'metal', 0x858789);
  }
  caja(3.0, 4.2, 6.4, 6.62, 2.4, 3.8, 'metal', 0xa3a5a7);
  techo(3.08, 4.12, 2.48, 3.72, 6.63, 'vidrio', 0x81939a);
  caja(10.4, 11.6, 6.4, 6.75, 7.0, 8.0, 'metal', 0xa9abad);

  // Left side: front return in grey cladding and wall joints
  pano('izq', 0.6, 5.88, 2.95, 3.0, -0.005 + 0.0, 'liso', 0x7c7d7e);

  // Rear elevations: modest service windows and door
  const serv = {vidrio: 0x5a666a, marco: 0x77797c, nx: 2, ny: 1};
  ventana('fondo', 1.2, 2.8, 4.1, 5.2, 5.88, serv);
  ventana('fondo', 4.8, 6.4, 4.1, 5.2, 5.88, serv);
  ventana('fondo', 1.2, 2.8, 1.2, 2.3, 5.88, serv);
  pano('fondo', 5.1, 6.1, 0, 2.2, 5.9, 'metal', 0x5e6164);
  ventana('fondo', 9.4, 10.9, 4.1, 5.2, B, serv);
  ventana('fondo', 11.5, 13.0, 4.1, 5.2, B, serv);
  ventana('izq', 7.2, 8.8, 4.1, 5.2, 8.62, serv);
}
