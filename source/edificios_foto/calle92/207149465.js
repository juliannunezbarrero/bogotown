export const medidas = { ancho: 18, fondo: 44.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.15, X1 = 13.6, G = 0.9, ZB = 40, F = 0.1;
  const BRICK = 0xa8714f, BRICKS = 0x946a55, CON = 0x8d8a7c, CONL = 0x9f9c8a, GREY = 0x8f9294;
  const DARKG = 0x74746f, RED = 0x8f2a22, REDD = 0x74201b, MARCO = 0xd3d3cc, COP = 0x34363a;
  const GL = 0x5d6c74, GLC = 0x98a3a8, SIDE = 0xa59c88;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 5.6, G, ZB, 'ladrillo', BRICKS);
  caja(X0, X1, 5.55, 15.0, F, ZB, 'ladrillo', BRICK);
  techo(X0 + 0.2, X1 - 0.2, 0.4, ZB - 0.2, 15.03, 'concreto', 0x7c7a74);

  // parapet and dark coping
  caja(X0 - 0.07, X1 + 0.1, 14.9, 15.55, -0.1, 0.25, 'concreto', CON);
  caja(X0 - 0.1, X1 + 0.14, 15.55, 15.65, -0.15, 0.3, 'liso', COP);
  caja(X0 - 0.07, X0 + 0.2, 14.9, 15.55, 0.25, ZB, 'concreto', SIDE);
  caja(X1 - 0.2, X1 + 0.1, 14.9, 15.55, 0.25, ZB, 'concreto', CON);
  caja(X0 - 0.07, X1 + 0.1, 14.9, 15.55, ZB - 0.2, ZB + 0.08, 'concreto', CON);
  caja(X0 - 0.1, X0 + 0.22, 15.55, 15.63, 0.3, ZB, 'liso', COP);
  caja(X1 - 0.22, X1 + 0.14, 15.55, 15.63, 0.3, ZB, 'liso', COP);
  caja(X0 - 0.1, X1 + 0.14, 15.55, 15.63, ZB - 0.22, ZB + 0.1, 'liso', COP);

  // rooftop stair housing and skylight
  caja(5, 9, 15.0, 17.3, 18, 23, 'concreto', 0x8a877d);
  caja(4.9, 9.1, 17.3, 17.4, 17.9, 23.1, 'liso', COP);
  caja(5.5, 8, 15.0, 15.4, 28, 31, 'metal', 0x777b7d);
  techo(5.6, 7.9, 28.1, 30.9, 15.42, 'vidrio', 0x7f939c);

  // ---------- window helpers for the front ----------
  const angosta = (a, b, y0, y1, p, v) => {
    const t = y0 + (y1 - y0) * 0.74;
    ventana('frente', a, b, y0, t, p, {vidrio: v, marco: MARCO, grosor: 0.06});
    ventana('frente', a, b, t, y1, p, {vidrio: v, marco: MARCO, grosor: 0.06});
  };
  const ancha = (a, b, y0, y1, p, v) =>
    ventana('frente', a, b, y0, y1, p, {vidrio: v, marco: MARCO, grosor: 0.06});
  const izquierda = (y0, y1, p, v) => {
    angosta(0.4, 1.05, y0, y1, p, v);
    ancha(1.05, 3.3, y0, y1, p, v);
    angosta(3.3, 3.95, y0, y1, p, v);
  };
  const derecha = (y0, y1, p, vs) => {
    const w = 1.36, n = 0.6;
    for (let i = 0; i < 3; i++) {
      const a = 7.1 + i * (w + n);
      ancha(a, a + w, y0, y1, p, vs[i]);
      angosta(a + w, a + w + n, y0, y1, p, vs[i]);
    }
  };

  // ---------- ground floor and garage (recessed) ----------
  caja(X0, X1, 2.1, 2.65, G - 0.08, G, 'concreto', 0x85837b);
  caja(X0, 4.0, 2.65, 3.5, G - 0.05, G, 'liso', GREY);
  caja(6.75, X1, 2.65, 3.5, G - 0.05, G, 'liso', GREY);
  caja(X0, 0.38, 3.5, 5.55, G - 0.05, G, 'concreto', DARKG);
  caja(6.75, 7.08, 3.5, 5.55, G - 0.05, G, 'concreto', DARKG);
  caja(13.02, X1, 3.5, 5.55, G - 0.05, G, 'concreto', DARKG);
  pano('frente', 4.0, 6.75, 2.65, 5.55, G - 0.02, 'ladrillo', 0xa5744f);
  caja(X0, 4.0, 5.28, 5.55, G - 0.04, G, 'concreto', DARKG);
  caja(7.08, 13.02, 5.28, 5.55, G - 0.04, G, 'concreto', DARKG);
  izquierda(3.5, 5.28, G, GLC);
  derecha(3.5, 5.28, G, [0x7b868a, 0x56636a, 0x56636a]);

  // concrete piers between the garage doors
  caja(X0, 0.4, 0, 2.1, G - 0.08, G, 'concreto', DARKG);
  caja(6.5, 6.95, 0, 2.1, G - 0.12, G, 'concreto', 0x82817b);
  caja(13.15, X1, 0, 2.1, G - 0.08, G, 'concreto', DARKG);

  // red garage doors
  const hoja = (a, b) => {
    pano('frente', a, b, 0, 2.1, G - 0.01, 'liso', 0x1d1514);
    caja(a, b, 0, 0.45, G - 0.07, G, 'metal', RED);
    caja(a, b, 1.97, 2.1, G - 0.07, G, 'metal', RED);
    caja(a, a + 0.12, 0.45, 1.97, G - 0.07, G, 'metal', RED);
    caja(b - 0.12, b, 0.45, 1.97, G - 0.07, G, 'metal', RED);
    const n = 17, s = (b - a - 0.24) / n;
    for (let i = 1; i < n; i++) {
      const x = a + 0.12 + i * s;
      caja(x - 0.018, x + 0.018, 0.45, 1.97, G - 0.05, G, 'metal', REDD);
    }
  };
  hoja(0.4, 3.45);
  hoja(3.45, 6.5);
  hoja(6.95, 10.05);
  hoja(10.05, 13.15);
  pano('frente', 3.2, 3.55, 2.25, 2.52, G - 0.09, 'liso', 0xd9cf3a);

  // ---------- overhanging slab ----------
  caja(X0 - 0.05, X1 + 0.06, 5.5, 5.95, -0.08, 1.0, 'concreto', CONL);
  cuad([X0 - 0.05, 5.495, -0.08], [X1 + 0.06, 5.495, -0.08], [X1 + 0.06, 5.495, G], [X0 - 0.05, 5.495, G], 'concreto', 0x77756c);

  // ---------- upper three storeys ----------
  const pisos = [
    {v0: 6.95, v1: 8.6, base: 5.95, izq: 0x8a979c, der: [0xa3aaa8, 0x46525a, 0x98a19f]},
    {v0: 10.05, v1: 11.7, base: 9.05, izq: 0x8496a0, der: [GL, GL, GL]},
    {v0: 13.1, v1: 14.85, base: 12.1, izq: 0xa9b8c2, der: [0x9ba6aa, 0x9ba6aa, 0x9ba6aa]}
  ];
  pisos.forEach((f, k) => {
    // grey spandrel below the left window
    caja(X0, 4.0, f.base, f.v0, 0.03, F, 'liso', GREY);
    // concrete surround of the right bay
    caja(6.95, 13.08, f.base, f.v0, 0.03, F, 'concreto', DARKG);
    caja(6.95, 7.09, f.v0, f.v1, 0.03, F, 'concreto', DARKG);
    caja(X0, 0.38, f.v0, f.v1, 0.03, F, 'concreto', DARKG);
    // concrete floor band above the windows
    if (k < 2) caja(X0 - 0.03, X1 + 0.04, f.v1 + 0.02, pisos[k + 1].base, -0.02, F, 'concreto', CON);
    izquierda(f.v0, f.v1, F, f.izq);
    derecha(f.v0, f.v1, F, f.der);

    // projecting concrete planter
    const a = 6.25, b = 13.3, yb = f.v0 - 0.68, yt = f.v0 - 0.03, zf = -0.85;
    caja(a, b, yb, yt, zf, F, 'concreto', CONL);
    caja(a - 0.05, b + 0.05, yt, yt + 0.07, zf - 0.05, F - 0.02, 'concreto', 0x55534b);
    cuad([a, yb - 0.005, zf], [b, yb - 0.005, zf], [b, yb - 0.16, F], [a, yb - 0.16, F], 'concreto', 0x6c6a60);
    cuad([a, yb, zf], [a, yb, F], [a, yb - 0.16, F], [a, yb, zf], 'concreto', CON);
    cuad([b, yb, zf], [b, yb, F], [b, yb - 0.16, F], [b, yb, zf], 'concreto', CON);
    for (let i = 0; i < 4; i++) {
      const x = a + 0.9 + i * 1.75;
      caja(x, x + 0.06, yb + 0.1, yb + 0.16, zf - 0.05, zf, 'metal', 0x3d3c38);
    }
  });

  // sword-leaved plants in the middle planter
  const verdes = [0x5d7040, 0x748650, 0x48602f, 0x8a9660];
  const yp = 10.05;
  caja(6.4, 13.15, yp, yp + 0.22, -0.72, -0.2, 'liso', 0x435630);
  for (let i = 0; i < 84; i++) {
    const x = 6.45 + i * 0.079;
    const h = 0.75 + ((i * 37) % 17) / 17 * 0.75;
    const d = (((i * 23) % 13) / 13 - 0.5) * 0.7;
    const z = -0.65 + ((i * 7) % 5) * 0.09;
    const xt = Math.max(6.2, Math.min(13.35, x + d));
    const zt = z - 0.2 + ((i * 11) % 7) * 0.05;
    cuad([x - 0.045, yp, z], [x + 0.045, yp, z], [xt + 0.012, yp + h, zt], [xt - 0.012, yp + h, zt], 'liso', verdes[i % 4]);
  }

  // ---------- side facades ----------
  const bahias = 10, paso = (ZB - 0.3) / bahias;
  const niveles = [[3.6, 5.1], [7.05, 8.5], [10.15, 11.6], [13.2, 14.65]];
  pano('izq', G, ZB, 0, 5.5, X0 - 0.01, 'concreto', SIDE);
  pano('izq', F, ZB, 5.5, 14.9, X0 - 0.01, 'concreto', SIDE);
  pano('der', G, ZB, 0, 2.65, X1 + 0.01, 'concreto', DARKG);

  // front corner: concrete column and downpipe on the right side
  caja(X1, X1 + 0.09, 5.95, 14.9, 0.45, 0.95, 'concreto', CON);
  caja(X1, X1 + 0.09, 0, 5.5, G, G + 0.5, 'concreto', DARKG);
  caja(X1 + 0.09, X1 + 0.17, 0, 14.9, 1.0, 1.08, 'metal', 0x77786a);
  caja(X1, X1 + 0.1, 0, 14.9, 0.98, 1.1, 'metal', 0x77786a);

  for (const y of [2.4, 5.5, 8.62, 11.72]) {
    caja(X1, X1 + 0.06, y, y + 0.4, 1.1, ZB, 'concreto', CON);
    caja(X0 - 0.06, X0, y, y + 0.4, 1.0, ZB, 'concreto', 0x99917f);
  }
  for (let i = 1; i <= bahias; i++) {
    const z = 0.3 + i * paso;
    caja(X1, X1 + 0.12, 0, 14.9, z - 0.35, z, 'concreto', CONL);
    caja(X0 - 0.11, X0, 0, 14.9, z - 0.35, z, 'concreto', 0xb0a792);
  }
  for (let i = 0; i < bahias; i++) {
    const z = 0.3 + i * paso;
    const w = i % 2 ? 1.2 : 1.9;
    const c = z + paso / 2 - 0.05 + (i === 0 ? 0.25 : 0);
    niveles.forEach((n, k) => {
      const v = (i + k) % 3 ? GL : 0x87949a;
      ventana('der', c - w / 2, c + w / 2, n[0], n[1], X1, {vidrio: v, marco: MARCO, nx: 2});
      if (i !== 4 || k > 0)
        ventana('izq', c - w / 2, c + w / 2, n[0], n[1], X0 - 0.01, {vidrio: v, marco: MARCO, nx: 2});
    });
  }

  // pedestrian entrance on the left side passage
  ventana('izq', 5.0, 6.5, 0.05, 2.25, X0 - 0.01, {vidrio: 0x3f494d, marco: 0x4a3a30, nx: 2});

  // ---------- back facade ----------
  for (const y of [2.4, 5.5, 8.62, 11.72])
    caja(X0, X1, y, y + 0.4, ZB, ZB + 0.06, 'concreto', CON);
  niveles.forEach((n) => {
    rejilla(0.7, 13.1, n[0], n[1], 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: MARCO, nx: 3});
    }, {margenX: 0.45, margenY: 0});
  });
  ventana('fondo', 5.8, 7.8, 0.05, 2.2, ZB, {vidrio: GL, marco: 0x55585a, nx: 2});

  // ---------- right side yard: grey wall with railing ----------
  caja(X1, 18, 0, 4.2, 1.3, 1.5, 'liso', 0x7b7b7a);
  caja(X1, 18, 4.2, 4.28, 1.25, 1.55, 'concreto', 0x5f5b55);
  baranda('frente', X1 + 0.15, 17.95, 4.28, 1.4, {alto: 1.8, color: 0xc3c0b4, cada: 0.16});
  caja(X1, 18, 0, 0.06, 1.5, 44.2, 'concreto', 0x85827a);
  caja(17.82, 18, 0, 2.8, 1.5, 44.2, 'ladrillo', BRICKS);
  caja(0, X1, 0, 0.06, ZB, 44.2, 'concreto', 0x85827a);
  caja(0, 18, 0, 2.8, 44.0, 44.2, 'ladrillo', BRICKS);
  caja(0, 0.18, 0, 2.8, ZB, 44.0, 'ladrillo', BRICKS);
}
