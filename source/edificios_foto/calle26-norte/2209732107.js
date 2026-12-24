export const medidas = { ancho: 14, fondo: 27, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623f, LAD2 = 0x8f5236, VERDE = 0x5f8a4c, VERDEC = 0x739c5c, VERDEO = 0x426338;
  const OLIVA = 0x858a45, OLIVA2 = 0x777d3e, OLIVA3 = 0x92964f, PENT = 0x3f7355;
  const MARCO = 0xc9cbc6, VID = 0x55636b, CORT = 0xb9bdb8, GRIS = 0x8b8a84;
  const F0 = 3.7, H = 2.6, N = 6, TOP = 19.3;

  // ---- main volumes ----
  // brick front bay, with the entrance recess left open on the ground floor
  caja(0, 8.7, 0, F0, 0, 1.3, 'ladrillo', LAD);
  caja(10.7, 14, 0, F0, 0, 1.3, 'ladrillo', LAD);
  caja(0, 14, F0, TOP, 0, 1.3, 'ladrillo', LAD);
  // deep body: olive party wall on the right, brick on the left
  caja(0.2, 13.95, 0, TOP, 1.3, 22, 'concreto', OLIVA);
  caja(0, 0.2, 0, TOP, 1.3, 22, 'ladrillo', LAD2);
  // slightly lower rear part
  caja(0.2, 13.95, 0, 18.5, 22, 26.9, 'concreto', OLIVA);
  caja(0, 0.2, 0, 18.5, 22, 26.9, 'ladrillo', LAD2);

  // ---- roof and parapets ----
  techo(0.2, 13.75, 0.2, 21.8, TOP + 0.02, 'concreto', GRIS);
  techo(0.2, 13.75, 22, 26.7, 18.52, 'concreto', GRIS);
  caja(13.75, 13.95, TOP, 20.1, 1.3, 22, 'concreto', OLIVA);
  caja(0, 0.2, TOP, 20.1, 0, 22, 'ladrillo', LAD2);
  caja(13.75, 14, TOP, 20.2, 0, 1.3, 'ladrillo', LAD);
  caja(0.2, 13.75, TOP, 20.1, 21.8, 22, 'concreto', OLIVA2);
  caja(13.75, 13.95, 18.5, 19.2, 22, 26.9, 'concreto', OLIVA);
  caja(0, 0.2, 18.5, 19.2, 22, 26.9, 'ladrillo', LAD2);
  caja(0.2, 13.75, 18.5, 19.2, 26.7, 26.9, 'concreto', OLIVA2);
  caja(13.7, 14, 20.1, 20.17, 1.3, 22, 'concreto', 0x5d6338);
  caja(13.7, 14, 19.2, 19.27, 22, 26.9, 'concreto', 0x5d6338);

  // projecting green crown on the facade
  caja(0.4, 13.6, 19.0, 20.25, -0.55, 0.25, 'concreto', VERDE);
  caja(0.35, 13.65, 20.25, 20.33, -0.6, 0.3, 'concreto', VERDEC);
  for (const x of [2.8, 5.6, 8.4, 11.2]) {
    pano('frente', x - 0.09, x + 0.09, 19.5, 19.68, -0.57, 'liso', 0xe4e6dc);
  }

  // green stair / machine room on the roof
  caja(7, 12.6, TOP, 21.85, 7, 14, 'concreto', PENT);
  caja(6.9, 12.7, 21.85, 22, 6.9, 14.1, 'concreto', 0x355f47);
  ventana('frente', 8, 9.4, 20.5, 21.4, 7, {vidrio: VID, marco: 0x355f47, nx: 2});
  pano('izq', 9, 9.9, TOP + 0.02, 21.3, 6.98, 'metal', 0x56605a);
  caja(2, 4.2, TOP, 20.5, 14, 16.2, 'concreto', 0x7c7b74);

  // ---- facade: six floors, five windows, staggered planters ----
  const cols = [[0.75, 2.25], [3.25, 5.15], [6.15, 7.85], [8.8, 10.65], [11.55, 13.45]];
  const A = [[0.5, 5.3], [5.9, 8.1], [8.7, 13.5]];
  const B = [[0.5, 2.5], [3.2, 10.8], [11.5, 13.5]];
  for (let k = 0; k < N; k++) {
    const f = F0 + H * k;
    const grupos = k % 2 === 0 ? A : B;
    for (const [a, b] of grupos) {
      caja(a, b, f + 0.02, f + 0.8, -0.6, 0, 'concreto', VERDE);
      caja(a - 0.04, b + 0.04, f + 0.8, f + 0.88, -0.65, 0, 'concreto', VERDEC);
      caja(a + 0.1, b - 0.1, f - 0.1, f + 0.02, -0.42, 0, 'concreto', VERDEO);
    }
    cols.forEach(([a, b], i) => {
      const y0 = f + 0.88, y1 = f + 2.42;
      const claro = (k * 3 + i * 2) % 5 < 2;
      ventana('frente', a, b, y0, y1, 0, {vidrio: claro ? CORT : VID, marco: MARCO, nx: 2, grosor: 0.06});
      pano('frente', a + 0.06, b - 0.06, y1 - 0.42, y1 - 0.37, -0.05, 'metal', MARCO);
      caja(a - 0.05, b + 0.05, y1, y1 + 0.1, -0.08, 0, 'concreto', 0x7d4a32);
    });
  }

  // ---- ground floor, raised above the street ----
  pano('frente', 0.05, 8.45, 0, 0.75, -0.02, 'concreto', 0x74493a);
  ventana('frente', 0.75, 2.25, 1.5, 3.1, 0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 3.25, 5.15, 1.5, 3.1, 0, {vidrio: CORT, marco: MARCO, nx: 2});
  ventana('frente', 6.15, 7.85, 1.5, 3.1, 0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 11.55, 13.45, 1.3, 3.2, 0, {vidrio: CORT, marco: 0xe2e3de, nx: 3, ny: 2});
  for (const [a, b] of [cols[0], cols[1], cols[2], cols[4]]) {
    caja(a - 0.08, b + 0.08, a > 11 ? 1.2 : 1.4, a > 11 ? 1.3 : 1.5, -0.12, 0, 'concreto', VERDE);
  }
  // recessed entrance and brick-sided stair
  caja(8.7, 10.7, 0, 1.0, 0, 1.3, 'concreto', 0x9a8f84);
  for (let i = 0; i < 5; i++) {
    caja(8.7, 10.7, 0, 0.2 * (i + 1), -1.4 + 0.28 * i, -1.4 + 0.28 * (i + 1), 'concreto', i % 2 ? 0xa2978b : 0x94897e);
  }
  ventana('frente', 8.85, 10.55, 1.0, 3.3, 1.3, {vidrio: 0x46525a, marco: 0xdcdedb, nx: 2, ny: 2});
  for (const x of [8.5, 10.7]) {
    caja(x, x + 0.2, 0, 0.95, -1.4, -0.7, 'ladrillo', LAD);
    caja(x, x + 0.2, 0, 1.6, -0.7, 0, 'ladrillo', LAD);
  }
  // low front walls with white railing
  caja(0.2, 8.5, 0, 0.5, -1.3, -1.12, 'ladrillo', LAD2);
  baranda('frente', 0.2, 8.5, 0.5, -1.2, {alto: 0.75, color: 0xe6e7e3, cada: 0.25});
  caja(0.2, 0.4, 0, 0.5, -1.12, 0, 'ladrillo', LAD2);
  caja(10.9, 13.8, 0, 0.6, -1.3, -1.12, 'ladrillo', LAD);
  caja(13.6, 13.8, 0, 0.6, -1.12, 0, 'ladrillo', LAD);

  // ---- blank right party wall: weathering and faint slab lines ----
  for (let k = 0; k < 7; k++) {
    pano('der', 1.3, 26.9, F0 + H * k - 0.05 - (k === 6 ? 0.9 : 0), F0 + H * k - (k === 6 ? 0.9 : 0), 13.965, 'concreto', OLIVA2);
  }
  for (let i = 0; i < 17; i++) {
    const z = 2.2 + i * 1.42, w = 0.12 + ((i * 7) % 5) * 0.07;
    const l = 1.6 + ((i * 5) % 7) * 0.8;
    const t = z + w > 22 ? 18.4 : 19.9;
    pano('der', z, z + w, t - l, t, 13.98, 'concreto', i % 3 ? OLIVA2 : OLIVA3);
  }
  pano('der', 1.3, 26.9, 0, 0.6, 13.985, 'concreto', 0x666a3c);
  for (const z of [12.2, 13.6]) {
    for (let j = 0; j < 2; j++) {
      pano('der', z, z + 0.18, 15.2 + j * 0.5, 15.45 + j * 0.5, 13.99, 'liso', 0x35371f);
    }
  }

  // ---- back facade (inferred) ----
  for (let k = 0; k < 7; k++) {
    const y = k === 0 ? 1.2 : F0 + H * (k - 1) + 0.9;
    for (let i = 0; i < 4; i++) {
      const a = 1.3 + i * 3.2;
      ventana('fondo', a, a + 1.8, y, y + 1.3, 26.9, {vidrio: (i + k) % 3 ? VID : CORT, marco: MARCO, nx: 2});
    }
  }
}
