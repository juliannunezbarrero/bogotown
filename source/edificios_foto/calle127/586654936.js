export const medidas = { ancho: 62.1, fondo: 19.2, alto: 35.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb06a4b, BRD = 0x95563d, GR = 0xa3a39c, GRL = 0xb4b3ab, JO = 0x7d7d77;
  const GL = 0x64757d, GLD = 0x3d484e, MA = 0x34342f, RAIL = 0x55575a, ROOF = 0x77736b;
  const G = 2.9, H = 2.75, N = 11, TOP = G + N * H;
  const Y = f => G + f * H;

  // cheap window: frame sheet + glass sheet, for less exposed walls
  const vp = (cara, a0, a1, y0, y1, p, col) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'metal', MA);
    pano(cara, a0, a1, y0, y1, p + s * 0.05, 'vidrio', col || GL);
  };

  // ---------- END TOWERS (mirrored; u = 0 at the outer side) ----------
  const torre = (izq) => {
    const X = u => izq ? 0.15 + u : 61.95 - u;
    const out = izq ? 'izq' : 'der', inn = izq ? 'der' : 'izq';
    const W = 14.35;
    const bx = (u0, u1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1, z0, z1, m, c);
    const span = (u0, u1) => [Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1))];
    const win = (u0, u1, y0, y1, p, o) => { const s = span(u0, u1); ventana('frente', s[0], s[1], y0, y1, p, o); };
    const vf = (cara, u0, u1, y0, y1, p, c) => { const s = span(u0, u1); vp(cara, s[0], s[1], y0, y1, p, c); };
    const rail = (u0, u1, y, p, o) => { const s = span(u0, u1); baranda('frente', s[0], s[1], y, p, o); };

    // volumes
    bx(0.4, W, 0, TOP, 2.2, 18.8, 'concreto', GR);
    bx(0, 0.9, 0, TOP + 0.75, 1.2, 2.2, 'concreto', GR);
    bx(0.9, 2.8, 0, TOP + 0.75, 1.2, 2.2, 'ladrillo', BR);
    bx(0, 0.4, 0, TOP + 0.75, 2.2, 5.2, 'concreto', GR);
    bx(0, 0.4, 0, TOP + 0.4, 13.2, 18.8, 'concreto', GR);
    bx(2.8, 9.8, 0, TOP + 0.75, 0, 2.2, 'ladrillo', BR);
    bx(9.8, 10.8, 0, 35.2, -0.4, 2.2, 'ladrillo', BR);
    bx(9.75, 10.85, 35.2, 35.32, -0.45, 2.25, 'liso', BRD);
    bx(13.2, W, 0, TOP + 0.5, 0, 2.2, 'concreto', GR);
    bx(10.8, 13.2, 0, 0.9, 0.3, 2.2, 'ladrillo', BR);
    bx(10.8, 13.2, TOP - 0.25, TOP + 0.25, 0, 2.2, 'concreto', GRL);

    // brick frame on the side facade, with deep grouped openings
    bx(0, 0.4, 0, TOP + 1.1, 5.2, 6.4, 'ladrillo', BR);
    bx(0, 0.4, 0, TOP + 1.1, 12.0, 13.2, 'ladrillo', BR);
    const grupos = [[0, 1], [2, 2], [3, 4], [5, 5], [6, 7], [8, 8], [9, 10]];
    let prev = 0;
    grupos.forEach(g => {
      const a = Y(g[0]) + 0.55;
      bx(0, 0.4, prev, a, 6.4, 12.0, 'ladrillo', BR);
      prev = Y(g[1]) + 2.4;
    });
    bx(0, 0.4, prev, TOP + 1.1, 6.4, 12.0, 'ladrillo', BR);

    // ground floor
    win(6.0, 8.4, 1.3, 2.1, 0, { vidrio: GLD, marco: MA, nx: 2 });
    vf('frente', 11.1, 12.9, 1.0, 2.4, 2.2, GLD);
    ventana(out, 3.9, 4.9, 0.9, 2.3, X(0), { vidrio: GLD, marco: MA });
    // fence and brick plinth at the recessed corner
    bx(0.05, 2.8, 0, 0.95, 0.1, 1.2, 'ladrillo', BR);
    rail(0.1, 2.8, 0.95, 0.2, { alto: 1.8, color: 0x25272a, cada: 0.28 });

    for (let f = 0; f < N; f++) {
      const y = Y(f);
      // main front window
      win(5.9, 9.5, y + 0.6, y + 2.35, 0, { vidrio: GL, marco: MA, nx: 3 });
      // corner window
      win(1.15, 2.6, y + 0.35, y + 2.3, 1.2, { vidrio: GLD, marco: MA, nx: 2 });
      // balcony bay beside the fin
      bx(10.8, 13.35, y - 0.3, y + 0.25, -0.75, 2.2, 'concreto', GRL);
      rail(10.85, 13.3, y + 0.25, -0.65, { alto: 0.75, color: RAIL, cada: 1.2 });
      vf('frente', 10.95, 13.05, y + 0.3, y + 2.35, 2.2, GL);
      pano('frente', span(11.95, 12.05)[0], span(11.95, 12.05)[1], y + 0.3, y + 2.35, 2.13, 'metal', MA);
      // side facade
      ventana(out, 4.0, 5.0, y + 0.45, y + 2.2, X(0), { vidrio: GLD, marco: MA });
      ventana(out, 6.4, 12.0, y + 0.65, y + 2.35, X(0.4), { vidrio: GL, marco: MA, nx: 3 });
      vp(out, 14.4, 15.3, y + 0.45, y + 2.2, X(0), GLD);
      // inner side
      vp(inn, 3.3, 4.2, y + 0.45, y + 2.2, X(W), GLD);
      // cladding joints
      [0.1, 1.45].forEach(d => {
        const q = izq ? -0.015 : 0.015;
        pano(out, 1.2, 3.85, y + d, y + d + 0.04, X(0) + q, 'liso', JO);
        pano(out, 15.5, 18.8, y + d, y + d + 0.04, X(0) + q, 'liso', JO);
        const s = span(13.36, W);
        pano('frente', s[0], s[1], y + d, y + d + 0.04, -0.015, 'liso', JO);
        pano(inn, 0, 3.1, y + d, y + d + 0.04, X(W) - q, 'liso', JO);
      });
    }

    // large corner slabs, every third storey
    [1, 4, 7, 10].forEach(f => {
      const y = Y(f);
      bx(0.2, 4.6, y - 0.4, y + 0.2, -0.8, 1.2, 'concreto', GRL);
      rail(0.25, 2.9, y + 0.2, -0.7, { alto: 0.8, color: RAIL, cada: 0.9 });
      baranda(out, -0.7, 1.15, y + 0.2, X(0.28), { alto: 0.8, color: RAIL, cada: 0.9 });
    });

    // back
    bx(4.4, 10.2, 0, TOP + 0.75, 18.8, 19.0, 'ladrillo', BR);
    for (let f = 0; f < N; f++) {
      const y = Y(f);
      vf('fondo', 1.6, 3.4, y + 0.6, y + 2.3, 18.8);
      vf('fondo', 5.6, 9.0, y + 0.6, y + 2.3, 19.0);
      vf('fondo', 11.2, 13.0, y + 0.6, y + 2.3, 18.8);
    }

    // roof
    bx(0.4, W, TOP, TOP + 0.4, 18.5, 18.8, 'concreto', GR);
    bx(W - 0.3, W, TOP, TOP + 0.4, 2.2, 18.5, 'concreto', GR);
    const r = span(0.4, W - 0.3);
    techo(r[0], r[1], 2.2, 18.5, TOP + 0.03, 'concreto', ROOF);
    bx(5.5, 10.0, TOP, 35.1, 7.5, 12.5, 'ladrillo', BR);
    bx(5.4, 10.1, 35.1, 35.25, 7.4, 12.6, 'concreto', GR);
  };
  torre(true);
  torre(false);

  // ---------- CENTRAL BODY: two mirrored grey frames ----------
  const XC0 = 18.0, XC1 = 44.1, ZF = 1.0, ZB = 16.5;
  const bloque = (izq) => {
    const X = w => izq ? XC0 + w : XC1 - w;
    const span = (a, b) => [Math.min(X(a), X(b)), Math.max(X(a), X(b))];
    const bx = (a, b, y0, y1, z0, z1, m, c) => { const s = span(a, b); caja(s[0], s[1], y0, y1, z0, z1, m, c); };
    const win = (a, b, y0, y1, p, o) => { const s = span(a, b); ventana('frente', s[0], s[1], y0, y1, p, o); };
    const vf = (cara, a, b, y0, y1, p, c) => { const s = span(a, b); vp(cara, s[0], s[1], y0, y1, p, c); };

    bx(0.3, 11.3, 0, TOP, 2.2, ZB, 'concreto', GR);
    bx(0, 0.3, 0, TOP + 1.3, 2.2, ZB, 'ladrillo', BR);
    bx(0, 0.9, 0, TOP, ZF, 2.2, 'concreto', GR);
    bx(0.9, 4.3, 0, TOP, ZF + 0.15, 2.2, 'concreto', GR);
    bx(8.0, 9.4, 0, TOP, ZF + 0.15, 2.2, 'concreto', GR);
    bx(9.4, 11.3, 0, TOP, ZF, 2.2, 'concreto', GR);
    bx(5.8, 7.0, 0, TOP, 1.85, 2.2, 'ladrillo', BR);
    // solid crown over the outer window bay
    bx(0, 4.3, TOP, TOP + 1.1, 1.5, 2.5, 'concreto', GR);

    // ground floor
    win(1.1, 4.1, 0.9, 2.4, ZF + 0.15, { vidrio: GLD, marco: MA, nx: 3 });
    win(8.1, 9.3, 0.9, 2.4, ZF + 0.15, { vidrio: GLD, marco: MA });
    vf('frente', 4.5, 5.7, 0.1, 2.4, 2.2, GLD);
    vf('frente', 7.1, 7.9, 0.1, 2.4, 2.2, GLD);

    for (let f = 0; f < N; f++) {
      const y = Y(f);
      win(0.95, 4.25, y + 0.55, y + 2.35, ZF + 0.15, { vidrio: GL, marco: MA, nx: 3 });
      win(8.05, 9.35, y + 0.55, y + 2.35, ZF + 0.15, { vidrio: GL, marco: MA, nx: 2 });
      vf('frente', 4.45, 5.7, y + 0.25, y + 2.35, 2.2, GL);
      vf('frente', 7.1, 7.92, y + 0.25, y + 2.35, 2.2, GL);
      // projecting balcony
      bx(4.2, 8.3, y - 0.32, y + 0.22, -0.1, 2.2, 'concreto', GRL);
      const s = span(4.25, 8.25);
      baranda('frente', s[0], s[1], y + 0.22, 0, { alto: 0.78, color: RAIL, cada: 1.35 });
      // cladding joints
      [0.1, 1.45].forEach(d => {
        const a = span(0, 0.9), b = span(9.4, 11.3);
        pano('frente', a[0], a[1], y + d, y + d + 0.04, ZF - 0.015, 'liso', JO);
        pano('frente', b[0], b[1], y + d, y + d + 0.04, ZF - 0.015, 'liso', JO);
      });
      // back
      vf('fondo', 1.2, 3.8, y + 0.6, y + 2.3, ZB);
      vf('fondo', 5.0, 6.6, y + 0.6, y + 2.3, ZB);
      vf('fondo', 7.8, 10.2, y + 0.6, y + 2.3, ZB);
    }

    // parapets and roof
    bx(4.3, 11.3, TOP, TOP + 0.6, 2.2, 2.5, 'concreto', GR);
    bx(0.3, 11.3, TOP, TOP + 0.6, ZB - 0.3, ZB, 'concreto', GR);
    const r = span(0.3, 11.3);
    techo(r[0], r[1], 2.5, ZB - 0.3, TOP + 0.03, 'concreto', ROOF);
    // pergola ribs over the balcony bay
    for (let i = 0; i < 8; i++) {
      const w = 4.9 + i * 0.85;
      bx(w, w + 0.22, TOP + 0.2, TOP + 0.95, 1.5, 2.35, 'concreto', GRL);
    }
  };
  bloque(true);
  bloque(false);

  // continuous concrete crown beam
  caja(XC0, XC1, TOP, TOP + 1.2, 0.9, 1.5, 'concreto', GRL);

  // brick recess between the two frames
  caja(29.3, 32.8, 0, TOP + 0.5, 4.2, ZB - 0.3, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) {
    const x = 29.65 + i * 0.85;
    caja(x, x + 0.22, TOP + 0.1, TOP + 0.95, 1.5, 4.4, 'concreto', GRL);
  }
  vp('frente', 30.1, 32.0, 0.05, 2.4, 4.2, GLD);
  for (let f = 0; f < N; f++) {
    const y = Y(f);
    vp('frente', 30.7, 32.5, y + 0.6, y + 2.2, 4.2, GLD);
    vp('fondo', 30.1, 32.0, y + 0.6, y + 2.2, ZB - 0.3, GLD);
  }

  // stepped brick links between the towers and the central body
  [true, false].forEach(izq => {
    const a = izq ? 14.5 : 44.1, b = izq ? 18.0 : 47.6;
    const m = (a + b) / 2;
    const zl = izq ? 5.2 : 6.8, zr = izq ? 6.8 : 5.2;
    caja(a, m, 0, TOP - 0.3, zl, 15.5, 'ladrillo', BR);
    caja(m, b, 0, TOP - 0.3, zr, 15.5, 'ladrillo', BR);
    techo(a, b, 6.8, 15.5, TOP - 0.27, 'concreto', ROOF);
    for (let f = 0; f < N; f++) {
      const y = Y(f);
      vp('frente', a + 0.15, m - 0.15, y + 1.2, y + 2.2, zl, GLD);
      vp('frente', m + 0.15, b - 0.15, y + 1.2, y + 2.2, zr, GLD);
      vp('fondo', a + 0.9, b - 0.9, y + 0.8, y + 2.2, 15.5, GLD);
    }
    // plinth and dark fence closing the gap at street level
    caja(a, b, 0, 0.8, 1.4, 1.7, 'ladrillo', BR);
    baranda('frente', a, b, 0.8, 1.5, { alto: 1.8, color: 0x25272a, cada: 0.32 });
  });

  // lift and machine room on the central roof
  caja(27.2, 34.9, TOP, 35.55, 7, 13, 'ladrillo', BR);
  caja(27.1, 35.0, 35.55, 35.75, 6.9, 13.1, 'concreto', GR);
}
