export const medidas = { ancho: 26.1, fondo: 23.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 26.1, D = 23.6, H = 7.2;
  const XG = 8.9;    // boundary green / orange
  const XR = 25.1;   // right glass wall (fascia overhangs it)
  const F = -1.2;    // fascia front plane
  const mint = 0x86d093, green = 0x4fb845, greenDk = 0x3a9636;
  const orange = 0xe8744e, orangeDk = 0xcf4d24, joint = 0xc95f3d;
  const film = 0xc3cacb, filmLow = 0x8b9496, steel = 0x8d9496, dark = 0x2b3230;
  const wall = 0xc9c8c2, white = 0xf4f4f0;

  // ---------- MASSING ----------
  caja(0, XG, 0, 6.3, 0, D, 'liso', mint);
  caja(XG, XR, 0, 6.3, 0, D, 'liso', wall);

  // ---------- FASCIAS ----------
  caja(0, 1.4, 6.3, 6.75, 0, 0.3, 'liso', mint);
  caja(1.4, XG, 5.35, H, F, 0.35, 'liso', mint);
  caja(1.4, XG, 5.27, 5.35, F, 0, 'liso', green);
  pano('frente', 1.4, XG, 5.35, 5.62, F - 0.01, 'liso', green);
  caja(XG, W, 5.27, H, F, 0.35, 'liso', orange);
  caja(XG, W, 5.2, 5.27, F, 0, 'liso', orangeDk);
  caja(XR, W, 5.27, H, 0.35, D, 'liso', orange);
  caja(XR, W, 5.2, 5.27, 0, D, 'liso', orangeDk);

  // cladding joints
  pano('frente', XG, W, 5.8, 5.825, F - 0.01, 'liso', joint);
  for (let i = 1; i < 12; i++) {
    const x = XG + i * (W - XG) / 12;
    pano('frente', x - 0.01, x + 0.01, 5.27, 5.8, F - 0.01, 'liso', joint);
  }
  for (let i = 1; i < 4; i++) {
    const x = XG + i * (W - XG) / 4;
    pano('frente', x - 0.01, x + 0.01, 5.825, H, F - 0.01, 'liso', joint);
  }
  pano('der', F, D, 5.8, 5.825, W, 'liso', joint);
  for (let i = 1; i < 14; i++) {
    const z = F + i * (D - F) / 14;
    pano('der', z - 0.01, z + 0.01, 5.27, H, W, 'liso', joint);
  }
  pano('frente', 1.4, 3.2, 6.38, 6.4, F - 0.01, 'liso', 0x68b377);
  pano('frente', 7.6, XG, 6.38, 6.4, F - 0.01, 'liso', 0x68b377);
  pano('frente', XG - 0.015, XG + 0.015, 5.27, H, F - 0.012, 'liso', 0x8a6a50);
  // metal cappings
  caja(1.4, XG, H - 0.05, H, F - 0.03, F, 'metal', 0xa9dcb0);
  caja(XG, W, H - 0.05, H, F - 0.03, F, 'metal', 0xf09a78);
  // soffit downlights
  for (let i = 0; i < 6; i++) {
    const x = 10.4 + i * 2.8;
    caja(x - 0.12, x + 0.12, 5.17, 5.2, -0.75, -0.51, 'metal', white);
  }
  for (let i = 0; i < 3; i++) {
    const x = 2.6 + i * 2.5;
    caja(x - 0.12, x + 0.12, 5.24, 5.27, -0.75, -0.51, 'metal', white);
  }

  // ---------- NAT FRESH SIGN ----------
  caja(3.25, 7.55, 5.92, 6.96, F - 0.1, F, 'metal', 0x5b5f60);
  pano('frente', 3.33, 7.47, 6.0, 6.88, F - 0.11, 'liso', white);
  aviso('frente', 3.4, 4.85, 6.04, 6.84, F - 0.12, 'Nat', {fondo: 0xf4f4f0, tinta: 0xc8323a});
  aviso('frente', 5.5, 7.42, 6.04, 6.84, F - 0.12, 'Fresh', {fondo: 0xf4f4f0, tinta: 0x5f9e45});
  {
    const z = F - 0.125;
    cuad([4.88, 6.42, z], [5.02, 6.14, z], [5.34, 6.14, z], [5.48, 6.42, z], 'liso', 0xb9b9b4);
    cuad([4.95, 6.45, z], [5.12, 6.45, z], [5.08, 6.72, z], [4.98, 6.66, z], 'liso', 0xc8323a);
    cuad([5.16, 6.45, z], [5.4, 6.45, z], [5.42, 6.7, z], [5.24, 6.76, z], 'liso', 0x5f9e45);
  }

  // ---------- ARA SIGN ----------
  caja(12.05, 13.75, 5.86, 6.62, F - 0.06, F, 'liso', white);
  aviso('frente', 12.1, 13.6, 5.9, 6.58, F - 0.07, 'ara', {fondo: 0xf4f4f0, tinta: 0xd8322c});
  caja(13.3, 14.05, 5.86, 6.95, F - 0.06, F, 'liso', white);
  {
    const z = F - 0.02, z2 = F - 0.075;
    cuad([13.8, 6.1, z], [14.45, 5.78, z], [14.75, 6.4, z], [14.45, 7.08, z], 'liso', white);
    cuad([13.98, 6.2, z2], [14.22, 6.1, z2], [14.62, 6.5, z2], [14.42, 6.98, z2], 'liso', 0x7db83c);
    cuad([13.98, 6.18, z2], [14.1, 5.98, z2], [14.42, 5.86, z2], [14.24, 6.12, z2], 'liso', 0x2f8f4a);
    cuad([13.66, 6.15, z2], [13.9, 6.1, z2], [13.98, 6.5, z2], [13.76, 6.6, z2], 'liso', 0xe8743a);
    cuad([13.4, 6.7, z2], [13.62, 6.64, z2], [13.78, 6.76, z2], [13.56, 6.88, z2], 'liso', 0xd8322c);
    cuad([13.8, 6.72, z2], [13.86, 6.72, z2], [13.86, 6.79, z2], [13.8, 6.79, z2], 'liso', 0x222222);
  }

  // ---------- GREEN SHOP (NAT FRESH) ----------
  pano('frente', 0, 1.4, 3.25, 3.28, -0.01, 'liso', 0x68b377);
  pano('frente', 0, 1.4, 5.0, 5.03, -0.01, 'liso', 0x68b377);
  caja(1.4, 1.75, 0, 5.27, -0.18, 0, 'liso', green);
  rejilla(1.75, XG - 0.1, 3.2, 5.25, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: 0x46544f, marco: 0x9aa5a0, grosor: 0.05});
  });
  aviso('frente', 2.35, 3.15, 3.55, 4.05, -0.1, 'Nat', {fondo: 0x46544f, tinta: 0xc0483f});
  aviso('frente', 3.35, 4.45, 3.55, 4.05, -0.1, 'Fresh', {fondo: 0x46544f, tinta: 0x6fae55});
  // ground floor openings
  ventana('frente', 1.75, 3.5, 0.05, 2.85, -0.02, {vidrio: dark, marco: greenDk, nx: 2});
  ventana('frente', 3.5, 6.1, 0.05, 2.85, -0.02, {vidrio: 0x1f2523, marco: greenDk});
  ventana('frente', 6.1, XG - 0.1, 0.05, 2.85, -0.02, {vidrio: dark, marco: greenDk, nx: 2});
  for (const x of [3.5, 6.1]) caja(x - 0.07, x + 0.07, 0, 2.95, -0.14, 0, 'metal', greenDk);
  caja(1.75, XG, 2.85, 3.2, -0.1, 0, 'liso', green);
  aviso('frente', 2.2, 2.75, 1.6, 2.1, -0.11, 'OFERTA', {fondo: 0xf0e23c, tinta: 0x333333});
  // wall kiosk on the narrow left strip
  caja(0.55, 1.25, 0, 1.85, -0.3, 0, 'metal', 0xc9d2c8);
  pano('frente', 0.65, 1.15, 1.2, 1.6, -0.31, 'liso', 0x3b4543);
  pano('frente', 0.65, 1.15, 0.7, 0.9, -0.31, 'liso', green);

  // curved light green awning
  {
    const c = 0xc6dd8c;
    const pts = [[3.2, 0], [3.12, -0.55], [2.95, -1.05], [2.7, -1.4], [2.5, -1.45]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      inclinado(0.05, XG - 0.05, b[0], b[1], a[0], a[1], 'liso', c);
      for (const x of [0.05, XG - 0.05]) {
        cuad([x, 2.5, a[1]], [x, a[0], a[1]], [x, b[0], b[1]], [x, 2.5, b[1]], 'liso', 0xb2cb78);
      }
    }
    for (const x of [0.1, 3.0, 5.9, XG - 0.14]) {
      caja(x, x + 0.04, 2.5, 2.54, -1.44, 0, 'metal', 0xdfe6da);
    }
    caja(0.05, XG - 0.05, 2.5, 2.54, -1.45, -1.41, 'metal', 0xdfe6da);
  }

  // ---------- ORANGE SHOP (ARA): GLASS CURTAIN WALL ----------
  caja(XG, 11.9, 0, 0.12, -0.08, 0, 'liso', white);
  caja(15.5, XR, 0, 0.12, -0.08, 0, 'liso', white);
  const ejes = [XG + 0.05, 10.2, 11.9, 12.75, 14.1, 15.5];
  for (let i = 1; i <= 7; i++) ejes.push(15.5 + i * (XR - 15.5) / 7);
  for (let i = 0; i < ejes.length - 1; i++) {
    const a = ejes[i] + 0.02, b = ejes[i + 1] - 0.02;
    const esquina = i === ejes.length - 2;
    const puerta = i >= 2 && i <= 4;
    pano('frente', a, b, 3.12, 5.2, -0.03, 'vidrio', esquina ? 0x77858a : film);
    if (!puerta) {
      pano('frente', a, b, 0.95, 3.08, -0.03, 'vidrio', esquina ? 0x64737a : film);
      pano('frente', a, b, 0.12, 0.95, -0.03, 'vidrio', filmLow);
    }
  }
  caja(XG, XR, 3.08, 3.12, -0.05, 0, 'metal', 0xa4abac);
  // steel fins and glass clamps
  for (let i = 0; i < ejes.length; i++) {
    if (i === 3) continue;
    const x = Math.min(ejes[i], XR - 0.04);
    const base = i === 4 ? 2.4 : 0;
    caja(x - 0.035, x + 0.035, base, 5.2, -0.16, 0, 'metal', steel);
    for (const y of [1.0, 3.0, 3.2]) {
      if (y > base) caja(x - 0.12, x + 0.12, y - 0.025, y + 0.025, -0.18, -0.02, 'metal', 0xb4babb);
    }
  }
  // entrance: sliding opening + framed glass door + dark transom
  pano('frente', 11.94, 15.46, 2.45, 3.08, -0.04, 'vidrio', 0x39413f);
  ventana('frente', 11.95, 14.0, 0.02, 2.45, -0.04, {vidrio: 0x2a2a26, marco: 0xd9dcda, nx: 2});
  ventana('frente', 14.1, 15.45, 0.02, 2.45, -0.04, {vidrio: 0x5a6462, marco: white, grosor: 0.12});
  caja(11.9, 15.5, 2.42, 2.52, -0.2, 0, 'metal', 0xcfd3d2);
  caja(12.8, 13.15, 2.52, 2.66, -0.16, 0, 'metal', white);
  aviso('frente', 14.35, 14.95, 1.2, 1.95, -0.12, 'ara', {fondo: 0xe8743a, tinta: 0xffffff});
  aviso('frente', 14.3, 14.75, 0.35, 0.8, -0.12, 'ara', {fondo: 0x9ccb5a, tinta: 0xffffff});

  // green promotional panel
  caja(10.24, 11.85, 0.12, 2.6, -0.09, 0, 'liso', 0xa9d673);
  aviso('frente', 10.4, 11.2, 2.0, 2.4, -0.1, 'En ara', {fondo: 0xa9d673, tinta: 0xffffff});
  aviso('frente', 10.5, 11.6, 1.35, 2.0, -0.1, 'SÍ', {fondo: 0xa9d673, tinta: 0xffffff});
  pano('frente', 10.7, 11.35, 0.95, 1.3, -0.1, 'liso', 0xd8432c);
  aviso('frente', 10.35, 11.75, 0.55, 0.88, -0.1, 'te alcanza', {fondo: 0xa9d673, tinta: 0xffffff});
  aviso('frente', 10.35, 11.75, 0.22, 0.55, -0.1, 'para TODO', {fondo: 0xa9d673, tinta: 0xffffff});

  // framed posters
  const carteles = [[15.95, 16.7, 0x2f6fb5], [19.0, 19.75, 0xe9e4d8], [20.4, 20.9, 0xd5e6dc], [22.55, 23.25, 0xefe3cf]];
  for (const [a, b, c] of carteles) {
    caja(a, b, 1.15, 2.35, -0.08, 0, 'liso', 0xd96a3c);
    pano('frente', a + 0.04, b - 0.04, 1.25, 2.25, -0.09, 'liso', c);
    const w = (b - a - 0.2) / 2;
    for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
      const x = a + 0.08 + j * (w + 0.04), y = 1.35 + k * 0.4;
      const col = c === 0x2f6fb5 ? (k ? 0x5e9bd6 : 0xdfe9f2) : ((j + k) % 2 ? 0xb5583a : 0x6d7f6a);
      pano('frente', x, x + w, y, y + 0.3, -0.1, 'liso', col);
    }
  }

  // ---------- RIGHT SIDE ----------
  // glazed return at the corner
  for (let i = 0; i < 4; i++) {
    const z0 = 0.04 + i * 1.4, z1 = z0 + 1.36;
    pano('der', z0, z1, 3.12, 5.2, XR + 0.03, 'vidrio', i === 0 ? 0x77858a : film);
    pano('der', z0, z1, 0.95, 3.08, XR + 0.03, 'vidrio', i === 0 ? 0x64737a : film);
    pano('der', z0, z1, 0.12, 0.95, XR + 0.03, 'vidrio', filmLow);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 0.04 + i * 1.4;
    caja(XR, XR + 0.16, 0, 5.2, z - 0.035, z + 0.035, 'metal', steel);
  }
  caja(XR, XR + 0.05, 3.08, 3.12, 0, 5.64, 'metal', 0xa4abac);
  caja(XR, XR + 0.08, 0, 0.12, 0, D, 'liso', white);
  // panelled wall towards the back
  for (let i = 1; i < 7; i++) {
    const z = 5.64 + i * (D - 5.64) / 7;
    pano('der', z - 0.012, z + 0.012, 0.12, 5.2, XR + 0.01, 'liso', 0x9c9c97);
  }
  pano('der', 5.7, D, 3.09, 3.11, XR + 0.01, 'liso', 0x9c9c97);
  for (let i = 0; i < 3; i++) {
    const z = 8.6 + i * 5.1;
    ventana('der', z, z + 1.8, 3.7, 4.6, XR + 0.01, {vidrio: 0x5d6b70, marco: steel, nx: 2});
  }

  // ---------- BACK ----------
  pano('fondo', 0, XG, 0, 6.3, D - 0.0, 'concreto', 0xb9bab2);
  for (let i = 0; i < 6; i++) {
    const x = 1.6 + i * 4.0;
    ventana('fondo', x, x + 1.8, 3.8, 4.7, D - 0.08, {vidrio: 0x5d6b70, marco: steel, nx: 2});
  }
  caja(11.5, 14.7, 0, 3.0, D - 0.1, D, 'metal', 0x8b9092);
  caja(4.0, 5.0, 0, 2.2, D - 0.1, D, 'metal', 0x6f7677);

  // ---------- ROOF ----------
  // parapets
  caja(0, 0.2, 6.3, 6.75, 0.3, D, 'liso', mint);
  caja(0.2, XR, 6.3, 6.75, D - 0.2, D, 'liso', wall);
  caja(XG - 0.1, XG + 0.1, 6.3, 6.85, 0.35, D - 0.2, 'concreto', 0xb5b3ab);
  // shallow metal roofs behind the parapets
  const zm = 12;
  for (const [a, b] of [[0.2, XG - 0.1], [XG + 0.1, XR]]) {
    inclinado(a, b, 6.32, 0.35, 6.78, zm, 'metal', 0x8f9698);
    inclinado(a, b, 6.32, D - 0.2, 6.78, zm, 'metal', 0x858c8e);
    caja(a, b, 6.3, 6.82, zm - 0.12, zm + 0.12, 'metal', 0x7a8183);
  }
  // translucent skylights following the slope
  for (const x of [3.8, 12.5, 16.5, 20.5]) {
    inclinado(x, x + 0.9, 6.445, 3, 6.725, 10, 'vidrio', 0xc8d6d8);
  }
  // rooftop equipment
  caja(4.5, 6.0, 6.3, 7.1, 17.5, 18.7, 'metal', 0xb8bdbd);
  caja(14.0, 15.6, 6.3, 7.15, 17.5, 18.9, 'metal', 0xb8bdbd);
  caja(18.0, 19.6, 6.3, 7.15, 17.5, 18.9, 'metal', 0xb8bdbd);
}
