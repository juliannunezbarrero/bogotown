export const medidas = { ancho: 41.5, fondo: 36.5, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1c2ba3, AZUL2 = 0x141f7c, BLANCO = 0xc9ccce, JUNTA = 0x8f9497;
  const VID = 0x8b999d, VIDOSC = 0x4d5a60, MET = 0xb3b9bb, PIEDRA = 0x5b5b5f;
  const SOF = 0x3b3d41, FASCIA = 0xc4c6c7, ROJO = 0xd0252f;
  const L = 1.3, R = 41.1, B = 36.2;

  // ---------- Main volumes ----------
  caja(L, R, 0, 3.5, 0, B, 'ladrillo', PIEDRA);
  caja(L, R, 3.5, 19.4, 0, B, 'liso', BLANCO);

  // ---------- Roof slab and tapered overhanging prow ----------
  caja(10.5, 41.5, 19.4, 21.5, -0.6, 36.5, 'liso', FASCIA);
  caja(L, 10.5, 19.4, 21.5, 0, 36.5, 'liso', FASCIA);
  cuad([0,20.9,-1.5],[10.5,19.4,-0.6],[10.5,21.5,-0.6],[0,21.5,-1.5],'liso',FASCIA);
  cuad([0,21.5,-1.5],[10.5,21.5,-0.6],[10.5,21.5,0],[0,21.5,0],'liso',0xa9acae);
  cuad([0,20.9,-1.5],[10.5,19.4,-0.6],[10.5,19.4,0],[L,20.5,0],'liso',SOF);
  cuad([0,20.9,-1.5],[0,20.9,36.5],[0,21.5,36.5],[0,21.5,-1.5],'liso',0x9fa3a6);
  cuad([0,20.9,-1.5],[L,20.5,0],[L,20.5,36.5],[0,20.9,36.5],'liso',SOF);
  techo(0, L, 0, 36.5, 21.5, 'liso', 0xa9acae);
  cuad([0,20.9,36.5],[L,20.5,36.5],[L,21.5,36.5],[0,21.5,36.5],'liso',FASCIA);
  // fascia joints
  for (let x = 12; x < 41; x += 1.75) pano('frente', x, x + 0.04, 19.4, 21.5, -0.62, 'liso', JUNTA);
  for (let x = 1.75; x < 10.5; x += 1.75) {
    const k = x / 10.5, z = -1.52 + 0.9 * k, yb = 20.9 - 1.5 * k;
    cuad([x,yb,z],[x+0.04,yb,z],[x+0.04,21.5,z],[x,21.5,z],'liso',JUNTA);
  }
  for (let z = 2; z < 36; z += 2.4) pano('der', z, z + 0.04, 19.4, 21.5, 41.49, 'liso', JUNTA);
  caja(10.5, 41.5, 19.32, 19.42, -0.6, 0, 'liso', SOF);

  // ---------- Roof deck and equipment ----------
  techo(1.6, 41, 0.6, 36, 21.53, 'concreto', 0x85878a);
  caja(26, 33, 21.5, 23.2, 17, 24, 'concreto', 0xa9aaa8);
  pano('frente', 28, 29, 21.55, 23, 16.97, 'metal', 0x5d6468);
  for (let i = 0; i < 4; i++) {
    caja(12 + i * 3, 13.8 + i * 3, 21.5, 22.5, 20, 21.6, 'metal', 0x9da2a4);
    techo(12.3 + i * 3, 13.5 + i * 3, 20.2, 21.4, 22.52, 'metal', 0x4a4e51);
  }

  // ---------- Front: glazed corner ----------
  pano('frente', L, 10.8, 0.3, 19.4, -0.03, 'vidrio', VID);
  cuad([L,19.4,-0.03],[10.5,19.4,-0.03],[10.5,19.41,-0.03],[L,20.5,-0.03],'vidrio',VID);
  for (let y = 3.9; y < 20.2; y += 0.56) {
    const fin = y > 19.35 ? L + (20.45 - y) / 1.1 * 9.2 : 10.8;
    caja(L, fin, y, y + 0.06, -0.12, 0, 'metal', MET);
  }
  for (const y of [3.5, 7.6, 11.7, 15.8]) caja(L, 10.8, y, y + 0.22, -0.1, 0, 'metal', 0x8b9294);
  for (let i = 0; i <= 5; i++) {
    const x = L + i * 1.86;
    caja(x, x + 0.08, 0, i < 4 ? 19.8 : 19.4, -0.09, 0, 'metal', 0x9aa1a3);
  }
  caja(L, 10.8, 0, 0.35, -0.1, 0, 'liso', PIEDRA);
  for (const y of [1.2, 2.2]) caja(L, 10.8, y, y + 0.06, -0.1, 0, 'metal', MET);

  // ---------- Left side: glazing, then white cladding ----------
  const ZG = 21;
  pano('izq', 0, ZG, 0.3, 20.5, L - 0.03, 'vidrio', VID);
  for (let y = 3.9; y < 20.4; y += 0.56) caja(L - 0.12, L, y, y + 0.06, 0, ZG, 'metal', MET);
  for (const y of [3.5, 7.6, 11.7, 15.8]) caja(L - 0.1, L, y, y + 0.22, 0, ZG, 'metal', 0x8b9294);
  for (let i = 0; i <= 11; i++) {
    const z = i * (ZG - 0.08) / 11;
    caja(L - 0.09, L, 0, 20.4, z, z + 0.08, 'metal', 0x9aa1a3);
  }
  caja(L - 0.1, L, 0, 0.35, 0, 5, 'liso', PIEDRA);
  // white slanted entrance portal
  caja(0.9, L, 3.3, 4.1, 3.2, 13.5, 'liso', 0xd9dbdb);
  cuad([0.9,3.3,3.2],[0.9,3.3,6.2],[0.9,0,4.4],[0.9,0,3.8],'liso',0xd9dbdb);
  cuad([0.9,3.3,3.2],[L,3.3,3.2],[L,0,3.8],[0.9,0,3.8],'liso',0xc4c7c8);
  cuad([0.9,3.3,6.2],[L,3.3,6.2],[L,0,4.4],[0.9,0,4.4],'liso',0xa9adaf);
  caja(0.9, L, 0, 3.3, 12.9, 13.5, 'liso', 0xd9dbdb);
  ventana('izq', 6.4, 12.7, 0.05, 3.2, L - 0.05, {vidrio: VIDOSC, marco: 0xa4aaac, nx: 4, ny: 1});
  // white cladding joints, windows
  for (let y = 5.5; y < 19.4; y += 2) pano('izq', ZG, B, y, y + 0.04, L - 0.02, 'liso', JUNTA);
  for (let z = ZG + 2.5; z < B; z += 2.5) pano('izq', z, z + 0.04, 3.5, 19.4, L - 0.02, 'liso', JUNTA);
  rejilla(22.5, 35.5, 0.6, 3.1, 3, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, L, {vidrio: VIDOSC, marco: 0xc8cbcc, nx: 3}), {margenX: 0.25, margenY: 0});
  caja(0.5, L, 6.5, 12.5, 21.4, 21.65, 'liso', 0xe4e6e8);
  pano('frente', 0.6, 1.2, 6.7, 12.3, 21.37, 'liso', AZUL);
  pano('fondo', 0.6, 1.2, 6.7, 12.3, 21.68, 'liso', AZUL);

  // ---------- Star logo on both corner faces ----------
  const logo = (P) => {
    const q = (a, b, c, d, col) => cuad(P(a[0],a[1],a[2]), P(b[0],b[1],b[2]), P(c[0],c[1],c[2]), P(d[0],d[1],d[2]), 'liso', col);
    const f = (pts, k, col) => q([...pts[0],k],[...pts[1],k],[...pts[2],k],[...pts[3],k],col);
    f([[0.1,0.1],[1.5,0.1],[0.9,2.7],[0.1,2.7]], 0.02, 0x1d3f94);
    f([[1.5,0.1],[2.9,0.1],[2.9,2.7],[0.9,2.7]], 0.02, ROJO);
    const cx = 0.78, cy = 0.95;
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 5, h = Math.PI / 5;
      f([[cx,cy],[cx+0.25*Math.cos(a-h),cy+0.25*Math.sin(a-h)],
         [cx+0.64*Math.cos(a),cy+0.64*Math.sin(a)],
         [cx+0.25*Math.cos(a+h),cy+0.25*Math.sin(a+h)]], 0.04, 0xf4f4f4);
    }
    f([[1.0,2.25],[2.6,2.45],[2.55,2.15],[1.1,1.95]], 0.04, 0xf4f4f4);
    f([[1.15,1.95],[1.45,1.95],[1.75,0.7],[1.55,0.6]], 0.04, 0xf4f4f4);
    f([[1.8,1.75],[2.5,1.85],[2.4,1.15],[1.95,1.0]], 0.04, 0xf4f4f4);
    f([[1.75,0.85],[2.3,0.95],[2.6,0.35],[1.7,0.35]], 0.04, 0xf4f4f4);
  };
  caja(1.55, 4.55, 12.6, 15.4, -0.2, 0, 'liso', 0xf0f0f0);
  logo((u, v, k) => [1.55 + u, 12.6 + v, -0.2 - k]);
  caja(1.1, L, 12.6, 15.4, 0.4, 3.4, 'liso', 0xf0f0f0);
  logo((u, v, k) => [1.1 - k, 12.6 + v, 3.4 - u]);

  // ---------- Corner shop signs ----------
  caja(1.4, 4.5, 1.2, 3.6, -0.16, 0, 'liso', 0xb9a596);
  pano('frente', 1.5, 2.9, 2.45, 3.5, -0.18, 'liso', 0x8c5c50);
  pano('frente', 3.0, 4.4, 2.45, 3.5, -0.18, 'liso', 0xd6cdc4);
  aviso('frente', 1.5, 4.4, 1.3, 2.35, -0.18, 'Muebles', {fondo: 0xcdbfb2, tinta: 0x2b2b30});
  caja(4.6, 7.9, 2.5, 3.5, -0.16, 0, 'liso', 0xd9432f);
  pano('frente', 5.6, 7.6, 3.05, 3.28, -0.18, 'liso', 0xf6e3c0);
  pano('frente', 5.8, 7.4, 2.7, 2.9, -0.18, 'liso', 0xf6e3c0);
  pano('frente', 4.75, 5.4, 2.65, 3.35, -0.18, 'liso', 0xf0b04a);

  // ---------- Glazed strips around the blue frame ----------
  pano('frente', 10.8, 35.7, 17.5, 19.4, -0.03, 'vidrio', 0x737f82);
  for (let y = 17.75; y < 19.3; y += 0.4) caja(10.8, 35.7, y, y + 0.07, -0.1, 0, 'metal', MET);
  for (let x = 12.8; x < 35.7; x += 2.05) caja(x, x + 0.07, 17.5, 19.4, -0.08, 0, 'metal', 0x9aa1a3);
  pano('frente', 34.9, 35.7, 3.5, 17.5, -0.03, 'vidrio', 0x69757a);
  for (let y = 4.2; y < 17.5; y += 1.1) caja(34.9, 35.7, y, y + 0.08, -0.08, 0, 'metal', MET);
  caja(35.64, 35.74, 3.5, 19.4, -0.08, 0, 'metal', MET);

  // ---------- Projecting blue frame ----------
  const F = -0.95, X0 = 10.6, X1 = 35, I0 = 12.6, I1 = 32.7;
  caja(X0, I0, 3.5, 17.6, F, 0, 'liso', AZUL);
  caja(I1, X1, 3.5, 17.6, F, 0, 'liso', AZUL);
  caja(I0, I1, 16.3, 17.6, F, 0, 'liso', AZUL);
  caja(I0, I1, 3.5, 5.1, F, 0, 'liso', AZUL);
  for (let y = 5.1; y < 17; y += 1.6) {
    pano('frente', X0, I0, y, y + 0.04, F - 0.02, 'liso', AZUL2);
    pano('frente', I1, X1, y, y + 0.04, F - 0.02, 'liso', AZUL2);
    pano('izq', F, 0, y, y + 0.04, X0 - 0.02, 'liso', AZUL2);
    pano('der', F, 0, y, y + 0.04, X1 + 0.02, 'liso', AZUL2);
  }
  for (let i = 0; i <= 12; i++) {
    const x = I0 + i * (I1 - I0 - 0.04) / 12;
    pano('frente', x, x + 0.04, 16.3, 17.6, F - 0.02, 'liso', AZUL2);
    pano('frente', x, x + 0.04, 3.5, 5.1, F - 0.02, 'liso', AZUL2);
  }

  // ---------- Inside the frame: louvred spandrels and three window bands ----------
  pano('frente', I0, I1, 5.1, 16.3, -0.02, 'metal', 0x9a9fa0);
  const lamas = (y0, y1, col) => {
    for (let y = y0 + 0.08; y < y1 - 0.08; y += 0.24) caja(I0, I1, y, y + 0.09, -0.13, 0, 'metal', col);
  };
  lamas(6.75, 8.55, 0xaeb3b4);
  lamas(11.15, 12.75, 0xaeb3b4);
  lamas(15.15, 16.3, 0x6b7072);
  const bandas = [[5.1, 6.7, 0x8296b5], [8.6, 11.1, 0x9db0cb], [12.8, 15.1, 0x8ba0bd]];
  for (const [y0, y1, col] of bandas) {
    rejilla(I0, 24.6, y0, y1, 4, 1, (a, b, c, d) =>
      ventana('frente', a, b, c, d, -0.04, {vidrio: col, marco: 0xc0c5c7, grosor: 0.06, ny: 2}), {margenX: 0.02, margenY: 0.03});
    rejilla(24.9, I1, y0, y1, 3, 1, (a, b, c, d) =>
      ventana('frente', a, b, c, d, -0.04, {vidrio: col, marco: 0xc0c5c7, grosor: 0.06, ny: 2}), {margenX: 0.02, margenY: 0.03});
    caja(24.58, 24.92, y0, y1, -0.14, 0, 'metal', MET);
  }
  // printed mural: two pairs of eyes, hair and arms
  const m = (a, b, c, d, z, col) => cuad([a[0],a[1],z],[b[0],b[1],z],[c[0],c[1],z],[d[0],d[1],z],'liso',col);
  const ojo = (x, y, s) => {
    m([x-1.3*s,y],[x,y-0.38],[x+1.3*s,y+0.08],[x,y+0.42], -0.075, 0xdde4ee);
    m([x-0.36,y],[x,y-0.35],[x+0.36,y],[x,y+0.36], -0.085, 0x3f5f9c);
    m([x-0.15,y],[x,y-0.15],[x+0.15,y],[x,y+0.15], -0.092, 0x17233f);
    m([x-1.35*s,y+0.02],[x,y+0.42],[x,y+0.54],[x-1.4*s,y+0.12], -0.088, 0x2b4278);
    m([x,y+0.42],[x+1.35*s,y+0.08],[x+1.4*s,y+0.18],[x,y+0.54], -0.088, 0x2b4278);
    m([x-1.5*s,y+0.65],[x+0.2*s,y+0.98],[x+0.2*s,y+1.14],[x-1.5*s,y+0.86], -0.08, 0x4a659e);
    m([x+0.2*s,y+0.98],[x+1.5*s,y+0.72],[x+1.5*s,y+0.8],[x+0.2*s,y+1.14], -0.08, 0x4a659e);
  };
  ojo(17.4, 9.6, 1); ojo(21.4, 9.6, 1); ojo(27.0, 9.6, 0.85); ojo(30.5, 9.6, 0.85);
  m([23.2,8.7],[24.4,8.7],[23.9,11],[22.9,11], -0.078, 0x5f7bb0);
  m([25.1,8.7],[25.5,8.7],[26.0,11],[25.2,11], -0.078, 0x5f7bb0);
  m([16,5.25],[20,5.9],[20,6.45],[15,5.8], -0.078, 0xd5dde9);
  m([20,5.9],[24.4,5.3],[24.4,5.85],[20,6.45], -0.078, 0xd5dde9);
  m([25.2,5.3],[29,5.8],[29,6.4],[25.2,5.9], -0.078, 0xd5dde9);
  m([30.4,5.7],[31.3,5.25],[32.1,5.9],[31.2,6.5], -0.078, 0xc5cbd0);
  m([16.5,13],[23.5,13],[21.5,14.8],[18.5,14.8], -0.078, 0x6f8bbb);
  m([26,13],[31.8,13],[30.4,14.8],[27.4,14.8], -0.078, 0x6f8bbb);

  // ---------- Ground floor: shop windows in dark stone ----------
  ventana('frente', 10.95, 14.7, 0.4, 3.25, -0.02, {vidrio: 0x5c6564, marco: 0xc9cccd, nx: 3, ny: 3});
  ventana('frente', 15.5, 24.4, 0.55, 3.25, -0.02, {vidrio: 0x8b8173, marco: 0xd8dada, grosor: 0.12, saliente: 0.1, nx: 5, ny: 2});
  ventana('frente', 25.1, 34, 0.55, 3.25, -0.02, {vidrio: 0x858382, marco: 0xd8dada, grosor: 0.12, saliente: 0.1, nx: 5, ny: 2});
  // posters on the shopfront
  for (let i = 0; i < 5; i++) {
    pano('frente', 15.85 + i * 1.76, 16.95 + i * 1.76, 2.05, 3.0, -0.05, 'liso', i % 2 ? 0xc9b59c : 0xc77a45);
    pano('frente', 25.45 + i * 1.76, 26.55 + i * 1.76, 2.05, 3.0, -0.05, 'liso', i % 2 ? 0xb9bec4 : 0xa99a90);
  }
  caja(L, R, 3.38, 3.52, -0.06, 0, 'metal', 0x7d8285);
  // dark service entrance at the right end
  pano('frente', 39.9, 41, 0, 3.1, -0.03, 'metal', 0x202226);
  caja(39.8, 39.9, 0, 3.2, -0.08, 0, 'metal', 0x6c7174);
  caja(39.8, 41.1, 3.1, 3.2, -0.08, 0, 'metal', 0x6c7174);

  // ---------- White panelled right end and canopy ----------
  for (const y of [5.6, 7.7, 9.8, 11.9, 14, 16.1, 18.2]) {
    pano('frente', 35.74, R, y, y + 0.05, -0.02, 'liso', JUNTA);
    pano('der', 0, B, y, y + 0.05, R + 0.02, 'liso', JUNTA);
  }
  for (const x of [37.5, 39.3]) pano('frente', x, x + 0.04, 3.5, 19.4, -0.02, 'liso', JUNTA);
  for (let z = 2.6; z < B; z += 2.6) pano('der', z, z + 0.04, 3.5, 19.4, R + 0.02, 'liso', JUNTA);
  caja(37.5, 41.5, 7.35, 7.75, -1.2, 0, 'liso', 0xdcdedf);
  caja(R, 41.5, 7.35, 7.75, 0, 5, 'liso', 0xdcdedf);
  // right side: loading door and small high windows (inferred)
  pano('der', 5, 10, 0, 3.1, R + 0.03, 'metal', 0x34383c);
  for (let y = 0.4; y < 3; y += 0.4) pano('der', 5, 10, y, y + 0.04, R + 0.05, 'metal', 0x565b5f);
  for (const y of [8.6, 12.8])
    rejilla(22, 34, y, y + 1.4, 4, 1, (a, b, c, d) =>
      ventana('der', a, b, c, d, R, {vidrio: VIDOSC, marco: MET, nx: 2}), {margenX: 0.4, margenY: 0});

  // ---------- Back (inferred) ----------
  for (const y of [7.6, 11.7, 15.8]) pano('fondo', L, R, y, y + 0.06, B + 0.02, 'liso', JUNTA);
  for (const y of [5.1, 9, 13.1])
    rejilla(3, 39.5, y, y + 1.6, 8, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, B, {vidrio: 0x66757c, marco: MET, nx: 3}), {margenX: 0.6, margenY: 0});
  pano('fondo', 6, 10.5, 0, 3.2, B + 0.03, 'metal', 0x4b5054);
  pano('fondo', 30, 31.2, 0, 2.3, B + 0.03, 'metal', 0x3d4246);
}
