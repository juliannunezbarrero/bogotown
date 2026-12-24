export const medidas = { ancho: 13.1, fondo: 25.0, alto: 10.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, H = 10.0, R = 9.3, B = 24.85;
  const NEGRO = 0x2b2d32, NEGRO2 = 0x35373c, GRIS = 0x8f8f8b, JUNTA = 0xb9bcbd;
  const BLANCO = 0xe9e8e3, ALU = 0x8b9091, VID = 0x59666a, VIDOSC = 0x23292e, VIDPB = 0x74807f;
  const OLIVA = 0x4b4a35, NARANJA = 0xd9662b;

  // ---------- Massing ----------
  caja(0.02, W - 0.02, 0, R, 0.4, 3.2, 'liso', NEGRO);
  caja(0.04, W - 0.04, 0, R, 3.2, B, 'concreto', GRIS);

  // Parapets
  caja(0.02, 0.27, R, H, 0.4, 3.2, 'liso', NEGRO);
  caja(W - 0.27, W - 0.02, R, H, 0.4, 3.2, 'liso', NEGRO);
  caja(0.04, 0.27, R, H - 0.2, 3.2, B, 'concreto', GRIS);
  caja(W - 0.27, W - 0.04, R, H - 0.2, 3.2, B, 'concreto', GRIS);
  caja(0.27, W - 0.27, R, H - 0.2, B - 0.23, B, 'concreto', GRIS);

  // ---------- Black facade frame, in front of the recessed glass ----------
  caja(0, W, 7.6, H, 0, 0.4, 'liso', NEGRO);
  caja(0, 0.35, 0, 7.6, 0, 0.4, 'liso', NEGRO);
  caja(2.9, 3.7, 0, 7.6, 0, 0.4, 'liso', NEGRO);
  caja(12.35, W, 0, 7.6, 0, 0.4, 'liso', NEGRO);
  caja(0.35, 2.9, 7.4, 7.6, 0.02, 0.4, 'liso', NEGRO);
  // Metal coping
  caja(0, W, H, H + 0.04, 0, 0.4, 'metal', 0x3d4045);

  // Light horizontal joints on the piers
  for (let i = 1; i <= 7; i++) {
    const y = i * 0.98;
    pano('frente', 2.9, 3.7, y, y + 0.045, -0.01, 'liso', JUNTA);
    pano('frente', 12.35, W, y, y + 0.045, -0.01, 'liso', JUNTA);
  }
  // Fine panel joints on the black header
  for (const x of [2.9, 12.85]) {
    pano('frente', x, x + 0.025, 7.65, H - 0.05, -0.01, 'liso', 0x1d1f23);
  }

  // ---------- Left bay ----------
  ventana('frente', 0.35, 2.9, 3.75, 7.4, 0.4, {vidrio: VIDOSC, marco: 0x3a3e43, grosor: 0.06, nx: 2, ny: 3});
  caja(0.35, 2.9, 3.5, 3.75, 0.15, 0.4, 'liso', NEGRO2);
  ventana('frente', 0.35, 2.9, 0.12, 3.5, 0.4, {vidrio: VIDPB, marco: ALU, grosor: 0.07, nx: 2, ny: 2});
  caja(0.35, 2.9, 0, 0.12, 0.2, 0.4, 'concreto', 0x77766f);

  // ---------- Main curtain wall: 7 tall panes, transom at mid height ----------
  const GX0 = 3.7, GX1 = 12.35, paso = (GX1 - GX0) / 7;
  ventana('frente', GX0, GX1, 5.35, 7.6, 0.4, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 7, ny: 1});
  ventana('frente', GX0, GX1, 3.8, 5.35, 0.4, {vidrio: VID, marco: ALU, grosor: 0.06, nx: 7, ny: 1});
  // Projecting vertical fins
  for (let i = 1; i < 7; i++) {
    const x = GX0 + paso * i;
    caja(x - 0.03, x + 0.03, 3.8, 7.6, 0.24, 0.4, 'metal', ALU);
  }
  caja(GX0, GX1, 3.58, 3.8, 0.18, 0.4, 'metal', 0x777c7e);

  // ---------- Ground floor ----------
  const PX0 = 6.2, PX1 = 10.35;
  ventana('frente', GX0, PX0, 0.12, 3.58, 0.4, {vidrio: VIDPB, marco: ALU, grosor: 0.07, nx: 2, ny: 2});
  ventana('frente', PX1, GX1, 0.12, 3.58, 0.4, {vidrio: VIDPB, marco: ALU, grosor: 0.07, nx: 2, ny: 2});
  caja(GX0, PX0, 0, 0.12, 0.2, 0.4, 'concreto', 0x77766f);
  caja(PX1, GX1, 0, 0.12, 0.2, 0.4, 'concreto', 0x77766f);
  // White entrance portal
  caja(PX0, PX0 + 0.2, 0, 3.58, 0.05, 0.4, 'liso', BLANCO);
  caja(PX1 - 0.2, PX1, 0, 3.58, 0.05, 0.4, 'liso', BLANCO);
  caja(PX0 + 0.2, PX1 - 0.2, 2.75, 3.58, 0.05, 0.4, 'liso', BLANCO);
  pano('frente', PX0 + 0.2, PX1 - 0.2, 2.78, 2.86, 0.04, 'liso', 0xb4b5b0);
  // Sliding glass doors
  ventana('frente', PX0 + 0.2, PX1 - 0.2, 0.03, 2.75, 0.4, {vidrio: 0x353c3e, marco: 0xa4a8a8, grosor: 0.07, nx: 4, ny: 1});
  for (const x of [8.13, 8.38]) {
    caja(x, x + 0.04, 0.85, 1.65, 0.26, 0.4, 'metal', 0xd0d2d2);
  }

  // ---------- "porvenir" sign ----------
  const SX0 = 3.3, SX1 = 12.7, SY0 = 8.05, SY1 = 9.55;
  caja(SX0, SX1, SY0, SY1, -0.14, 0, 'liso', OLIVA);
  aviso('frente', SX0 + 0.12, 7.75, 8.42, 9.44, -0.155, 'porvenir', {fondo: OLIVA, tinta: 0xf4f1e6});
  const zs = -0.155;
  // Curved white field on the right
  const borde = [[9.15, SY0], [9.3, 8.4], [9.62, 8.8], [10.1, 9.15], [10.75, 9.4], [11.5, SY1]];
  for (let i = 0; i < borde.length - 1; i++) {
    const a = borde[i], b = borde[i + 1];
    cuad([a[0], a[1], zs], [SX1, a[1], zs], [SX1, b[1], zs], [b[0], b[1], zs], 'liso', 0xe8e4da);
  }
  // Orange strip along the base, fading towards the sun
  const tonos = [0xb9472a, 0xc5512a, 0xd05e2c, 0xda7034, 0xe28748, 0xe9a267];
  const largo = (9.15 - SX0) / tonos.length;
  for (let i = 0; i < tonos.length; i++) {
    const a = SX0 + largo * i, b = a + largo;
    cuad([a, SY0, zs], [b, SY0, zs],
      [b, SY0 + 0.2 + 0.02 * (i + 1), zs], [a, SY0 + 0.2 + 0.02 * i, zs], 'liso', tonos[i]);
  }
  // Rising sun
  const cx = 10.85, cy = SY0 + 0.06;
  const pt = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
  const N = 13;
  for (let i = 0; i < N; i++) {
    const t = Math.PI * (i + 0.5) / N;
    cuad(pt(0.68, t - 0.09, -0.165), pt(0.68, t + 0.09, -0.165),
      pt(1.08, t + 0.02, -0.165), pt(1.08, t - 0.02, -0.165), 'liso', 0xeca03c);
  }
  for (const [r, z, col] of [[0.76, -0.172, 0xeea338], [0.54, -0.179, 0xe8842e], [0.32, -0.186, NARANJA]]) {
    for (let i = 0; i < 8; i++) {
      const t0 = Math.PI * i / 8, t1 = Math.PI * (i + 1) / 8;
      cuad([cx, cy, z], pt(r, t0, z), pt(r, (t0 + t1) / 2, z), pt(r, t1, z), 'liso', col);
    }
  }

  // Small floodlights on the parapet
  for (const x of [5.7, 10.0]) {
    caja(x - 0.05, x + 0.05, H + 0.04, H + 0.12, 0.12, 0.24, 'metal', 0x55585b);
    caja(x - 0.16, x + 0.16, H + 0.12, H + 0.25, 0.04, 0.3, 'metal', 0x3a3d40);
  }

  // ---------- Party walls: blank, with structural joints ----------
  for (let z = 7.5; z < 24; z += 4.3) {
    pano('izq', z, z + 0.05, 0, 9.75, 0.02, 'liso', 0x74746f);
    pano('der', z, z + 0.05, 0, 9.75, W - 0.02, 'liso', 0x74746f);
  }
  pano('izq', 3.2, B, 3.65, 3.72, 0.02, 'liso', 0x74746f);
  pano('der', 3.2, B, 3.65, 3.72, W - 0.02, 'liso', 0x74746f);

  // ---------- Back facade ----------
  rejilla(0.8, W - 0.8, 4.6, 6.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: ALU, nx: 2, ny: 2});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 7.6, 11.9, 1.1, 2.8, B, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
  pano('fondo', 1.5, 4.7, 0, 3.0, B + 0.02, 'metal', 0x6d7274);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 1.5, 4.7, i * 0.3, i * 0.3 + 0.03, B + 0.035, 'metal', 0x4d5153);
  }
  pano('fondo', 5.5, 6.5, 0, 2.2, B + 0.02, 'metal', 0x54585b);
  pano('fondo', 0.04, W - 0.04, 3.6, 3.72, B + 0.02, 'liso', 0x74746f);

  // ---------- Roof ----------
  techo(0.27, W - 0.27, 0.4, B - 0.23, R + 0.02, 'concreto', 0x9a9a95);
  // Skylights
  for (const z of [7.5, 12.5, 17.5]) {
    caja(4.6, 8.5, R, R + 0.25, z, z + 1.6, 'metal', 0xa7abab);
    techo(4.7, 8.4, z + 0.1, z + 1.5, R + 0.27, 'vidrio', 0x8fa3a8);
  }
  // Air-conditioning units and duct, below the parapet line
  for (const z of [9.0, 11.2]) {
    caja(10.3, 11.6, R, R + 0.65, z, z + 1.1, 'metal', 0xb9bcba);
    techo(10.5, 11.4, z + 0.15, z + 0.95, R + 0.665, 'metal', 0x4a4d4f);
  }
  caja(10.75, 11.15, R, R + 0.35, 12.3, 17.0, 'metal', 0xa3a7a7);
  // Roof access hatch
  caja(1.5, 2.7, R, R + 0.45, 19.5, 20.7, 'liso', 0x858680);
}
