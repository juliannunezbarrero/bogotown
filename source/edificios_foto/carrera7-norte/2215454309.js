export const medidas = { ancho: 7.3, fondo: 21.6, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.3, X0 = 0.03, X1 = 7.27;
  const BEIGE = 0xb3a58a, BEIGE2 = 0xc0b498, SUCIO = 0x8f846e, BLANCO = 0xdcdcda;
  const GRIS = 0x8b9095, GRIS2 = 0x747a80, OSCURO = 0x24262a, LADR = 0xb0704e;
  const VERDE = 0x4f7f62, MARCO = 0xd6d6d2, VID = 0x59636a;
  const T = 6.0;   // front plane of the set-back tower
  const V = 5.65;  // front plane of the projecting top floor
  const B = 19.6;  // back plane

  // ---------- Front single-storey shop ----------
  caja(X0, X1, 0, 3.0, 0.5, T, 'liso', BLANCO);
  caja(X0, 4.6, 0, 3.0, 0, 0.5, 'liso', BLANCO);
  caja(6.2, X1, 0, 3.0, 0, 0.5, 'liso', BLANCO);
  caja(4.6, 6.2, 2.3, 3.0, 0, 0.5, 'liso', BLANCO);
  // sloped roof, rising towards the tower
  inclinado(X0, X1, 3.08, 0, 3.5, T, 'metal', 0x8a8f8c);
  for (const x of [X0, X1]) {
    cuad([x, 3.0, 0], [x, 3.0, T], [x, 3.5, T], [x, 3.08, 0], 'liso', BLANCO);
  }
  cuad([0.01, 2.98, 0], [0.01, 3.38, T], [0.01, 3.52, T], [0.01, 3.1, 0], 'liso', VERDE);
  cuad([7.29, 2.98, 0], [7.29, 3.38, T], [7.29, 3.52, T], [7.29, 3.1, 0], 'liso', VERDE);
  caja(X0, X1, 2.98, 3.1, -0.05, 0.02, 'metal', VERDE);
  // grey plinth
  caja(X0, 2.45, 0, 0.18, -0.03, 0.01, 'concreto', 0xa3a29d);

  // barred window
  ventana('frente', 1.1, 1.95, 1.05, 2.4, 0, {vidrio: 0x3c444a, marco: 0xe4e4e2, nx: 3, ny: 3, grosor: 0.05});
  for (let i = 0; i < 2; i++) {
    caja(1.27 + i * 0.29, 1.49 + i * 0.29, 1.68, 1.73, -0.08, 0, 'metal', 0xe4e4e2);
  }
  // downpipe and meter box
  caja(2.2, 2.27, 0, 2.5, -0.07, 0.01, 'metal', 0x737b7d);
  caja(2.05, 2.38, 1.75, 2.1, -0.12, 0.01, 'metal', 0x456f66);

  // ornate metal door leaf
  function hoja(a, b, p) {
    pano('frente', a, b, 0.05, 2.28, p - 0.015, 'metal', GRIS);
    caja(a, a + 0.05, 0.05, 2.28, p - 0.05, p, 'metal', GRIS2);
    caja(b - 0.05, b, 0.05, 2.28, p - 0.05, p, 'metal', GRIS2);
    const m = (a + b) / 2, r = Math.min(0.2, (b - a) * 0.3), cy = 1.78, ry = 0.36;
    // oval light: white surround and glass
    for (const [k, mat, col, d] of [[1, 'liso', 0xe2e4e4, 0.025], [0.78, 'vidrio', 0x353d43, 0.035]]) {
      const w = r * k, h = ry * k, z = p - d;
      cuad([m - w * 0.5, cy + h, z], [m + w * 0.5, cy + h, z], [m + w, cy + h * 0.5, z], [m - w, cy + h * 0.5, z], mat, col);
      pano('frente', m - w, m + w, cy - h * 0.5, cy + h * 0.5, z, mat, col);
      cuad([m - w, cy - h * 0.5, z], [m + w, cy - h * 0.5, z], [m + w * 0.5, cy - h, z], [m - w * 0.5, cy - h, z], mat, col);
    }
    caja(m - 0.015, m + 0.015, cy - ry * 0.8, cy + ry * 0.8, p - 0.05, p, 'metal', 0xe2e4e4);
    // raised lower panels
    rejilla(a + 0.09, b - 0.09, 0.15, 1.3, 2, 3, (u0, u1, v0, v1) => {
      caja(u0, u1, v0, v1, p - 0.045, p, 'metal', 0x9aa0a5);
    }, {margenX: 0.03, margenY: 0.04});
  }
  hoja(2.5, 3.15, 0);
  hoja(3.17, 3.82, 0);
  hoja(3.84, 4.5, 0);
  pano('frente', 4.6, 6.2, 0, 2.3, 0.49, 'liso', OSCURO);
  hoja(4.68, 5.39, 0.48);
  hoja(5.41, 6.12, 0.48);
  hoja(6.3, 7.1, 0);
  caja(2.45, 7.15, 2.28, 2.36, -0.06, 0.01, 'metal', GRIS2);
  // entrance step
  caja(2.45, 7.15, 0, 0.05, -0.35, 0.02, 'concreto', 0x8d8b85);

  // sign
  caja(1.0, 6.75, 2.42, 3.5, -0.16, 0.03, 'metal', 0x27324a);
  aviso('frente', 1.03, 6.72, 2.45, 3.47, -0.17, 'EL PARCHE DE JUAN', {fondo: 0x2c58a0, tinta: 0xf1f4f8});
  // beer mug artwork at both ends of the sign
  for (const x of [1.1, 6.32]) {
    pano('frente', x, x + 0.28, 2.6, 3.1, -0.18, 'liso', 0xd18a35);
    pano('frente', x - 0.02, x + 0.3, 3.1, 3.25, -0.18, 'liso', 0xf3ecdc);
  }
  // small side sign on the left end
  caja(0.1, 0.18, 2.35, 3.4, -0.55, 0.02, 'metal', 0x1f2c48);

  // ---------- Set-back four-storey tower ----------
  caja(X0, X1, 0, 11.35, T, B, 'concreto', BEIGE);
  caja(X0, X1, 8.68, 11.35, V, T, 'concreto', BEIGE2);
  // exposed brick party wall on the left, with concrete frame
  pano('izq', T + 0.3, B, 0, 11.35, 0.02, 'ladrillo', LADR);
  for (const y of [3.35, 6.0, 8.65, 11.12]) {
    pano('izq', T + 0.3, B, y, y + 0.22, 0.01, 'concreto', 0x9c9484);
  }
  for (const z of [10.3, 14.6, 19.3]) {
    pano('izq', z, z + 0.28, 0, 11.35, 0.005, 'concreto', 0x9c9484);
  }
  // plain rendered party wall on the right
  pano('der', T + 0.3, B, 0, 11.35, 7.285, 'concreto', 0x9d9583);

  // green flashing where the shop roof meets the tower
  caja(X0, X1, 3.42, 3.6, T - 0.08, T + 0.01, 'metal', VERDE);
  // slab lines and stains
  caja(X0, X1, 6.02, 6.1, T - 0.03, T + 0.01, 'concreto', 0xa89b81);
  caja(X0, X1, 8.62, 8.74, V - 0.04, T, 'concreto', SUCIO);

  // front windows: two per storey
  const filas = [[4.2, 5.7, T, 0x69716f], [6.95, 8.35, T, 0x8a6c4a], [9.5, 10.95, V, 0x9ba3a6]];
  filas.forEach(([y0, y1, p, col], j) => {
    [[1.05, 3.05], [4.75, 6.6]].forEach(([a, b], i) => {
      const c = (j === 1 && i === 1) ? VID : col;
      ventana('frente', a, b, y0, y1, p, {vidrio: c, marco: MARCO, nx: j === 2 ? 3 : 2, ny: 1, grosor: 0.06});
      caja(a - 0.08, b + 0.08, y0 - 0.09, y0, p - 0.1, p + 0.01, 'concreto', 0xa1957d);
      pano('frente', a + 0.05, a + 0.17, y0 - 0.55, y0 - 0.09, p - 0.008, 'concreto', 0xa39679);
      pano('frente', b - 0.15, b - 0.05, y0 - 0.45, y0 - 0.09, p - 0.008, 'concreto', 0xa39679);
      if (j === 2) {
        for (let k = 1; k < 6; k++) {
          const y = y0 + k * (y1 - y0) / 6;
          caja(a + 0.05, b - 0.05, y - 0.012, y + 0.012, p - 0.045, p, 'metal', 0xe0e0dc);
        }
      }
    });
  });
  // downpipe at the right edge
  caja(7.05, 7.13, 3.5, 8.65, T - 0.08, T + 0.01, 'metal', 0xa79d88);

  // ---------- Roof ----------
  techo(X0, X1, V, B, 11.37, 'concreto', 0x85827a);
  caja(X0, X1, 11.35, 11.68, V, V + 0.18, 'concreto', BEIGE2);
  caja(X0, X1, 11.35, 11.68, B - 0.18, B, 'concreto', BEIGE);
  caja(X0, X0 + 0.16, 11.35, 11.68, V + 0.18, B - 0.18, 'concreto', BEIGE);
  caja(X1 - 0.16, X1, 11.35, 11.68, V + 0.18, B - 0.18, 'concreto', BEIGE);
  caja(0, W, 11.68, 11.8, V - 0.12, V + 0.24, 'concreto', 0xcabfa6);
  caja(X0, X1, 11.68, 11.74, B - 0.2, B + 0.03, 'concreto', 0xa89d88);

  // ---------- Back ----------
  for (let j = 0; j < 4; j++) {
    const y = 1.1 + j * 2.75;
    ventana('fondo', 1.1, 2.9, y, y + 1.35, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    if (j > 0) ventana('fondo', 4.7, 6.3, y, y + 1.35, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(X0, X1, y - 0.75, y - 0.65, B - 0.01, B + 0.04, 'concreto', SUCIO);
  }
  pano('fondo', 5.0, 5.95, 0, 2.15, B + 0.05, 'metal', GRIS2);
  caja(4.92, 6.03, 0, 2.23, B - 0.01, B + 0.045, 'metal', GRIS);
  // rear patio wall enclosing the rest of the lot
  caja(X0, X0 + 0.15, 0, 2.3, B, 21.55, 'ladrillo', LADR);
  caja(X1 - 0.15, X1, 0, 2.3, B, 21.55, 'ladrillo', LADR);
  caja(X0 + 0.15, X1 - 0.15, 0, 2.3, 21.4, 21.55, 'ladrillo', LADR);
}
