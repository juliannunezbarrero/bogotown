export const medidas = { ancho: 16.5, fondo: 20.6, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc2ab86, CREMA = 0xd0bf9f, LAD = 0x9a6048, LAD2 = 0x85503d;
  const VID = 0x66727a, MARCO = 0xd6d3ca, GRIS = 0x8b8983, OSC = 0x4a4744;
  const H = 3.1, N = 3, T = 9.3, P = 9.75;

  // Main volumes, following the cadastral outline
  caja(4.9, 16.3, 0, T, 0.3, 10.1, 'liso', BEIGE);
  caja(0.2, 4.95, 0, T, 8.05, 11.5, 'ladrillo', LAD);
  caja(6.9, 14.9, 0, T, 10.05, 20.4, 'liso', BEIGE);

  // Roof slabs
  techo(4.9, 16.3, 0.3, 10.1, T + 0.02, 'concreto', GRIS);
  techo(0.2, 4.9, 8.05, 11.5, T + 0.02, 'concreto', GRIS);
  techo(6.9, 14.9, 10.1, 20.4, T + 0.02, 'concreto', GRIS);

  // Parapets
  const par = (x0, x1, z0, z1) => caja(x0, x1, T - 0.3, P, z0, z1, 'liso', CREMA);
  par(4.8, 16.4, -0.15, 0.5);
  par(16.1, 16.4, 0.5, 10.2);
  par(4.8, 5.1, 0.5, 8.0);
  par(0.1, 5.1, 7.98, 8.25);
  par(0.1, 0.35, 8.25, 11.4);
  par(0.1, 4.8, 11.3, 11.6);
  par(4.8, 6.9, 9.95, 10.2);
  par(14.9, 16.1, 9.95, 10.2);
  par(6.8, 7.1, 10.2, 20.2);
  par(14.7, 15.0, 10.2, 20.2);
  par(6.8, 15.0, 20.2, 20.5);
  // Projecting front cornice
  caja(4.8, 16.4, P, P + 0.12, -0.35, 0.55, 'concreto', 0xa98f70);

  // Plinth
  caja(4.85, 16.35, 0, 0.45, 0.2, 0.35, 'concreto', GRIS);

  // Main facade: brick piers
  const pil = [[4.8, 5.4], [8.35, 8.75], [12.45, 12.85], [15.6, 16.4]];
  for (const [a, b] of pil) caja(a, b, 0, T - 0.3, 0.02, 0.35, 'ladrillo', LAD);
  // Taller brick pier on the right corner
  caja(15.6, 16.4, T - 0.3, P + 0.35, -0.2, 0.7, 'ladrillo', LAD2);

  // Main facade: slab bands, brick spandrels and wide windows
  const vanos = [[5.4, 8.35], [8.75, 12.45], [12.85, 15.6]];
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) caja(4.8, 16.4, y - 0.15, y + 0.15, -0.02, 0.35, 'liso', CREMA);
    vanos.forEach(([a, b], i) => {
      if (f === 0 && i === 1) return;
      caja(a, b, y + (f ? 0.15 : 0.45), y + 0.95, 0.16, 0.35, 'ladrillo', LAD);
      caja(a + 0.1, b - 0.1, y + 0.95, y + 1.03, 0.1, 0.35, 'concreto', CREMA);
      ventana('frente', a + 0.2, b - 0.2, y + 1.05, y + 2.6, 0.3,
        {vidrio: VID, marco: MARCO, nx: i === 1 ? 4 : 3, ny: 1});
    });
  }

  // Entrance in the central bay
  ventana('frente', 9.0, 10.0, 1.05, 2.5, 0.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 11.2, 12.2, 1.05, 2.5, 0.3, {vidrio: VID, marco: MARCO, nx: 2});
  caja(10.05, 11.15, 0, 2.5, 0.15, 0.35, 'metal', OSC);
  ventana('frente', 10.15, 11.05, 0.5, 2.35, 0.15, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  caja(9.7, 11.5, 2.6, 2.75, -0.6, 0.35, 'concreto', CREMA);

  // Right side
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) caja(16.25, 16.4, y - 0.15, y + 0.15, 0.35, 10.15, 'liso', CREMA);
    for (const [a, b] of [[1.6, 3.6], [4.5, 6.1], [7.0, 9.0]]) {
      caja(16.25, 16.36, y + (f ? 0.15 : 0), y + 0.95, a, b, 'ladrillo', LAD);
      ventana('der', a, b, y + 1.0, y + 2.55, 16.3, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  caja(16.25, 16.4, 0, T - 0.3, 0.35, 1.1, 'ladrillo', LAD);
  caja(16.25, 16.4, 0, T - 0.3, 9.5, 10.15, 'ladrillo', LAD);

  // Left side of the front block
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) caja(4.8, 4.95, y - 0.15, y + 0.15, 0.35, 8.05, 'liso', CREMA);
    for (const [a, b] of [[1.6, 3.6], [4.8, 6.8]]) {
      caja(4.84, 4.95, y + (f ? 0.15 : 0), y + 0.95, a, b, 'ladrillo', LAD);
      ventana('izq', a, b, y + 1.0, y + 2.55, 4.9, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  caja(4.8, 4.95, 0, T - 0.3, 0.35, 1.0, 'ladrillo', LAD);

  // Left wing
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) {
      caja(0.1, 4.85, y - 0.15, y + 0.15, 7.98, 8.1, 'liso', CREMA);
      caja(0.1, 0.25, y - 0.15, y + 0.15, 8.1, 11.5, 'liso', CREMA);
      caja(0.1, 4.8, y - 0.15, y + 0.15, 11.45, 11.6, 'liso', CREMA);
    }
    ventana('frente', 1.2, 3.8, y + 1.0, y + 2.55, 8.05, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
    ventana('izq', 9.2, 10.4, y + 1.2, y + 2.4, 0.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 1.6, 3.4, y + 1.1, y + 2.5, 11.5, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Rear block
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) {
      caja(6.8, 6.95, y - 0.15, y + 0.15, 10.2, 20.45, 'liso', CREMA);
      caja(14.85, 15.0, y - 0.15, y + 0.15, 10.2, 20.45, 'liso', CREMA);
      caja(6.8, 15.0, y - 0.15, y + 0.15, 20.35, 20.5, 'liso', CREMA);
    }
    for (const [a, b] of [[11.8, 13.8], [14.6, 16.2], [17.2, 19.2]]) {
      caja(6.84, 6.95, y + (f ? 0.15 : 0), y + 0.95, a, b, 'ladrillo', LAD);
      caja(14.85, 14.96, y + (f ? 0.15 : 0), y + 0.95, a, b, 'ladrillo', LAD);
      ventana('izq', a, b, y + 1.0, y + 2.55, 6.9, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('der', a, b, y + 1.0, y + 2.55, 14.9, {vidrio: VID, marco: MARCO, nx: 2});
    }
    for (const [a, b] of [[7.7, 10.3], [11.5, 14.1]]) {
      caja(a, b, y + (f ? 0.15 : 0), y + 0.95, 20.35, 20.46, 'ladrillo', LAD);
      ventana('fondo', a, b, y + 1.0, y + 2.55, 20.4, {vidrio: VID, marco: MARCO, nx: 3});
    }
  }
  for (const x of [6.8, 14.5]) caja(x, x + 0.5, 0, T - 0.3, 20.3, 20.5, 'ladrillo', LAD);

  // Stair head and roof equipment, set back from the facade
  caja(8.6, 11.6, T, 10.9, 8.6, 12.0, 'ladrillo', LAD);
  caja(8.45, 11.75, 10.9, 11.05, 8.45, 12.15, 'concreto', CREMA);
  caja(9.6, 10.5, T, 11.0 - 0.3, 11.95, 12.06, 'metal', OSC);
  caja(12.8, 13.9, T, 10.4, 13.6, 14.7, 'liso', 0x33363a);
  // Small twin floodlights on the front parapet
  caja(7.0, 7.06, P, 10.75, 0.1, 0.16, 'metal', OSC);
  caja(6.75, 7.31, 10.7, 10.76, 0.1, 0.16, 'metal', OSC);
  caja(6.68, 6.92, 10.74, 10.96, 0.02, 0.2, 'metal', OSC);
  caja(7.14, 7.38, 10.74, 10.96, 0.02, 0.2, 'metal', OSC);
  // Antenna on the stair head
  caja(10.0, 10.05, 11.05, 11.3, 10.0, 10.05, 'metal', GRIS);
}
