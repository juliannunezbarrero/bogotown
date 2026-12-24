export const medidas = { ancho: 16.1, fondo: 35.4, alto: 28.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa07c62, LAD2 = 0x8c6a54, CON = 0xc2b8a8, BEI = 0xcdb88e;
  const NEG = 0x2b2c2e, MAR = 0x3a3a3b, BLA = 0xe4e2dc;
  const V1 = 0x7f8e96, V2 = 0xc3cacb, V3 = 0x59666d;
  const PB = 3.0, H = 2.75, N = 7, T = PB + N * H; // T = 22.25
  const R = 16.0, B = 35.3;

  // ---------- main volumes ----------
  caja(1.7, R, 0, T, 1.5, B, 'ladrillo', LAD);
  caja(0.12, 11.2, 0, T, 0, 1.5, 'ladrillo', LAD);
  caja(0.12, 1.7, 0, T, 1.5, 11.1, 'ladrillo', LAD);
  caja(0.2, 1.7, 0, T, 17.0, 25.4, 'ladrillo', LAD);
  caja(0.72, 1.7, 0, T, 31.0, B, 'ladrillo', LAD);
  caja(11.2, R, 0, PB, 0, 1.5, 'ladrillo', LAD);

  // ---------- ground floor ----------
  pano('frente', 0.12, R, 0, 0.45, -0.02, 'concreto', 0x9a9186);
  // garage door
  pano('frente', 1.0, 5.4, 0.02, 2.45, -0.04, 'metal', 0x4a423b);
  for (let i = 0; i < 5; i++) {
    const y = 0.4 + i * 0.42;
    caja(1.0, 5.4, y, y + 0.05, -0.08, 0, 'metal', 0x5c5249);
  }
  // entrance with canopy
  ventana('frente', 6.4, 9.4, 0.05, 2.45, -0.03, {vidrio: V3, marco: NEG, nx: 3, ny: 1});
  caja(5.9, 9.9, 2.55, 2.75, -1.1, 0, 'concreto', CON);
  ventana('frente', 11.0, 15.2, 0.9, 2.4, -0.03, {vidrio: V3, marco: NEG, nx: 3, ny: 1});

  // light painted lower wall on the right side, towards the back
  pano('der', 13.0, 30.0, 0, 5.5, 16.03, 'liso', BEI);
  caja(R - 0.05, 16.08, 5.5, 5.65, 13.0, 30.0, 'concreto', CON);
  ventana('der', 3.0, 5.4, 1.1, 2.3, R, {vidrio: V3, marco: MAR, nx: 2, ny: 1});

  // ---------- typical floors ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H, a = y + 0.85, b = y + 2.4;
    const va = f % 2 ? V1 : V2, vb = f % 3 === 1 ? V1 : V2;

    // front: two wide window bays between brick piers
    ventana('frente', 0.7, 5.3, a, b, 0, {vidrio: va, marco: MAR, nx: 3, ny: 1});
    ventana('frente', 5.9, 10.7, a, b, 0, {vidrio: vb, marco: MAR, nx: 3, ny: 1});
    caja(0.12, 11.2, y - 0.12, y + 0.06, -0.08, 0.05, 'concreto', CON);

    // open corner balcony on the right
    const s = f < 2 ? -0.9 : -0.45;
    caja(11.0, 16.05, y - 0.16, y + 0.1, s, 1.6, 'concreto', CON);
    ventana('frente', 11.5, 15.7, y + 0.12, b, 1.5, {vidrio: vb, marco: NEG, nx: 3, ny: 1});
    baranda('frente', 11.05, 16.0, y + 0.1, s + 0.06, {alto: 0.95, color: NEG, cada: 0.4});
    baranda('der', s + 0.06, 1.5, y + 0.1, 15.98, {alto: 0.95, color: NEG, cada: 0.4});
    baranda('izq', s + 0.06, 0, y + 0.1, 11.06, {alto: 0.95, color: NEG, cada: 0.4});

    // right side: large front window, then small punched windows
    ventana('der', 2.3, 4.9, y + 0.7, b, R, {vidrio: V1, marco: BLA, nx: 2, ny: 1});
    ventana('der', 8.6, 10.1, a, b, R, {vidrio: V2, marco: MAR, nx: 2, ny: 1});
    ventana('der', 11.4, 12.8, a, b, R, {vidrio: V1, marco: MAR, nx: 2, ny: 1});
    if (f > 0) {
      ventana('der', 18.6, 20.1, a, b, R, {vidrio: V2, marco: MAR, nx: 2, ny: 1});
      ventana('der', 25.6, 27.1, a, b, R, {vidrio: V1, marco: MAR, nx: 2, ny: 1});
    }
    ventana('der', 31.6, 33.4, a, b, R, {vidrio: V2, marco: MAR, nx: 2, ny: 1});

    // left side: ribbon windows on the projecting bays
    ventana('izq', 0.7, 5.2, a, b, 0.12, {vidrio: vb, marco: MAR, nx: 3, ny: 1});
    ventana('izq', 5.9, 10.4, a, b, 0.12, {vidrio: va, marco: MAR, nx: 3, ny: 1});
    ventana('izq', 17.5, 20.9, a, b, 0.2, {vidrio: va, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 21.5, 24.9, a, b, 0.2, {vidrio: vb, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 31.6, 34.7, a, b, 0.72, {vidrio: vb, marco: MAR, nx: 2, ny: 1});

    // left side: recessed bays with shallow balconies
    const huecos = [[11.1, 17.0], [25.4, 31.0]];
    for (let k = 0; k < 2; k++) {
      const z0 = huecos[k][0], z1 = huecos[k][1];
      caja(1.42, 1.75, y - 0.14, y + 0.08, z0, z1, 'concreto', CON);
      ventana('izq', z0 + 0.5, z1 - 0.5, y + 0.12, b, 1.7, {vidrio: V3, marco: NEG, nx: 3, ny: 1});
      baranda('izq', z0, z1, y + 0.08, 1.47, {alto: 0.95, color: NEG, cada: 0.6});
    }

    // back
    ventana('fondo', 1.6, 4.6, a, b, B, {vidrio: V1, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 5.6, 8.0, a, b, B, {vidrio: V2, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 9.0, 11.4, a, b, B, {vidrio: V1, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 12.4, 15.2, a, b, B, {vidrio: V2, marco: MAR, nx: 2, ny: 1});
  }
  ventana('fondo', 2.0, 5.0, 0.9, 2.3, B, {vidrio: V3, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 9.5, 11.0, 0.05, 2.3, B, {vidrio: V3, marco: MAR});

  // ---------- roof slab over the corner and terraces ----------
  caja(11.0, 16.05, T - 0.16, T + 0.08, -0.45, 1.6, 'concreto', CON);
  techo(1.7, R, 1.5, B, T + 0.03, 'concreto', 0x9c958b);
  techo(0.12, 11.2, 0, 1.5, T + 0.03, 'concreto', 0x9c958b);

  // brick parapets
  const P = T + 0.6;
  caja(0.12, 11.2, T, P, 0, 0.2, 'ladrillo', LAD2);
  caja(0.12, 0.32, T, P, 0.2, 11.1, 'ladrillo', LAD2);
  caja(0.32, 1.7, T, P, 10.9, 11.1, 'ladrillo', LAD2);
  caja(1.7, 1.9, T, P, 10.9, 17.2, 'ladrillo', LAD2);
  caja(0.2, 1.7, T, P, 17.0, 17.2, 'ladrillo', LAD2);
  caja(0.2, 0.4, T, P, 17.2, 25.4, 'ladrillo', LAD2);
  caja(0.4, 1.7, T, P, 25.2, 25.4, 'ladrillo', LAD2);
  caja(1.7, 1.9, T, P, 25.2, 31.2, 'ladrillo', LAD2);
  caja(0.72, 1.7, T, P, 31.0, 31.2, 'ladrillo', LAD2);
  caja(0.72, 0.92, T, P, 31.2, B, 'ladrillo', LAD2);
  caja(0.92, R, T, P, B - 0.2, B, 'ladrillo', LAD2);
  caja(R - 0.2, R, T, P, 24.0, B - 0.2, 'ladrillo', LAD2);
  baranda('frente', 0.2, 11.1, P, 0.1, {alto: 0.45, color: NEG, vidrio: 0x9fb0b5});
  baranda('frente', 11.1, 16.0, T + 0.08, -0.38, {alto: 1.0, color: NEG, cada: 0.4});
  baranda('der', -0.38, 2.5, T + 0.08, 15.98, {alto: 1.0, color: NEG, cada: 0.4});

  // ---------- set-back penthouse ----------
  const Q = 25.05;
  caja(3.0, R, T, Q, 2.5, 24.0, 'ladrillo', LAD);
  ventana('frente', 3.5, 8.9, T + 0.15, Q - 0.3, 2.5, {vidrio: V1, marco: NEG, nx: 4, ny: 1});
  ventana('frente', 9.6, 15.8, T + 0.15, Q - 0.3, 2.5, {vidrio: V1, marco: NEG, nx: 4, ny: 1});
  ventana('der', 2.7, 6.2, T + 0.4, Q - 0.3, R, {vidrio: V1, marco: NEG, nx: 2, ny: 1});
  ventana('der', 10.0, 12.6, T + 0.8, Q - 0.4, R, {vidrio: V1, marco: MAR, nx: 2, ny: 1});
  ventana('der', 18.6, 20.6, T + 0.8, Q - 0.4, R, {vidrio: V2, marco: MAR, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) {
    const z = 3.2 + i * 5.2;
    ventana('izq', z, z + 4.2, T + 0.3, Q - 0.35, 3.0, {vidrio: i % 2 ? V2 : V1, marco: MAR, nx: 3, ny: 1});
  }
  ventana('fondo', 4.0, 8.6, T + 0.15, Q - 0.35, 24.0, {vidrio: V1, marco: MAR, nx: 3, ny: 1});
  ventana('fondo', 10.0, 14.6, T + 0.15, Q - 0.35, 24.0, {vidrio: V1, marco: MAR, nx: 3, ny: 1});
  // overhanging roof slab
  caja(2.4, 16.08, Q, Q + 0.3, 0.9, 24.4, 'concreto', 0xa89885);

  // ---------- rooftop volumes ----------
  const U = Q + 0.3;
  caja(5.0, 13.0, U, 27.2, 8.0, 20.0, 'concreto', 0xc4b597);
  caja(4.85, 13.15, 27.2, 27.35, 7.85, 20.15, 'concreto', CON);
  ventana('izq', 9.0, 13.0, U + 0.6, 26.9, 5.0, {vidrio: V3, marco: MAR, nx: 4, ny: 1});
  ventana('izq', 14.5, 18.5, U + 0.6, 26.9, 5.0, {vidrio: V3, marco: MAR, nx: 4, ny: 1});
  ventana('frente', 7.0, 11.0, U + 0.6, 26.9, 8.0, {vidrio: V3, marco: MAR, nx: 3, ny: 1});
  // chimneys
  caja(3.6, 4.6, U, 28.0, 15.0, 16.2, 'ladrillo', LAD);
  caja(3.5, 4.7, 28.0, 28.2, 14.9, 16.3, 'concreto', CON);
  caja(13.8, 14.6, U, 26.8, 11.0, 12.2, 'ladrillo', LAD);
  caja(13.7, 14.7, 26.8, 26.95, 10.9, 12.3, 'concreto', CON);
}
