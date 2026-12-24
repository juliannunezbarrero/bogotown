export const medidas = { ancho: 20.4, fondo: 19.1, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2c8b2, CREMA2 = 0xc4b9a2, LAD = 0x8a5344, LOSA = 0xb3a995;
  const VID = 0x5d6f7c, MARCO = 0xd8d6cf, OSC = 0x3a3836, ZOC = 0x8d8578, CUB = 0x8b8880;
  const N = 6, H = 2.65, T = N * H, P = T + 0.9;
  const X0 = 0.2, X1 = 20.1;

  // Main volumes: two parallel blocks joined by a recessed core
  caja(X0, X1, 0, T, 1.4, 7.2, 'liso', CREMA);
  caja(X0, X1, 0, T, 12.0, 17.7, 'liso', CREMA);
  caja(5.0, 15.4, 0, T, 7.2, 12.0, 'liso', CREMA2);
  // Projecting central bays
  caja(3.2, 12.4, 0, P, 0.65, 1.4, 'liso', CREMA);
  caja(5.2, 14.8, 0, P, 17.7, 18.3, 'liso', CREMA);

  // Parapets and roofs
  function antepecho(x0, x1, z0, z1){
    const g = 0.18;
    caja(x0, x1, T, P, z0, z0 + g, 'liso', CREMA);
    caja(x0, x1, T, P, z1 - g, z1, 'liso', CREMA);
    caja(x0, x0 + g, T, P, z0 + g, z1 - g, 'liso', CREMA);
    caja(x1 - g, x1, T, P, z0 + g, z1 - g, 'liso', CREMA);
    techo(x0 + g, x1 - g, z0 + g, z1 - g, T + 0.03, 'concreto', CUB);
  }
  antepecho(X0, X1, 1.4, 7.2);
  antepecho(X0, X1, 12.0, 17.7);
  caja(5.0, 5.18, T, P, 7.2, 12.0, 'liso', CREMA2);
  caja(15.22, 15.4, T, P, 7.2, 12.0, 'liso', CREMA2);
  techo(5.18, 15.22, 7.2, 12.0, T + 0.03, 'concreto', CUB);

  // Stair and lift housing with a sloping top
  const a = 7.4, b = 13.0, c = 7.5, d = 11.7;
  caja(a, b, T, 17.9, c, d, 'liso', CREMA);
  inclinado(a, b, 17.95, c, 19.15, d, 'concreto', CUB);
  pano('fondo', a, b, 17.9, 19.15, d, 'liso', CREMA);
  pano('frente', a, b, 17.9, 17.95, c, 'liso', CREMA);
  cuad([a, 17.9, c], [a, 17.9, d], [a, 19.15, d], [a, 17.95, c], 'liso', CREMA);
  cuad([b, 17.9, c], [b, 17.9, d], [b, 19.15, d], [b, 17.95, c], 'liso', CREMA);
  ventana('frente', 8.6, 11.8, 16.95, 17.6, c, {vidrio: VID, marco: MARCO, nx: 4});

  const signo = cara => (cara === 'frente' || cara === 'izq') ? -1 : 1;
  // Thin box attached to any face
  function resalte(cara, a0, a1, y0, y1, p, s, mat, col){
    const q = p + signo(cara) * s, m = Math.min(p, q), n = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, m, n, mat, col);
    else caja(m, n, y0, y1, a0, a1, mat, col);
  }
  // Vertical strip: brick spandrels alternating with windows
  function franja(cara, a0, a1, p, nx, desde){
    const q = p + signo(cara) * 0.025;
    pano(cara, a0, a1, desde * H + 0.25, T + 0.15, q, 'ladrillo', LAD);
    for (let f = desde; f < N; f++){
      const y = f * H;
      ventana(cara, a0 + 0.05, a1 - 0.05, y + 1.0, y + 2.4, q,
        {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: nx});
      resalte(cara, a0, a1, y + 0.9, y + 0.99, p, 0.08, 'concreto', LOSA);
    }
  }

  // Main facade
  franja('frente', 0.9, 2.5, 1.4, 2, 0);
  franja('frente', 3.8, 5.8, 0.65, 2, 0);
  franja('frente', 6.9, 8.5, 0.65, 2, 1);
  franja('frente', 9.7, 11.7, 0.65, 2, 0);
  franja('frente', 13.3, 15.3, 1.4, 2, 0);
  franja('frente', 17.0, 19.0, 1.4, 2, 0);

  // Entrance
  pano('frente', 6.5, 8.9, 0, 2.6, 0.63, 'ladrillo', LAD);
  ventana('frente', 6.8, 8.6, 0.05, 2.25, 0.63,
    {vidrio: 0x46545c, marco: OSC, nx: 3, saliente: 0.05});
  caja(6.4, 9.0, 2.4, 2.6, 0.3, 0.65, 'concreto', LOSA);

  // Sides of both blocks
  for (const cara of ['izq', 'der']){
    const p = cara === 'izq' ? X0 : X1;
    franja(cara, 2.4, 3.8, p, 2, 0);
    franja(cara, 5.2, 6.4, p, 2, 0);
    franja(cara, 13.0, 14.2, p, 2, 0);
    franja(cara, 15.5, 16.9, p, 2, 0);
    // Recessed core
    franja(cara, 8.7, 10.5, cara === 'izq' ? 5.0 : 15.4, 2, 0);
  }

  // Walls facing the side courtyards
  for (const [u, v] of [[1.6, 3.4], [17.0, 18.8]]){
    franja('fondo', u, v, 7.2, 2, 0);
    franja('frente', u, v, 12.0, 2, 0);
  }

  // Rear facade
  franja('fondo', 1.4, 3.4, 17.7, 2, 0);
  franja('fondo', 6.0, 8.0, 18.3, 2, 0);
  franja('fondo', 9.2, 10.8, 18.3, 2, 0);
  franja('fondo', 12.0, 14.0, 18.3, 2, 0);
  franja('fondo', 16.4, 18.4, 17.7, 2, 0);

  // Low plinth, interrupted at the entrance
  const z = 0.25, s = 0.05;
  resalte('frente', X0, 3.2, 0, z, 1.4, s, 'concreto', ZOC);
  resalte('frente', 3.2, 6.5, 0, z, 0.65, s, 'concreto', ZOC);
  resalte('frente', 8.9, 12.4, 0, z, 0.65, s, 'concreto', ZOC);
  resalte('frente', 12.4, X1, 0, z, 1.4, s, 'concreto', ZOC);
  resalte('fondo', X0, 5.2, 0, z, 17.7, s, 'concreto', ZOC);
  resalte('fondo', 5.2, 14.8, 0, z, 18.3, s, 'concreto', ZOC);
  resalte('fondo', 14.8, X1, 0, z, 17.7, s, 'concreto', ZOC);
  for (const [u, v] of [[1.4, 7.2], [12.0, 17.7]]){
    resalte('izq', u, v, 0, z, X0, s, 'concreto', ZOC);
    resalte('der', u, v, 0, z, X1, s, 'concreto', ZOC);
  }

  // Parapet copings
  const k = 0.05;
  resalte('frente', X0, 3.2, P - 0.12, P, 1.4, k, 'concreto', LOSA);
  resalte('frente', 3.2, 12.4, P - 0.12, P, 0.65, k, 'concreto', LOSA);
  resalte('frente', 12.4, X1, P - 0.12, P, 1.4, k, 'concreto', LOSA);
  resalte('fondo', X0, 5.2, P - 0.12, P, 17.7, k, 'concreto', LOSA);
  resalte('fondo', 5.2, 14.8, P - 0.12, P, 18.3, k, 'concreto', LOSA);
  resalte('fondo', 14.8, X1, P - 0.12, P, 17.7, k, 'concreto', LOSA);
  for (const [u, v] of [[1.4, 7.2], [12.0, 17.7]]){
    resalte('izq', u, v, P - 0.12, P, X0, k, 'concreto', LOSA);
    resalte('der', u, v, P - 0.12, P, X1, k, 'concreto', LOSA);
  }
}
