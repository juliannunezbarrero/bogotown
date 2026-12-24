export const medidas = { ancho: 33.1, fondo: 21.5, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24252a, GRIS = 0x8b8d90, BLANCO = 0xd6d7d6, ACERO = 0xa9abb0, OSC = 0x34322f;
  const LAD = 0x9c5a43, VID = 0x8fa3ae;

  // ---------- helpers ----------
  // horizontal quad visible from below
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  // simple printed figure on a billboard
  const persona = (cara, a, y, h, p, camisa, pantalon) => {
    const w = h * 0.13;
    pano(cara, a - w * 0.8, a - w * 0.08, y, y + h * 0.5, p, 'liso', pantalon);
    pano(cara, a + w * 0.08, a + w * 0.8, y, y + h * 0.5, p, 'liso', pantalon);
    pano(cara, a - w * 1.15, a + w * 1.15, y + h * 0.45, y + h * 0.84, p - 0.008, 'liso', camisa);
    pano(cara, a - w * 0.42, a + w * 0.42, y + h * 0.84, y + h * 0.96, p - 0.008, 'liso', 0xc99f84);
    pano(cara, a - w * 0.5, a + w * 0.5, y + h * 0.93, y + h, p - 0.014, 'liso', 0x2c211c);
  };
  // roller shutter with slats
  const persiana = (cara, a0, a1, y0, y1, p, col, col2) => {
    pano(cara, a0, a1, y0, y1, p, 'metal', col);
    const n = Math.round((y1 - y0) / 0.24);
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano(cara, a0, a1, y - 0.02, y + 0.02, p - 0.01, 'liso', col2);
    }
  };

  // ---------- corner block: ground floor ----------
  caja(1.9, 13.3, 0, 3.1, 0.5, 17.3, 'liso', NEGRO);
  for (const [a, b] of [[1.4, 2.1], [8.06, 9.3], [12.6, 13.3]]) caja(a, b, 0, 3.1, 0, 0.5, 'liso', NEGRO);
  for (const [a, b] of [[0.5, 0.6], [6.1, 6.7], [12, 12.4], [16.8, 17.3]]) caja(1.4, 1.9, 0, 3.1, a, b, 'liso', NEGRO);
  caja(2.1, 8.06, 0, 0.4, 0.02, 0.5, 'concreto', 0x4a4947);
  caja(9.3, 12.6, 0, 0.2, 0.02, 0.5, 'concreto', 0x4a4947);
  caja(1.42, 1.9, 0, 0.5, 0.5, 17.3, 'concreto', 0x3a3a3a);

  // graffitied shutter
  caja(2.1, 8.06, 0.4, 3.1, 0.2, 0.5, 'liso', 0x3c3638);
  persiana('frente', 2.15, 8.0, 0.4, 2.95, 0.18, 0x5a5150, 0x3b3435);
  aviso('frente', 2.5, 7.8, 0.55, 2.2, 0.15, 'MUBS', {fondo: 0x54426a, tinta: 0xc9c9d2});
  pano('frente', 2.5, 3.4, 2.3, 2.7, 0.15, 'liso', 0x3e7899);
  pano('frente', 5.8, 7.4, 2.25, 2.5, 0.15, 'liso', 0x4e8fb0);
  // tagged pillars
  pano('frente', 8.18, 9.18, 0.55, 2.55, -0.012, 'liso', 0x5c4675);
  pano('frente', 8.3, 9.06, 0.7, 2.4, -0.022, 'liso', 0xb9b7c0);
  pano('frente', 8.45, 8.9, 0.95, 1.35, -0.032, 'liso', 0x4b3c60);
  for (let i = 0; i < 5; i++) pano('frente', 1.5 + (i % 2) * 0.08, 1.98, 0.5 + i * 0.45, 0.62 + i * 0.45, -0.012, 'liso', 0x9a9a9e);
  // shop entrance
  ventana('frente', 9.3, 11.9, 0.2, 2.75, 0.48, {vidrio: 0x4a5355, marco: 0x202124, nx: 3});
  ventana('frente', 11.9, 12.6, 0.2, 2.75, 0.48, {vidrio: 0x5a5c58, marco: 0xb9b6ae});
  caja(9.3, 12.6, 2.75, 3.1, 0.15, 0.5, 'metal', 0x2d2c2c);

  // left side shop windows
  for (const [a, b, n] of [[0.6, 6.1, 3], [6.7, 12, 3], [12.4, 16.8, 3]]) {
    ventana('izq', a, b, 0.5, 2.85, 1.88, {vidrio: 0x7c8580, marco: 0x1f2023, nx: n});
    caja(1.5, 1.9, 2.85, 3.1, a, b, 'liso', 0x1f2023);
  }
  caja(1.4, 1.9, 0, 3.1, 0, 0.5, 'liso', NEGRO);
  aviso('izq', 0.75, 2.2, 0.8, 2.75, 1.78, 'REBAJAS 50%', {fondo: 0xc22a35, tinta: 0xffffff});
  aviso('izq', 7.0, 8.8, 2.0, 2.6, 1.78, 'Kenzo', {fondo: 0xb9c0b4, tinta: 0x2a2b2e});

  // ---------- fascia ----------
  caja(1.1, 13.3, 3.1, 3.9, -0.3, 17.3, 'metal', GRIS);
  bajo(1.1, 13.3, -0.3, 0.5, 3.1, 'liso', 0x55565a);
  bajo(1.1, 1.9, 0.5, 17.3, 3.1, 'liso', 0x55565a);
  aviso('frente', 5.6, 9.0, 3.14, 3.86, -0.33, 'Kenzo jeans', {fondo: 0x8b8d90, tinta: 0x1d1d20});
  aviso('frente', 1.4, 2.4, 3.42, 3.76, -0.33, 'CARRERA', {fondo: 0x23573f, tinta: 0xe8efe8});

  // ---------- second floor strip ----------
  caja(1.4, 13.3, 3.9, 6.7, 0, 17.3, 'liso', 0x55585a);
  ventana('frente', 1.45, 2.1, 3.95, 6.3, 0, {vidrio: 0x4b5658, marco: 0x3b3d3f});
  ventana('frente', 12.5, 13.25, 3.95, 6.3, 0, {vidrio: 0x5b6864, marco: 0x3b3d3f});
  // mural 1
  pano('frente', 2.1, 8.2, 3.95, 6.3, -0.03, 'liso', 0x82cfc6);
  pano('frente', 5.4, 8.0, 5.6, 6.3, -0.036, 'liso', 0x3f7a55);
  pano('frente', 2.1, 8.2, 3.95, 4.2, -0.036, 'liso', 0xa5d9cf);
  persona('frente', 3.45, 3.98, 2.2, -0.045, 0x22567f, 0x2f6c9c);
  persona('frente', 4.45, 3.98, 1.85, -0.045, 0x4c6b6b, 0x5d8ea5);
  persona('frente', 5.3, 3.98, 2.05, -0.045, 0x6fa3ad, 0x4e93a6);
  persona('frente', 6.35, 3.98, 2.1, -0.045, 0x3d7a4d, 0x235d8a);
  persona('frente', 7.35, 3.98, 1.95, -0.045, 0x23333c, 0x24384a);
  for (let i = 1; i < 5; i++) pano('frente', 2.1 + i * 1.22 - 0.012, 2.1 + i * 1.22 + 0.012, 3.95, 6.3, -0.065, 'liso', 0x5a8f8b);
  caja(8.2, 8.5, 3.9, 6.4, -0.08, 0, 'metal', 0x85888a);
  // mural 2
  pano('frente', 8.5, 12.5, 3.95, 6.3, -0.03, 'liso', 0x37503a);
  pano('frente', 8.5, 12.5, 3.95, 4.9, -0.036, 'liso', 0x64a955);
  persona('frente', 11.0, 4.0, 2.15, -0.045, 0x1c1f20, 0x23262a);
  persona('frente', 11.9, 4.0, 2.05, -0.045, 0x17191b, 0x1d1f22);
  aviso('frente', 8.6, 10.4, 5.72, 6.24, -0.045, 'Kenzo jeans', {fondo: 0x37503a, tinta: 0xe6e8e6});
  aviso('frente', 9.2, 11.9, 4.0, 4.22, -0.07, 'www.kenzojeans.com.co', {fondo: 0x4f8a45, tinta: 0xe6e8e6});
  caja(1.4, 13.3, 6.3, 6.42, -0.1, 0, 'metal', 0x77797b);
  // side ribbon glazing
  for (let i = 0; i < 11; i++) {
    const a = 0.1 + i * 17.1 / 11;
    ventana('izq', a, a + 17.1 / 11, 3.95, 6.35, 1.4, {vidrio: i % 3 ? 0x81958f : 0x8da19b, marco: 0x6d7673, grosor: 0.035, saliente: 0.04});
  }

  // ---------- projecting curtain wall ----------
  const X0 = 0.7, X1 = 13.9, Z0 = -0.7, Z1 = 17.5, Y0 = 6.7, Y1 = 14.1;
  caja(X0, X1, Y0, Y1, Z0, Z1, 'liso', 0x454b4d);
  bajo(X0, X1, Z0, 0.05, Y0, 'liso', 0x4a4846);
  bajo(X0, 1.45, 0.05, Z1, Y0, 'liso', 0x4a4846);
  caja(X0 - 0.04, X1, Y0 - 0.06, Y0 + 0.1, Z0 - 0.05, Z0 + 0.1, 'metal', 0x5b5650);
  caja(X0 - 0.05, X0 + 0.1, Y0 - 0.06, Y0 + 0.1, Z0, Z1, 'metal', 0x5b5650);
  // fluorescent tubes under the overhang
  caja(2.2, 12.8, 6.56, 6.71, -0.42, -0.3, 'liso', 0xd9dbd6);
  caja(1.0, 1.12, 6.56, 6.71, 0.5, 16.8, 'liso', 0xe6e8e4);

  const tonos = [0x8fa3ae, 0x9aabb3, 0x869ba7, 0xa1b0b5, 0x8a9fa9];
  const oculto = (i, j) => i < 2 + Math.floor(j / 2);
  rejilla(X0, X1, Y0 + 0.1, Y1, 11, 6, (a0, a1, y0, y1, i, j) => {
    if (oculto(i, j)) return;
    const viejo = (i === 9 && j === 2) || (i === 5 && j === 5) || (i === 10 && j === 5);
    pano('frente', a0, a1, y0, y1, Z0 - 0.02, viejo ? 'liso' : 'vidrio', viejo ? 0x7c8785 : tonos[(i * 3 + j * 2) % 5]);
  }, {margenX: 0.03, margenY: 0.03});
  rejilla(Z0, Z1, Y0 + 0.1, Y1, 15, 6, (a0, a1, y0, y1, i, j) => {
    if (oculto(i, j)) return;
    pano('izq', a0, a1, y0, y1, X0 - 0.02, 'vidrio', (i * 7 + j * 3) % 6 === 0 ? 0xb4bfc0 : tonos[(i * 2 + j * 3) % 5]);
  }, {margenX: 0.03, margenY: 0.03});

  // ---------- stepped half-cylinders around the corner ----------
  const W = 1.21, N = 8;
  const lobulo = (lado, i, y0, y1, d) => {
    const pt = (k, y, dentro) => {
      const t = Math.PI * k / N;
      const u = W * (i + 0.5) - Math.cos(t) * W / 2;
      const s = dentro ? -0.04 : Math.sin(t) * d;
      return lado === 'frente' ? [X0 + u, y, Z0 - s] : [X0 - s, y, Z0 + u];
    };
    const ym = (y0 + y1) / 2;
    const bandas = [[y0, y0 + 0.12, 0x4b4541], [y0 + 0.12, ym - 0.02, 0x9fa0a4], [ym - 0.02, ym + 0.02, 0x5e5d5e], [ym + 0.02, y1, ACERO]];
    for (let k = 0; k < N; k++) {
      for (const [a, b, c] of bandas) cuad(pt(k, a), pt(k + 1, a), pt(k + 1, b), pt(k, b), 'metal', c);
      cuad(pt(k, y0), pt(k + 1, y0), pt(k + 1, y0, true), pt(k, y0, true), 'liso', OSC);
      cuad(pt(k, y1), pt(k + 1, y1), pt(k + 1, y1, true), pt(k, y1, true), 'metal', 0x77787b);
    }
  };
  const niveles = [[6.62, 9.3, 0.5], [9.15, 11.8, 0.59], [11.65, 14.5, 0.68]];
  niveles.forEach(([a, b, d], j) => {
    for (let i = 0; i < 2 + j; i++) { lobulo('frente', i, a, b, d); lobulo('izq', i, a, b, d); }
  });
  // backing for the top tier above the roof line
  caja(X0, X0 + 4 * W, Y1, 14.48, Z0, Z0 + 0.15, 'metal', 0x808286);
  caja(X0, X0 + 0.15, Y1, 14.48, Z0 + 0.15, Z0 + 4 * W, 'metal', 0x808286);

  // ---------- full-height steel cylinder at the right end ----------
  const cx = 14.55, cz = -0.1, r = 0.75, M = 18;
  const cil = [[4.2, 4.35, 0x3d3733], [4.35, 5.6, 0x6d6560], [5.6, 5.68, 0x47423f], [5.68, 6.75, 0x96938f], [6.75, 6.82, 0x47423f],
    [6.82, 9.5, 0xa3a5a9], [9.5, 9.54, 0x626265], [9.54, 12, 0xa9abaf], [12, 12.04, 0x626265], [12.04, 14.2, 0xa5a8ac]];
  const pc = (k, y, q) => [cx + Math.cos(2 * Math.PI * k / M) * q, y, cz + Math.sin(2 * Math.PI * k / M) * q];
  for (let k = 0; k < M; k++) {
    for (const [a, b, c] of cil) cuad(pc(k, a, r), pc(k + 1, a, r), pc(k + 1, b, r), pc(k, b, r), 'metal', c);
    cuad(pc(k, 4.2, r), pc(k + 1, 4.2, r), pc(k + 1, 4.2, 0.02), pc(k, 4.2, 0.02), 'liso', OSC);
    cuad(pc(k, 14.2, r), pc(k + 1, 14.2, r), pc(k + 1, 14.2, 0.02), pc(k, 14.2, 0.02), 'metal', 0x7d7f82);
  }

  // ---------- large billboard on the left side ----------
  const pb = 0.45;
  caja(pb, X0, 7.5, 13.85, 6.1, 16.7, 'liso', 0x55504a);
  pano('izq', 6.15, 16.65, 7.55, 13.8, pb - 0.015, 'liso', 0xc9c3b2);
  pano('izq', 6.15, 10.5, 11.6, 13.8, pb - 0.022, 'liso', 0x9a7a5c);
  pano('izq', 13.6, 16.65, 11.2, 13.8, pb - 0.022, 'liso', 0xdedfd6);
  pano('izq', 14.9, 16.65, 8.6, 10.8, pb - 0.022, 'liso', 0x7e9672);
  pano('izq', 6.15, 16.65, 7.55, 8.55, pb - 0.03, 'liso', 0x4b413c);
  persona('izq', 13.9, 8.6, 4.5, pb - 0.04, 0x8a8468, 0x9a9274);
  persona('izq', 12.2, 8.6, 4.8, pb - 0.04, 0x2f3338, 0x3b4048);
  persona('izq', 10.7, 8.6, 4.6, pb - 0.04, 0xb58d56, 0x44688f);
  persona('izq', 9.2, 8.6, 4.8, pb - 0.04, 0x33352f, 0x24262a);
  aviso('izq', 8.6, 14.4, 11.0, 12.0, pb - 0.07, 'Kenzo jeans', {fondo: 0x8b7c6b, tinta: 0xffffff});
  aviso('izq', 6.4, 11.4, 7.75, 8.4, pb - 0.05, 'www.kenzojeans.com', {fondo: 0x4b413c, tinta: 0xffffff});
  aviso('izq', 12.8, 16.4, 7.75, 8.3, pb - 0.05, '@kenzojeansco', {fondo: 0x4b413c, tinta: 0xffffff});
  for (const z of [7.6, 10.6, 13.6]) {
    caja(0.12, 0.95, 14.08, 14.16, z - 0.04, z + 0.04, 'metal', 0x3a3b3d);
    caja(0.03, 0.33, 14.05, 14.2, z - 0.14, z + 0.14, 'metal', 0x2b2c2e);
  }

  // ---------- roof of corner block ----------
  techo(X0 + 0.15, X1 - 0.15, Z0 + 0.15, Z1 - 0.15, Y1 + 0.015, 'concreto', 0x85847f);
  caja(X0 + 4 * W, X1, Y1, 14.22, Z0, Z0 + 0.15, 'metal', 0x6e7274);
  caja(X0, X0 + 0.15, Y1, 14.22, Z0 + 4 * W, Z1, 'metal', 0x6e7274);
  caja(X1 - 0.15, X1, Y1, 14.22, Z0 + 0.15, Z1, 'concreto', 0x8d8c88);
  caja(X0 + 0.15, X1 - 0.15, Y1, 14.22, Z1 - 0.15, Z1, 'concreto', 0x8d8c88);
  caja(6, 8.2, Y1, 14.45, 9, 11, 'metal', 0x94979a);

  // ---------- brick rear wing ----------
  caja(1.4, 13.3, 0, 13.3, 17.3, 21.5, 'ladrillo', LAD);
  caja(1.36, 13.3, 13.3, 13.42, 17.5, 21.5, 'concreto', 0x7d6a60);
  ventana('izq', 17.6, 19.9, 10.7, 12.5, 1.4, {vidrio: 0xa8b0ae, marco: 0x4a4644, nx: 2});
  ventana('izq', 17.6, 19.9, 7.9, 9.5, 1.4, {vidrio: 0x5f6664, marco: 0x3a3836, nx: 2});
  caja(1.33, 1.4, 7.76, 7.9, 17.55, 19.95, 'concreto', 0x8a6152);
  caja(1.33, 1.4, 10.56, 10.7, 17.55, 19.95, 'concreto', 0x8a6152);
  caja(1.35, 1.4, 4.7, 6.5, 17.6, 20.1, 'ladrillo', 0x92523d);
  caja(1.33, 1.4, 0, 3.3, 17.3, 21.5, 'liso', 0x2d2e32);
  persiana('izq', 17.6, 21.1, 0.4, 2.95, 1.31, 0x77797a, 0x55575a);
  aviso('izq', 17.8, 20.9, 0.6, 2.2, 1.28, 'JSN', {fondo: 0x65696c, tinta: 0xe8ecef});
  for (let f = 0; f < 3; f++) for (let i = 0; i < 3; i++)
    ventana('fondo', 2.6 + i * 3.7, 4.8 + i * 3.7, 4.8 + f * 2.95, 6.3 + f * 2.95, 21.44, {vidrio: 0x7a8584, marco: 0x4a4644, nx: 2, saliente: 0.05});

  // ---------- white annex ----------
  caja(13.3, 33.1, 0, 4.4, 0.6, 21.5, 'concreto', BLANCO);
  caja(13.3, 33.1, 4.4, 9.35, 0, 21.5, 'concreto', BLANCO);
  bajo(13.3, 33.1, 0, 0.6, 4.4, 'liso', 0x8a8b8b);
  for (const [a, b] of [[13.3, 15.4], [20, 22.2], [24.6, 25.1], [27, 27.4], [29.4, 29.9], [32.5, 33.1]])
    caja(a, b, 0, 4.4, 0, 0.6, 'concreto', BLANCO);
  // parapet and roof
  caja(13.3, 33.1, 9.35, 9.65, 0, 0.2, 'concreto', 0xc3c4c2);
  caja(32.9, 33.1, 9.35, 9.65, 0.2, 21.5, 'concreto', 0xb9bab8);
  caja(13.3, 32.9, 9.35, 9.65, 21.3, 21.5, 'concreto', 0xb9bab8);
  techo(13.9, 32.9, 0.2, 21.3, 9.37, 'concreto', 0x8b8a85);
  for (let i = 0; i < 4; i++) {
    caja(16.5 + i * 4, 18.3 + i * 4, 9.35, 9.6, 6, 14, 'metal', 0x8d9091);
    techo(16.6 + i * 4, 18.2 + i * 4, 6.1, 13.9, 9.62, 'vidrio', 0x9fb0b4);
  }
  // main outlet entrance
  caja(15.4, 20, 3.7, 4.4, -0.06, 0.6, 'metal', 0x25272b);
  for (let i = 0; i < 12; i++) pano('frente', 15.5 + i * 0.375, 15.52 + i * 0.375, 3.72, 4.38, -0.07, 'liso', 0x43464b);
  ventana('frente', 15.4, 17.0, 0.1, 3.7, 0.58, {vidrio: 0x54605f, marco: 0x9b9d9c});
  ventana('frente', 17.0, 18.3, 0.1, 3.7, 0.58, {vidrio: 0x3f4a4a, marco: 0x9b9d9c, nx: 2});
  ventana('frente', 18.3, 20.0, 0.1, 3.7, 0.58, {vidrio: 0x54605f, marco: 0x9b9d9c});
  caja(15.4, 20, 0, 0.1, 0.05, 0.6, 'concreto', 0x8d8c88);
  // dark service panel
  caja(20.7, 21.6, 0.3, 1.75, -0.04, 0, 'metal', 0x2a2b2e);
  // display windows and shutters
  for (const [a, b] of [[22.2, 24.6], [25.1, 27], [27.4, 29.4], [29.9, 32.5]]) {
    caja(a, b, 3.85, 4.4, 0.1, 0.6, 'metal', 0x25272b);
    caja(a, b, 0, 0.25, 0.1, 0.6, 'concreto', 0x55565a);
  }
  ventana('frente', 22.2, 24.6, 0.25, 3.85, 0.58, {vidrio: 0x8d8488, marco: 0x25272b, nx: 2});
  ventana('frente', 25.1, 27, 0.25, 3.85, 0.58, {vidrio: 0x7b7479, marco: 0x25272b, nx: 2});
  pano('frente', 22.35, 24.45, 2.3, 3.75, 0.5, 'liso', 0xd3b4be);
  pano('frente', 25.25, 26.85, 2.3, 3.75, 0.5, 'liso', 0xd3b4be);
  persiana('frente', 27.4, 29.4, 0.25, 3.85, 0.57, 0x35363a, 0x222327);
  cuad([27.5, 0.4, 0.54], [29.3, 0.4, 0.54], [29.3, 2.0, 0.54], [27.5, 1.5, 0.54], 'liso', 0xc3a5b0);
  persiana('frente', 29.9, 32.5, 0.25, 3.85, 0.57, 0x35363a, 0x222327);
  aviso('frente', 30.4, 32.0, 2.0, 2.5, 0.53, 'KENZO JEANS', {fondo: 0x35363a, tinta: 0xb0574e});
  // upper right window
  ventana('frente', 30.4, 32.0, 5.9, 7.3, 0, {vidrio: 0x2c3235, marco: 0x3b3d3f, nx: 2});

  // large photo billboard
  caja(16.0, 28.9, 6.4, 9.1, -0.15, 0, 'liso', 0x3b3c40);
  pano('frente', 16.08, 28.82, 6.48, 9.02, -0.165, 'liso', 0x77787d);
  pano('frente', 22.6, 28.82, 6.48, 9.02, -0.172, 'liso', 0x8c8d92);
  const retrato = (x, y, e, ropa, piel) => {
    pano('frente', x - 0.85 * e, x + 0.85 * e, 6.48, y, -0.18, 'liso', ropa);
    pano('frente', x - 0.38 * e, x + 0.38 * e, y - 0.1, y + 0.85 * e, -0.19, 'liso', 0x29282a);
    pano('frente', x - 0.25 * e, x + 0.25 * e, y, y + 0.62 * e, -0.198, 'liso', piel);
  };
  retrato(18.9, 7.9, 0.95, 0x74757a, 0xb7a9a2);
  retrato(20.1, 7.6, 0.95, 0x47484d, 0xa8978f);
  retrato(17.4, 7.4, 1.15, 0x36373c, 0xa8978f);
  retrato(24.9, 7.6, 1.05, 0x55565b, 0xc0b2ab);
  retrato(27.2, 7.6, 1.1, 0xa2a3a7, 0xa39189);
  aviso('frente', 20.6, 25.0, 6.98, 7.75, -0.215, 'Kenzo jeans', {fondo: 0x5c5d62, tinta: 0xffffff});
  aviso('frente', 20.4, 25.2, 6.55, 6.84, -0.215, '@KENZOJEANSCOL  WWW.KENZOJEANS.COM.CO', {fondo: 0xe4e4e4, tinta: 0x2a2a2d});
  // outlet sign box
  caja(17.4, 27.8, 4.75, 5.95, -0.3, 0, 'metal', 0x26282a);
  bajo(17.4, 27.8, -0.3, 0, 4.75, 'liso', 0x1d1e20);
  pano('frente', 17.5, 27.7, 4.83, 5.87, -0.315, 'liso', 0x4d6a63);
  pano('frente', 17.5, 19.6, 4.83, 5.87, -0.322, 'liso', 0x6d837a);
  aviso('frente', 19.8, 24.2, 4.95, 5.8, -0.33, 'Kenzo jeans', {fondo: 0x4d6a63, tinta: 0xe9ebe9});
  aviso('frente', 25.0, 27.6, 4.88, 5.4, -0.33, 'OUTLET', {fondo: 0x2f3d3b, tinta: 0xffffff});
  // street lamp arm fixed to the parapet
  caja(20.1, 20.18, 9.6, 9.95, 0.05, 0.13, 'metal', 0x3a3b3d);
  caja(20.1, 20.18, 9.88, 9.95, -1.1, 0.13, 'metal', 0x3a3b3d);
  caja(20.02, 20.26, 9.86, 9.98, -1.4, -0.9, 'metal', 0x2b2c2e);

  // mural on the white wall below the cylinder
  const g = (pts, z, c) => cuad(...pts.map(([x, y]) => [x, y, z]), 'liso', c);
  g([[13.35, 0.7], [15.35, 0.35], [15.3, 2.3], [13.5, 2.55]], -0.012, 0x82b7d6);
  g([[13.5, 1.35], [14.25, 1.3], [14.4, 2.5], [13.4, 2.0]], -0.022, 0xd9823f);
  g([[13.5, 0.4], [14.1, 0.3], [14.3, 1.25], [13.45, 1.3]], -0.022, 0xc9703a);
  g([[13.65, 1.5], [14.1, 1.5], [14.2, 1.8], [13.6, 1.8]], -0.032, 0x3a2d2a);
  const disco = (R, z, c) => {
    for (let k = 0; k < 6; k++) {
      const p = (t, q) => [14.83 + Math.cos(t) * q * 0.8, 1.5 + Math.sin(t) * q];
      const t0 = k * Math.PI / 3, t1 = t0 + Math.PI / 3;
      g([p(t0, 0.02), p(t0, R), p(t1, R), p(t1, 0.02)], z, c);
    }
  };
  disco(0.62, -0.022, 0x2c3a48);
  disco(0.5, -0.032, 0xc9d3da);
  g([[14.6, 1.2], [14.75, 1.15], [15.1, 1.75], [14.95, 1.85]], -0.042, 0x2c3a48);

  // ---------- annex rear and right party wall ----------
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 14.8 + i * 3.7, 17.0 + i * 3.7, 6.0, 7.5, 21.44, {vidrio: 0x7a8584, marco: 0x55585a, nx: 2, saliente: 0.05});
  }
  pano('fondo', 28.5, 31.5, 0, 3.2, 21.49, 'metal', 0x5a5d60);
}
