export const medidas = { ancho: 10.9, fondo: 21.5, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x29282b, OSCURO = 0x35302c, BEIGE = 0xc6ba94, LADR = 0x9c5a42, LADR2 = 0x86604f;
  const TEAL = 0x2f9284, NARANJA = 0xdf7f50, ORO = 0xe0a030, VID = 0x5c6a70, VOSC = 0x20262a;
  const GRIS = 0xa9a69d, MURO = 0xc9c5ba;
  const F = 1.9;   // recessed left facade plane (Notaria)
  const P = 0.2;   // right facade plane (Polo)

  // ===== MAIN VOLUMES =====
  caja(0, 6.9, 0, 6.5, 2.6, 21, 'concreto', MURO);
  caja(6.9, 10.8, 0, 6.6, 1.2, 6, 'concreto', 0x55524e);
  caja(6.9, 10.6, 0, 6.2, 6, 21, 'concreto', MURO);

  // ===== LEFT PART: GROUND FLOOR =====
  caja(0, 0.6, 0, 3.05, F, 2.6, 'ladrillo', LADR);
  caja(0.6, 2.5, 0, 0.5, F, 2.6, 'ladrillo', LADR);
  caja(2.5, 4.0, 0, 3.05, F, 2.6, 'ladrillo', LADR);
  caja(5.2, 5.65, 0, 3.05, F, 2.6, 'ladrillo', LADR);
  caja(0.6, 2.5, 2.75, 3.05, F, 2.6, 'ladrillo', LADR);
  caja(4.0, 5.2, 2.7, 3.05, F, 2.6, 'ladrillo', LADR);
  caja(6.55, 6.9, 0, 3.05, F, 2.6, 'ladrillo', LADR2);
  caja(5.65, 6.55, 2.55, 3.05, F, 2.6, 'liso', OSCURO);
  // shopfront with closed metal shutter behind the glass, and low bars
  ventana('frente', 0.6, 2.5, 0.5, 2.75, 2.1, {vidrio: 0x7f8c8d, marco: 0x4b4f50, nx: 1, ny: 1});
  caja(0.6, 2.5, 0.5, 2.75, 2.12, 2.6, 'metal', 0x7d8584);
  for (let i = 1; i < 9; i++) caja(0.67, 2.43, 0.5 + i * 0.25, 0.52 + i * 0.25, 2.08, 2.12, 'metal', 0x929a99);
  baranda('frente', 0.6, 2.5, 0.5, 1.97, {alto: 0.4, color: 0x2b2b2b, cada: 0.14});
  // glazed entrance, recessed
  ventana('frente', 4.0, 5.2, 0.12, 2.7, 2.58, {vidrio: VOSC, marco: 0x2a2a2a, nx: 2, ny: 1});
  caja(4.0, 5.2, 0, 0.12, 1.75, 2.6, 'concreto', 0x8d8a83);
  // address plaque
  caja(2.85, 3.55, 2.5, 2.88, F - 0.03, F, 'liso', 0xe4e8e2);
  aviso('frente', 2.87, 3.53, 2.69, 2.87, F - 0.04, 'Calle 85', {fondo: 0xe4e8e2, tinta: 0x24594f});
  aviso('frente', 2.87, 3.53, 2.51, 2.69, F - 0.04, 'No. 16-27', {fondo: 0xe4e8e2, tinta: 0x24594f});
  // carved wooden double door
  caja(5.65, 6.55, 0, 0.15, 1.75, 2.6, 'concreto', 0x8d8a83);
  caja(5.65, 6.55, 0.15, 2.55, 2.05, 2.6, 'liso', 0xa68450);
  rejilla(5.68, 6.52, 0.2, 2.5, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 2.01, 2.05, 'liso', 0xb99860);
    caja(a0 + 0.08, a1 - 0.08, y0 + 0.09, y1 - 0.09, 1.99, 2.01, 'liso', 0x9a7843);
  }, {margenX: 0.03, margenY: 0.04});

  // Notaria sign
  caja(0, 5.65, 3.05, 3.62, F - 0.22, F, 'liso', TEAL);
  aviso('frente', 0.45, 1.25, 3.1, 3.57, F - 0.23, '42', {fondo: TEAL, tinta: 0xbfe3d8});
  aviso('frente', 1.45, 3.75, 3.08, 3.59, F - 0.23, 'Notaría', {fondo: TEAL, tinta: 0xe9f3ee});
  aviso('frente', 3.8, 4.35, 3.08, 3.59, F - 0.23, '42', {fondo: TEAL, tinta: 0xe9f3ee});
  aviso('frente', 4.65, 5.45, 3.1, 3.57, F - 0.23, '42', {fondo: TEAL, tinta: 0xbfe3d8});

  // ===== LEFT PART: UPPER FLOOR =====
  caja(0, 6.9, 3.05, 6.5, F, 2.6, 'liso', OSCURO);
  // timber posts
  for (const x of [0.08, 0.72, 2.3, 3.85, 4.28, 5.78, 6.68])
    caja(x, x + 0.1, 3.7, 6.42, F - 0.08, F, 'liso', BEIGE);
  // windows with small panes
  ventana('frente', 0.9, 2.22, 3.85, 5.6, F, {vidrio: VID, marco: BEIGE, nx: 3, ny: 3});
  ventana('frente', 2.5, 3.6, 3.85, 5.6, F, {vidrio: VID, marco: BEIGE, nx: 3, ny: 3});
  ventana('frente', 4.45, 5.7, 3.85, 5.6, F, {vidrio: VID, marco: BEIGE, nx: 3, ny: 3});
  ventana('frente', 5.95, 6.62, 3.85, 5.6, F, {vidrio: VID, marco: BEIGE, nx: 2, ny: 3});
  // frieze of small framed panels
  for (const [a, b, n] of [[0.2, 0.7, 1], [0.9, 2.22, 2], [2.5, 3.6, 2], [4.45, 5.7, 2], [5.95, 6.62, 1]])
    rejilla(a, b, 5.8, 6.3, n, 1, (a0, a1, y0, y1) => {
      caja(a0, a1, y0, y1, F - 0.05, F, 'liso', BEIGE);
      caja(a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, F - 0.07, F - 0.05, 'liso', 0x3a332d);
    }, {margenX: 0.05, margenY: 0.02});
  // left balcony
  caja(0.03, 2.35, 3.68, 3.8, 1.25, F, 'liso', NEGRO);
  caja(0.03, 2.35, 3.8, 4.2, 1.25, 1.33, 'liso', NEGRO);
  caja(0.03, 0.11, 3.8, 4.2, 1.33, F, 'liso', NEGRO);
  caja(2.27, 2.35, 3.8, 4.2, 1.33, F, 'liso', NEGRO);
  rejilla(0.08, 2.3, 3.83, 4.17, 2, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.22, 1.25, 'liso', BEIGE);
  }, {margenX: 0.06, margenY: 0.02});
  baranda('frente', 0.05, 2.33, 4.2, 1.29, {alto: 0.65, color: 0x1e1e1e, cada: 0.13});
  baranda('izq', 1.29, F, 4.2, 0.07, {alto: 0.65, color: 0x1e1e1e, cada: 0.13});
  baranda('der', 1.29, F, 4.2, 2.31, {alto: 0.65, color: 0x1e1e1e, cada: 0.13});
  // vertical DONDE sign with red panel beside it
  caja(3.63, 4.08, 3.85, 6.15, 1.5, F, 'liso', 0x1d1b1c);
  'DONDE'.split('').forEach((c, i) => {
    const y = 5.65 - i * 0.43;
    aviso('frente', 3.67, 4.04, y, y + 0.41, 1.49, c, {fondo: 0x1d1b1c, tinta: 0xf0eeea});
  });
  caja(4.08, 4.36, 3.75, 5.7, 1.65, F, 'liso', 0xa93a3c);
  // thin metal eave
  caja(0, 6.9, 6.46, 6.58, 1.3, 2.6, 'metal', 0x86857e);
  for (let i = 0; i < 12; i++) caja(0.2 + i * 0.58, 0.27 + i * 0.58, 6.36, 6.46, 1.4, F, 'liso', NEGRO);

  // ===== LEFT ROOF: corrugated, two slopes =====
  inclinado(0, 6.9, 6.5, 2.0, 7.5, 6.5, 'metal', 0xb3b4b0);
  inclinado(0, 6.9, 7.5, 6.5, 6.7, 21, 'metal', 0xa3a4a0);
  for (let i = 0; i < 17; i++) {
    const x = 0.1 + i * 0.41;
    inclinado(x, x + 0.08, 6.52, 2.0, 7.52, 6.5, 'metal', 0x83857f);
    inclinado(x, x + 0.08, 7.52, 6.5, 6.72, 21, 'metal', 0x83857f);
  }
  for (const x of [0, 6.9])
    cuad([x, 6.4, 2.0], [x, 6.4, 21], [x, 6.7, 21], [x, 7.5, 6.5], 'concreto', MURO);
  pano('fondo', 0, 6.9, 6.4, 6.7, 21, 'concreto', MURO);
  // orange volume emerging from the roof
  caja(4.5, 6.9, 6.4, 7.7, 4.6, 8.4, 'ladrillo', 0xc37a50);
  caja(4.42, 6.98, 7.7, 7.8, 4.52, 8.48, 'concreto', GRIS);

  // ===== RIGHT PART (POLO): GROUND FLOOR =====
  caja(6.9, 7.12, 0, 2.55, P, 1.2, 'ladrillo', LADR2);
  caja(7.98, 8.28, 0, 2.55, P, 1.2, 'ladrillo', LADR);
  caja(10.55, 10.8, 0, 2.55, P, 1.2, 'ladrillo', LADR2);
  caja(6.9, 10.8, 2.55, 3.7, P, 1.2, 'ladrillo', LADR2);
  caja(7.12, 10.55, 0, 0.06, P, 1.2, 'concreto', 0x9b8f80);
  ventana('frente', 7.12, 7.98, 0.06, 2.55, 1.18, {vidrio: 0x46513f, marco: TEAL, nx: 1, ny: 2});
  ventana('frente', 8.28, 10.55, 0.06, 2.55, 1.18, {vidrio: VOSC, marco: TEAL, nx: 3, ny: 1});
  // teal edging of the openings
  for (const [a, b] of [[7.12, 7.98], [8.28, 10.55]]) {
    caja(a, a + 0.06, 0.06, 2.55, P + 0.02, P + 0.12, 'metal', 0x2d7c70);
    caja(b - 0.06, b, 0.06, 2.55, P + 0.02, P + 0.12, 'metal', 0x2d7c70);
    caja(a, b, 2.42, 2.55, P + 0.02, P + 0.14, 'metal', 0x2d7c70);
  }
  // bakery display racks
  caja(9.55, 10.45, 0.06, 1.95, 0.75, 1.2, 'metal', 0x54524e);
  for (let i = 0; i < 6; i++)
    caja(9.6, 10.4, 0.3 + i * 0.27, 0.38 + i * 0.27, 0.7, 0.75, 'liso', i % 2 ? 0xc08a4a : 0xb9b6ac);
  caja(8.34, 8.95, 0.06, 1.05, 0.75, 1.2, 'metal', 0xa3a5a2);

  // El Chocolo sign
  caja(7.0, 10.6, 2.6, 3.18, P - 0.15, P, 'liso', NARANJA);
  aviso('frente', 8.3, 10.2, 2.64, 3.14, P - 0.16, 'El Chocolo', {fondo: NARANJA, tinta: 0xf7e6cf});
  caja(7.65, 8.15, 2.66, 3.0, P - 0.18, P - 0.15, 'liso', 0x6b9a48);
  caja(7.77, 8.03, 2.78, 3.13, P - 0.2, P - 0.15, 'liso', 0xe8cf79);
  caja(10.6, 10.78, 2.65, 3.1, P - 0.08, P, 'liso', 0xe6e2da);

  // round projecting sign at the left corner
  const oct = (x, cy, cz, r, col) => {
    const q = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      q.push([x, cy + r * Math.sin(t), cz + r * Math.cos(t)]);
    }
    for (let i = 0; i < 5; i++) cuad(q[i], q[i + 1], q[10 - i], q[(11 - i) % 12], 'liso', col);
  };
  caja(6.96, 7.02, 3.53, 3.59, -0.6, P, 'metal', 0x333333);
  oct(6.95, 3.56, -0.2, 0.38, 0xe9dfcf);
  oct(7.03, 3.56, -0.2, 0.38, 0xe9dfcf);
  oct(6.94, 3.56, -0.2, 0.31, 0xc9563a);
  oct(7.04, 3.56, -0.2, 0.31, 0xc9563a);

  // ===== RIGHT PART: BLACK UPPER FLOOR =====
  caja(6.9, 10.8, 3.7, 6.75, P, 1.2, 'liso', NEGRO);
  pano('izq', 1.2, 2.6, 3.7, 6.6, 6.89, 'liso', NEGRO);
  // parapet and coping
  caja(6.9, 10.8, 6.6, 6.8, 1.2, 1.4, 'liso', NEGRO);
  caja(6.9, 7.1, 6.5, 6.8, 1.4, 6, 'liso', NEGRO);
  caja(10.6, 10.8, 6.5, 6.8, 1.4, 6, 'concreto', GRIS);
  caja(7.1, 10.6, 6.5, 6.8, 5.8, 6, 'concreto', GRIS);
  caja(6.9, 10.8, 6.75, 6.85, P - 0.12, 1.4, 'liso', 0x37433a);
  for (let i = 0; i < 9; i++) caja(7.1 + i * 0.43, 7.17 + i * 0.43, 6.67, 6.75, P - 0.1, P, 'liso', 0xd8d4c4);
  // POLO lettering
  aviso('frente', 7.8, 10.1, 6.05, 6.66, P - 0.02, 'POLO', {fondo: NEGRO, tinta: ORO});
  // beige frame and the two window bays
  caja(7.2, 10.55, 3.75, 6.0, P - 0.1, P, 'liso', BEIGE);
  for (const [a, b] of [[7.36, 8.78], [8.98, 10.4]]) {
    ventana('frente', a, b, 4.2, 5.85, P - 0.1, {vidrio: VID, marco: 0x2b2a2a, nx: 2, ny: 1});
    caja(a - 0.06, b + 0.06, 3.72, 4.22, P - 0.36, P - 0.1, 'liso', NEGRO);
    rejilla(a, b, 3.8, 4.14, 2, 1, (a0, a1, y0, y1) => {
      caja(a0, a1, y0, y1, P - 0.39, P - 0.36, 'liso', BEIGE);
    }, {margenX: 0.05, margenY: 0.01});
    baranda('frente', a - 0.04, b + 0.04, 4.22, P - 0.33, {alto: 0.5, color: 0x1a1a1a, cada: 0.12});
  }
  // "for sale" banner
  const B = P - 0.4;
  caja(7.42, 10.38, 4.6, 5.5, B, B + 0.05, 'liso', 0xeeeceb);
  for (const x of [7.42, 10.34]) caja(x, x + 0.04, 5.3, 5.36, B + 0.05, P - 0.1, 'metal', 0x444444);
  for (const x of [7.6, 10.1]) caja(x, x + 0.04, 4.62, 4.7, B + 0.05, P - 0.1, 'metal', 0x222222);
  aviso('frente', 7.46, 10.34, 5.12, 5.48, B - 0.01, 'SE VENDE ESTE NEGOCIO', {fondo: 0xeeeceb, tinta: 0xc3262c});
  aviso('frente', 8.1, 9.8, 4.88, 5.12, B - 0.01, 'GASTRO - BAR', {fondo: 0xeeeceb, tinta: 0x2b2f6b});
  aviso('frente', 7.7, 10.34, 4.62, 4.88, B - 0.01, '319 651 9420 - 300 234 7322', {fondo: 0xeeeceb, tinta: 0xc3262c});
  caja(7.48, 7.66, 4.66, 4.86, B - 0.02, B, 'liso', 0x9a2f3a);
  // lamp over the facade and downpipes on the right edge
  caja(8.82, 8.94, 5.98, 6.06, P - 0.2, P, 'metal', 0xd0cdc5);
  caja(10.66, 10.71, 0, 6.7, P - 0.06, P, 'metal', 0x8b8a86);
  caja(10.74, 10.78, 0, 6.7, P - 0.05, P, 'metal', 0x5c5b59);

  // ===== ROOFTOP SIGN "LA CHISMOSA" =====
  const S = 3.4;
  for (const x of [5.95, 6.65, 7.4]) {
    caja(x, x + 0.07, 6.3, 8.2, S + 0.1, S + 0.17, 'metal', 0x4a4a48);
    cuad([x, 6.45, S + 1.1], [x + 0.07, 6.45, S + 1.1], [x + 0.07, 7.8, S + 0.14], [x, 7.8, S + 0.14], 'metal', 0x4a4a48);
  }
  caja(5.7, 7.8, 6.95, 7.3, S, S + 0.1, 'liso', 0xc9783f);
  caja(5.6, 7.75, 7.25, 7.5, S, S + 0.1, 'liso', 0x6f8f3e);
  for (let i = 0; i < 6; i++) caja(5.78 + i * 0.33, 6.02 + i * 0.33, 7.0, 7.2, S - 0.04, S, 'liso', i % 2 ? 0xe9d9b0 : 0xb5472f);
  // shield, yellow border and black centre
  caja(5.88, 7.66, 7.45, 8.3, S - 0.03, S + 0.1, 'liso', 0xd9b23c);
  caja(6.08, 7.46, 7.35, 8.4, S - 0.03, S + 0.1, 'liso', 0xd9b23c);
  caja(5.96, 7.58, 7.52, 8.24, S - 0.06, S - 0.03, 'liso', 0x25231f);
  aviso('frente', 6.0, 7.54, 7.68, 8.04, S - 0.07, 'CHISMOSA', {fondo: 0x25231f, tinta: 0xf0c63c});
  aviso('frente', 6.5, 7.04, 8.04, 8.22, S - 0.07, 'LA', {fondo: 0x25231f, tinta: 0xf0c63c});
  // figure with hat
  caja(6.35, 7.05, 8.38, 8.62, S, S + 0.1, 'liso', 0xc8703a);
  caja(6.55, 6.95, 8.6, 8.88, S, S + 0.1, 'liso', 0xd6a27c);
  caja(6.4, 7.15, 8.84, 8.92, S - 0.05, S + 0.14, 'liso', 0xe6e0d0);
  caja(6.6, 6.98, 8.92, 9.08, S - 0.02, S + 0.12, 'liso', 0xe6e0d0);

  // ===== RIGHT REAR ROOF =====
  caja(6.9, 7.05, 6.2, 6.5, 6, 21, 'concreto', GRIS);
  caja(10.45, 10.6, 6.2, 6.5, 6, 21, 'concreto', GRIS);
  caja(7.05, 10.45, 6.2, 6.5, 20.85, 21, 'concreto', GRIS);
  techo(7.05, 10.45, 6, 20.85, 6.22, 'concreto', 0x8b8984);
  techo(7.1, 10.6, 1.4, 5.8, 6.62, 'concreto', 0x7e7c78);
  caja(8, 9.6, 6.2, 6.55, 10, 12.4, 'metal', 0x8f9190);
  techo(8.1, 9.5, 10.1, 12.3, 6.57, 'vidrio', 0x8fa3a8);
  caja(8.2, 9.4, 6.2, 7.4, 16, 17.2, 'liso', 0x3b4a55);

  // ===== BACK FACADE (inferred) =====
  for (const [a, b] of [[0.8, 2.4], [3.0, 4.6], [5.0, 6.4], [7.5, 9.9]]) {
    ventana('fondo', a, b, 4.1, 5.5, 21, {vidrio: VID, marco: 0x55534e, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, 4.0, 4.1, 21, 21.08, 'concreto', GRIS);
  }
  ventana('fondo', 0.8, 2.4, 1.1, 2.4, 21, {vidrio: VID, marco: 0x55534e, nx: 2, ny: 1});
  ventana('fondo', 7.5, 9.9, 1.1, 2.4, 21, {vidrio: VID, marco: 0x55534e, nx: 3, ny: 1});
  caja(4.0, 5.0, 0, 2.2, 21, 21.05, 'metal', 0x5d5a55);
  caja(0, 10.6, 3.1, 3.25, 21, 21.05, 'concreto', GRIS);
}
