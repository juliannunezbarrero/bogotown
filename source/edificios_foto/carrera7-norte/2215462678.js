export const medidas = { ancho: 8.5, fondo: 13.9, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, NEGRO2 = 0x1b1c1f, LADR = 0xbd8769, LADR2 = 0xa9684c;
  const GRIS = 0x8d8a84, LAMINA = 0x4a4b4d, MARCO = 0xd0cec8;

  // Oblique street front: from (1.1, 1.0) to (8.5, 0.0)
  const zf = x => 1.03 - (x - 1.1) * 0.1351;
  const zb = x => 13.86 - x * 0.1647;
  // rectangle on the oblique front, o = projection toward the street
  const q = (x0, x1, y0, y1, o, m, c) => cuad(
    [x0, y0, zf(x0) - o], [x1, y0, zf(x1) - o],
    [x1, y1, zf(x1) - o], [x0, y1, zf(x0) - o], m, c);
  const muro = (a, b, y0, y1, m, c) => cuad(
    [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const tapa = (a, b, c, d, y, m, col) => cuad(
    [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  // strip projecting from the front, with top and bottom faces
  const franja = (x0, x1, y0, y1, o, m, c) => {
    q(x0, x1, y0, y1, o, m, c);
    for (const y of [y0, y1]) {
      cuad([x0, y, zf(x0)], [x1, y, zf(x1)], [x1, y, zf(x1) - o], [x0, y, zf(x0) - o], m, c);
    }
    for (const x of [x0, x1]) {
      cuad([x, y0, zf(x)], [x, y0, zf(x) - o], [x, y1, zf(x) - o], [x, y1, zf(x)], m, c);
    }
  };
  const ventanaOb = (x0, x1, y0, y1, n) => {
    const g = 0.07;
    q(x0, x1, y0, y1, 0.025, 'vidrio', 0x55636b);
    franja(x0 - g, x1 + g, y1, y1 + g, 0.07, 'metal', MARCO);
    franja(x0 - g, x1 + g, y0 - g, y0, 0.09, 'concreto', GRIS);
    franja(x0 - g, x0, y0, y1, 0.07, 'metal', MARCO);
    franja(x1, x1 + g, y0, y1, 0.07, 'metal', MARCO);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      franja(x - 0.025, x + 0.025, y0, y1, 0.06, 'metal', MARCO);
    }
  };

  // ---------- BLACK GARAGE (left part, full depth) ----------
  const XM = 4.4, HG = 3.5, XR = 8.44;
  const A = [1.16, zf(1.16)], B = [1.36, 4.33], C = [0.56, 4.44], D = [0.07, zb(0.07)];
  const E = [XM, zb(XM)], F = [XM, zf(XM)];
  const lados = [[A, B], [B, C], [C, D]];
  for (const [a, b] of lados) {
    muro(a, b, 0, HG, 'liso', NEGRO);
  }
  muro(D, E, 0, HG, 'concreto', GRIS);
  tapa(A, B, [XM, 4.33], F, HG, 'metal', LAMINA);
  tapa(B, C, [XM, 4.44], [XM, 4.33], HG, 'metal', LAMINA);
  tapa(C, D, E, [XM, 4.44], HG, 'metal', LAMINA);

  // thin metal edge along the side wall
  const dx = 0.03;
  for (const [a, b] of [[A, B], [C, D]]) {
    muro([a[0] - dx, a[1]], [b[0] - dx, b[1]], HG - 0.1, HG + 0.03, 'metal', 0x606265);
    cuad([a[0] - dx, HG + 0.03, a[1]], [b[0] - dx, HG + 0.03, b[1]],
      [b[0] + 0.1, HG + 0.03, b[1]], [a[0] + 0.1, HG + 0.03, a[1]], 'metal', 0x606265);
  }
  // panel joints and worn plaster at the base of the side wall
  const xs = z => C[0] + (D[0] - C[0]) * (z - C[1]) / (D[1] - C[1]);
  for (const z of [6.8, 9.2, 11.6]) {
    muro([xs(z) - 0.015, z], [xs(z + 0.05) - 0.015, z + 0.05], 0, HG - 0.1, 'liso', 0x3a3c40);
  }
  cuad([xs(4.6) - 0.02, 0, 4.6], [xs(8.6) - 0.02, 0, 8.6],
    [xs(8.0) - 0.02, 0.6, 8.0], [xs(4.6) - 0.02, 0.35, 4.6], 'concreto', 0x99958b);

  // garage front: piers, header and recessed roller shutter
  const d0 = 1.42, d1 = 4.12, dh = 3.0, rec = 0.18;
  q(A[0], d0, 0, HG, 0, 'liso', NEGRO);
  q(d1, XM, 0, HG, 0, 'liso', NEGRO);
  q(d0, d1, dh, HG, 0, 'liso', NEGRO);
  for (const x of [d0, d1]) {
    cuad([x, 0, zf(x)], [x, 0, zf(x) + rec], [x, dh, zf(x) + rec], [x, dh, zf(x)], 'liso', NEGRO2);
  }
  cuad([d0, dh, zf(d0)], [d1, dh, zf(d1)], [d1, dh, zf(d1) + rec], [d0, dh, zf(d0) + rec], 'liso', NEGRO2);
  const ns = 20;
  for (let i = 0; i < ns; i++) {
    const y0 = dh * i / ns, y1 = dh * (i + 1) / ns, ym = y1 - 0.035;
    q(d0, d1, y0, ym, -rec, 'metal', 0x45474b);
    q(d0, d1, ym, y1, -rec, 'metal', 0x25272a);
  }
  franja(d0, d1, 0, 0.1, -rec + 0.05, 'metal', 0x303236);
  franja(A[0], XM, HG - 0.12, HG + 0.05, 0.1, 'metal', 0x606265);

  // ---------- ROUGH BRICK VOLUME (right part) ----------
  const ZB = 9.5, HT = 5.0, HP = 5.9;
  const R0 = [XR, zf(XR)], R1 = [XR, ZB], R2 = [XM, ZB];
  q(XM, XR, 0, 3.4, 0, 'ladrillo', LADR2);
  q(XM, XR, 3.4, HP, 0, 'ladrillo', LADR);
  muro(R0, R1, 0, HP, 'ladrillo', LADR);
  muro(R1, R2, 0, HP, 'ladrillo', LADR);
  muro(R2, F, 0, HP, 'ladrillo', LADR);
  tapa(F, R0, R1, R2, HT, 'concreto', GRIS);

  // inner faces and coping of the terrace parapet
  const t = 0.14;
  const G = [XM + t, zf(XM + t) + t], H = [XR - t, zf(XR - t) + t];
  const I = [XR - t, ZB - t], J = [XM + t, ZB - t];
  const fuera = [F, R0, R1, R2], dentro = [G, H, I, J];
  for (let i = 0; i < 4; i++) {
    const k = (i + 1) % 4;
    muro(dentro[i], dentro[k], HT, HP, 'ladrillo', LADR2);
    tapa(fuera[i], fuera[k], dentro[k], dentro[i], HP, 'concreto', 0xa39a8c);
  }

  // concrete frame on the front
  franja(XM, XR, 3.38, 3.58, 0.04, 'concreto', 0x9c9080);
  franja(XM, XM + 0.2, 0, 3.38, 0.03, 'concreto', 0x9c8878);
  franja(XR - 0.22, XR, 0, HP, 0.03, 'concreto', 0x9c8878);

  // sloping black base beside the garage
  cuad([XM, 0, zf(XM) - 0.06], [XR, 0, zf(XR) - 0.06],
    [XR, 0.6, zf(XR) - 0.06], [XM, 1.55, zf(XM) - 0.06], 'liso', NEGRO);
  cuad([XM, 1.55, zf(XM) - 0.06], [XR, 0.6, zf(XR) - 0.06],
    [XR, 0.6, zf(XR)], [XM, 1.55, zf(XM)], 'liso', NEGRO2);

  // upper-floor windows
  ventanaOb(4.95, 6.2, 4.0, 5.2, 2);
  ventanaOb(6.75, 8.0, 4.0, 5.2, 2);

  // ---------- LOW REAR PART ----------
  const S0 = [XR, zb(XR)];
  muro(R1, S0, 0, HG, 'ladrillo', LADR2);
  muro(S0, E, 0, HG, 'concreto', GRIS);
  tapa(R2, R1, S0, E, HG, 'metal', LAMINA);
  ventana('fondo', 5.2, 6.4, 4.0, 5.0, ZB, { vidrio: 0x55636b, marco: MARCO, nx: 2 });

  // ---------- COVERED TERRACE ----------
  // small brick room at the front right corner
  const X2 = 6.7, Z2 = 3.2, HC = 7.2;
  q(X2, XR, HP, HC, 0, 'ladrillo', LADR2);
  muro([X2, zf(X2)], [X2, Z2], HT, HC, 'ladrillo', LADR2);
  muro([X2, Z2], [XR, Z2], HT, HC, 'ladrillo', LADR2);
  muro([XR, Z2], R0, HP, HC, 'ladrillo', LADR2);
  tapa([X2, zf(X2)], R0, [XR, Z2], [X2, Z2], HC, 'concreto', GRIS);
  ventanaOb(7.15, 7.95, 6.2, 6.85, 1);

  // dark sheet roof on slender posts
  caja(4.12, XR, 6.95, 7.05, 0.75, 9.3, 'metal', 0x3d3d3f);
  for (let i = 0; i < 12; i++) {
    const z = 0.95 + i * 0.72;
    caja(4.12, X2, 7.05, 7.085, z, z + 0.07, 'metal', 0x555558);
  }
  for (const z of [0.85, 3.6, 6.4, 9.2]) {
    caja(XM + 0.02, XM + 0.12, HP, 6.95, z, z + 0.1, 'metal', 0x4b4038);
    if (z > Z2) caja(XR - 0.12, XR - 0.02, HP, 6.95, z, z + 0.1, 'metal', 0x4b4038);
  }
  caja(XM + 0.02, XM + 0.12, 6.83, 6.95, 0.85, 9.3, 'metal', 0x4b4038);
  // closed rear wall of the terrace
  caja(XM + 0.1, XR - 0.1, HT, 6.95, 9.22, 9.36, 'ladrillo', LADR2);

  // clothes hung under the roof beam
  const ropa = [0x4f6fa8, 0x2f3d63, 0xd8d8dc, 0x6f86b5, 0x8a4a55, 0x35506e, 0xb9c3d6, 0x45405f, 0x5b7fae];
  for (let i = 0; i < ropa.length; i++) {
    const z = 1.2 + i * 0.62 + (i > 3 ? 0.25 : 0);
    const largo = 0.65 + 0.12 * ((i * 2) % 3);
    caja(XM + 0.05, XM + 0.08, 6.84 - largo, 6.84, z, z + 0.46, 'liso', ropa[i]);
  }
}
