// Conjunto de torres de ladrillo de la Calle 159 con Carrera 7: torre suroriental, 17 pisos, con la plataforma de la sala de negocios. Mismo diseño en las cuatro fichas.
export const medidas = { ancho: 43.8, fondo: 38.7, alto: 47.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 17, B = 3, P = 2.6, H = B + (N - 1) * P, WT = 31.3, ESP = true;
  const LAD = 0xa35a3d, CAF = 0x4f342c, GRI = 0x85857f, OSC = 0x33312f, PIS = 0x77736a;
  const VID = [0x5a6a73, 0x7b898e, 0x48565f];
  // el diseño se escribe con la esquina libre en x=0; ESP lo voltea para la torre hermana
  const X = a => ESP ? WT - a : a;
  const LA = c => !ESP ? c : c === 'izq' ? 'der' : c === 'der' ? 'izq' : c;
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const cj = (x0, x1, y0, y1, z0, z1, m, c) => caja(X(x0), X(x1), y0, y1, z0, z1, m, c);
  const pn = (cara, a0, a1, y0, y1, p, d, m, c) => {          // d: cuánto sale del muro
    if (cara === 'frente' || cara === 'fondo') pano(cara, X(a0), X(a1), y0, y1, p + S[cara] * d, m, c);
    else pano(LA(cara), a0, a1, y0, y1, X(p + S[cara] * d), m, c);
  };
  // columna de ventanas: una tira de vidrio y un paño de muro por piso
  const col = (cara, a0, a1, p, m, c, alto = 1.25, f0 = 1) => {
    const y0 = B + (f0 - 1) * P + 0.95;
    pn(cara, a0, a1, y0, H - 0.4, p, 0.1, 'vidrio', VID[Math.round(a0 * 3) % 3]);
    for (let f = f0; f < N; f++) { const y = B + (f - 1) * P + 0.95 + alto; pn(cara, a0, a1, y, f === N - 1 ? H : y + P - alto, p, 0.18, m, c); }
  };
  // columna de balcones: fondo oscuro y un antepecho por piso
  const bal = (cara, a0, a1, p) => {
    pn(cara, a0, a1, B, H, p, 0.06, 'liso', OSC);
    for (let f = 1; f < N; f++) { const y = B + (f - 1) * P; pn(cara, a0, a1, y - 0.25, y + 0.75, p, 0.2, 'concreto', 0x5e5d59); }
  };

  // volúmenes: cuerpo con rendija a un lado, muesca de balcones y patio hacia la torre vecina
  cj(0.1, 7, 0, H + 0.9, 0.65, 9.1, 'ladrillo', LAD);
  cj(0.1, 7, 0, H + 0.9, 10.5, 19, 'ladrillo', LAD);
  cj(5, 25.3, 0, H + 0.3, 1.75, 17.9, 'concreto', GRI);
  cj(12, 29.7, 0, H + 1.4, 0.45, 7.9, 'ladrillo', LAD);
  cj(12, 29.7, 0, H + 1.4, 11.8, 19.25, 'ladrillo', LAD);
  cj(29.7, WT - 0.1, 0, H + 0.6, 3.8, 7.9, 'ladrillo', LAD);
  cj(29.7, WT - 0.1, 0, H + 0.6, 11.8, 15.9, 'ladrillo', LAD);

  // las dos caras largas
  for (const [cara, za, zb, zn] of [['frente', 0.65, 0.45, 1.75], ['fondo', 19, 19.25, 17.9]]) {
    pn(cara, 0.1, 0.8, 0, H + 0.9, za, 0.08, 'concreto', GRI);
    col(cara, 1.5, 2.7, za, 'ladrillo', LAD);
    col(cara, 4.7, 6.1, za, 'ladrillo', LAD);
    // balcones de la muesca: losa con antepecho por piso
    pn(cara, 7, 12, B, H, zn, 0.05, 'liso', OSC);
    const s = S[cara], z1 = zn + s * 1.05;
    for (let f = 1; f < N; f++) { const y = B + (f - 1) * P; cj(8.1, 12, y - 0.3, y + 0.75, zn, z1, 'concreto', 0x676660); }
    pn(cara, 7, 8.1, 0, H, zn, 0.12, 'concreto', GRI);
    col(cara, 13.2, 14.6, zb, 'ladrillo', LAD);
    bal(cara, 16, 18.3, zb);
    pn(cara, 18.3, 20.1, 0, H + 0.6, zb, 0.05, 'concreto', GRI);
    col(cara, 18.5, 19.9, zb, 'concreto', GRI, 1.6);
    pn(cara, 20.1, 23.9, 0, H + 1.4, zb, 0.05, 'liso', CAF);
    col(cara, 21.3, 22.6, zb, 'liso', CAF);
    col(cara, 25, 26.3, zb, 'ladrillo', LAD);
    col(cara, 27.6, 28.9, zb, 'ladrillo', LAD);
  }
  // cara corta libre: dos mitades iguales a lado y lado de la rendija
  pn('izq', 9.1, 10.5, 0, H, 5, 0.05, 'liso', OSC);
  for (const [z, d] of [[9.1, -1], [10.5, 1]]) {
    const o = (a, b) => [Math.min(z + d * a, z + d * b), Math.max(z + d * a, z + d * b)];
    pn('izq', ...o(0.3, 1.5), 0, H, 0.1, 0.06, 'concreto', GRI); col('izq', ...o(0.4, 1.4), 0.1, 'concreto', GRI, 1.6);
    pn('izq', ...o(1.5, 3), 0, H + 0.9, 0.1, 0.1, 'liso', CAF);
    pn('izq', ...o(3, 4.7), 0, H, 0.1, 0.06, 'concreto', GRI); col('izq', ...o(3.2, 4.5), 0.1, 'concreto', GRI, 1.6);
    col('izq', ...o(6, 7.3), 0.1, 'ladrillo', LAD);
  }
  // cara hacia la torre vecina
  col('der', 5.2, 6.4, WT - 0.1, 'ladrillo', LAD);
  col('der', 13.3, 14.5, WT - 0.1, 'ladrillo', LAD);
  col('der', 9.2, 10.4, 25.3, 'concreto', GRI);

  // primer piso: vestíbulo y ventanales
  for (const [cara, z] of [['frente', 0.45], ['fondo', 19.25]]) {
    ventana(cara, X(13), X(17), 0.2, 2.6, z, { vidrio: 0x46545d, marco: OSC, nx: 4, ny: 1 });
    ventana(cara, X(24.6), X(28.6), 0.9, 2.6, z, { vidrio: 0x5a6a73, marco: OSC, nx: 3, ny: 1 });
  }
  // cubierta
  techo(X(12.4), X(29.3), 0.9, 7.5, H + 1.46, 'concreto', PIS);
  techo(X(12.4), X(29.3), 12.2, 18.9, H + 1.46, 'concreto', PIS);
  cj(14, 21, H, H + 3.2, 6.5, 13.2, 'ladrillo', LAD);

  // plataforma de tres niveles: comercio, parqueadero y salón comunal
  const HP = 9.6, LP = 0x8a5641;
  caja(24.4, 43.7, 0, HP, 1.9, 6.6, 'ladrillo', LP);
  caja(31, 36, 0, HP, 6.6, 19.3, 'ladrillo', LP);
  caja(11.9, 36, 0, HP, 19.3, 38.6, 'ladrillo', LP);
  cuad([43.7, 0, 6.6], [43.7, HP, 6.6], [36, HP, 38.6], [36, 0, 38.6], 'ladrillo', LP);
  cuad([36, HP, 6.6], [43.7, HP, 6.6], [36, HP, 38.6], [36, HP, 38.6], 'concreto', PIS);
  techo(12.2, 35.7, 19.6, 38.3, HP + 0.06, 'concreto', PIS);
  caja(36.2, 40.6, 3.2, HP + 1.2, 1.1, 1.9, 'ladrillo', 0x7b4d3a);   // celosía de ladrillo saliente
  for (let i = 0; i < 6; i++) pano('frente', 36.7, 40.1, 3.8 + i * 0.85, 4.1 + i * 0.85, 1.02, 'liso', OSC);
  aviso('frente', 36.5, 40.3, HP + 0.2, HP + 0.95, 1.0, 'SALA DE NEGOCIOS', { fondo: 0x7b4d3a, tinta: 0xd8d6cf });
  ventana('frente', 31.6, 36, 3.6, 8.6, 1.9, { vidrio: 0x3f4d56, marco: OSC, nx: 2, ny: 2 });
  ventana('frente', 40.8, 43.5, 3.6, 8.6, 1.9, { vidrio: 0x3f4d56, marco: OSC, nx: 2, ny: 2 });
  pano('frente', 31.6, 36, 0, 2.7, 1.82, 'liso', 0x1f2021);          // entrada de carros
  ventana('frente', 37, 40, 0.6, 2.6, 1.9, { vidrio: 0x46545d, marco: OSC, nx: 2, ny: 1 });
  for (let i = 0; i < 4; i++) ventana('fondo', 13.5 + i * 5.6, 17.5 + i * 5.6, 4.2, 6.4, 38.6, { vidrio: 0x5a6a73, marco: OSC, nx: 3, ny: 1 });
}
