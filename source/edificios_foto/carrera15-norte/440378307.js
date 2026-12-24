export const medidas = { ancho: 25.5, fondo: 24.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe3d69b, AZ = 0x6885a4, AZO = 0x486588, NAVY = 0x18284e;
  const VID = 0x4a5a64, OSC = 0x2b2d30, MAR = 0x46342f, BLA = 0xe9eaea;
  const GRIS = 0xb9bab6, TEJA = 0xa3a8aa, MAD = 0x8d6a48;

  // ===== PET US / SILVERAGRO: volumes =====
  caja(0, 9.8, 2.9, 6.7, 0, 24.2, 'liso', AZ);
  caja(0, 6.1, 0, 2.9, 0.2, 24.2, 'liso', AZ);
  caja(6.1, 9.8, 0, 2.9, 1.8, 24.2, 'liso', AZ);
  caja(9.8, 13.2, 0, 6.7, 1.0, 24.2, 'liso', AZ);
  // light grey party wall on the right side, blank left wall and back
  caja(13.2, 13.25, 0, 6.7, 1.7, 24.2, 'concreto', GRIS);
  pano('fondo', 0, 13.2, 0, 6.7, 24.22, 'concreto', 0xb3b0a6);

  // yellow fascias with blue coping
  caja(0, 9.9, 5.8, 7.2, -0.35, 0.3, 'liso', AM);
  caja(0, 9.95, 7.2, 7.3, -0.4, 0.35, 'liso', AZO);
  caja(9.8, 13.25, 5.8, 7.05, 0.7, 1.4, 'liso', AM);
  caja(9.8, 13.25, 7.05, 7.12, 0.66, 1.44, 'liso', 0xcfc38d);
  caja(9.6, 9.9, 5.8, 7.2, 0.3, 1.4, 'liso', AM);
  // parapets and roof
  caja(0, 0.2, 6.7, 7.05, 0.3, 24.2, 'concreto', GRIS);
  caja(13.05, 13.25, 6.7, 7.0, 1.4, 24.2, 'concreto', GRIS);
  caja(0.2, 13.05, 6.7, 7.0, 24.0, 24.2, 'concreto', GRIS);
  techo(0.2, 13.05, 1.4, 24.0, 6.73, 'metal', 0x9a9d9c);
  for (let i = 0; i < 12; i++) {
    const x = 0.8 + i * 1.05;
    caja(x, x + 0.06, 6.7, 6.79, 1.5, 23.9, 'metal', 0x868a8a);
  }
  for (let i = 0; i < 3; i++) {
    caja(3 + i * 3, 4.2 + i * 3, 6.7, 6.9, 9, 11.4, 'metal', 0x8b9092);
    techo(3.1 + i * 3, 4.1 + i * 3, 9.1, 11.3, 6.92, 'vidrio', 0x9fb2ba);
  }

  // projecting yellow portal: beam and column
  caja(0, 9.95, 2.88, 3.2, -0.35, 0.2, 'liso', AM);
  caja(9.3, 9.95, 0, 2.88, -0.35, 0.45, 'liso', AM);
  caja(9.8, 9.95, 2.88, 5.8, -0.3, 1.0, 'liso', AM);

  // vertical timber screen
  caja(5.4, 9.8, 3.2, 5.8, -0.1, 0, 'liso', 0x47311f);
  for (let i = 0; i < 26; i++) {
    const x = 5.42 + i * 0.169;
    caja(x, x + 0.085, 3.2, 5.8, -0.24, -0.1, 'liso', MAD);
  }

  // PET US logo: irregular yellow blob
  const blob = [
    [1.75, 5.35], [2.0, 5.52], [2.4, 5.5], [2.75, 5.36], [3.2, 5.38], [3.65, 5.3],
    [3.95, 5.02], [4.0, 4.65], [3.92, 4.25], [3.95, 3.9], [3.7, 3.55], [3.25, 3.42],
    [2.7, 3.4], [2.2, 3.5], [1.95, 3.8], [1.93, 4.2], [1.8, 4.6], [1.65, 5.0]
  ];
  const n = blob.length;
  for (let i = 0; i < n; i++) {
    const a = blob[i], b = blob[(i + 1) % n];
    cuad([a[0], a[1], -0.07], [b[0], b[1], -0.07], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', 0xc9bc7c);
    cuad([2.85, 4.45, -0.07], [a[0], a[1], -0.07], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.07], [b[0], b[1], -0.07], 'liso', 0xe6dc9d);
  }
  aviso('frente', 1.98, 3.72, 4.48, 5.26, -0.09, 'PET', {fondo: 0xe6dc9d, tinta: NAVY});
  aviso('frente', 2.25, 3.65, 3.66, 4.44, -0.09, 'US', {fondo: 0xe6dc9d, tinta: NAVY});
  aviso('frente', 4.1, 5.15, 3.5, 3.75, -0.02, 'SILVERAGRO', {fondo: AZ, tinta: 0xf0f0ea});
  aviso('frente', 6.7, 9.45, 6.2, 6.75, -0.37, 'SILVERAGRO', {fondo: AM, tinta: 0x8d9096});
  // small spotlights under the fascia
  for (let i = 0; i < 4; i++) caja(0.9 + i * 1.3, 1.0 + i * 1.3, 5.68, 5.8, -0.25, -0.15, 'metal', 0xe0e0dc);
  // floodlight on the coping
  caja(3.4, 3.46, 7.3, 7.5, -0.1, -0.04, 'metal', OSC);
  caja(3.28, 3.58, 7.45, 7.57, -0.3, -0.04, 'metal', OSC);

  // ground floor: mural
  pano('frente', 0.25, 2.05, 0.1, 2.75, 0.17, 'liso', 0xb8473a);
  cuad([0.25, 0.1, 0.15], [1.2, 0.1, 0.15], [0.7, 1.0, 0.15], [0.25, 1.5, 0.15], 'liso', 0x5f7f9c);
  cuad([1.15, 0.1, 0.14], [1.85, 0.1, 0.14], [1.75, 0.85, 0.14], [1.25, 0.85, 0.14], 'liso', 0x7d5f50);
  cuad([1.2, 0.85, 0.13], [1.8, 0.85, 0.13], [1.88, 1.4, 0.13], [1.12, 1.4, 0.13], 'liso', 0x94776a);
  aviso('frente', 0.95, 1.95, 2.15, 2.45, 0.14, 'PET US', {fondo: 0xb8473a, tinta: 0xf3e9dc});
  // shopfronts
  ventana('frente', 2.2, 3.95, 0.12, 2.65, 0.2, {vidrio: VID, marco: 0x59636b, nx: 2});
  ventana('frente', 4.05, 5.85, 0.12, 2.65, 0.2, {vidrio: VID, marco: 0x59636b, nx: 2});
  caja(2.15, 5.9, 2.65, 2.88, 0.05, 0.2, 'metal', 0x7b8d9e);
  // recessed entrance
  ventana('frente', 6.25, 7.9, 0.05, 2.7, 1.8, {vidrio: 0x2f383e, marco: OSC, nx: 2});
  ventana('frente', 8.0, 9.6, 0.05, 2.7, 1.8, {vidrio: 0x36424a, marco: OSC, nx: 2});
  pano('frente', 8.15, 8.65, 0.5, 1.7, 1.7, 'liso', 0x3e6ca8);
  caja(6.1, 9.3, 0, 0.05, 0.2, 1.8, 'concreto', 0x8a8780);

  // right bay: windows, yellow plinth and round window
  ventana('frente', 10.05, 11.25, 0.6, 2.75, 1.0, {vidrio: VID, marco: 0x59636b});
  ventana('frente', 11.5, 13.0, 0.6, 2.75, 1.0, {vidrio: VID, marco: 0x59636b, nx: 2});
  pano('frente', 10.35, 10.85, 1.2, 2.1, 0.92, 'liso', 0xc9d4da);
  pano('frente', 11.65, 12.15, 1.4, 2.3, 0.92, 'liso', 0xb65445);
  caja(9.95, 13.25, 0, 0.5, 0.4, 1.0, 'liso', AM);
  const cx = 11.45, cy = 4.5, N = 24, ro = 1.0, ri = 0.78;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, m = (a + b) / 2;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + ri * ca, cy + ri * sa, 0.88], [cx + ro * ca, cy + ro * sa, 0.88], [cx + ro * cb, cy + ro * sb, 0.88], [cx + ri * cb, cy + ri * sb, 0.88], 'liso', 0xe6da92);
    cuad([cx + ro * ca, cy + ro * sa, 0.88], [cx + ro * cb, cy + ro * sb, 0.88], [cx + ro * cb, cy + ro * sb, 1.0], [cx + ro * ca, cy + ro * sa, 1.0], 'liso', 0xcabd7c);
    cuad([cx + ri * ca, cy + ri * sa, 0.88], [cx + ri * cb, cy + ri * sb, 0.88], [cx + ri * cb, cy + ri * sb, 1.0], [cx + ri * ca, cy + ri * sa, 1.0], 'liso', 0xb9ad70);
    cuad([cx, cy, 0.96], [cx + ri * ca, cy + ri * sa, 0.96], [cx + ri * Math.cos(m), cy + ri * Math.sin(m), 0.96], [cx + ri * cb, cy + ri * sb, 0.96], 'vidrio', 0x6f8580);
  }

  // rear windows
  rejilla(0.8, 12.4, 0.6, 6.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1, 24.22, {vidrio: VID, marco: 0x6b6f70, nx: 2, saliente: 0.05});
  }, {margenX: 0.6, margenY: 0.45});

  // ===== AUTO PAN: set-back volume =====
  const zf = 4.5, zb = 20, zr = 10, yr = 7.4;
  caja(13.25, 23, 0, 6.0, zf, zb, 'liso', MAR);
  inclinado(13.25, 23.15, 6.05, 4.2, yr, zr, 'metal', TEJA);
  inclinado(13.25, 23.15, yr, zr, 6.0, 20.2, 'metal', TEJA);
  cuad([23, 6, zf], [23, yr, zr], [23, 6, zb], [23, 6, zr], 'liso', MAR);
  cuad([13.27, 6, zf], [13.27, yr, zr], [13.27, 6, zb], [13.27, 6, zr], 'concreto', GRIS);
  caja(13.25, 23.15, 5.92, 6.05, 4.2, 4.5, 'metal', 0x85898b);
  caja(13.25, 23.15, yr - 0.06, yr + 0.05, zr - 0.12, zr + 0.12, 'metal', 0x8d9294);
  // standing seams
  for (let i = 0; i < 20; i++) {
    const x = 13.5 + i * 0.5;
    if (x < 16.1 || x > 20.3) {
      cuad([x, 6.07, 4.2], [x + 0.06, 6.07, 4.2], [x + 0.06, yr + 0.02, zr], [x, yr + 0.02, zr], 'metal', 0x83888a);
    }
    cuad([x, yr + 0.02, zr], [x + 0.06, yr + 0.02, zr], [x + 0.06, 6.02, 20.2], [x, 6.02, 20.2], 'metal', 0x83888a);
  }

  // white projecting sign volume with its own roof
  caja(16.3, 20.1, 3.05, 6.0, 3.8, zf, 'liso', BLA);
  inclinado(16.15, 20.25, 6.02, 3.55, yr + 0.05, zr, 'metal', 0xafb4b5);
  caja(16.15, 20.25, 5.92, 6.02, 3.55, 3.85, 'metal', 0x90969a);
  for (const x of [16.15, 20.25])
    cuad([x, 5.92, 3.55], [x, 6.02, 3.55], [x, yr + 0.05, zr], [x, yr - 0.1, zr], 'metal', 0x90969a);
  for (let i = 0; i < 8; i++) {
    const x = 16.4 + i * 0.5;
    cuad([x, 6.04, 3.55], [x + 0.06, 6.04, 3.55], [x + 0.06, yr + 0.07, zr], [x, yr + 0.07, zr], 'metal', 0x8d9294);
  }
  // AUTO PAN lettering and looping line
  aviso('frente', 16.8, 18.7, 4.88, 5.42, 3.77, 'AUTO', {fondo: BLA, tinta: 0x1c1c1e});
  aviso('frente', 17.45, 18.9, 4.02, 4.56, 3.77, 'PAN', {fondo: BLA, tinta: 0x1c1c1e});
  const linea = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, 3.75, 3.8, 'liso', 0x1c1c1e);
  linea(16.75, 19.2, 4.7, 4.76);
  linea(18.75, 19.2, 5.12, 5.18);
  linea(19.2, 19.26, 4.76, 5.12);
  linea(16.69, 16.75, 4.3, 4.7);
  linea(16.75, 17.4, 4.24, 4.3);
  linea(18.85, 18.9, 5.3, 5.5);
  linea(19.0, 19.05, 5.3, 5.5);
  const cols = [0x4a4a4c, 0xb8432f, 0xe08a3c];
  for (let i = 0; i < 3; i++) {
    const x = 19.12 + i * 0.26, y = 4.12, r = 0.12;
    cuad([x - r, y, 3.77], [x, y + r, 3.77], [x + r, y, 3.77], [x, y - r, 3.77], 'liso', cols[i]);
  }

  // upper windows
  ventana('frente', 13.95, 15.85, 3.7, 5.2, zf, {vidrio: 0x7d8a90, marco: 0x2a2523, grosor: 0.1});
  ventana('frente', 20.75, 22.4, 3.7, 5.2, zf, {vidrio: 0x7d8a90, marco: 0x2a2523, grosor: 0.1});

  // ground floor glazing
  for (let i = 0; i < 5; i++) {
    const a = 13.5 + i * 1.9;
    ventana('frente', a, a + 1.75, i === 2 ? 0.05 : 0.4, 2.75, zf, {vidrio: 0x39444a, marco: OSC, nx: 2});
  }
  // terrace canopy, posts, planters and glass screen
  caja(13.25, 23, 2.95, 3.1, 0.6, zf, 'metal', 0x3b3f43);
  caja(13.25, 23, 2.82, 2.95, 0.6, 0.72, 'metal', OSC);
  for (let i = 0; i < 5; i++) {
    const x = 13.3 + i * 2.39;
    caja(x, x + 0.12, 0, 2.95, 0.62, 0.74, 'metal', OSC);
    caja(x, x + 0.08, 2.83, 2.95, 0.72, zf, 'metal', OSC);
  }
  caja(13.25, 20.45, 0, 0.45, 0.65, 1.05, 'liso', 0x303234);
  caja(13.45, 20.4, 0.45, 1.05, 0.78, 1.0, 'liso', 0x596b3d);
  baranda('frente', 13.4, 20.45, 0.45, 0.7, {alto: 1.0, color: OSC, vidrio: 0x8fa39c});
  caja(20.45, 22.95, 0, 0.45, 0.65, 1.05, 'liso', 0x303234);
  caja(20.5, 22.9, 0.45, 1.05, 0.78, 1.0, 'liso', 0x596b3d);
  baranda('frente', 20.45, 22.95, 0.45, 0.7, {alto: 1.0, color: OSC, vidrio: 0x8fa39c});
  caja(22.6, 22.95, 0, 0.45, 1.05, 3.2, 'liso', 0x303234);
  baranda('der', 1.05, 3.2, 0.45, 22.9, {alto: 1.0, color: OSC, vidrio: 0x8fa39c});

  // right side and back of Auto Pan
  ventana('der', 4.9, 6.6, 3.6, 5.3, 23, {vidrio: VID, marco: OSC, nx: 2});
  ventana('der', 4.9, 6.6, 0.4, 2.7, 23, {vidrio: VID, marco: OSC, nx: 2});
  for (let i = 0; i < 3; i++) {
    ventana('der', 13 + i * 2.2, 14.3 + i * 2.2, 4.9, 5.7, 23, {vidrio: VID, marco: OSC});
    ventana('fondo', 14.2 + i * 3, 16.2 + i * 3, 3.7, 5.2, zb, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', 14.2 + i * 3, 16.2 + i * 3, 0.9, 2.5, zb, {vidrio: VID, marco: OSC, nx: 2});
  }

  // side passage: low annex with lean-to roof and white boundary wall
  caja(23, 25.4, 0, 3.4, 7, 19, 'liso', 0x5a4a43);
  cuad([23, 4.7, 6.8], [25.45, 3.42, 6.8], [25.45, 3.42, 19.1], [23, 4.7, 19.1], 'metal', TEJA);
  cuad([23, 3.4, 7], [25.4, 3.4, 7], [25.4, 3.45, 7], [23, 4.7, 7], 'vidrio', 0x56636a);
  cuad([23, 3.4, 19], [25.4, 3.4, 19], [25.4, 3.45, 19], [23, 4.7, 19], 'liso', 0x5a4a43);
  ventana('frente', 23.15, 24.95, 0.05, 3.1, 7, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  caja(25.15, 25.4, 0, 2.4, 1.2, 7, 'liso', 0xdededa);
  caja(24.75, 25.15, 0, 1.4, 1.2, 1.4, 'liso', 0x5b332c);
}
