export const medidas = { ancho: 16.7, fondo: 13.8, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd0c9b8, CLARO = 0xddd8ca, SOMBRA = 0xb5ae9e, NEGRO = 0x1d1c1d;
  const MARCO = 0x24272a, VID = 0x46535b, ROJO = 0xa52a2b, GRIS = 0x54575a;
  const NARANJA = 0xd8432b, AZUL = 0x2547a8, TECHO = 0x85827b;
  const L = 0.75, B1 = 4.75, B2 = 8.85, B3 = 13.0, R = 16.6;
  const ZC = 1.15; // the restaurant bay is set back
  const H = 8.9, P = 9.4;

  // ---------- MASSING ----------
  caja(L, B3, 0, 3.0, 0.5, 8.2, 'liso', CREMA);
  caja(L, B3, 3.0, H, 0, 8.2, 'liso', CREMA);
  caja(L + 0.35, B3, 0, H, 8.2, 8.6, 'liso', SOMBRA);
  caja(L, B3, 0, H, 8.6, 9.65, 'liso', CREMA);
  caja(L, 5.35, 0, H, 9.65, 13.6, 'liso', CREMA);
  caja(B3, R, 0, 3.0, ZC + 0.5, 9.65, 'liso', NEGRO);
  caja(B3, R, 3.0, H, ZC, 9.65, 'liso', CREMA);
  caja(12.1, R, 0, H, 9.65, 13.6, 'liso', CREMA);

  // ---------- PARAPETS AND ROOF ----------
  const pz = 0.18;
  const pretil = (x0, x1, z0, z1, t) => {
    caja(x0, x1, H, t, z0, z1, 'liso', CREMA);
    caja(x0, x1, t, t + 0.06, z0, z1, 'liso', SOMBRA);
  };
  pretil(L, B3, 0, pz, P);
  pretil(L, L + pz, pz, 8.2, P);
  pretil(L + 0.35, L + 0.53, 8.2, 8.6, P);
  pretil(L, L + pz, 8.6, 13.6, P);
  pretil(L + pz, 5.35, 13.42, 13.6, P);
  pretil(5.17, 5.35, 9.65, 13.42, P);
  pretil(5.17, 12.28, 9.47, 9.65, P);
  pretil(12.1, 12.28, 9.65, 13.42, P);
  pretil(12.1, R, 13.42, 13.6, P);
  pretil(R - pz, R, ZC + pz, 13.42, P);
  pretil(B3, R, ZC, ZC + pz, P);
  pretil(B3 - pz, B3, pz, 9.47, P);
  // thin cornice shadow lines
  caja(L, B3, 9.0, 9.07, -0.06, 0, 'liso', SOMBRA);
  caja(B3, R, 9.0, 9.07, ZC - 0.06, ZC, 'liso', SOMBRA);
  techo(L + pz, B3 - pz, pz, 8.2, H + 0.02, 'concreto', TECHO);
  techo(L + 0.53, B3 - pz, 8.2, 8.6, H + 0.02, 'concreto', TECHO);
  techo(L + pz, B3 - pz, 8.6, 9.47, H + 0.02, 'concreto', TECHO);
  techo(L + pz, 5.17, 9.47, 13.42, H + 0.02, 'concreto', TECHO);
  techo(B3, R - pz, ZC + pz, 9.47, H + 0.02, 'concreto', TECHO);
  techo(12.28, R - pz, 9.47, 13.42, H + 0.02, 'concreto', TECHO);

  // rooftop room: white front with a round window, brick side
  const rx0 = 1.7, rx1 = 5.7, rz0 = 4.6, rz1 = 8.1, rt = 11.75;
  caja(rx0, rx1, H, rt, rz0, rz1, 'ladrillo', 0x9c5b42);
  pano('frente', rx0, rx1, H, rt, rz0 - 0.02, 'liso', CLARO);
  caja(rx0 - 0.08, rx1 + 0.08, rt, rt + 0.1, rz0 - 0.08, rz1 + 0.08, 'liso', 0xc4c0b6);
  const cx = 4.45, cy = 10.95, N = 14;
  const disco = (r, z, mat, col) => {
    for (let i = 0; i < N; i += 2) {
      const p = k => [cx + r * Math.cos(2 * Math.PI * k / N), cy + r * Math.sin(2 * Math.PI * k / N), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), mat, col);
    }
  };
  disco(0.52, rz0 - 0.035, 'liso', 0x6b5a4c);
  disco(0.43, rz0 - 0.05, 'vidrio', VID);
  caja(cx - 0.03, cx + 0.03, cy - 0.43, cy + 0.43, rz0 - 0.08, rz0 - 0.02, 'metal', MARCO);
  pano('fondo', 3.0, 3.9, H, 11.0, rz1 + 0.02, 'metal', GRIS);

  // ---------- MAIN FACADE: UPPER FLOORS ----------
  // window with tall upper panes and a low transom row
  const vent = (cara, a0, a1, y0, y1, p, n, vid) => {
    const t = y0 + (y1 - y0) * 0.3;
    ventana(cara, a0, a1, t, y1, p, {vidrio: vid || VID, marco: MARCO, nx: n, ny: 1, grosor: 0.06});
    ventana(cara, a0, a1, y0, t, p, {vidrio: vid || VID, marco: MARCO, nx: n, ny: 1, grosor: 0.06});
  };
  const bays = [[L, B1], [B1, B2], [B2, B3]];
  bays.forEach(([a, b], i) => {
    vent('frente', a + 0.3, b - 0.25, 7.1, 8.6, 0, i === 2 ? 3 : 4);
    caja(a + 0.22, b - 0.17, 7.0, 7.08, -0.1, 0, 'liso', CLARO);
    const w1 = i === 2 ? b - 1.4 : b - 0.25;
    vent('frente', a + 0.3, w1, 4.4, 5.95, 0, i === 2 ? 3 : 4, i === 2 ? 0x353c40 : 0x65747b);
    caja(a + 0.22, w1 + 0.08, 4.3, 4.38, -0.1, 0, 'liso', CLARO);
  });
  // narrow piers between bays
  [L, B1 - 0.08, B2 - 0.08, B3 - 0.16].forEach(x => {
    caja(x, x + 0.16, 3.9, 9.0, -0.05, 0, 'liso', CLARO);
  });
  caja(B2 + 0.12, B2 + 0.2, 0, 9.0, -0.08, 0, 'metal', 0xb9b5a9);
  // air conditioning unit
  caja(11.8, 12.7, 5.2, 5.8, -0.35, 0, 'metal', 0xc9c8c1);
  pano('frente', 12.15, 12.6, 5.28, 5.72, -0.36, 'liso', 0x34373a);
  caja(11.8, 12.7, 5.12, 5.2, -0.38, 0, 'metal', GRIS);

  // ---------- GROUND FLOOR, LEFT THREE BAYS ----------
  caja(L, L + 0.3, 0, 3.0, 0, 0.5, 'liso', CLARO);
  caja(B1 - 0.2, B1 + 0.2, 0, 3.0, 0, 0.5, 'liso', CLARO);
  caja(B2 - 0.25, B2 + 0.15, 0, 3.0, 0, 0.5, 'liso', CLARO);
  caja(B3 - 0.3, B3, 0, 3.0, 0, 0.5, 'liso', NEGRO);
  // pharmacy
  ventana('frente', 1.1, 1.75, 0.35, 2.85, 0.5, {vidrio: 0x6f828a, marco: 0xc8c8c4, nx: 1, ny: 2});
  ventana('frente', 1.8, 3.0, 0.05, 2.85, 0.5, {vidrio: 0x5d7079, marco: 0xc8c8c4, nx: 2, ny: 1});
  caja(3.05, 3.4, 0, 3.0, 0.1, 0.5, 'liso', CLARO);
  ventana('frente', 3.45, 4.5, 0.5, 2.85, 0.5, {vidrio: 0x5a5553, marco: 0x8b2f2a, nx: 2, ny: 3});
  pano('frente', 3.45, 4.5, 0, 0.5, 0.47, 'liso', 0x9c3a30);
  caja(L, B1 - 0.05, 3.0, 3.9, -0.16, 0, 'liso', NARANJA);
  aviso('frente', L, 1.5, 3.0, 3.9, -0.18, 'M', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 1.5, B1 - 0.05, 3.32, 3.9, -0.18, 'DROGUERÍA', {fondo: NARANJA, tinta: 0xffffff});
  aviso('frente', 1.5, B1 - 0.05, 3.0, 3.32, -0.18, 'MEDICARY MINIMARKET', {fondo: NARANJA, tinta: 0xffffff});
  // red shop
  ventana('frente', 5.0, 7.5, 0.05, 2.5, 0.5, {vidrio: 0x59605f, marco: 0xb8b5ac, nx: 3, ny: 1});
  ventana('frente', 7.55, 8.55, 0.05, 2.5, 0.5, {vidrio: 0x434a4c, marco: 0xb8b5ac, nx: 1, ny: 1});
  caja(4.95, 8.6, 2.55, 2.95, 0.15, 0.5, 'metal', 0xc3c0b7);
  caja(B1 + 0.1, B2 - 0.3, 3.0, 4.05, -0.14, 0, 'liso', 0xc22b35);
  aviso('frente', B1 + 0.1, 7.7, 3.0, 4.05, -0.16, 'Aquí & Compras', {fondo: 0xc22b35, tinta: 0xffd9a0});
  pano('frente', 7.7, B2 - 0.3, 3.0, 4.05, -0.16, 'liso', 0xd1423a);
  pano('frente', 7.9, 8.4, 3.08, 3.3, -0.17, 'liso', AZUL);
  // dark shop
  ventana('frente', 9.05, 11.3, 0.4, 2.8, 0.5, {vidrio: 0x2f383a, marco: NEGRO, nx: 3, ny: 1});
  pano('frente', 9.0, 11.3, 0, 0.4, 0.47, 'liso', NEGRO);
  ventana('frente', 11.4, 12.65, 0.05, 2.8, 0.5, {vidrio: 0x2f383a, marco: NEGRO, nx: 2, ny: 1});
  caja(B2 + 0.2, B3, 3.0, 4.0, -0.1, 0, 'liso', 0x2b2d2b);
  rejilla(B2 + 0.3, B3 - 0.1, 3.4, 3.95, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.115, 'liso', 0x3b403c);
  }, {margenX: 0.04, margenY: 0.03});
  inclinado(B2 + 0.2, B3 - 0.05, 2.85, -0.75, 3.3, -0.1, 'liso', 0x26382f);
  caja(B2 + 0.2, B3 - 0.05, 2.72, 2.86, -0.77, -0.73, 'liso', 0x1d2c25);
  caja(B2 + 0.2, B2 + 0.25, 2.8, 2.86, -0.75, 0, 'metal', NEGRO);
  caja(B3 - 0.1, B3 - 0.05, 2.8, 2.86, -0.75, 0, 'metal', NEGRO);

  // ---------- LA CHISPA ROJA BAY ----------
  // return wall at the step between both volumes
  pano('der', 0, ZC, 0, 6.0, B3 + 0.012, 'liso', NEGRO);
  pano('der', 0, ZC, 6.0, 6.25, B3 + 0.016, 'liso', ROJO);
  // third floor
  vent('frente', 13.35, 16.35, 7.15, 8.6, ZC, 4, 0x39434a);
  caja(13.27, 16.43, 7.05, 7.13, ZC - 0.1, ZC, 'liso', CLARO);
  // red band and black frame
  caja(B3, R, 6.0, 6.25, ZC - 0.18, ZC, 'liso', ROJO);
  caja(B3, 13.35, 0, 6.0, ZC - 0.1, ZC + 0.5, 'liso', NEGRO);
  caja(16.25, R, 0, 6.0, ZC - 0.1, ZC + 0.5, 'liso', NEGRO);
  // second floor window with white security bars
  ventana('frente', 13.4, 16.2, 4.7, 5.95, ZC, {vidrio: 0x4a3f38, marco: 0xd8d5cc, nx: 4, ny: 1});
  for (let i = 0; i <= 18; i++) {
    const x = 13.45 + i * 0.15;
    caja(x, x + 0.02, 4.7, 5.95, ZC - 0.09, ZC - 0.065, 'metal', 0xe2dfd6);
  }
  [4.72, 5.3, 5.9].forEach(y => caja(13.4, 16.2, y, y + 0.03, ZC - 0.1, ZC - 0.05, 'metal', 0xe2dfd6));
  // sign
  caja(B3, R, 3.15, 4.65, ZC - 0.25, ZC, 'liso', NEGRO);
  aviso('frente', 14.1, 14.6, 4.3, 4.55, ZC - 0.27, 'LA', {fondo: NEGRO, tinta: 0xf2f0ea});
  aviso('frente', 13.9, 15.7, 3.88, 4.32, ZC - 0.27, 'CHISPA', {fondo: NEGRO, tinta: 0xf2f0ea});
  aviso('frente', 13.9, 15.7, 3.4, 3.88, ZC - 0.27, 'ROJA', {fondo: NEGRO, tinta: 0xd52f35});
  aviso('frente', 14.2, 15.4, 3.2, 3.38, ZC - 0.27, 'DESDE 1998', {fondo: NEGRO, tinta: 0xd8d5cc});
  // dark shopfront with timber counter
  ventana('frente', 13.4, 14.3, 0.05, 2.8, ZC + 0.5, {vidrio: 0x2d2a28, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', 14.35, 16.2, 1.05, 2.8, ZC + 0.5, {vidrio: 0x3b332d, marco: NEGRO, nx: 3, ny: 1});
  caja(14.35, 16.25, 0, 1.0, ZC + 0.1, ZC + 0.5, 'liso', 0xa47a4d);
  caja(14.32, 16.25, 1.0, 1.07, ZC + 0.02, ZC + 0.5, 'liso', 0x6d4a2e);
  for (let i = 1; i < 5; i++) {
    pano('frente', 14.35, 16.25, i * 0.2, i * 0.2 + 0.02, ZC + 0.09, 'liso', 0x7a5735);
  }

  // ---------- LEFT SIDE (SIDE STREET) ----------
  vent('izq', 2.2, 4.3, 6.2, 8.5, L, 2, 0x3f4d57);
  ventana('izq', 4.8, 7.4, 7.5, 8.35, L, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 4.6, 7.3, 4.25, 5.7, L, {vidrio: 0x39434a, marco: MARCO, nx: 4, ny: 2});
  for (let i = 1; i < 12; i++) {
    const z = 4.6 + i * 0.225;
    caja(L - 0.08, L - 0.055, 4.25, 5.7, z, z + 0.02, 'metal', MARCO);
  }
  caja(L - 0.06, L, 8.95, 9.03, 0, 8.2, 'liso', SOMBRA);
  caja(L - 0.06, L, 8.95, 9.03, 8.6, 13.6, 'liso', SOMBRA);
  ventana('izq', 9.6, 12.1, 6.7, 8.2, L, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  vent('izq', 9.2, 12.6, 4.0, 5.2, L, 4);
  // downpipe in the slot
  caja(L + 0.22, L + 0.35, 0, 9.2, 8.34, 8.46, 'metal', 0xc9c5ba);
  // wrapping pharmacy sign
  caja(L - 0.12, L, 3.0, 3.9, 0, 7.6, 'liso', NARANJA);
  aviso('izq', 6.5, 7.6, 3.0, 3.9, L - 0.13, 'M', {fondo: AZUL, tinta: 0xffffff});
  aviso('izq', 2.6, 6.5, 3.32, 3.9, L - 0.13, 'DROGUERÍA', {fondo: NARANJA, tinta: 0xffffff});
  aviso('izq', 2.6, 6.5, 3.0, 3.32, L - 0.13, 'MEDICARY MINIMARKET', {fondo: NARANJA, tinta: 0xffffff});
  aviso('izq', 0, 2.6, 3.0, 3.9, L - 0.13, 'DOMICILIOS', {fondo: 0xc63a28, tinta: 0xffffff});
  // side openings at street level
  ventana('izq', 0.8, 3.2, 0.4, 2.8, L, {vidrio: 0x5d7079, marco: 0xc8c8c4, nx: 3, ny: 1});
  ventana('izq', 3.6, 5.0, 0.05, 2.8, L, {vidrio: 0x4b5a61, marco: 0xc8c8c4, nx: 2, ny: 1});
  pano('izq', 5.5, 7.5, 0, 2.7, L - 0.02, 'metal', 0x8d9092);
  for (let i = 1; i < 9; i++) pano('izq', 5.5, 7.5, i * 0.3, i * 0.3 + 0.03, L - 0.03, 'metal', 0x6c6f71);
  pano('izq', 9.3, 10.3, 0, 2.3, L - 0.02, 'metal', 0x4d5457);
  ventana('izq', 10.9, 12.7, 1.1, 2.4, L, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- RIGHT SIDE (PARTY WALL) ----------
  pano('der', ZC, 13.6, 0, 6.25, R + 0.012, 'liso', 0x35392f);
  pano('der', ZC + 0.15, 9.65, 6.25, 9.3, R + 0.015, 'metal', 0x4b4d50);
  for (let i = 0; i < 28; i++) {
    const z = ZC + 0.2 + i * 0.3;
    caja(R, R + 0.05, 6.25, 9.3, z, z + 0.06, 'metal', 0x5b5d60);
  }

  // ---------- BACK AND COURTYARD ----------
  [4.2, 7.1].forEach(y => {
    ventana('fondo', 1.4, 2.8, y, y + 1.35, 13.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 3.3, 4.7, y, y + 1.35, 13.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 13.3, 15.4, y, y + 1.35, 13.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 6.0, 8.3, y, y + 1.35, 9.65, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 9.1, 11.4, y, y + 1.35, 9.65, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('der', 10.7, 12.5, y, y + 1.35, 5.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 10.7, 12.5, y, y + 1.35, 12.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });
  pano('fondo', 2.4, 3.4, 0, 2.2, 13.62, 'metal', GRIS);
  pano('fondo', 14.0, 15.0, 0, 2.2, 13.62, 'metal', GRIS);
  pano('fondo', 8.2, 9.2, 0, 2.2, 9.67, 'metal', GRIS);
}
