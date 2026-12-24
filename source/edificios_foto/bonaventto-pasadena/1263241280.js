export const medidas = { ancho: 24, fondo: 28.8, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674b, BR2 = 0x9c5b42, BAND = 0x96523c, COP = 0x74402f;
  const FR = 0x2f2a26, GL = 0xa9b8c4, GL2 = 0x8d979c, DARK = 0x3a3f42;
  const Y0 = 2.6, P = 2.55, ROOF = 13.5, TOP = 14.4, W = 0.95, B = 1.9;
  const base = j => Y0 + j * P;
  const head = j => base(j) + 2.4;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  caja(0, 24, Y0, ROOF, B, 28.8, 'ladrillo', BR);
  caja(0, 24, 0, Y0, 4.5, 28.8, 'ladrillo', BR2);
  caja(0, 10.5, 0, Y0, 1.5, 4.5, 'ladrillo', BR2);
  caja(13.5, 24, 0, Y0, 1.5, 4.5, 'ladrillo', BR2);
  // ground floor end returns
  caja(0, 0.3, 0, Y0, W, 1.5, 'ladrillo', BR2);
  caja(23.7, 24, 0, Y0, W, 1.5, 'ladrillo', BR2);
  // underside of the overhang
  soffit(0, 6, W, 1.5, Y0, 0x7d5a4a);
  soffit(18, 24, W, 1.5, Y0, 0x7d5a4a);
  soffit(6, 18, 0, 1.5, Y0, 0x7d5a4a);
  soffit(10.5, 13.5, 1.5, 4.5, Y0, 0xb5aca0);

  // ---------- side wings, windows set into the brick ----------
  const G = W + 0.25;
  const wing = (x0, x1, cols) => {
    caja(x0, x1, Y0, ROOF, G, B, 'ladrillo', BR);
    let x = x0;
    for (const c of cols) {
      caja(x, c.a, Y0, TOP, W, G, 'ladrillo', BR);
      let y = Y0;
      for (let j = 0; j < 4; j++) {
        const s = base(j) + c.s, h = head(j);
        caja(c.a, c.b, y, s, W, G, 'ladrillo', BR);
        soffit(c.a, c.b, W, G, h, BAND);
        ventana('frente', c.a, c.b, s, h, G, {
          vidrio: (j === 0 || (j === 1 && x0 > 10)) ? GL2 : GL, marco: FR
        });
        if (c.sash) caja(c.sash - 0.03, c.sash + 0.03, s, h, G - 0.06, G, 'metal', FR);
        else caja(c.a, c.b, s + 0.42, s + 0.47, G - 0.06, G, 'metal', FR);
        // brick sill and soldier-course lintel
        caja(c.a - 0.05, c.b + 0.05, s - 0.13, s, W - 0.04, W, 'ladrillo', BAND);
        caja(c.a - 0.05, c.b + 0.05, h, h + 0.2, W - 0.015, W, 'ladrillo', BAND);
        y = h;
      }
      caja(c.a, c.b, y, TOP, W, G, 'ladrillo', BR);
      x = c.b;
    }
    caja(x, x1, Y0, TOP, W, G, 'ladrillo', BR);
    caja(x0, x1, Y0, Y0 + 0.25, W - 0.03, W, 'ladrillo', BAND);
    caja(x0, x1, TOP, TOP + 0.1, W - 0.04, G + 0.05, 'ladrillo', COP);
  };
  wing(0, 6, [{ a: 0.85, b: 2.5, s: 1.25, sash: 1.18 }, { a: 4.05, b: 5.75, s: 0.72 }]);
  wing(18, 24, [{ a: 18.25, b: 19.95, s: 0.72 }, { a: 21.6, b: 23.3, s: 1.25, sash: 22.97 }]);
  // downpipes
  caja(0.58, 0.69, Y0, TOP, W - 0.07, W, 'metal', 0x7a4636);
  caja(21.38, 21.49, Y0, TOP, W - 0.07, W, 'metal', 0x7a4636);

  // ---------- central projecting body ----------
  caja(6, 7.8, Y0, ROOF, 0, B, 'ladrillo', BR);
  caja(16.2, 18, Y0, ROOF, 0, B, 'ladrillo', BR);
  caja(6, 18, Y0, Y0 + 0.25, -0.03, 0, 'ladrillo', BAND);
  let prev = Y0;
  for (let j = 0; j < 4; j++) {
    const s = base(j) + 0.7, h = head(j);
    caja(7.8, 16.2, prev, s, 0, B, 'ladrillo', BR);
    soffit(7.8, 16.2, 0, B, h, 0xcfc8bd);
    caja(7.8, 16.2, s - 0.13, s, -0.04, 0, 'ladrillo', BAND);
    caja(7.8, 16.2, h, h + 0.2, -0.015, 0, 'ladrillo', BAND);
    prev = h;
  }
  caja(7.8, 16.2, prev, ROOF, 0, B, 'ladrillo', BR);
  caja(7.8, 16.2, ROOF, TOP, 0, 0.25, 'ladrillo', BR);
  caja(7.8, 16.2, TOP, TOP + 0.1, -0.04, 0.3, 'ladrillo', COP);

  // glazed corner bay next to a balcony
  const bay = (a, b, s, h, side, n, col) => {
    caja(a, b, s, h, 0.14, B, 'vidrio', col);
    ventana('frente', a, b, s, h, 0.13, { vidrio: col, marco: FR, nx: n });
    caja(a, b, s + 0.42, s + 0.47, 0.06, 0.13, 'metal', FR);
    ventana(side, 0.14, B, s, h, side === 'der' ? b + 0.01 : a - 0.01, { vidrio: col, marco: FR });
  };
  for (let j = 0; j < 3; j++) {
    const s = base(j) + 0.7, h = head(j), col = j === 0 ? GL2 : GL;
    caja(11.7, 12.3, s, h, 0, B, 'ladrillo', BR);
    bay(7.8, 9.1, s, h, 'der', 1, col);
    bay(14.9, 16.2, s, h, 'izq', 1, col);
    ventana('frente', 9.4, 11.3, s, h - 0.12, B, { vidrio: DARK, marco: FR, nx: 2 });
    ventana('frente', 12.6, 14.6, s, h - 0.12, B, { vidrio: DARK, marco: FR, nx: 2 });
    baranda('frente', 9.1, 11.7, s, 0.08, { alto: 0.7, color: 0x24211f, cada: 0.13 });
    baranda('frente', 12.3, 14.9, s, 0.08, { alto: 0.7, color: 0x24211f, cada: 0.13 });
    // flower boxes behind the railings
    caja(9.9, 11.4, s, s + 0.16, 0.14, 0.34, 'liso', 0x9a5238);
    caja(10, 11.3, s + 0.16, s + 0.32, 0.16, 0.32, 'liso', 0x55703a);
    caja(12.5, 13.9, s, s + 0.16, 0.14, 0.34, 'liso', 0x9a5238);
    caja(12.6, 13.8, s + 0.16, s + 0.32, 0.16, 0.32, 'liso', 0x55703a);
  }
  { // top storey: separate window, then one long opening
    const s = base(3) + 0.7, h = head(3);
    caja(7.8, 9.5, s, h, 0.25, B, 'ladrillo', BR);
    caja(8.95, 9.5, s, h, 0, 0.25, 'ladrillo', BR);
    ventana('frente', 7.8, 8.95, s, h, 0.25, { vidrio: GL, marco: FR });
    caja(7.8, 8.95, s + 0.42, s + 0.47, 0.19, 0.25, 'metal', FR);
    bay(12.7, 16.2, s, h, 'izq', 3, GL);
    ventana('frente', 9.8, 12.4, s, h - 0.12, B, { vidrio: DARK, marco: FR, nx: 3 });
    baranda('frente', 9.5, 12.7, s, 0.08, { alto: 0.7, color: 0x24211f, cada: 0.13 });
  }

  // ---------- chimneys on top of the two piers ----------
  for (const x of [6, 16.2]) {
    caja(x, x + 1.8, ROOF, 15.75, 0, 1.3, 'ladrillo', BR);
    caja(x - 0.05, x + 1.85, 15.75, 15.9, -0.05, 1.35, 'ladrillo', COP);
    pano('frente', x + 0.5, x + 1.3, 15.1, 15.55, -0.012, 'liso', 0x1d1816);
    pano('izq', 0.35, 0.95, 15.1, 15.55, x - 0.012, 'liso', 0x1d1816);
    pano('der', 0.35, 0.95, 15.1, 15.55, x + 1.812, 'liso', 0x1d1816);
  }

  // ---------- ground floor ----------
  // ventilation louvres
  for (const [a, b] of [[0.95, 2.0], [2.85, 3.9]]) {
    caja(a, b, 0.5, 2.3, 1.45, 1.5, 'metal', 0x3d3524);
    for (let i = 0; i < 15; i++) {
      const y = 0.56 + i * 0.113;
      caja(a + 0.05, b - 0.05, y, y + 0.055, 1.4, 1.45, 'metal', 0x6e6248);
    }
  }
  // garage gate
  caja(5.9, 9.7, 0, 2.35, 1.44, 1.5, 'metal', 0x2f2716);
  for (let i = 0; i < 32; i++) {
    const x = 5.98 + i * 0.117;
    caja(x, x + 0.055, 0.1, 2.25, 1.39, 1.44, 'metal', 0x5a4a2a);
  }
  caja(5.9, 9.7, 2.25, 2.35, 1.37, 1.44, 'metal', 0x4a3d22);
  caja(5.9, 9.7, 0, 0.1, 1.37, 1.44, 'metal', 0x4a3d22);
  for (const x of [5.9, 7.75, 9.6]) caja(x, x + 0.1, 0, 2.35, 1.37, 1.44, 'metal', 0x4a3d22);
  caja(6.75, 7.15, 1.25, 1.85, 1.365, 1.39, 'liso', 0xe0bd22);
  aviso('frente', 6.77, 7.13, 1.27, 1.83, 1.355, 'GARAJE', { fondo: 0xe8c526, tinta: 0x1a1a1a });

  // recessed entrance
  caja(10.5, 13.5, 0, 0.12, 1.2, 4.5, 'concreto', 0xb9b0a2);
  caja(10.8, 12.0, 0.12, 2.35, 4.42, 4.5, 'metal', 0x3a2c25);
  caja(11.38, 11.42, 0.12, 2.35, 4.38, 4.42, 'metal', 0x1f1815);
  caja(11.5, 11.55, 0.9, 1.5, 4.35, 4.42, 'metal', 0xa89a80);
  ventana('frente', 12.2, 13.4, 0.2, 2.35, 4.5, { vidrio: 0x6a6460, marco: 0x3a2c25 });

  // lettering on the brick wall
  aviso('frente', 13.9, 16.7, 2.13, 2.4, 1.48, 'EDIFICIO VENECIA', { fondo: BR2, tinta: 0x1c1614 });
  aviso('frente', 13.9, 16.7, 1.84, 2.09, 1.48, 'CARRERA 50 Nº 104B-21', { fondo: BR2, tinta: 0x1c1614 });

  // brick planters against the wall
  for (const [a, b] of [[0.3, 5.75], [14.0, 23.7]]) {
    caja(a, b, 0, 0.42, 1.0, 1.5, 'ladrillo', BR);
    const n = Math.round((b - a) / 0.65), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w + 0.06, a + (i + 1) * w - 0.06, 0.42, 0.6 + (i * 7 % 4) * 0.05,
        1.08, 1.39, 'liso', i % 3 === 1 ? 0x76506f : 0x4c6635);
    }
  }
  // security cameras
  caja(3.95, 4.2, 2.93, 3.03, W - 0.25, W, 'metal', 0x2b2b2b);
  caja(23.5, 23.65, 3.35, 3.47, 0.91, W, 'metal', 0xd8d8d4);

  // ---------- roof ----------
  techo(0.2, 23.8, G, 28.6, ROOF + 0.02, 'concreto', 0x8b8780);
  techo(7.8, 16.2, 0.25, G, ROOF + 0.02, 'concreto', 0x8b8780);
  caja(0, 0.2, ROOF, TOP, G, 28.8, 'ladrillo', BR);
  caja(23.8, 24, ROOF, TOP, G, 28.8, 'ladrillo', BR);
  caja(0.2, 23.8, ROOF, TOP, 28.6, 28.8, 'ladrillo', BR);
  caja(0, 0.25, TOP, TOP + 0.1, G + 0.05, 28.8, 'ladrillo', COP);
  caja(23.75, 24, TOP, TOP + 0.1, G + 0.05, 28.8, 'ladrillo', COP);
  caja(0.25, 23.75, TOP, TOP + 0.1, 28.55, 28.8, 'ladrillo', COP);
  // stair and lift housing, set far back
  caja(10, 14, ROOF, 15.8, 12, 17, 'ladrillo', BR2);
  caja(9.9, 14.1, 15.8, 15.95, 11.9, 17.1, 'concreto', 0x8f8a82);
  caja(10.6, 11.5, ROOF, 15.55, 11.95, 12, 'metal', 0x4a4038);
  ventana('frente', 12.1, 13.5, 14.6, 15.4, 12, { vidrio: GL2, marco: FR, nx: 2 });
  // skylights
  for (const x of [4, 17.5]) {
    caja(x, x + 2.5, ROOF, 13.85, 13, 16, 'concreto', 0x9a958c);
    techo(x + 0.12, x + 2.38, 13.12, 15.88, 13.87, 'vidrio', 0x9fb2ba);
  }
  // lattice antenna beside the left chimney
  const m0 = 7.95, m1 = 8.3, n0 = 1.35, n1 = 1.7;
  for (const x of [m0, m1]) for (const z of [n0, n1])
    caja(x, x + 0.05, ROOF, 17.8, z, z + 0.05, 'metal', 0x55585a);
  for (let i = 0; i < 9; i++) {
    const y = 13.9 + i * 0.46;
    caja(m0, m1 + 0.05, y, y + 0.04, n0, n0 + 0.05, 'metal', 0x55585a);
    caja(m0, m1 + 0.05, y, y + 0.04, n1, n1 + 0.05, 'metal', 0x55585a);
    caja(m0, m0 + 0.05, y, y + 0.04, n0, n1, 'metal', 0x55585a);
    caja(m1, m1 + 0.05, y, y + 0.04, n0, n1, 'metal', 0x55585a);
  }
  caja(m1 + 0.05, m1 + 0.2, 16.3, 17.5, n0, n0 + 0.15, 'metal', 0xc9cbc9);
  caja(m0 - 0.15, m0, 16.5, 17.6, n1 - 0.1, n1 + 0.05, 'metal', 0xc9cbc9);

  // ---------- back facade (inferred) ----------
  const back = [[1.2, 3.0], [4.6, 6.6], [8.2, 10.6], [13.4, 15.8], [17.4, 19.4], [21.0, 22.8]];
  for (let j = 0; j < 4; j++) {
    back.forEach(([a, b], i) => {
      const s = base(j) + ((i === 0 || i === 5) ? 1.25 : 0.75);
      ventana('fondo', a, b, s, head(j), 28.74, { vidrio: GL, marco: FR, nx: 2 });
    });
  }
  for (const [a, b] of [[4.6, 6.6], [8.2, 10.6], [13.4, 15.8], [17.4, 19.4]])
    ventana('fondo', a, b, 0.5, 2.2, 28.74, { vidrio: GL2, marco: FR, nx: 2 });
  pano('fondo', 11.5, 12.5, 0, 2.2, 28.79, 'metal', 0x4a4038);
}
