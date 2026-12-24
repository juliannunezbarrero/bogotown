export const medidas = { ancho: 20.0, fondo: 33.7, alto: 15.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9623f, LAD2 = 0x9c5838, GRIS = 0x8b9296, GRIS2 = 0x6f767a;
  const MARCO = 0x2a2c2e, CLARO = 0xc9cecd, OSC = 0x56616a, ALF = 0x55595c;
  const BLANCO = 0xd5d1c8, CONC = 0xa8a49b;
  const P = 0.2, PC = 1.4;            // bay plane and recessed centre plane
  const H = 13.6;                    // top of brick walls
  const sill = [1.5, 4.3, 6.9, 9.5, 12.1];
  const WH = 1.4;

  // ---------- MASSING ----------
  // front block
  caja(0.1, 20, 0, 3.4, P, 9.9, 'ladrillo', LAD);
  caja(0.1, 7.2, 3.4, H, P, 9.9, 'ladrillo', LAD);
  caja(7.2, 13.0, 3.4, H, PC, 9.9, 'ladrillo', LAD);
  caja(13.0, 20, 3.4, H, P, 9.9, 'ladrillo', LAD);
  // connecting core
  caja(5.9, 13.2, 0, H, 9.9, 22.0, 'ladrillo', LAD2);
  // rear block
  caja(0.1, 6.7, 0, H, 22.0, 33.4, 'ladrillo', LAD);
  caja(6.7, 20, 0, H, 22.0, 32.7, 'ladrillo', LAD);

  // ---------- FRONT WINDOWS ----------
  // asymmetric window: large pane plus a narrow casement on one side
  function vent(a0, a1, y0, y1, p, vidrio, lado) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.08, saliente: 0.07});
    const w = a1 - a0;
    if (lado !== 1) {
      const m = a0 + w * 0.24;
      caja(m - 0.035, m + 0.035, y0, y1, p - 0.07, p + 0.02, 'metal', MARCO);
    }
    if (lado !== 0) {
      const m = a1 - w * 0.24;
      caja(m - 0.035, m + 0.035, y0, y1, p - 0.07, p + 0.02, 'metal', MARCO);
    }
  }
  function alfeizar(a0, a1, y, p) {
    caja(a0 - 0.08, a1 + 0.08, y - 0.13, y, p - 0.13, p + 0.03, 'concreto', ALF);
  }
  // 1 = light blinds behind the glass, 0 = dark glass (left, left, centre, centre, right, right)
  const per = [
    null,
    [1, 1, 1, 1, 1, 1],
    [0, 1, 0, 0, 1, 1],
    [1, 0, 1, 1, 0, 1],
    [0, 1, 0, 0, 0, 0]
  ];
  for (let f = 1; f < 5; f++) {
    const y0 = sill[f], y1 = y0 + WH, c = per[f];
    const g = (i) => c[i] ? CLARO : OSC;
    vent(2.0, 3.93, y0, y1, P, g(0), 0);
    vent(4.07, 6.0, y0, y1, P, g(1), 1);
    alfeizar(2.0, 6.0, y0, P);
    vent(7.4, 10.08, y0, y1, PC, g(2), 2);
    vent(10.32, 12.85, y0, y1, PC, g(3), 2);
    alfeizar(7.36, 12.84, y0, PC);
    vent(13.9, 15.8, y0, y1, P, g(4), 0);
    vent(16.1, 18.0, y0, y1, P, g(5), 1);
    alfeizar(13.9, 18.0, y0, P);
  }

  // ---------- GROUND FLOOR ----------
  vent(2.0, 3.93, 1.5, 2.95, P, CLARO, 0);
  vent(4.07, 6.0, 1.5, 2.95, P, CLARO, 1);
  alfeizar(2.0, 6.0, 1.5, P);
  // small barred window beside the entrance
  ventana('frente', 6.9, 8.0, 1.5, 2.8, P, {vidrio: CLARO, marco: MARCO});
  for (let i = 1; i < 7; i++) {
    const x = 6.9 + i * 1.1 / 7;
    caja(x - 0.012, x + 0.012, 1.5, 2.8, P - 0.1, P, 'metal', MARCO);
  }
  alfeizar(6.9, 8.0, 1.5, P);
  vent(11.65, 13.05, 1.5, 2.95, P, CLARO, 2);
  alfeizar(11.65, 13.05, 1.5, P);
  // wide window on the right
  ventana('frente', 14.0, 17.9, 1.5, 2.95, P, {vidrio: CLARO, marco: MARCO, grosor: 0.08, saliente: 0.07});
  for (const m of [14.5, 15.95, 17.4]) {
    caja(m - 0.04, m + 0.04, 1.5, 2.95, P - 0.07, P + 0.02, 'metal', MARCO);
  }
  alfeizar(14.0, 17.9, 1.5, P);

  // plinth and basement ventilation slots
  caja(0.1, 8.3, 0, 0.12, 0.06, P, 'concreto', CONC);
  caja(11.5, 20, 0, 0.12, 0.06, P, 'concreto', CONC);
  pano('frente', 11.7, 18.9, 0.14, 0.34, P - 0.015, 'liso', 0x28241f);

  // entrance: steps, white frame, glass doors
  caja(8.1, 11.5, 0, 0.1, -1.2, P, 'concreto', CONC);
  caja(8.3, 11.4, 0.1, 0.22, -0.8, P, 'concreto', 0xb5b1a8);
  caja(8.45, 8.8, 0.2, 2.86, -0.35, P, 'liso', BLANCO);
  caja(11.05, 11.2, 0.2, 2.86, -0.05, P, 'liso', BLANCO);
  caja(8.8, 11.05, 2.45, 2.86, 0.0, P, 'liso', BLANCO);
  ventana('frente', 8.8, 11.05, 0.22, 2.45, P, {vidrio: 0x6d787c, marco: 0xc4c6c4, grosor: 0.07, nx: 3, ny: 1});
  caja(8.85, 11.0, 1.12, 1.2, 0.1, P, 'metal', 0xd2d4d2);
  caja(8.85, 11.0, 1.72, 1.77, 0.1, P, 'metal', 0xd2d4d2);
  caja(9.0, 9.4, 0.75, 1.1, 0.11, P, 'liso', 0xe6e4dc);
  // entry phone
  caja(8.55, 8.7, 1.35, 1.7, -0.39, -0.34, 'metal', 0x777a7a);
  // canopy with the building name
  caja(7.9, 11.45, 2.85, 3.32, -0.95, P, 'concreto', 0xb4afa5);
  caja(7.84, 11.51, 3.3, 3.38, -1.02, P, 'concreto', 0x99958c);
  aviso('frente', 8.0, 11.35, 2.88, 3.28, -0.97, 'La Alhambra', {fondo: 0xb4afa5, tinta: 0x3b332c});
  aviso('frente', 8.9, 10.95, 2.5, 2.82, -0.02, 'Av. Cll. 116 Nº 47A', {fondo: 0xcac6bc, tinta: 0x222222});

  // planter with hedge on the ledge in front of the second floor
  caja(7.1, 13.05, 3.38, 3.5, 0.08, PC, 'concreto', ALF);
  caja(7.25, 12.95, 3.5, 3.88, 0.22, 0.75, 'liso', 0x5f6d2c);
  for (let i = 0; i < 19; i++) {
    const x = 7.27 + i * 0.298;
    const h = 0.08 + 0.05 * ((i * 7) % 4);
    caja(x, x + 0.27, 3.55, 3.86 + h, 0.14 + 0.03 * (i % 3), 0.7, 'liso', i % 2 ? 0x71803a : 0x657331);
  }

  // security light and downpipe near the right corner
  caja(19.2, 19.4, 3.7, 3.95, -0.05, P, 'metal', 0xd8d8d4);
  caja(19.42, 19.48, 0.1, 3.7, 0.12, P, 'metal', 0x54483f);

  // ---------- ROOF OF FRONT BLOCK ----------
  // metal eave runs straight across, overhanging the recessed centre
  caja(0.5, 19.6, H, 13.92, 0.0, 9.9, 'metal', GRIS);
  caja(0.5, 4.05, 13.52, 13.97, -0.2, 0.2, 'metal', GRIS);
  caja(4.05, 19.6, 13.56, 13.92, -0.12, 0.2, 'metal', GRIS2);
  caja(7.2, 13.0, 13.5, H, 0.05, PC, 'liso', 0x55595b);
  inclinado(0.5, 19.6, 13.92, -0.1, 14.3, 1.6, 'metal', GRIS);
  caja(0.5, 19.6, 13.9, 14.3, 1.6, 9.9, 'concreto', 0x85868a);
  for (let i = 1; i < 13; i++) {
    const x = 0.5 + i * 19.1 / 13;
    caja(x - 0.02, x + 0.02, 14.28, 14.34, 1.6, 9.9, 'metal', GRIS2);
  }
  // brick party walls rising above the roof
  caja(0.1, 0.5, H, 14.5, 0.1, 9.9, 'ladrillo', LAD);
  caja(19.6, 20, H, 14.4, P, 9.9, 'ladrillo', LAD);
  caja(0.1, 0.5, 0, H, 0.1, P, 'ladrillo', LAD);
  caja(0.5, 19.6, 14.3, 14.42, 9.7, 9.9, 'concreto', CONC);

  // ---------- ROOF OF CORE AND REAR ----------
  caja(5.9, 13.2, H, 13.85, 9.9, 22.0, 'concreto', 0x85868a);
  caja(5.9, 6.1, 13.85, 14.15, 9.9, 22.0, 'ladrillo', LAD2);
  caja(13.0, 13.2, 13.85, 14.15, 9.9, 22.0, 'ladrillo', LAD2);
  // lift and water tank housing
  caja(7.6, 11.4, 13.85, 15.45, 13.2, 17.6, 'ladrillo', LAD2);
  caja(7.5, 11.5, 15.45, 15.6, 13.1, 17.7, 'concreto', CONC);
  pano('fondo', 8.2, 9.1, 13.85, 15.3, 17.62, 'metal', 0x5d6266);
  // rear roof, parapets and copings
  caja(0.1, 6.7, H, 13.85, 22.0, 33.4, 'concreto', 0x85868a);
  caja(6.7, 20, H, 13.85, 22.0, 32.7, 'concreto', 0x85868a);
  caja(0.1, 0.35, 13.85, 14.3, 22.0, 33.4, 'ladrillo', LAD);
  caja(19.75, 20, 13.85, 14.3, 22.0, 32.7, 'ladrillo', LAD);
  caja(0.35, 19.75, 13.85, 14.15, 22.0, 22.25, 'ladrillo', LAD);
  caja(0.35, 6.7, 13.85, 14.15, 33.15, 33.4, 'ladrillo', LAD);
  caja(6.7, 19.75, 13.85, 14.15, 32.45, 32.7, 'ladrillo', LAD);
  // skylights
  caja(2.4, 4.0, 13.85, 14.1, 26.5, 28.0, 'vidrio', 0x7d8c94);
  caja(15.0, 16.6, 13.85, 14.1, 26.5, 28.0, 'vidrio', 0x7d8c94);

  // ---------- COURTYARD AND REAR WINDOWS ----------
  for (let f = 0; f < 5; f++) {
    const y0 = sill[f], y1 = y0 + WH;
    const o = (k) => ({vidrio: (f + k) % 3 === 0 ? OSC : CLARO, marco: MARCO, nx: 2});
    // rear of the front block, facing the light wells
    ventana('fondo', 1.6, 4.4, y0, y1, 9.9, o(0));
    ventana('fondo', 15.0, 18.2, y0, y1, 9.9, o(1));
    // front of the rear block, facing the light wells
    ventana('frente', 1.6, 4.4, y0, y1, 22.0, o(2));
    ventana('frente', 15.0, 18.2, y0, y1, 22.0, o(0));
    // core sides
    for (let k = 0; k < 3; k++) {
      const z = 11.4 + k * 3.5;
      ventana('izq', z, z + 1.8, y0, y1, 5.9, o(k));
      ventana('der', z, z + 1.8, y0, y1, 13.2, o(k + 1));
    }
    // back facade
    const atras = [[1.3, 3.2, 33.4], [3.5, 5.4, 33.4], [7.7, 10.2, 32.7], [10.5, 13.0, 32.7], [14.4, 16.2, 32.7], [16.5, 18.3, 32.7]];
    for (let k = 0; k < atras.length; k++) {
      const a = atras[k];
      ventana('fondo', a[0], a[1], y0, y1, a[2], o(k));
      caja(a[0] - 0.06, a[1] + 0.06, y0 - 0.12, y0, a[2] - 0.03, a[2] + 0.1, 'concreto', ALF);
    }
  }
  // back service door
  pano('fondo', 5.6, 6.5, 0, 2.2, 33.42, 'metal', 0x5d6266);
}
