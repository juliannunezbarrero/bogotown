// The trees hide almost the whole building: only a low cream wall shows through them.
// The two storeys, openings, sides, back and roof are inferred, not observed.
export const medidas = { ancho: 10, fondo: 12.8, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3c8a6, ZOCALO = 0x8a7f70, REMATE = 0xb9ae92;
  const MARCO = 0x3b3a36, VIDRIO = 0x4d5b61, MADERA = 0x5a3d29, CUBIERTA = 0x85827b;
  const HR = 5.9, HP = 6.4;

  // Main volumes, following the lot outline
  caja(0, 3.55, 0, HR, 0, 11.6, 'liso', CREMA);
  caja(3.55, 10, 0, HR, 1.0, 11.6, 'liso', CREMA);
  caja(0, 4.0, 0, HR, 11.6, 12.5, 'liso', CREMA);
  caja(7.1, 10, 0, HR, 11.6, 12.6, 'liso', CREMA);

  // Oblique right-hand front, from (3.6, 1.0) to (10, 0.1)
  const L = Math.hypot(6.4, 0.9);
  const dx = 6.4 / L, dz = -0.9 / L;
  const P = (s, y, o) => [3.6 + dx * s + dz * o, y, 1.0 + dz * s - dx * o];
  const Q = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  const bloque = (s0, s1, y0, y1, o0, o1, mat, col) => {
    Q(s0, s1, y0, y1, o1, mat, col);
    Q(s0, s1, y0, y1, o0, mat, col);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
  };
  const ventOb = (s0, s1, y0, y1, nx) => {
    bloque(s0, s1, y0, y1, 0, 0.05, 'metal', MARCO);
    const g = 0.07, w = (s1 - s0 - g) / nx;
    for (let i = 0; i < nx; i++) {
      Q(s0 + g + i * w, s0 + (i + 1) * w, y0 + g, y1 - g, 0.065, 'vidrio', VIDRIO);
    }
    bloque(s0 - 0.08, s1 + 0.08, y0 - 0.1, y0, 0, 0.12, 'concreto', REMATE);
  };

  Q(0, L, 0, HP, 0, 'liso', CREMA);
  cuad([10, 0, 0.1], [10, 0, 1.0], [10, HP, 1.0], [10, HP, 0.1], 'liso', CREMA);
  cuad([3.6, HR, 1.0], [10, HR, 0.1], [10, HR, 1.0], [6.8, HR, 1.0], 'concreto', CUBIERTA);

  // Plinth and floor band
  pano('frente', 0, 3.55, 0, 0.45, -0.02, 'concreto', ZOCALO);
  bloque(0.05, 3.75, 0, 0.45, 0, 0.03, 'concreto', ZOCALO);
  bloque(5.05, 6.4, 0, 0.45, 0, 0.03, 'concreto', ZOCALO);
  caja(0, 3.55, 2.95, 3.1, -0.06, 0, 'concreto', REMATE);
  bloque(0.05, 6.4, 2.95, 3.1, 0, 0.06, 'concreto', REMATE);

  // Left front bay
  ventana('frente', 0.65, 2.9, 0.95, 2.4, 0, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  ventana('frente', 0.65, 2.9, 3.85, 5.2, 0, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  caja(0.57, 2.98, 0.85, 0.95, -0.12, 0, 'concreto', REMATE);
  caja(0.57, 2.98, 3.75, 3.85, -0.12, 0, 'concreto', REMATE);

  // Oblique bays, entrance and canopy
  ventOb(0.7, 3.0, 0.95, 2.4, 3);
  ventOb(0.7, 2.6, 3.85, 5.2, 2);
  ventOb(3.5, 5.6, 3.85, 5.2, 3);
  bloque(3.8, 5.0, 0, 2.35, 0, 0.05, 'liso', MADERA);
  Q(4.72, 4.92, 0.3, 2.2, 0.065, 'vidrio', VIDRIO);
  bloque(3.92, 3.97, 0.9, 1.4, 0.05, 0.1, 'metal', 0xb5b5ae);
  bloque(3.8, 5.0, 0, 0.12, 0, 0.4, 'concreto', ZOCALO);
  bloque(3.6, 5.2, 2.5, 2.64, 0, 0.7, 'concreto', REMATE);
  ventOb(5.4, 6.1, 1.2, 2.4, 1);

  // Rear windows and patio door
  for (const y of [0.95, 3.85]) {
    ventana('fondo', 0.8, 3.0, y, y + 1.35, 12.5, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
    ventana('fondo', 7.7, 9.4, y, y + 1.35, 12.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 4.6, 6.6, 0.05, 2.35, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 4.7, 6.5, 3.85, 5.2, 11.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });

  // Parapet
  const t = 0.15;
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, HR, HP - 0.08, z0, z1, 'liso', CREMA);
    caja(x0, x1, HP - 0.08, HP, z0, z1, 'concreto', REMATE);
  };
  muro(0, 3.55, 0, t);
  muro(3.4, 3.55, t, 1.15);
  bloque(0, 6.4, HR, HP, -t, 0, 'liso', CREMA);
  bloque(0, 6.4, HP - 0.1, HP, 0, 0.05, 'concreto', REMATE);
  muro(0, t, t, 12.5);
  muro(10 - t, 10, 0.25, 12.6);
  muro(t, 4.0, 12.5 - t, 12.5);
  muro(4.0 - t, 4.0, 11.6 - t, 12.5 - t);
  muro(4.0, 7.1, 11.6 - t, 11.6);
  muro(7.1, 7.1 + t, 11.6 - t, 12.6 - t);
  muro(7.1, 10 - t, 12.6 - t, 12.6);

  // Roof finish and service elements
  techo(t, 3.4, t, 11.4, HR + 0.02, 'concreto', CUBIERTA);
  techo(3.4, 10 - t, 1.15, 11.4, HR + 0.02, 'concreto', CUBIERTA);
  caja(6.4, 8.6, HR, 7.2, 8.0, 10.2, 'liso', CREMA);
  caja(6.3, 8.7, 7.2, 7.3, 7.9, 10.3, 'concreto', REMATE);
  ventana('izq', 8.5, 9.6, 6.3, 7.0, 6.4, { vidrio: VIDRIO, marco: MARCO });
  caja(1.8, 3.0, HR, 6.15, 6.0, 7.6, 'metal', MARCO);
  techo(1.88, 2.92, 6.08, 7.52, 6.17, 'vidrio', VIDRIO);
}
