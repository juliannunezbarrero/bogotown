export const medidas = { ancho: 12.7, fondo: 20, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa9623f, B2 = 0x96543a, G = 0x8d9092, S = 0xb9b4aa, W = 0xc6cacb, D = 0x34373a;
  const V = 0x7f919c, VC = 0xaebbc3, R = 0x77756f;
  const H = 11.1;
  const pisos = [[1.1, 3.0], [3.85, 5.72], [6.55, 8.42], [9.25, 11.0]];

  // ---------- main volumes ----------
  caja(1.5, 11.6, 0, H, 0.45, 6.7, 'ladrillo', B);
  caja(2.8, 11.6, 0, H, 6.7, 8.45, 'ladrillo', B);
  caja(2.8, 9.9, 0, H, 8.45, 12, 'ladrillo', B);
  caja(1.0, 10.3, 0, H, 12, 20, 'ladrillo', B);
  caja(10.3, 10.9, 0, H, 14, 20, 'ladrillo', B);

  // oblique party wall on the right
  cuad([11.6, 0, 0.45], [12.66, 0, 8.45], [12.66, H, 8.45], [11.6, H, 0.45], 'ladrillo', B2);
  cuad([11.6, 0, 8.45], [12.66, 0, 8.45], [12.66, H, 8.45], [11.6, H, 8.45], 'ladrillo', B2);
  cuad([11.6, H, 0.45], [12.13, H, 4.45], [12.66, H, 8.45], [11.6, H, 8.45], 'concreto', R);
  // oblique rear left wall
  cuad([0.05, 0, 12.05], [1, 0, 19.9], [1, H, 19.9], [0.05, H, 12.05], 'ladrillo', B);
  cuad([0.05, 0, 12.05], [1, 0, 12.05], [1, H, 12.05], [0.05, H, 12.05], 'ladrillo', B);
  cuad([0.05, H, 12.05], [0.525, H, 15.975], [1, H, 19.9], [1, H, 12.05], 'concreto', R);

  // ---------- roof surfaces and parapets ----------
  techo(1.7, 11.5, 0.6, 6.7, H + 0.03, 'concreto', R);
  techo(2.9, 11.5, 6.7, 8.35, H + 0.03, 'concreto', R);
  techo(2.9, 9.8, 8.35, 12, H + 0.03, 'concreto', R);
  techo(1.1, 10.2, 12, 19.9, H + 0.03, 'concreto', R);
  caja(7.1, 11.6, H, 11.4, 0.45, 0.65, 'metal', G);
  caja(11.4, 11.6, H, 11.4, 0.65, 8.45, 'ladrillo', B);
  caja(9.9, 11.4, H, 11.4, 8.25, 8.45, 'ladrillo', B);
  caja(9.7, 9.9, H, 11.4, 8.25, 12, 'ladrillo', B);
  caja(1.0, 10.9, H, 11.4, 19.8, 20, 'ladrillo', B);
  caja(10.7, 10.9, H, 11.4, 14, 19.8, 'ladrillo', B);
  caja(1.0, 1.2, H, 11.4, 14.5, 19.8, 'ladrillo', B);

  // rooftop stair core and brick tower tops
  caja(3.0, 6.2, H, 12.6, 5.6, 9.4, 'ladrillo', B);
  caja(2.9, 6.3, 12.6, 12.75, 5.5, 9.5, 'concreto', S);
  ventana('frente', 3.8, 5.4, 11.6, 12.35, 5.6, {vidrio: V, marco: D, nx: 2});
  caja(1.0, 3.6, H, 11.9, 12, 14.5, 'ladrillo', B);
  caja(1.7, 3.6, 11.9, 12.4, 12, 14.5, 'ladrillo', B);
  caja(6.8, 8.8, H, 12.2, 14.5, 17, 'ladrillo', B2);
  // satellite dish
  caja(5.9, 5.96, H, 11.95, 1.2, 1.26, 'metal', G);
  cuad([5.6, 11.75, 1.1], [6.2, 11.75, 1.1], [6.25, 12.2, 1.32], [5.65, 12.2, 1.32], 'metal', 0x9a9c9c);

  // ---------- stepped brick fin at the left front corner ----------
  caja(1.5, 1.85, 0, H, 0.0, 0.45, 'ladrillo', B);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const z0 = i === 0 ? 0.0 : i * 0.7;
    caja(1.5, 1.85, H, 12.55 - i * 0.16, z0, (i + 1) * 0.7, 'ladrillo', i % 2 ? B2 : B);
  }

  // ---------- main facade: wide glazed bay ----------
  const zb = 0.05, x0 = 1.85, x1 = 7.1;
  for (let f = 1; f < 4; f++) {
    const a = pisos[f][0], b = pisos[f][1];
    const base = pisos[f - 1][1] + 0.05;
    caja(x0, x1, base, a - 0.08, zb, 0.45, 'ladrillo', B);
    caja(x0, x1 + 0.05, a - 0.08, a, zb - 0.06, 0.45, 'concreto', S);
    caja(x0, x1, a, b + 0.05, zb + 0.08, 0.45, 'metal', W);
    ventana('frente', x0 + 0.03, x1 - 0.03, a, b, zb + 0.08, {vidrio: f === 2 ? VC : V, marco: W, grosor: 0.07, nx: 5});
    pano('der', 0.17, 0.42, a + 0.07, b - 0.05, x1 + 0.01, 'vidrio', V);
    // slim lintel under the next brick band
    caja(x0, x1 + 0.03, b, b + 0.09, zb - 0.03, 0.45, 'metal', G);
  }
  // grey metal crown over the bay
  caja(x0, x1 + 0.08, 11.05, 11.45, zb - 0.08, 0.7, 'metal', G);
  // ground floor, recessed under the bay
  caja(x0, x1, 2.98, 3.08, zb - 0.03, 0.45, 'concreto', S);
  ventana('frente', 1.95, 7.0, 1.0, 2.95, 0.45, {vidrio: VC, marco: W, nx: 6});
  caja(1.85, 7.1, 0.9, 1.0, 0.36, 0.45, 'concreto', S);

  // ---------- main facade: paired windows with pale panel ----------
  for (let f = 0; f < 4; f++) {
    const a = pisos[f][0] + (f ? 0.12 : 0), b = pisos[f][1] - 0.08;
    const v = f === 0 ? VC : V;
    ventana('frente', 7.75, 9.15, a, b, 0.45, {vidrio: v, marco: W, nx: 2});
    pano('frente', 9.15, 9.55, a, b, 0.43, 'liso', 0xc9c8c2);
    ventana('frente', 9.55, 10.95, a, b, 0.45, {vidrio: v, marco: W, nx: 2});
    caja(7.65, 11.05, a - 0.09, a, 0.33, 0.45, 'concreto', S);
    caja(7.65, 11.05, b, b + 0.08, 0.37, 0.45, 'concreto', S);
  }
  // plinth
  caja(1.85, 11.6, 0, 0.3, 0.38, 0.45, 'ladrillo', B2);

  // ---------- left side: vertical window strip and entrance ----------
  for (let f = 1; f < 4; f++) {
    const a = pisos[f][0], b = pisos[f][1];
    ventana('izq', 4.6, 6.2, a, b, 1.5, {vidrio: V, marco: D, nx: 2, ny: 2, saliente: 0.05});
    pano('izq', 4.6, 6.2, a - 0.45, a, 1.48, 'metal', G);
  }
  caja(1.5, 1.8, H, 11.7, 4.2, 6.7, 'ladrillo', B);
  // entrance door with small canopy
  ventana('izq', 4.7, 6.1, 0.05, 2.35, 1.5, {vidrio: 0x3c464c, marco: D, nx: 2, grosor: 0.09});
  caja(1.42, 1.5, 2.45, 2.6, 4.5, 6.3, 'concreto', S);

  // recessed left court
  for (let f = 0; f < 4; f++) {
    const a = pisos[f][0] + 0.2, b = pisos[f][1] - 0.1;
    ventana('izq', 7.4, 8.7, a, b, 2.8, {vidrio: V, marco: D, nx: 2});
    ventana('izq', 9.7, 11.0, a, b, 2.8, {vidrio: V, marco: D, nx: 2});
    // rear tower, face looking to the street
    ventana('frente', 1.25, 2.55, a, b, 12, {vidrio: V, marco: D, nx: 2});
    caja(1.15, 2.65, a - 0.08, a, 11.93, 12, 'concreto', S);
  }

  // ---------- right side: rear light well ----------
  for (let f = 0; f < 4; f++) {
    const a = pisos[f][0] + 0.2, b = pisos[f][1] - 0.1;
    ventana('der', 9.4, 11.2, a, b, 9.9, {vidrio: V, marco: W, nx: 2});
  }

  // ---------- back facade ----------
  rejilla(1.4, 10.5, 0, 4, 3, 1, (a0, a1) => {
    for (let f = 0; f < 4; f++) {
      const a = pisos[f][0], b = pisos[f][1] - 0.08;
      ventana('fondo', a0, a1, a, b, 20, {vidrio: V, marco: W, nx: 3, saliente: 0});
      pano('fondo', a0, a1, a - 0.1, a, 20, 'concreto', S);
    }
  }, {margenX: 0.45, margenY: 0});
}
