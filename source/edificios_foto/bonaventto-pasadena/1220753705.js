export const medidas = { ancho: 9.0, fondo: 23.7, alto: 6.75 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3da, BLANCO2 = 0xd8d4c9, ZOCALO = 0xb5b0a4;
  const TEJA = 0xb9694a, TEJA2 = 0xa65a3e, VERDE = 0x2f4238, VERDE2 = 0x3d5447;
  const VID = 0x39444a, MARCO = 0x4a4a46, MARCOB = 0xd9d9d4, TECHO = 0x8b8981, OSC = 0x5c5a55;

  // ---------- Main two-storey house, set back behind garden and garage ----------
  const ZF = 7, ZB = 15.95, H = 5.5;
  caja(0.1, 9, 0, H, ZF, ZB, 'liso', BLANCO);
  // flat roof slab with front eave and thin dark edge
  caja(0.1, 9, H, H + 0.22, ZF - 0.45, ZB, 'liso', BLANCO);
  caja(0.1, 9, H + 0.22, H + 0.3, ZF - 0.5, ZB, 'concreto', OSC);
  techo(0.15, 8.95, ZF - 0.4, ZB - 0.05, H + 0.31, 'concreto', TECHO);
  // party wall parapets
  caja(0.1, 0.28, H + 0.3, H + 0.5, ZF, ZB, 'liso', BLANCO2);
  caja(8.82, 9, H + 0.3, H + 0.5, ZF, ZB, 'liso', BLANCO2);
  // shallow string course and pilaster dividing the upper facade
  caja(0.1, 9, 2.8, 2.92, ZF - 0.07, ZF, 'liso', BLANCO2);
  caja(4.45, 4.7, 2.92, H, ZF - 0.14, ZF, 'liso', BLANCO2);

  // upper windows
  ventana('frente', 0.6, 2.0, 3.75, 4.95, ZF, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1});
  ventana('frente', 2.5, 4.2, 3.45, 5.0, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 5.1, 6.3, 3.85, 4.95, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.1, 8.4, 3.85, 4.95, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  const sills = [[0.6, 2.0, 3.75], [2.5, 4.2, 3.45], [5.1, 6.3, 3.85], [7.1, 8.4, 3.85]];
  for (const s of sills) caja(s[0] - 0.08, s[1] + 0.08, s[2] - 0.1, s[2], ZF - 0.12, ZF, 'liso', BLANCO2);

  // ground floor facing the front garden
  ventana('frente', 0.5, 2.9, 0.7, 2.4, ZF, {vidrio: VID, marco: MARCOB, nx: 3, ny: 1});
  caja(0.42, 2.98, 0.6, 0.7, ZF - 0.12, ZF, 'liso', BLANCO2);
  caja(3.3, 4.3, 0, 2.3, ZF - 0.05, ZF, 'liso', 0x5a4030);
  ventana('frente', 3.45, 4.15, 1.5, 2.1, ZF - 0.05, {vidrio: VID, marco: 0x4a3326, grosor: 0.05, saliente: 0.03});

  // ---------- Front garden enclosure (white rough stucco) ----------
  caja(0.1, 4.6, 0, 0.08, 4.35, ZF, 'concreto', 0x8e8b80);
  caja(0.1, 4.6, 0, 1.75, 4.15, 4.35, 'concreto', BLANCO);
  caja(0.1, 4.6, 1.75, 1.83, 4.12, 4.4, 'concreto', BLANCO2);
  caja(0.1, 4.6, 0, 0.2, 4.12, 4.15, 'concreto', ZOCALO);
  caja(0.1, 0.28, 0, 1.95, 4.35, ZF, 'concreto', BLANCO);

  // ---------- Garage on the street line ----------
  const X0 = 4.6, X1 = 9, HG = 2.7;
  caja(X0, X1, 0, HG, 0.5, ZF, 'concreto', BLANCO);
  caja(X0, 5.15, 0, HG, 0.1, 0.5, 'concreto', BLANCO);
  caja(8.55, X1, 0, HG, 0.1, 0.5, 'concreto', BLANCO);
  caja(5.15, 8.55, 2.32, HG, 0.1, 0.5, 'concreto', BLANCO);
  caja(X0, 5.15, 0, 0.18, 0.07, 0.1, 'concreto', ZOCALO);
  caja(8.55, X1, 0, 0.18, 0.07, 0.1, 'concreto', ZOCALO);

  // green metal gate, recessed: pedestrian leaf + wide leaf with vertical ribs
  caja(5.15, 8.55, 0.04, 2.32, 0.38, 0.5, 'metal', VERDE);
  const N = 22, paso = 3.4 / N;
  for (let i = 0; i < N; i++) {
    const a = 5.15 + i * paso;
    caja(a + 0.03, a + paso - 0.03, 0.12, 2.24, 0.345, 0.38, 'metal', VERDE2);
  }
  caja(6.05, 6.12, 0.04, 2.32, 0.31, 0.38, 'metal', 0x202d27);
  caja(5.15, 8.55, 2.25, 2.32, 0.31, 0.38, 'metal', 0x202d27);
  caja(5.15, 8.55, 0.04, 0.11, 0.31, 0.38, 'metal', 0x202d27);
  caja(5.92, 5.98, 1.0, 1.2, 0.29, 0.38, 'metal', 0x9a9a92);
  // house number
  aviso('frente', 5.25, 5.6, 2.42, 2.6, 0.08, '83', {fondo: 0x2b2b28, tinta: 0xf0eee4});

  // clay tile roof over the gate
  const zA = -0.45, zR = 1.5, yA = 2.62, yR = 3.2;
  caja(X0, X1, HG, 2.8, 0.1, 1.5, 'concreto', BLANCO);
  caja(X0, X1, 2.56, 2.64, -0.4, 0.1, 'liso', BLANCO2);
  cuad([X0, yA, zA], [X1, yA, zA], [X1, yR, zR], [X0, yR, zR], 'liso', TEJA2);
  // gable cheeks and rear upstand
  cuad([X0, 2.6, -0.4], [X0, 2.6, zR], [X0, yR, zR], [X0, yA + 0.01, -0.4], 'concreto', BLANCO);
  cuad([X1, 2.6, -0.4], [X1, 2.6, zR], [X1, yR, zR], [X1, yA + 0.01, -0.4], 'concreto', BLANCO);
  caja(X0, X1, HG, yR, zR, zR + 0.18, 'concreto', BLANCO);
  // rows of barrel tiles
  const T = 20, w = (X1 - X0) / T;
  for (let i = 0; i < T; i++) {
    const a = X0 + i * w + 0.02, b = X0 + (i + 1) * w - 0.02;
    const m1 = a + (b - a) * 0.3, m2 = a + (b - a) * 0.7, h = 0.08;
    const c = i % 3 === 1 ? 0xc47a59 : TEJA;
    cuad([a, yA, zA], [m1, yA + h, zA], [m1, yR + h, zR], [a, yR, zR], 'liso', c);
    cuad([m1, yA + h, zA], [m2, yA + h, zA], [m2, yR + h, zR], [m1, yR + h, zR], 'liso', c);
    cuad([m2, yA + h, zA], [b, yA, zA], [b, yR, zR], [m2, yR + h, zR], 'liso', c);
    cuad([a, yA, zA], [m1, yA + h, zA], [m2, yA + h, zA], [b, yA, zA], 'liso', 0x6e3c2a);
  }
  caja(X0, X1, yR, yR + 0.12, zR - 0.08, zR + 0.2, 'liso', TEJA);
  // flat roof behind the tiles
  techo(X0, X1, zR + 0.18, ZF, HG + 0.02, 'concreto', TECHO);
  // side of garage towards the garden
  ventana('izq', 5.0, 6.2, 1.3, 2.1, X0, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1});

  // ---------- Narrow rear wing ----------
  caja(0.1, 2.45, 0, 2.9, ZB, 23.5, 'liso', BLANCO2);
  caja(0.1, 2.48, 2.9, 3.05, ZB, 23.55, 'concreto', OSC);
  techo(0.15, 2.43, ZB, 23.5, 3.06, 'concreto', TECHO);
  ventana('der', 17.0, 18.6, 1.0, 2.3, 2.45, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});
  ventana('der', 20.8, 22.4, 1.0, 2.3, 2.45, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});
  pano('der', 19.3, 20.2, 0.03, 2.15, 2.47, 'metal', 0x77776f);

  // ---------- Back facade ----------
  const zv = ZB;
  ventana('fondo', 3.2, 5.2, 0.1, 2.3, zv, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 6.2, 8.2, 0.9, 2.3, zv, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 0.6, 1.9, 3.8, 4.95, zv, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 3.4, 5.0, 3.7, 4.95, zv, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 6.4, 8.0, 3.7, 4.95, zv, {vidrio: VID, marco: MARCOB, nx: 2, ny: 1, saliente: 0.04});

  // ---------- Roof: water tank and skylight ----------
  const cx = 6.9, cz = 10.2, y0 = H + 0.3;
  caja(cx - 0.6, cx + 0.6, y0, y0 + 0.12, cz - 0.6, cz + 0.6, 'concreto', ZOCALO);
  const K = 10, r = 0.55, rt = 0.48, yb = y0 + 0.12, yt = y0 + 0.82;
  for (let i = 0; i < K; i++) {
    const a = i * 2 * Math.PI / K, b = (i + 1) * 2 * Math.PI / K;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + r * ca, yb, cz + r * sa], [cx + r * cb, yb, cz + r * sb],
         [cx + rt * cb, yt, cz + rt * sb], [cx + rt * ca, yt, cz + rt * sa], 'liso', 0x66645e);
    cuad([cx + rt * ca, yt, cz + rt * sa], [cx + rt * cb, yt, cz + rt * sb],
         [cx + 0.1 * cb, yt + 0.12, cz + 0.1 * sb], [cx + 0.1 * ca, yt + 0.12, cz + 0.1 * sa], 'liso', 0x77746d);
  }
  caja(cx - 0.1, cx + 0.1, yt + 0.05, 6.75, cz - 0.1, cz + 0.1, 'liso', 0x66645e);
  caja(2.4, 4.0, y0, y0 + 0.25, 11, 12.6, 'liso', BLANCO2);
  techo(2.5, 3.9, 11.1, 12.5, y0 + 0.26, 'vidrio', 0x7d8c92);
}
