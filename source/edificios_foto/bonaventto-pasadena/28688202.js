export const medidas = { ancho: 12.3, fondo: 20.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0x9c9581, BEIGE2 = 0x938c78, GRIS = 0xaaa69c, REMATE = 0x3b3835;
  const NEGRO = 0x1b1b1d, MARCO = 0x25211f, PIEDRA = 0x77756f, ROJO = 0xa3282a;
  const VID = 0x8b979c, VOSC = 0x2a3135, PISO = 0x7d766c;

  // ---------- main masses (roof slab at 6.1, parapets above) ----------
  caja(0.1, 12.25, 0, 6.1, 2.2, 10, 'concreto', BEIGE);
  caja(0.2, 6.1, 0, 6.1, 10, 20.4, 'concreto', BEIGE2);
  caja(6.1, 8.2, 0, 6.1, 10, 12.5, 'concreto', BEIGE2);
  caja(8.2, 12.2, 0, 6.1, 10, 20.4, 'concreto', BEIGE2);
  techo(0.3, 12.05, 2.2, 10, 6.12, 'concreto', PISO);
  techo(0.4, 5.9, 10, 20.2, 6.12, 'concreto', PISO);
  techo(8.4, 12.0, 10, 20.2, 6.12, 'concreto', PISO);

  // perimeter parapets with dark coping
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, 6.1, 6.4, z0, z1, 'concreto', BEIGE);
    caja(x0, x1, 6.4, 6.46, z0, z1, 'liso', REMATE);
  };
  pretil(0.1, 0.28, 2.0, 10);
  pretil(0.2, 0.38, 10, 20.4);
  pretil(12.07, 12.25, 2.0, 10);
  pretil(12.02, 12.2, 10, 20.4);
  pretil(0.38, 6.1, 20.22, 20.4);
  pretil(8.2, 12.02, 20.22, 20.4);
  pretil(5.92, 6.1, 12.5, 20.22);
  pretil(8.2, 8.38, 12.5, 20.22);
  pretil(5.92, 8.38, 12.32, 12.5);

  // ---------- left wing, over the garage ----------
  caja(0.1, 3.0, 2.4, 6.4, 1.0, 2.2, 'concreto', BEIGE);
  caja(0.1, 3.0, 6.4, 6.46, 0.96, 2.2, 'liso', REMATE);
  caja(0.1, 3.0, 5.7, 5.77, 0.93, 1.0, 'liso', REMATE);
  caja(0.1, 3.0, 4.5, 4.57, 0.9, 1.0, 'liso', REMATE);
  ventana('frente', 0.5, 1.12, 4.6, 5.67, 1.0, {vidrio: VID, marco: MARCO, grosor: 0.08});
  ventana('frente', 1.12, 2.8, 4.6, 5.67, 1.0, {vidrio: 0xa9b0ae, marco: MARCO, grosor: 0.08});
  ventana('frente', 2.8, 3.0, 4.6, 5.67, 1.0, {vidrio: VID, marco: MARCO, grosor: 0.05});

  // ---------- tall projecting blank volume ----------
  caja(3.0, 5.85, 2.4, 6.65, 0.45, 3.2, 'concreto', GRIS);
  caja(3.0, 5.85, 6.65, 6.72, 0.41, 3.2, 'liso', REMATE);
  aviso('frente', 3.93, 4.67, 3.27, 3.49, 0.43, 'CALLE 106', {fondo: 0x99958b, tinta: 0x1c1c1c});
  aviso('frente', 4.03, 4.57, 3.02, 3.24, 0.43, '48-15', {fondo: 0x99958b, tinta: 0x1c1c1c});

  // ---------- recessed garage ----------
  caja(0.1, 0.42, 0, 2.4, 1.0, 2.2, 'concreto', BEIGE);
  caja(5.6, 5.85, 0, 2.4, 0.45, 2.2, 'concreto', GRIS);
  caja(0.42, 5.6, 0, 2.4, 2.1, 2.2, 'metal', NEGRO);
  for (let i = 0; i <= 26; i++) {
    const x = 0.44 + i * 0.196;
    caja(x, x + 0.045, 0.05, 2.3, 2.05, 2.1, 'metal', 0x2b2b2e);
  }
  for (const y of [0.08, 1.15, 2.22]) caja(0.42, 5.6, y, y + 0.07, 2.03, 2.1, 'metal', 0x242427);
  caja(0.95, 1.15, 2.42, 2.54, 0.97, 1.0, 'liso', 0xc9c23a);

  // ---------- right side, upper floor ----------
  caja(5.85, 9.2, 3.3, 6.1, 1.35, 2.2, 'concreto', BEIGE);
  // fascia above the window
  caja(5.85, 9.3, 5.75, 6.4, 1.15, 2.2, 'concreto', BEIGE);
  caja(5.85, 9.3, 6.4, 6.46, 1.11, 2.2, 'liso', REMATE);
  // projecting parapet band below the window
  caja(5.85, 9.55, 3.3, 4.58, 0.97, 1.4, 'concreto', BEIGE);
  caja(5.85, 9.55, 4.58, 4.64, 0.94, 1.4, 'liso', REMATE);
  // solid right block
  caja(9.2, 12.25, 3.3, 6.4, 1.33, 2.2, 'concreto', BEIGE);
  caja(9.3, 12.25, 6.4, 6.46, 1.3, 2.2, 'liso', REMATE);
  pano('frente', 9.55, 12.25, 4.58, 4.62, 1.325, 'liso', 0x6f6959);
  // ribbon window
  ventana('frente', 5.9, 6.6, 4.65, 5.74, 1.35, {vidrio: 0x59646a, marco: MARCO, grosor: 0.07});
  ventana('frente', 6.6, 8.4, 4.65, 5.74, 1.35, {vidrio: 0x85725a, marco: MARCO, grosor: 0.09});
  ventana('frente', 8.4, 9.18, 4.65, 5.74, 1.35, {vidrio: 0xaab0ae, marco: MARCO, grosor: 0.08});
  // open casement sash
  cuad([5.92, 4.68, 1.33], [6.3, 4.68, 1.0], [6.3, 5.7, 1.0], [5.92, 5.7, 1.33], 'vidrio', 0x9aa5a8);
  caja(6.28, 6.33, 4.64, 5.72, 0.98, 1.03, 'metal', MARCO);

  // ---------- right side, raised ground floor ----------
  caja(5.85, 12.25, 0, 0.95, 1.34, 2.2, 'concreto', PIEDRA);
  caja(5.85, 12.25, 0.95, 1.0, 1.32, 2.2, 'concreto', 0x8a877f);
  caja(9.2, 9.66, 0.95, 3.3, 1.36, 2.2, 'concreto', BEIGE);
  caja(12.0, 12.25, 0.95, 3.3, 1.36, 2.2, 'concreto', BEIGE);
  // red door
  caja(5.88, 6.98, 1.0, 3.25, 2.08, 2.2, 'liso', 0x5c1a1b);
  caja(5.94, 6.92, 1.0, 3.18, 2.04, 2.1, 'liso', ROJO);
  caja(6.76, 6.81, 1.6, 2.2, 1.97, 2.05, 'metal', 0xb9b9b9);
  // glazing beside the door
  caja(6.98, 7.12, 1.0, 3.3, 2.05, 2.2, 'metal', NEGRO);
  ventana('frente', 7.12, 9.2, 1.0, 2.85, 2.18, {vidrio: VOSC, marco: NEGRO, grosor: 0.09, nx: 3, ny: 3});
  ventana('frente', 7.12, 9.2, 2.85, 3.28, 2.18, {vidrio: 0x4a5355, marco: NEGRO, grosor: 0.07, nx: 3});
  // right glazing
  ventana('frente', 9.66, 12.0, 1.0, 2.85, 2.18, {vidrio: VOSC, marco: NEGRO, grosor: 0.09, nx: 4, ny: 2});
  ventana('frente', 9.66, 12.0, 2.85, 3.28, 2.18, {vidrio: 0x3b4446, marco: NEGRO, grosor: 0.07, nx: 4});
  // small canopy over the entrance
  caja(6.3, 8.4, 3.2, 3.3, 1.0, 1.7, 'liso', 0xb0a583);
  // planters on the plinth
  for (const x of [10.2, 11.3]) caja(x, x + 0.42, 1.0, 1.25, 1.5, 1.85, 'ladrillo', 0x8a4a33);

  // ---------- spotlights and camera ----------
  const foco = (x, y, z) => {
    caja(x - 0.03, x + 0.03, y, y + 0.12, z - 0.12, z, 'metal', 0x2a2826);
    caja(x - 0.08, x + 0.08, y - 0.1, y + 0.03, z - 0.2, z - 0.06, 'metal', 0x2a2826);
  };
  foco(0.8, 6.0, 1.0);
  foco(2.75, 6.0, 1.0);
  foco(6.35, 6.05, 1.15);
  foco(8.7, 6.05, 1.15);
  caja(11.95, 12.2, 3.6, 3.75, 1.31, 1.33, 'metal', 0x55524c);
  caja(11.9, 12.05, 3.36, 3.5, 1.3, 1.33, 'metal', 0xc8c8c4);

  // ---------- roof: tank block ----------
  caja(8.5, 11.4, 6.1, 7.95, 4.0, 7.0, 'concreto', BEIGE);
  caja(8.46, 11.44, 7.95, 8.03, 3.96, 7.04, 'liso', 0x6a6455);
  caja(9.3, 10.1, 6.12, 7.85, 7.0, 7.04, 'metal', 0x4b4945);
  // tapered black water tanks, wider at the top
  const tanque = (cx, cz) => {
    const n = 12, y0 = 8.03, y1 = 8.92, y2 = 9.03;
    const pt = (i, r, y) => {
      const a = i * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      cuad(pt(i, 0.42, y0), pt(i + 1, 0.42, y0), pt(i + 1, 0.55, y1), pt(i, 0.55, y1), 'liso', 0x1f2022);
      cuad(pt(i, 0.6, y1), pt(i + 1, 0.6, y1), pt(i + 1, 0.58, y2), pt(i, 0.58, y2), 'liso', 0x2c2d30);
      cuad(pt(i, 0.55, y1), pt(i + 1, 0.55, y1), pt(i + 1, 0.6, y1), pt(i, 0.6, y1), 'liso', 0x1f2022);
      cuad(pt(i, 0.58, y2), pt(i + 1, 0.58, y2), [cx, 9.1, cz], [cx, 9.1, cz], 'liso', 0x2c2d30);
    }
  };
  tanque(9.95, 4.75);
  tanque(10.8, 5.75);
  // water pipe
  caja(8.7, 8.74, 8.03, 8.45, 4.3, 4.34, 'metal', 0x77756f);
  caja(8.7, 9.6, 8.42, 8.46, 4.3, 4.34, 'metal', 0x77756f);
  caja(9.56, 9.6, 8.03, 8.46, 4.3, 4.34, 'metal', 0x77756f);

  // skylight on the left roof
  caja(2.0, 4.0, 6.1, 6.35, 6.5, 8.5, 'concreto', BEIGE2);
  techo(2.1, 3.9, 6.6, 8.4, 6.37, 'vidrio', 0x7d8b90);

  // ---------- inferred back and rear courtyard ----------
  for (const [a, b] of [[0.7, 5.6], [8.6, 11.8]]) {
    const n = b - a > 4 ? 2 : 1;
    rejilla(a, b, 3.7, 5.6, n, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0 + 0.4, y1, 20.4, {vidrio: VID, marco: MARCO, nx: 3});
      caja(x0, x1, y0 + 0.32, y0 + 0.4, 20.34, 20.4, 'concreto', REMATE);
    }, {margenX: 0.3, margenY: 0});
    ventana('fondo', a + 0.3, b - 0.3, 0.1, 2.5, 20.4, {vidrio: VOSC, marco: MARCO, nx: 4});
  }
  for (const y of [1.0, 4.1]) {
    for (const z of [13.6, 16.8]) {
      ventana('der', z, z + 1.9, y, y + 1.4, 6.1, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('izq', z, z + 1.9, y, y + 1.4, 8.2, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  ventana('fondo', 6.4, 7.9, 0.1, 2.4, 12.5, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 6.4, 7.9, 4.1, 5.5, 12.5, {vidrio: VID, marco: MARCO, nx: 2});
}
