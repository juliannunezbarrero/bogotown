export const medidas = { ancho: 10.1, fondo: 11.7, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 11.7;
  const BLANCO = 0xdedcd3, AZUL = 0x2b7192, AZULV = 0x2f6f9c, VERDE = 0x4a5a38;
  const REJA = 0xd9dbd8, OSCURO = 0x2a2b2d, LADR = 0x8a5a45, VID = 0x4d5964;

  // ---------- massing ----------
  caja(0.1, W, 2.95, 7.6, 0, D, 'liso', BLANCO);            // upper storeys
  caja(0.1, W, 0, 2.95, 1.2, D, 'liso', 0xcfcdc5);          // recessed ground floor
  caja(0, 0.1, 0, 7.6, 0, D, 'concreto', VERDE);            // mossy left party wall
  caja(0.1, W, 0, 0.08, 0, 1.2, 'liso', 0x44474a);          // shop threshold

  // moss and damp stains on the left wall
  for (let i = 0; i < 7; i++) {
    const z = 0.5 + i * 1.6, h = 0.7 + ((i * 5) % 4) * 0.45;
    pano('izq', z, z + 1.0, 7.5 - h, 7.5, -0 + 0.0, 'concreto', i % 2 ? 0x3c4a2e : 0x5d6845);
  }

  // ---------- roof and parapets ----------
  caja(0, W, 7.6, 7.85, 0, 0.3, 'liso', BLANCO);
  caja(0, W, 7.85, 8.3, -0.14, 0.3, 'liso', AZUL);
  caja(0, W, 7.8, 7.87, -0.18, 0, 'liso', 0x235d79);
  caja(0, 0.2, 7.6, 8.08, 0.3, D, 'concreto', 0x56603f);
  caja(W - 0.2, W, 7.6, 8.08, 0.3, D, 'concreto', 0xaaa79b);
  caja(0.2, W - 0.2, 7.6, 7.75, D - 0.2, D, 'concreto', 0xa09d92);
  inclinado(0.2, W - 0.2, 8.0, 0.3, 7.68, D - 0.2, 'concreto', 0x85857d);
  for (let i = 1; i < 20; i++) {
    const x = 0.2 + i * 0.485;
    inclinado(x - 0.04, x + 0.04, 8.03, 0.3, 7.71, D - 0.2, 'concreto', 0x6f706a);
  }

  // ---------- upper windows with blue frames and bars ----------
  const barras = (a0, a1, y0, y1, z, paso, col) => {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z, z + 0.025, 'metal', col);
    }
  };
  const vent = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: AZULV, grosor: 0.08, saliente: 0.08, nx: nx, ny: 1});
    barras(a0 + 0.08, a1 - 0.08, y0 + 0.05, y1 - 0.05, -0.06, 0.17, REJA);
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.07, y0, -0.11, 0, 'liso', AZULV);
  };
  // third storey
  vent(0.75, 3.1, 6.42, 7.48, 4);
  vent(4.25, 6.15, 6.42, 7.48, 3);
  vent(7.3, 9.45, 6.42, 7.48, 3);
  // second storey, exposed brick lintels
  const seg = [[0.8, 3.2, 4], [4.5, 6.4, 3], [7.6, 9.55, 3]];
  for (const s of seg) {
    vent(s[0], s[1], 4.27, 5.38, s[2]);
    caja(s[0], s[1], 5.39, 5.63, -0.03, 0, 'ladrillo', LADR);
    for (const y of [4.62, 5.0]) {
      caja(s[0] + 0.08, s[1] - 0.08, y, y + 0.025, -0.065, -0.035, 'metal', REJA);
    }
  }
  // open dark sash of the middle window
  pano('frente', 5.8, 6.3, 4.36, 5.3, -0.075, 'vidrio', 0x15181b);

  // white notice in the left window
  caja(1.5, 2.85, 4.3, 5.25, -0.12, 0, 'liso', 0xf0f0ec);
  aviso('frente', 1.5, 2.85, 4.9, 5.25, -0.13, 'hersa', {fondo: 0xf0f0ec, tinta: 0xb9bdc0});
  aviso('frente', 1.5, 2.85, 4.7, 4.9, -0.13, 'TEL: 6478296', {fondo: 0xf0f0ec, tinta: 0x222222});
  aviso('frente', 1.5, 2.85, 4.5, 4.7, -0.13, '320 9252626', {fondo: 0xf0f0ec, tinta: 0x222222});
  aviso('frente', 1.5, 2.85, 4.3, 4.5, -0.13, 'www.hersa.co', {fondo: 0xf0f0ec, tinta: 0x555555});

  // painted black horse between the windows
  const NEG = 0x17181a, zh = -0.02;
  const q = (a, b, c, d, col) => cuad([a[0], a[1], zh], [b[0], b[1], zh], [c[0], c[1], zh], [d[0], d[1], zh], 'liso', col);
  q([6.62, 4.62], [7.25, 4.62], [7.3, 5.0], [6.6, 5.05], NEG);
  q([6.6, 4.75], [6.85, 5.0], [6.72, 5.4], [6.52, 5.3], NEG);
  q([6.47, 5.0], [6.58, 4.98], [6.74, 5.42], [6.55, 5.42], NEG);
  q([6.62, 4.25], [6.7, 4.25], [6.78, 4.68], [6.63, 4.68], NEG);
  q([6.82, 4.32], [6.89, 4.3], [6.9, 4.68], [6.77, 4.68], NEG);
  q([7.04, 4.25], [7.12, 4.25], [7.2, 4.68], [7.04, 4.68], NEG);
  q([7.28, 4.27], [7.35, 4.27], [7.28, 4.72], [7.14, 4.68], NEG);
  q([7.4, 4.45], [7.5, 4.5], [7.42, 4.95], [7.26, 4.98], NEG);
  aviso('frente', 6.7, 7.24, 4.85, 5.0, -0.03, 'APEROS', {fondo: NEG, tinta: 0xf2f2ea});
  aviso('frente', 6.7, 7.24, 4.7, 4.85, -0.03, 'LA 127', {fondo: NEG, tinta: 0xf2f2ea});
  // white horse heads behind the right window bars
  for (const x of [7.78, 9.18]) {
    cuad([x, 4.4, -0.09], [x + 0.2, 4.4, -0.09], [x + 0.24, 4.85, -0.09], [x + 0.04, 4.95, -0.09], 'liso', 0xe6e2d6);
    cuad([x - 0.08, 4.5, -0.09], [x + 0.04, 4.46, -0.09], [x + 0.16, 4.8, -0.09], [x + 0.04, 4.88, -0.09], 'liso', 0xd5cfc1);
  }

  // ---------- sign band ----------
  caja(0.05, 3.1, 3.2, 4.14, -0.18, 0, 'liso', 0xe9e9e6);
  caja(3.1, 6.7, 3.2, 4.14, -0.18, 0, 'liso', 0x1b1b1c);
  caja(6.7, 9.85, 3.2, 4.14, -0.18, 0, 'liso', 0xe4e2de);
  aviso('frente', 0.05, 1.55, 3.45, 4.14, -0.19, 'HIKVISION', {fondo: 0xc3222b, tinta: 0xffffff});
  aviso('frente', 0.05, 1.55, 3.2, 3.45, -0.19, '320 9252626', {fondo: 0xc3222b, tinta: 0xffffff});
  aviso('frente', 1.6, 3.05, 3.42, 3.82, -0.19, 'hersa', {fondo: 0xe9e9e6, tinta: 0xc62b2f});
  aviso('frente', 1.9, 3.05, 3.23, 3.41, -0.19, 'hersa.com.co', {fondo: 0xe9e9e6, tinta: 0xc62b2f});
  cuad([2.3, 3.82, -0.2], [2.52, 3.92, -0.2], [2.45, 4.1, -0.2], [2.1, 4.08, -0.2], 'liso', 0x6fa83a);
  cuad([2.3, 3.82, -0.21], [2.4, 3.9, -0.21], [2.3, 4.02, -0.21], [2.2, 3.92, -0.21], 'liso', 0xe08a2c);
  aviso('frente', 3.2, 5.6, 3.46, 3.98, -0.19, 'APEROS LA 127', {fondo: 0x1b1b1c, tinta: 0xf5f2ea});
  aviso('frente', 3.8, 5.4, 3.24, 3.44, -0.19, '310 257 88 67', {fondo: 0x1b1b1c, tinta: 0xf5f2ea});
  // golden horses logo
  cuad([5.75, 3.35, -0.19], [6.15, 3.4, -0.19], [6.1, 3.85, -0.19], [5.85, 4.02, -0.19], 'liso', 0xb9802f);
  cuad([5.65, 3.62, -0.2], [5.8, 3.58, -0.2], [6.0, 3.9, -0.2], [5.85, 4.0, -0.2], 'liso', 0xd4a04a);
  cuad([6.15, 3.4, -0.19], [6.55, 3.5, -0.19], [6.4, 3.85, -0.19], [6.15, 4.0, -0.19], 'liso', 0xc99242);
  aviso('frente', 7.0, 9.4, 3.48, 3.88, -0.19, 'integral design', {fondo: 0xe4e2de, tinta: 0x6f7c68});
  aviso('frente', 6.8, 9.75, 3.24, 3.4, -0.19, 'integral_design  310 257 88 67', {fondo: 0xe4e2de, tinta: 0x55504e});
  cuad([7.2, 3.88, -0.2], [7.24, 3.86, -0.2], [7.85, 4.04, -0.2], [7.82, 4.08, -0.2], 'liso', 0xb8323a);
  cuad([7.82, 4.08, -0.2], [7.8, 4.04, -0.2], [8.35, 3.9, -0.2], [8.38, 3.93, -0.2], 'liso', 0xb8323a);

  // projecting canopy strip under the signs
  caja(0, 2.85, 2.95, 3.2, -0.3, 0, 'liso', 0x4b4644);
  caja(2.85, 3.95, 2.95, 3.2, -0.4, 0, 'liso', 0xb0372f);
  caja(3.95, W, 2.95, 3.2, -0.4, 0, 'liso', AZUL);
  aviso('frente', 2.5, 2.84, 2.98, 3.17, -0.31, '125-31', {fondo: 0xe8e8e2, tinta: 0x222222});

  // ---------- ground floor ----------
  caja(0.1, 0.35, 0, 2.95, 0, 1.2, 'liso', 0xd6d4cc);
  caja(3.55, 4.1, 0, 2.95, 0, 1.2, 'liso', 0xe2e1da);
  caja(6.2, 6.8, 0, 2.95, 0, 1.2, 'liso', BLANCO);
  caja(9.1, W, 0, 2.95, 0, 1.2, 'liso', BLANCO);

  // left shop: deep glazed front
  pano('frente', 0.35, 3.55, 0.08, 2.95, 1.19, 'liso', OSCURO);
  ventana('frente', 0.4, 1.55, 0.1, 2.45, 1.18, {vidrio: 0x2b3338, marco: 0x8d9294, nx: 1, ny: 2});
  ventana('frente', 1.55, 2.45, 0.1, 2.45, 1.18, {vidrio: 0x161b1f, marco: 0x8d9294, nx: 1, ny: 1});
  ventana('frente', 2.45, 3.5, 0.1, 2.45, 1.18, {vidrio: 0x3a4449, marco: 0xb9bcbb, nx: 2, ny: 2});
  caja(0.35, 3.55, 2.5, 2.95, 0.1, 0.25, 'metal', 0x5a5654);
  aviso('frente', 2.6, 2.95, 1.35, 1.75, 1.1, 'ABIERTO', {fondo: 0xeeeeea, tinta: 0xb02a2a});
  // folded white gate
  for (let i = 0; i < 6; i++) {
    const x = 3.0 + i * 0.1;
    caja(x, x + 0.03, 0.08, 2.5, 0.05 + (i % 2) * 0.08, 0.09 + (i % 2) * 0.08, 'metal', REJA);
  }
  for (const y of [0.15, 1.25, 2.4]) caja(3.0, 3.55, y, y + 0.04, 0.08, 0.14, 'metal', REJA);

  // vertical CITOFONOS sign on the pillar
  caja(3.62, 4.03, 0.35, 2.6, -0.04, 0, 'liso', 0xe9e9e4);
  aviso('frente', 3.64, 4.01, 2.36, 2.56, -0.05, 'VIDEO', {fondo: 0xe9e9e4, tinta: 0x2a2a2a});
  const letras = 'CITOFONOS';
  for (let i = 0; i < letras.length; i++) {
    const y = 2.33 - i * 0.215;
    aviso('frente', 3.7, 3.95, y - 0.21, y, -0.05, letras[i], {fondo: 0xe9e9e4, tinta: 0x2a2a2a});
  }

  // saddlery: barred window above the horse poster
  caja(4.1, 5.4, 0, 2.95, 0.25, 1.2, 'liso', 0xe4e2db);
  ventana('frente', 4.18, 5.32, 2.1, 2.85, 0.25, {vidrio: 0x2c3236, marco: REJA, nx: 2, ny: 1});
  barras(4.2, 5.3, 2.12, 2.83, 0.17, 0.14, REJA);
  caja(4.25, 5.25, 0.25, 1.98, 0.2, 0.25, 'liso', 0x8f9a86);
  pano('frente', 4.27, 5.23, 1.2, 1.96, 0.19, 'liso', 0xb7bfb4);
  const zp = 0.18;
  cuad([4.6, 0.55, zp], [5.2, 0.55, zp], [5.02, 1.45, zp], [4.7, 1.6, zp], 'liso', 0x6e3b22);
  cuad([4.42, 0.95, zp - 0.01], [4.62, 0.88, zp - 0.01], [4.92, 1.55, zp - 0.01], [4.62, 1.72, zp - 0.01], 'liso', 0x7d4528);
  cuad([4.64, 1.65, zp - 0.01], [4.74, 1.62, zp - 0.01], [4.72, 1.84, zp - 0.01], [4.68, 1.84, zp - 0.01], 'liso', 0x4b2818);
  cuad([4.53, 1.0, zp - 0.02], [4.57, 0.98, zp - 0.02], [4.75, 1.5, zp - 0.02], [4.7, 1.55, zp - 0.02], 'liso', 0xe6ddd0);
  aviso('frente', 4.27, 5.23, 0.27, 0.53, 0.17, 'APEROS LA 127', {fondo: 0x2a2320, tinta: 0xf2ecdc});

  // entrance door
  pano('frente', 5.4, 6.2, 0.08, 2.95, 1.19, 'liso', 0x1d1e20);
  ventana('frente', 5.45, 6.15, 2.2, 2.85, 1.18, {vidrio: 0x2a3034, marco: REJA, nx: 2});
  caja(5.42, 5.47, 0.08, 2.15, 0.3, 1.1, 'liso', 0xe2e2dd);
  caja(5.55, 6.1, 0.08, 2.1, 1.12, 1.2, 'metal', 0x34383b);
  caja(5.98, 6.03, 1.0, 1.15, 1.07, 1.12, 'metal', 0xb8b8b4);

  // right shop: glass behind a white security grille
  caja(6.8, 9.1, 0, 2.95, 0.4, 1.2, 'liso', 0x55585a);
  ventana('frente', 6.85, 9.05, 0.15, 2.85, 0.4, {vidrio: 0x333c42, marco: 0x9a9d9c, nx: 3, ny: 2});
  barras(6.8, 9.1, 0.08, 2.95, 0.08, 0.15, REJA);
  for (const y of [0.12, 0.8, 1.5, 2.2, 2.86]) caja(6.8, 9.1, y, y + 0.04, 0.07, 0.115, 'metal', REJA);
  for (const x of [6.8, 7.55, 8.3, 9.05]) caja(x, x + 0.05, 0.08, 2.95, 0.06, 0.12, 'metal', REJA);
  for (let i = 0; i < 15; i++) {
    const x = 6.88 + i * 0.147, y = i % 2 ? 1.05 : 1.75;
    caja(x, x + 0.13, y, y + 0.03, 0.075, 0.11, 'metal', REJA);
  }
  aviso('frente', 7.3, 8.3, 2.3, 2.6, 0.3, 'SE ARRIENDA', {fondo: 0xb23a37, tinta: 0xffffff});

  // grey painted plinths
  for (const c of [[0.1, 0.35], [3.55, 4.1], [6.2, 6.8], [9.1, W]]) {
    caja(c[0], c[1], 0, 0.18, -0.02, 0, 'concreto', 0x85857f);
  }

  // ---------- plaster stains on the facade ----------
  const manchas = [[3.45, 5.95, 0.5, 0.22], [6.5, 6.7, 0.4, 0.3], [0.2, 6.0, 0.35, 0.5], [9.6, 5.8, 0.3, 0.6]];
  for (const m of manchas) pano('frente', m[0], m[0] + m[2], m[1], m[1] + m[3], -0.008, 'liso', 0xd3d0c5);

  // ---------- back facade ----------
  for (const y of [3.95, 6.2]) {
    rejilla(0.6, W - 0.6, y, y + 1.2, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0xb9bab5, nx: 3, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }
  ventana('fondo', 1.2, 3.4, 1.0, 2.2, D, {vidrio: VID, marco: 0xb9bab5, nx: 3});
  ventana('fondo', 6.6, 8.8, 1.0, 2.2, D, {vidrio: VID, marco: 0xb9bab5, nx: 3});
  pano('fondo', 4.6, 5.5, 0, 2.15, D + 0, 'metal', 0x5d6467);
}
