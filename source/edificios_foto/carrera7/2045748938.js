export const medidas = { ancho: 30.8, fondo: 27.9, alto: 41.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x6e5e53, BANDA = 0x77675b, OSC = 0x51463f, SOF = 0x62574e;
  const MARCO = 0x2d2b2a, VID = 0x8397a3, CORT = 0xb4bebd, VOSC = 0x46525a, BAR = 0xa9c6cc;
  const H = 2.95, B = 0.95, N = 12;
  const yb = i => 3 + (i - 1) * H;
  const TOP = yb(13);          // underside of the roof band
  const ROOF = TOP + 0.9;
  const vidrioDe = i => (i === 3 || i === 4 || i === 5 || i === 7) ? VID : CORT;

  // ---------- helpers for the oblique parts ----------
  const tapa = (pts, y, mat, col) => {
    const n = pts.length, P = q => [q[0], y, q[1]];
    for (let i = 1; i < n - 1; i += 2) {
      if (i + 2 <= n - 1) cuad(P(pts[0]), P(pts[i]), P(pts[i + 1]), P(pts[i + 2]), mat, col);
      else {
        const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
        cuad(P(pts[0]), P(pts[i]), P(m), P(pts[i + 1]), mat, col);
      }
    }
  };
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  // the first point of pts is a back corner; the closing edge lies against the body
  const prisma = (pts, y0, y1, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) muro(pts[i], pts[i + 1], y0, y1, mat, col);
    tapa(pts, y1, mat, col);
    tapa(pts, y0, mat, SOF);
  };
  // oblique window, a -> b from left to right seen from outside
  const vent = (a, b, y0, y1, n, vid) => {
    muro(a, b, y0, y1, 'vidrio', vid);
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / L * 0.04, oz = -dx / L * 0.04, g = 0.08 / L;
    const pt = t => [a[0] + dx * t + ox, a[1] + dz * t + oz];
    muro(pt(0), pt(1), y0, y0 + 0.08, 'metal', MARCO);
    muro(pt(0), pt(1), y1 - 0.08, y1, 'metal', MARCO);
    for (let k = 0; k <= n; k++) {
      const t = k / n * (1 - g);
      muro(pt(t), pt(t + g), y0, y1, 'metal', MARCO);
    }
  };
  const sofito = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', SOF);

  // ---------- recessed ground floor ----------
  caja(3, 28.6, 0, 3, 4.5, 22, 'ladrillo', OSC);
  caja(2.5, 18.2, 0, 3, 20, 27.7, 'ladrillo', LAD);
  caja(1, 3, 0, 3, 5.5, 20, 'ladrillo', LAD);
  sofito(0.9, 18.2, 1.4, 6.5, 3.0);
  sofito(18.2, 30.3, 2.6, 23, 3.0);
  ventana('frente', 6.6, 11.6, 0.2, 2.8, 4.5, {vidrio: VOSC, marco: MARCO, nx: 4});
  ventana('frente', 12.2, 17.4, 0.2, 2.8, 4.5, {vidrio: VOSC, marco: MARCO, nx: 4});
  ventana('frente', 18.8, 27.6, 0.2, 2.8, 4.5, {vidrio: VOSC, marco: MARCO, nx: 6});
  caja(4.8, 6.2, 0, 2.6, 4.38, 4.5, 'liso', 0x9a5a2c);
  caja(17.6, 18.4, 0, 3, 1.9, 4.5, 'ladrillo', LAD);
  caja(11.6, 12.2, 0, 3, 2.6, 4.5, 'ladrillo', LAD);
  caja(28.6, 30.2, 0, 3, 2.6, 21, 'ladrillo', LAD);
  caja(3, 4.6, 0, 3, 3.4, 4.5, 'ladrillo', LAD);

  // ---------- main masses ----------
  caja(1, 6.3, 3, yb(11), 6.5, 20, 'ladrillo', LAD);
  caja(1, 6.3, yb(11), yb(12), 7.6, 20, 'ladrillo', LAD);
  caja(1, 6.3, yb(12), ROOF, 9.4, 20, 'ladrillo', LAD);
  caja(6.3, 18.2, 3, ROOF, 5, 22, 'ladrillo', LAD);
  caja(2.5, 18.2, 3, yb(12) + 0.9, 20, 27.7, 'ladrillo', LAD);
  caja(18.2, 30.3, 3, ROOF, 2.6, 23, 'ladrillo', LAD);

  // ---------- lower centre block, floors 1-4, terrace on top ----------
  const TERR = yb(5) + B;
  caja(4.7, 18.2, 3, TERR, 1.4, 6.5, 'ladrillo', LAD);
  for (let i = 1; i <= 5; i++) {
    caja(10.2, 14.0, yb(i), yb(i) + B - 0.03, 1.15, 1.4, 'ladrillo', BANDA);
    sofito(10.2, 14.0, 1.15, 1.4, yb(i));
  }
  for (let i = 1; i <= 4; i++) {
    const y = yb(i), v = vidrioDe(i);
    ventana('frente', 8.3, 9.25, y + 1.45, y + 2.35, 1.4, {vidrio: v, marco: MARCO});
    ventana('frente', 10.35, 13.85, y + B, y + H, 1.4, {vidrio: v, marco: MARCO, nx: 2});
    ventana('frente', 15.1, 17.05, y + B, y + H - 0.1, 1.4, {vidrio: v, marco: MARCO});
    ventana('frente', 17.05, 17.6, y + B, y + H - 0.1, 1.4, {vidrio: VID, marco: MARCO, ny: 2});
    if (i === 3) {
      baranda('frente', 10.35, 13.85, y + B, 1.25, {alto: 0.65, color: MARCO, cada: 0.25});
      baranda('frente', 15.1, 17.6, y + B, 1.3, {alto: 0.65, color: MARCO, cada: 0.25});
    }
  }
  baranda('frente', 6.4, 10.1, TERR, 1.5, {alto: 0.85, color: 0x8b9496, vidrio: BAR});
  baranda('frente', 10.1, 17.7, TERR, 1.5, {alto: 0.85, color: 0x8b9496, vidrio: BAR});
  pano('frente', 8.0, 8.9, 3.12, 3.38, 1.37, 'liso', 0x2f6b58);

  // ---------- lower left angled bay, floors 1-4 ----------
  for (let i = 1; i <= 4; i++) {
    const y = yb(i);
    prisma([[4.7, 6.5], [0, 6.5], [0, 4.6], [4.7, 1.4]], y, y + B, 'ladrillo', BANDA);
    vent([0.2, 4.75], [4.7, 1.68], y + B, y + H, 4, vidrioDe(i));
    vent([0.2, 6.5], [0.2, 4.75], y + B, y + H, 1, vidrioDe(i));
    if (i === 3) muro([0.12, 4.62], [4.66, 1.52], y + B, y + B + 0.6, 'vidrio', VID);
  }

  // ---------- left balconies, floors 5-10 ----------
  const balc = [[6.3, 6.5], [0, 6.5], [0, 3.0], [3.8, 2.2], [6.3, 4.2]];
  for (let i = 5; i <= 10; i++) {
    const y = yb(i), yt = y + B - 0.1;
    prisma(balc, y, yt, 'ladrillo', BANDA);
    for (let k = 1; k < 4; k++) {
      muro(balc[k], balc[k + 1], yt, yt + 0.75, 'vidrio', BAR);
      muro(balc[k], balc[k + 1], yt + 0.75, yt + 0.82, 'metal', 0x8b9496);
    }
    ventana('frente', 1.3, 6.1, yt, y + H - 0.05, 6.5, {vidrio: VID, marco: MARCO, nx: 4});
  }
  // brick pier rising beside the balconies
  caja(6.3, 7.95, TERR, ROOF + 0.9, 3.5, 5.6, 'ladrillo', LAD);
  // glazed pergola over the last balcony
  const yp = yb(11);
  inclinado(0.3, 4.2, yp - 0.5, 3.1, yp + 0.25, 7.6, 'vidrio', 0xa9bcc2);
  for (let k = 0; k <= 4; k++) {
    const x = 0.3 + k * 0.95;
    inclinado(x, x + 0.08, yp - 0.46, 3.1, yp + 0.29, 7.6, 'metal', 0xc3c6c4);
  }
  caja(0.3, 4.2, yp - 0.56, yp - 0.44, 3.05, 3.15, 'metal', 0xc3c6c4);
  caja(0.3, 0.4, yb(10) + 0.8, yp - 0.45, 3.05, 3.15, 'metal', 0xc3c6c4);
  caja(4.1, 4.2, yb(10) + 0.8, yp - 0.45, 3.05, 3.15, 'metal', 0xc3c6c4);
  // stepped-back floors 11-12
  caja(1, 6.3, yb(11), yb(11) + 0.35, 6.5, 7.6, 'ladrillo', BANDA);
  baranda('frente', 1, 6.3, yb(11) + 0.35, 6.6, {alto: 0.8, color: 0x8b9496, vidrio: BAR});
  baranda('frente', 1, 6.3, yb(12), 7.7, {alto: 0.95, color: 0x8b9496, vidrio: BAR});
  baranda('izq', 7.7, 9.4, yb(12), 1.05, {alto: 0.95, color: 0x8b9496, vidrio: BAR});
  ventana('frente', 1.4, 6.0, yb(11) + 0.5, yb(12) - 0.25, 7.6, {vidrio: CORT, marco: MARCO, nx: 3});
  ventana('frente', 1.4, 6.0, yb(12) + 0.3, TOP - 0.1, 9.4, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- faceted centre bays, floors 5-12 ----------
  const bA = [[12.4, 5], [7.95, 5], [7.95, 4.7], [10.7, 2.6], [12.4, 4.3]];
  const bB = [[17.7, 5], [13.0, 5], [13.0, 4.3], [13.7, 3.1], [17.0, 3.1], [17.7, 3.7]];
  for (let i = 5; i <= N + 1; i++) {
    const y = yb(i), alto = i === N + 1 ? 0.9 : B;
    prisma(bA, y, y + alto, 'ladrillo', BANDA);
    prisma(bB, y, y + alto, 'ladrillo', BANDA);
    if (i <= N) {
      const v = vidrioDe(i), y0 = y + B, y1 = y + H;
      vent([7.95, 4.88], [10.7, 2.8], y0, y1, 2, v);
      vent([10.7, 2.8], [12.4, 4.5], y0, y1, 1, VID);
      vent([13.0, 4.5], [13.75, 3.28], y0, y1, 1, VID);
      vent([13.75, 3.28], [16.95, 3.28], y0, y1, 3, v);
      vent([16.95, 3.28], [17.7, 3.9], y0, y1, 1, VID);
    }
  }
  caja(12.4, 13.0, TERR, ROOF + 0.5, 3.8, 5.2, 'ladrillo', LAD);
  caja(17.7, 18.2, 3, ROOF + 0.4, 1.3, 5.2, 'ladrillo', LAD);

  // ---------- right tower front, floors 1-12 ----------
  for (let i = 1; i <= N; i++) {
    const y = yb(i), y0 = y + B, y1 = y + H, v = vidrioDe(i);
    caja(18.2, 30.55, y, y0, 0, 2.6, 'ladrillo', BANDA);
    sofito(18.2, 30.55, 0, 2.6, y);
    if (i === 10) {
      // open terrace with a splayed corner
      caja(18.2, 18.7, y0, y1, 0.3, 2.6, 'ladrillo', LAD);
      vent([18.7, 0.5], [23.6, 2.6], y0, y1, 3, VID);
      ventana('frente', 23.8, 30.1, y0, y1, 2.6, {vidrio: CORT, marco: MARCO, nx: 4});
      baranda('frente', 18.3, 30.5, y0, 0.1, {alto: 0.7, color: 0x8b9496, vidrio: BAR});
      baranda('der', 0.1, 2.6, y0, 30.48, {alto: 0.7, color: 0x8b9496, vidrio: BAR});
      continue;
    }
    const G = i <= 4 ? 26.6 : (i <= 9 ? 28.1 : 30.3);
    caja(18.2, G, y0, y1, 0.35, 2.6, 'ladrillo', OSC);
    ventana('frente', 18.25, G, y0, y1, 0.35, {vidrio: v, marco: MARCO, nx: i > 10 ? 8 : 6});
    ventana('izq', 0.4, 1.28, y0, y1, 18.2, {vidrio: VID, marco: MARCO});
    ventana('der', 0.4, 2.55, y0, y1, G, {vidrio: VID, marco: MARCO});
    if (i <= 9) {
      ventana('frente', G + 0.15, 30.2, y0, y1 - 0.1, 2.6, {vidrio: v, marco: MARCO, nx: i <= 4 ? 3 : 2});
      baranda('frente', G, 30.5, y0, 0.1, {alto: 0.65, color: 0x4a4d4e, vidrio: BAR});
      baranda('der', 0.1, 2.6, y0, 30.48, {alto: 0.65, color: 0x4a4d4e, vidrio: BAR});
    }
    if (i === 6 || i === 8)
      baranda('frente', 20.2, G, y0, 0.18, {alto: 0.6, color: MARCO, cada: 0.3});
  }
  caja(18.2, 30.55, TOP, ROOF, 0, 2.6, 'ladrillo', BANDA);
  sofito(18.2, 30.55, 0, 2.6, TOP);
  aviso('frente', 22.7, 23.6, yb(1) + 1.75, yb(1) + 2.35, 0.26, 'SE VENDE', {fondo: 0xf2f0ec, tinta: 0xb3352c});

  // ---------- left side ----------
  for (let i = 1; i <= N; i++) {
    const y = yb(i), v = vidrioDe(i);
    if (i < 12) ventana('izq', 8.3, 9.2, y + 1.3, y + 2.3, 1, {vidrio: VID, marco: MARCO});
    ventana('izq', 10.7, 11.7, y + 1.3, y + 2.3, 1, {vidrio: VID, marco: MARCO});
    // angled bay with the large windows
    prisma([[1, 17.6], [0.2, 16.6], [0.2, 14.0], [1, 13.0]], y, y + B, 'ladrillo', BANDA);
    vent([1, 17.4], [0.35, 16.6], y + B, y + H, 1, VID);
    vent([0.35, 16.6], [0.35, 14.0], y + B, y + H, 2, v);
    vent([0.35, 14.0], [1, 13.2], y + B, y + H, 1, VID);
    if (i < 12) {
      ventana('izq', 20.6, 22.8, y + 0.5, y + 2.6, 2.5, {vidrio: VOSC, marco: MARCO, nx: 2});
      caja(1.7, 2.5, y + 0.1, y + 0.4, 20.4, 23.0, 'ladrillo', BANDA);
      sofito(1.7, 2.5, 20.4, 23.0, y + 0.1);
      baranda('izq', 20.4, 23.0, y + 0.4, 1.75, {alto: 0.85, color: MARCO, cada: 0.35});
      ventana('izq', 24.2, 26.8, y + B, y + 2.6, 2.5, {vidrio: v, marco: MARCO});
    }
  }
  prisma([[1, 17.6], [0.2, 16.6], [0.2, 14.0], [1, 13.0]], TOP, ROOF, 'ladrillo', BANDA);

  // ---------- right side ----------
  for (let i = 1; i <= N; i++) {
    const y = yb(i), v = vidrioDe(i);
    ventana('der', 4.6, 5.8, y + 1.2, y + 2.5, 30.3, {vidrio: VID, marco: MARCO});
    if (i <= 4) {
      caja(30.3, 30.7, y + 0.4, y + 2.75, 8.6, 11.6, 'ladrillo', BANDA);
      sofito(30.3, 30.7, 8.6, 11.6, y + 0.4);
      ventana('der', 8.9, 11.3, y + B, y + 2.6, 30.7, {vidrio: v, marco: MARCO});
    } else {
      ventana('der', 8.9, 11.3, y + B, y + 2.6, 30.3, {vidrio: v, marco: MARCO});
    }
    ventana('der', 14.4, 15.6, y + 1.2, y + 2.5, 30.3, {vidrio: VID, marco: MARCO});
    ventana('der', 18.4, 21.4, y + B, y + 2.6, 30.3, {vidrio: v, marco: MARCO});
  }

  // ---------- back ----------
  for (let i = 1; i <= N; i++) {
    const y = yb(i), v = vidrioDe(i);
    if (i < 12) {
      ventana('fondo', 3.6, 6.8, y + B, y + 2.6, 27.7, {vidrio: v, marco: MARCO});
      ventana('fondo', 8.8, 10.0, y + 1.3, y + 2.4, 27.7, {vidrio: VID, marco: MARCO});
      ventana('fondo', 12.6, 16.6, y + B, y + 2.6, 27.7, {vidrio: v, marco: MARCO, nx: 2});
    }
    ventana('fondo', 19.6, 23.2, y + B, y + 2.6, 23, {vidrio: v, marco: MARCO, nx: 2});
    ventana('fondo', 25.4, 29.0, y + B, y + 2.6, 23, {vidrio: v, marco: MARCO, nx: 2});
  }

  // ---------- roof ----------
  const GRIS = 0x8c857c;
  techo(18.5, 30.1, 0.3, 22.7, ROOF + 0.02, 'concreto', GRIS);
  techo(6.6, 18.0, 5.6, 21.7, ROOF + 0.02, 'concreto', GRIS);
  techo(2.8, 17.9, 22.2, 27.4, yb(12) + 0.92, 'concreto', GRIS);
  // parapets
  caja(18.2, 30.55, ROOF, ROOF + 0.35, 0, 0.25, 'ladrillo', BANDA);
  caja(30.05, 30.3, ROOF, ROOF + 0.35, 0.25, 23, 'ladrillo', BANDA);
  caja(18.2, 30.05, ROOF, ROOF + 0.35, 22.75, 23, 'ladrillo', BANDA);
  caja(1, 1.25, ROOF, ROOF + 0.35, 9.4, 20, 'ladrillo', BANDA);
  caja(1.25, 6.3, ROOF, ROOF + 0.35, 9.4, 9.65, 'ladrillo', BANDA);
  baranda('frente', 1.2, 6.3, ROOF + 0.35, 9.5, {alto: 0.6, color: 0x8b9496, vidrio: BAR});
  // set-back penthouse and machine rooms
  caja(7.6, 17.2, ROOF, ROOF + 1.75, 7.4, 18.5, 'ladrillo', LAD);
  ventana('frente', 8.2, 16.6, ROOF + 0.3, ROOF + 1.45, 7.4, {vidrio: VID, marco: MARCO, nx: 6});
  ventana('izq', 9, 16, ROOF + 0.4, ROOF + 1.4, 7.6, {vidrio: VID, marco: MARCO, nx: 4});
  caja(7.3, 17.5, ROOF + 1.75, ROOF + 2.05, 7.0, 18.8, 'concreto', BANDA);
  sofito(7.3, 17.5, 7.0, 18.8, ROOF + 1.75);
  caja(10.2, 14.2, ROOF + 2.05, 41.9, 11, 15.5, 'ladrillo', LAD);
  caja(20.5, 24.5, ROOF, ROOF + 1.6, 12, 17, 'ladrillo', LAD);
}
