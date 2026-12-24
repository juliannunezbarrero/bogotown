export const medidas = { ancho: 9.5, fondo: 11.1, alto: 14 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26272b, NEGRO2 = 0x1d1e21, GRIS = 0x74787b, MARCO = 0x34373b;
  const VID = 0x6f7d84, VIDCLARO = 0x8c9a9e, VERDE = 0x7d9490, CONC = 0x85868a;
  const F = 1.1; // recessed facade plane

  // ---------- main volumes ----------
  caja(0, 9.46, 0, 13.6, F, 10.95, 'liso', NEGRO);
  // exposed grey party wall on the right
  caja(9.46, 9.5, 0, 13.6, 0.3, 10.95, 'concreto', CONC);

  // upper left projecting box
  caja(0, 3.2, 8.4, 13.6, 0, F, 'liso', NEGRO);
  // thin fin beside the double-height glazing
  caja(0, 0.16, 0, 8.4, 0.65, F, 'liso', NEGRO);

  // right volume, with a recessed panel on the second floor
  caja(4.6, 9.46, 3.1, 13.6, 0.3, F, 'liso', NEGRO);
  caja(4.6, 9.46, 3.1, 3.5, 0, 0.3, 'liso', NEGRO);
  caja(4.6, 4.85, 3.5, 6.05, 0, 0.3, 'liso', NEGRO);
  caja(8.9, 9.46, 3.5, 6.05, 0, 0.3, 'liso', NEGRO);
  caja(4.6, 9.46, 6.05, 13.6, 0, 0.3, 'liso', NEGRO);

  // ---------- roof ----------
  caja(0, 9.5, 13.6, 13.82, -0.06, 11.1, 'liso', GRIS);
  techo(0.15, 9.35, 0.15, 10.95, 13.84, 'concreto', 0x6b6c6d);
  caja(0, 9.5, 13.82, 14, -0.06, 0.12, 'metal', 0x7f8487);
  caja(0, 9.5, 13.82, 14, 10.95, 11.1, 'liso', GRIS);
  caja(0, 0.15, 13.82, 14, 0.12, 10.95, 'liso', GRIS);
  caja(9.35, 9.5, 13.82, 14, 0.12, 10.95, 'liso', GRIS);

  // ---------- left bay: double-height glazing ----------
  ventana('frente', 0.2, 2.1, 3.7, 5.9, F, {vidrio: VERDE, marco: MARCO, grosor: 0.07});
  ventana('frente', 2.1, 3.15, 3.7, 5.9, F, {vidrio: VERDE, marco: MARCO, grosor: 0.07});
  ventana('frente', 0.2, 3.15, 5.9, 8.36, F, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 3, ny: 1});

  // window in the box: one wide and one narrow pane
  ventana('frente', 0.4, 1.55, 9.2, 11.4, 0, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.06, saliente: 0.04});
  ventana('frente', 1.55, 2.15, 9.2, 11.4, 0, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.06, saliente: 0.04});

  // top floor, left, glass turning the corner
  ventana('frente', 0.12, 3.18, 12.15, 13.32, 0, {vidrio: VIDCLARO, marco: 0x4b4f53, grosor: 0.06, saliente: 0.04, nx: 3, ny: 1});
  ventana('der', 0.05, 1.05, 12.15, 13.32, 3.2, {vidrio: VID, marco: 0x4b4f53, grosor: 0.06, saliente: 0.04});
  caja(0.05, 3.2, 13.36, 13.6, -0.04, 0, 'metal', 0x8b9194);
  caja(0.05, 3.2, 13.46, 13.49, -0.055, -0.04, 'metal', 0x5c6164);

  // ---------- central recess ----------
  caja(3.2, 4.6, 11.28, 11.36, 1.04, F, 'liso', 0x131416);
  ventana('frente', 4.2, 4.42, 3.7, 5.8, F, {vidrio: 0x30363a, marco: NEGRO2, grosor: 0.04, saliente: 0.04});
  ventana('frente', 4.2, 4.42, 6.5, 8.2, F, {vidrio: 0x30363a, marco: NEGRO2, grosor: 0.04, saliente: 0.04});

  // ---------- right bay ----------
  // second floor: offset window in the sunken panel
  pano('frente', 4.85, 8.9, 3.5, 6.05, 0.29, 'liso', NEGRO2);
  ventana('frente', 6.2, 7.95, 3.52, 6.03, 0.29, {vidrio: VID, marco: 0x55595c, grosor: 0.06});

  // fourth floor: wide window in a projecting surround
  caja(4.62, 9.1, 8.75, 8.92, -0.14, 0, 'liso', NEGRO);
  caja(4.62, 9.1, 11.23, 11.4, -0.14, 0, 'liso', NEGRO);
  caja(4.62, 4.74, 8.92, 11.23, -0.14, 0, 'liso', NEGRO);
  caja(8.92, 9.1, 8.92, 11.23, -0.14, 0, 'liso', NEGRO);
  ventana('frente', 4.74, 8.92, 8.92, 11.23, 0, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.07, nx: 4, ny: 1});

  // solid band under the top windows
  caja(4.6, 9.2, 11.4, 12.1, -0.08, 0, 'liso', NEGRO);

  // fifth floor
  ventana('frente', 4.65, 9.2, 12.12, 13.32, 0, {vidrio: VIDCLARO, marco: 0x4b4f53, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
  ventana('izq', 0.05, 1.05, 12.12, 13.32, 4.6, {vidrio: VID, marco: 0x4b4f53, grosor: 0.06, saliente: 0.04});
  caja(4.6, 9.3, 13.36, 13.6, -0.04, 0, 'metal', 0x8b9194);
  caja(4.6, 9.3, 13.46, 13.49, -0.055, -0.04, 'metal', 0x5c6164);

  // small security cameras
  caja(9.2, 9.3, 5.9, 6.0, -0.2, 0, 'liso', 0xe4e4e2);
  caja(0.02, 0.12, 5.75, 5.85, 0.47, 0.65, 'liso', 0xe4e4e2);

  // ---------- ground floor, left: gallery and cafe ----------
  aviso('frente', 0.2, 1.9, 3.12, 3.6, 1.07, 'CASA ZIRIO', {fondo: 0x1d1e21, tinta: 0xc9c7c0});
  aviso('frente', 0.55, 1.55, 2.9, 3.1, 1.07, 'GALERIA', {fondo: 0x1d1e21, tinta: 0xa9a7a0});
  ventana('frente', 0.3, 0.95, 0.12, 2.7, F, {vidrio: 0x59605f, marco: NEGRO2, grosor: 0.06});
  ventana('frente', 0.95, 2.3, 0.03, 2.7, F, {vidrio: 0x857d70, marco: 0x5b4b3c, grosor: 0.08, nx: 2, ny: 1});
  caja(1.56, 1.6, 0.9, 1.5, 0.98, 1.06, 'metal', 0xb5b5b0);
  aviso('frente', 2.45, 2.95, 1.65, 2.15, 1.07, 'CAFE', {fondo: 0x121315, tinta: 0xf0f0ec});
  aviso('frente', 3.05, 3.65, 1.35, 2.35, 1.07, 'MENU', {fondo: 0xd5d5d0, tinta: 0x3a3a3a});
  ventana('frente', 3.8, 4.5, 0.03, 2.5, F, {vidrio: 0x3b3f40, marco: NEGRO2, grosor: 0.07});
  caja(2.45, 3.7, 0.7, 0.76, 0.8, F, 'liso', 0x8a6038); // wooden counter

  // striped awning
  const n = 17, ax0 = 1.95, ax1 = 4.55, w = (ax1 - ax0) / n;
  for (let i = 0; i < n; i++) {
    const a = ax0 + i * w, b = a + w, c = i % 2 ? 0x222326 : 0xe9e9e5;
    cuad([a, 2.8, -0.3], [b, 2.8, -0.3], [b, 3.55, F], [a, 3.55, F], 'liso', c);
    cuad([a, 2.55, -0.3], [b, 2.55, -0.3], [b, 2.8, -0.3], [a, 2.8, -0.3], 'liso', c);
  }
  cuad([ax0, 2.8, -0.3], [ax0, 2.8, F], [ax0, 3.55, F], [ax0, 2.8, -0.3], 'liso', 0x222326);

  // ---------- ground floor, right: white wall and round pink shopfront ----------
  const G = 0.5;
  caja(4.6, 9.46, 0, 3.1, G, F, 'liso', NEGRO2);
  caja(4.65, 6.05, 0.05, 3.05, G - 0.04, G, 'liso', 0xdcd9d2);
  caja(6.05, 8.95, 0.05, 3.05, G - 0.03, G, 'liso', 0xd8b3a9);
  const cx = 7.45, cy = 1.55, N = 32;
  const anillo = (r0, r1, z, mat, col) => {
    for (let i = 0; i < N; i++) {
      const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(t0), cy + r0 * Math.sin(t0), z],
           [cx + r1 * Math.cos(t0), cy + r1 * Math.sin(t0), z],
           [cx + r1 * Math.cos(t1), cy + r1 * Math.sin(t1), z],
           [cx + r0 * Math.cos(t1), cy + r0 * Math.sin(t1), z], mat, col);
    }
  };
  anillo(1.3, 1.46, G - 0.045, 'liso', 0xd0708f);
  anillo(1.15, 1.3, G - 0.05, 'liso', 0xb83470);
  anillo(1.04, 1.15, G - 0.055, 'liso', 0xe08aa6);
  // glass disc in horizontal slices
  const R = 1.05, S = 16;
  for (let i = 0; i < S; i++) {
    const t0 = -Math.PI / 2 + i * Math.PI / S, t1 = t0 + Math.PI / S;
    const h0 = Math.max(0.01, R * Math.cos(t0)), h1 = Math.max(0.01, R * Math.cos(t1));
    const y0 = cy + R * Math.sin(t0), y1 = cy + R * Math.sin(t1);
    cuad([cx - h0, y0, G - 0.05], [cx + h0, y0, G - 0.05],
         [cx + h1, y1, G - 0.05], [cx - h1, y1, G - 0.05], 'vidrio', 0x59646a);
  }
  // small plaque on the right pier
  caja(9.08, 9.34, 1.6, 1.85, G - 0.03, G, 'metal', 0xb9bbb9);

  // ---------- back facade (inferred) ----------
  for (let k = 1; k < 5; k++) {
    const y = k * 2.75 + 0.75;
    rejilla(0.7, 8.8, y, y + 1.5, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 10.95, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
  }
  ventana('fondo', 1, 4.2, 0.9, 2.4, 10.95, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(6.2, 7.2, 0, 2.2, 10.95, 11.0, 'metal', 0x4a4d50);
}
