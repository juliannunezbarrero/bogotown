export const medidas = { ancho: 16.0, fondo: 24.8, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3684d, BR2 = 0x8f573f, OR = 0xb4714e, OR2 = 0xa76444;
  const CON = 0x9b9488, CREMA = 0xcfc6b4, TAPA = 0x6e4034, ROOF = 0x8a8580;
  const AL = 0xc9cac8, VID = 0x46535c, OSC = 0x25262a, VERDE = 0x47603a;
  const X1 = 15.94;
  const FL = [3.2, 5.9, 8.6];
  const SIL = [4.2, 6.9, 9.6];
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // window with one wide pane, one narrow pane and a low transom
  function vent(cara, a0, a1, y0, y1, p) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: AL, grosor: 0.06, saliente: 0.05});
    const m = a0 + (a1 - a0) * 0.68, t = y0 + 0.36;
    if (cara === 'frente') {
      caja(m - 0.03, m + 0.03, y0, y1, p - 0.05, p + 0.01, 'metal', AL);
      caja(a0, a1, t - 0.02, t + 0.02, p - 0.05, p + 0.01, 'metal', AL);
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.07, p + 0.01, 'ladrillo', BR2);
    } else if (cara === 'izq') {
      caja(p - 0.05, p + 0.01, y0, y1, m - 0.03, m + 0.03, 'metal', AL);
      caja(p - 0.05, p + 0.01, t - 0.02, t + 0.02, a0, a1, 'metal', AL);
    }
  }

  // ---------- GROUND FLOOR (recessed) ----------
  caja(8.0, X1, 0, 2.9, 1.4, 20.3, 'ladrillo', BR);
  caja(6.3, 8.0, 0, 2.9, 2.7, 20.3, 'ladrillo', BR2);
  caja(4.6, 6.3, 0, 2.9, 3.2, 20.3, 'ladrillo', BR);
  caja(1.0, 4.6, 0, 2.9, 5.3, 23.0, 'ladrillo', BR);
  caja(1.6, 11.5, 0, 2.9, 20.3, 24.75, 'liso', OR);

  // entrance
  caja(6.45, 7.85, 0, 2.5, 2.62, 2.72, 'metal', 0x3a2a24);
  ventana('frente', 6.6, 7.7, 0.1, 2.35, 2.62, {vidrio: 0x2a3034, marco: 0x4a342a, nx: 2});
  ventana('frente', 4.85, 6.0, 0.9, 2.4, 3.2, {vidrio: 0x2a3034, marco: 0x4a342a, nx: 2});
  ventana('frente', 1.5, 4.2, 0.9, 2.4, 5.3, {vidrio: 0x2f3a40, marco: AL, nx: 3});

  // louvred window
  ventana('frente', 8.35, 11.1, 0.95, 2.65, 1.4, {vidrio: 0x30373a, marco: AL, nx: 2});
  for (let i = 0; i < 8; i++) {
    const y = 1.06 + i * 0.2;
    caja(8.4, 11.05, y, y + 0.07, 1.27, 1.4, 'metal', 0xa9aca6);
  }
  // pier, garage door, right pier
  caja(11.25, 12.25, 0, 2.9, 0.75, 1.4, 'ladrillo', BR);
  caja(15.3, X1, 0, 2.9, 0.75, 1.4, 'ladrillo', BR);
  caja(12.25, 15.3, 2.55, 2.9, 1.1, 1.4, 'ladrillo', BR2);
  caja(12.25, 15.3, 0, 2.55, 1.33, 1.4, 'metal', OSC);
  for (let i = 0; i < 12; i++) {
    const y = 0.08 + i * 0.205;
    caja(12.3, 15.25, y, y + 0.09, 1.28, 1.33, 'metal', 0x37383c);
  }
  // clerestory on the left side
  for (let i = 0; i < 6; i++) {
    const z = 6.2 + i * 2.7;
    ventana('izq', z, z + 1.9, 1.9, 2.6, 1.0, {vidrio: VID, marco: AL, nx: 2});
  }

  // soffits of the overhang
  sof(6.2, X1, 0, 2.75, 2.9, CREMA);
  sof(4.6, 6.3, 2.1, 3.3, 2.9, CREMA);
  sof(0.2, 4.6, 4.15, 5.35, 2.9, CREMA);
  sof(0.2, 1.05, 5.3, 23.0, 2.9, CREMA);

  // ---------- MAIN FRONT BLOCK ----------
  const TOP = 13.1;
  caja(6.2, X1, 2.9, TOP, 1.4, 20.3, 'ladrillo', BR);
  caja(6.2, 12.2, 2.9, TOP, 0, 1.4, 'ladrillo', BR);
  caja(15.3, X1, 2.9, TOP, 0, 1.4, 'ladrillo', BR);
  caja(12.2, 15.3, 2.9, 4.2, 0, 1.4, 'ladrillo', BR);
  caja(12.2, 15.3, 5.85, 6.3, -0.22, 1.4, 'concreto', CON);
  caja(12.2, 15.3, 8.5, 9.6, 0, 1.4, 'ladrillo', BR);
  caja(12.2, 15.3, 11.15, TOP, 0, 1.4, 'ladrillo', BR);
  sof(12.2, 15.3, -0.22, 1.4, 5.84, CREMA);
  sof(12.2, 15.3, 0, 1.4, 8.49, CREMA);
  sof(12.2, 15.3, 0, 1.4, 11.14, CREMA);
  // pale slab edge above the ground floor
  caja(6.2, X1, 2.9, 3.12, -0.05, 0.02, 'concreto', CREMA);
  caja(4.6, 6.2, 2.9, 3.12, 2.05, 2.12, 'concreto', CREMA);
  caja(0.2, 4.6, 2.9, 3.12, 4.1, 4.17, 'concreto', CREMA);
  caja(0.15, 0.22, 2.9, 3.12, 4.15, 23.0, 'concreto', CREMA);

  // two window columns
  for (const s of SIL) {
    vent('frente', 6.9, 8.65, s, s + 1.5, 0);
    vent('frente', 9.4, 11.2, s, s + 1.5, 0);
  }
  // glazing at the back of the front balconies
  ventana('frente', 13.0, 15.2, 4.22, 5.75, 1.4, {vidrio: VID, marco: AL, nx: 3});
  ventana('frente', 12.35, 15.2, 6.32, 8.4, 1.4, {vidrio: VID, marco: AL, nx: 3});
  ventana('frente', 12.35, 15.2, 9.62, 11.0, 1.4, {vidrio: VID, marco: AL, nx: 3});
  baranda('frente', 12.2, 15.3, 4.2, 0.08, {alto: 0.35, color: AL, cada: 0.8});
  baranda('frente', 12.2, 15.3, 6.3, -0.15, {alto: 1.0, color: 0x8f9596, cada: 0.16});
  baranda('frente', 12.2, 15.3, 9.6, 0.08, {alto: 0.3, color: AL, cada: 0.8});
  // for-sale banners
  caja(13.2, 14.35, 9.05, 9.85, -0.03, 0.09, 'liso', 0xe8e4e0);
  aviso('frente', 13.2, 14.35, 9.05, 9.85, -0.04, 'SE VENDE', {fondo: 0xf0ece8, tinta: 0xc0282c});
  caja(14.1, 15.2, 4.1, 4.6, -0.03, 0.09, 'liso', 0xe4e4e0);

  // cornice and high parapet
  caja(6.15, X1, 12.42, 12.56, -0.1, 0.02, 'ladrillo', TAPA);
  caja(6.2, X1, TOP, 13.5, 0, 0.25, 'ladrillo', BR);
  caja(6.15, 15.98, 13.5, 13.6, -0.06, 0.3, 'liso', TAPA);
  caja(15.7, X1, TOP, 13.5, 0.25, 20.3, 'ladrillo', BR);
  caja(15.66, 15.98, 13.5, 13.58, 0.3, 20.3, 'liso', TAPA);

  // ---------- MIDDLE STEP ----------
  caja(4.6, 6.2, 2.9, 12.3, 2.1, 5.3, 'ladrillo', BR);
  caja(4.55, 6.2, 12.3, 12.4, 2.05, 5.3, 'liso', TAPA);

  // ---------- LEFT BLOCK ----------
  caja(1.5, 6.2, 2.9, 12.0, 5.3, 20.3, 'ladrillo', BR);
  caja(0.2, 1.5, 2.9, 12.0, 5.3, 12.0, 'ladrillo', BR);
  caja(0.2, 1.5, 2.9, 12.0, 18.6, 23.0, 'ladrillo', BR);
  // front bay: glazed, open balcony in the middle, glazed
  caja(0.2, 0.9, 2.9, 12.0, 4.15, 5.3, 'ladrillo', BR);
  caja(4.1, 4.6, 2.9, 12.0, 4.15, 5.3, 'ladrillo', BR);
  caja(0.9, 4.1, 2.9, 6.7, 4.15, 5.3, 'ladrillo', BR);
  caja(0.9, 4.1, 8.4, 12.0, 4.15, 5.3, 'ladrillo', BR);
  sof(0.9, 4.1, 4.15, 5.3, 8.39, CREMA);
  ventana('frente', 0.95, 4.05, 4.1, 5.75, 4.15, {vidrio: VID, marco: AL, nx: 3});
  ventana('frente', 0.95, 4.05, 6.72, 8.3, 5.3, {vidrio: VID, marco: AL, nx: 3});
  ventana('frente', 0.95, 4.05, 9.5, 11.15, 4.15, {vidrio: 0x7f8a90, marco: AL, nx: 3});
  baranda('frente', 0.9, 4.1, 6.7, 4.23, {alto: 0.35, color: AL, cada: 0.8});
  for (const y of [5.8, 8.42, 11.2]) caja(0.9, 4.1, y, y + 0.32, 4.1, 4.17, 'concreto', CON);
  for (const y of [3.75, 6.36, 9.14]) caja(0.9, 4.1, y, y + 0.32, 4.1, 4.17, 'concreto', CON);

  // left side windows
  for (const s of SIL) {
    vent('izq', 7.5, 9.1, s, s + 1.5, 0.2);
    vent('izq', 10.2, 11.5, s, s + 1.5, 0.2);
    vent('izq', 20.7, 22.2, s, s + 1.5, 0.2);
    ventana('izq', 19.2, 19.65, s + 0.6, s + 1.3, 0.2, {vidrio: VID, marco: AL, grosor: 0.05});
  }
  // left side balconies
  for (const f of FL) {
    caja(0.03, 1.5, f - 0.3, f + 0.12, 12.0, 18.6, 'concreto', CON);
    caja(0.06, 0.22, f + 0.12, f + 0.55, 12.0, 18.6, 'ladrillo', BR);
    sof(0.03, 1.5, 12.0, 18.6, f - 0.31, CREMA);
    baranda('izq', 12.0, 18.6, f + 0.55, 0.14, {alto: 0.4, color: 0x4a4a4a, cada: 0.6});
    ventana('izq', 12.4, 14.9, f + 0.14, f + 2.2, 1.5, {vidrio: VID, marco: AL, nx: 3});
    ventana('izq', 15.8, 18.2, f + 0.14, f + 2.2, 1.5, {vidrio: VID, marco: AL, nx: 3});
  }
  caja(0.2, 1.5, 2.9, 12.0, 15.2, 15.45, 'ladrillo', BR);
  caja(0.03, 1.5, 11.2, 11.5, 12.0, 18.6, 'concreto', CON);
  caja(0.2, 1.5, 11.5, 12.0, 12.0, 18.6, 'ladrillo', BR);
  sof(0.03, 1.5, 12.0, 18.6, 11.19, CREMA);
  // caps of the lower parapet
  caja(0.14, 0.5, 12.0, 12.12, 4.1, 23.0, 'liso', TAPA);
  caja(0.5, 4.6, 12.0, 12.12, 4.1, 4.4, 'liso', TAPA);

  // ---------- REAR BLOCK (rendered party wall) ----------
  caja(1.5, 11.5, 2.9, 12.0, 20.3, 24.7, 'liso', OR);
  caja(1.5, 11.55, 12.0, 12.12, 24.4, 24.75, 'liso', TAPA);
  caja(11.2, 11.55, 12.0, 12.12, 20.3, 24.4, 'liso', TAPA);
  pano('fondo', 1.5, 11.5, 7.9, 8.5, 24.715, 'liso', 0x87483a);
  for (const y of [3.6, 6.1, 9.0]) {
    const h = y === 6.1 ? 1.5 : 2.1;
    caja(2.4, 10.6, y + h, y + h + 0.1, 24.7, 24.77, 'liso', OR2);
    caja(2.4, 10.6, y, y + 0.1, 24.7, 24.77, 'liso', OR2);
    caja(2.4, 2.5, y, y + h, 24.7, 24.77, 'liso', OR2);
    caja(10.5, 10.6, y, y + h, 24.7, 24.77, 'liso', OR2);
  }
  // rear court
  for (const s of SIL) {
    ventana('fondo', 12.6, 14.6, s, s + 1.5, 20.3, {vidrio: VID, marco: AL, nx: 2});
    ventana('der', 21.6, 23.2, s, s + 1.5, 11.5, {vidrio: VID, marco: AL, nx: 2});
  }
  ventana('fondo', 12.6, 14.6, 0.9, 2.4, 20.3, {vidrio: VID, marco: AL, nx: 2});

  // ---------- SET-BACK UPPER VOLUME ----------
  caja(1.5, 6.2, 12.0, TOP, 5.3, 20.3, 'ladrillo', BR);
  caja(1.5, 1.75, TOP, 13.5, 5.3, 20.3, 'ladrillo', BR);
  caja(1.44, 1.8, 13.5, 13.58, 5.25, 20.3, 'liso', TAPA);
  caja(1.75, 6.2, TOP, 13.5, 5.3, 5.55, 'ladrillo', BR);
  caja(1.8, 6.2, 13.5, 13.58, 5.25, 5.6, 'liso', TAPA);
  caja(6.2, 6.45, TOP, 13.5, 0.25, 5.55, 'ladrillo', BR);
  caja(6.15, 6.5, 13.5, 13.58, 0.3, 5.6, 'liso', TAPA);
  // stepped rear crown
  caja(3.2, 9.0, 12.0, 13.4, 20.3, 24.4, 'liso', OR);
  caja(3.15, 9.05, 13.4, 13.5, 20.3, 24.45, 'liso', TAPA);
  ventana('izq', 21.0, 22.2, 12.3, 13.1, 3.2, {vidrio: VID, marco: AL, nx: 2});
  caja(1.5, 3.2, TOP, 13.5, 20.05, 20.3, 'ladrillo', BR);
  caja(9.0, 15.7, TOP, 13.5, 20.05, 20.3, 'ladrillo', BR);
  // roof finishes
  techo(6.45, 15.7, 0.25, 20.05, 13.13, 'concreto', ROOF);
  techo(1.75, 6.45, 5.55, 20.05, 13.13, 'concreto', ROOF);
  techo(0.5, 4.6, 4.4, 5.3, 12.03, 'concreto', ROOF);
  techo(0.5, 1.5, 5.3, 23.0, 12.03, 'concreto', ROOF);
  techo(1.5, 3.2, 20.3, 24.4, 12.03, 'concreto', ROOF);
  techo(9.0, 11.2, 20.3, 24.4, 12.03, 'concreto', ROOF);

  // ---------- RIGHT PARTY WALL ----------
  pano('der', 1.7, 3.6, 2.9, 13.1, 15.965, 'liso', 0xd5cebf);
  pano('der', 3.6, 20.3, 0, 12.4, 15.965, 'liso', 0xb99a68);
  for (const y of [5.8, 8.5, 11.2]) pano('der', 3.6, 20.3, y, y + 0.25, 15.98, 'concreto', CON);

  // ---------- PLANTER AND NAME SIGN ----------
  caja(5.6, 11.2, 0, 0.6, -1.35, 1.4, 'ladrillo', BR);
  caja(5.55, 11.25, 0.6, 0.68, -1.4, 1.4, 'ladrillo', BR2);
  for (let i = 0; i < 9; i++) {
    const x = 5.8 + i * 0.58, h = 0.92 + ((i * 7) % 5) * 0.06;
    caja(x, x + 0.54, 0.6, h, -1.15, -0.25, 'liso', i % 3 === 1 ? 0x5a4a4c : VERDE);
  }
  for (let k = 0; k < 3; k++) {
    const cx = 8.3 + k * 1.05;
    for (let i = 0; i < 6; i++) {
      const d = (i - 2.5) * 0.16, z = 0.35 + (i % 2) * 0.12;
      cuad([cx - 0.05, 0.66, z], [cx + 0.05, 0.66, z],
        [cx + d + 0.02, 1.65 - Math.abs(d) * 0.6, z], [cx + d - 0.02, 1.65 - Math.abs(d) * 0.6, z],
        'liso', 0x56704a);
    }
  }
  caja(6.0, 7.5, 0.6, 1.55, -0.2, -0.1, 'metal', 0x9da09e);
  aviso('frente', 6.0, 7.5, 0.95, 1.55, -0.22, 'El Cerezo', {fondo: 0xa8aba8, tinta: 0xf4f4f0});
}
