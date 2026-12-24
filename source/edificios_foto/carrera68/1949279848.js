export const medidas = { ancho: 44.7, fondo: 71.1, alto: 32.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xaea897, LAD = 0xad6243, LAD2 = 0xa9573a, MARCO = 0xd2d0c8;
  const VID = [0x46525a, 0x8b999c, 0x36424a, 0x6a787e, 0xa9b2b0];
  const NP = 12, PISO = 2.45, HC = 30.4, HP = 31.0;
  const Z0 = 2.5, Z1 = 71.0;
  const tono = (a, b) => VID[(a * 3 + b * 7 + ((a * b) % 4)) % 5];

  // cheap window: light frame panel with a glass pane on top
  const simple = (cara, a0, a1, y0, y1, p, col) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.04, 'liso', MARCO);
    pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.08, 'vidrio', col);
  };

  // long side: grey piers in relief over brick strips with windows
  const lado = (cara, x, izquierda, detalle, pozo, medianero) => {
    const px0 = izquierda ? x : x - 0.15;
    const px1 = izquierda ? x + 0.15 : x;
    const p = izquierda ? x + 0.15 : x - 0.15;
    const enPozo = (a, b) => pozo && b > 21.5 && a < 32.7;
    const pilar = (a, b) => {
      if (!enPozo(a, b)) caja(px0, px1, 0, 30.7, a, b, 'concreto', GRIS);
    };
    pilar(Z0, 6);
    for (let m = 0; m < 6; m++) {
      const z = 6 + m * 10.8;
      pilar(z + 1.6, z + 2.8);
      pilar(z + 9.4, m === 5 ? Z1 : z + 10.8);
      const vs = [[z + 0.15, z + 1.45], [z + 3.0, z + 6.0], [z + 6.3, z + 9.2]];
      for (let v = 0; v < 3; v++) {
        const a = vs[v][0], b = vs[v][1];
        if (enPozo(a, b)) continue;
        for (let k = 0; k < NP; k++) {
          const y = 1.25 + k * PISO;
          if (medianero && a < 8 && y < 18.2) continue;
          const c = tono(k + m, v + m);
          if (detalle && m === 0) ventana(cara, a, b, y, y + 1.4, p, {vidrio: c, marco: MARCO});
          else simple(cara, a, b, y, y + 1.4, p, c);
        }
      }
    }
  };

  const torre = (X, espejo) => {
    const mx = (a, b) => espejo ? [X + 16.4 - b, X + 16.4 - a] : [X + a, X + b];
    const W = 16.4;
    const c0 = X + 0.15, c1 = X + W - 0.15;

    // brick core
    if (!espejo) {
      caja(c0, c1, 0, HC, Z0 + 0.15, 21.6, 'ladrillo', LAD);
      caja(c0, 6.9, 0, HC, 21.6, 32.6, 'ladrillo', LAD);
      caja(c0, c1, 0, HC, 32.6, Z1 - 0.15, 'ladrillo', LAD);
      caja(11.75, c1, 0, HC, 21.6, 23.1, 'ladrillo', LAD);
      caja(11.75, c1, 0, HC, 31.1, 32.6, 'ladrillo', LAD);
      techo(c0, c1, Z0 + 0.15, 21.6, HC + 0.04, 'concreto', 0x85827b);
      techo(c0, 6.9, 21.6, 32.6, HC + 0.04, 'concreto', 0x85827b);
      techo(c0, c1, 32.6, Z1 - 0.15, HC + 0.04, 'concreto', 0x85827b);
      // light well windows
      for (let k = 0; k < NP; k++) {
        const y = 1.25 + k * PISO;
        simple('der', 23.6, 26.4, y, y + 1.4, 6.9, tono(k, 2));
        simple('der', 27.8, 30.6, y, y + 1.4, 6.9, tono(k, 3));
      }
      caja(c1 - 0.2, c1, HC, HP, Z0 + 0.15, 21.6, 'ladrillo', LAD);
      caja(c1 - 0.2, c1, HC, HP, 32.6, Z1 - 0.15, 'ladrillo', LAD);
      caja(c0, c0 + 0.2, HC, HP, Z0 + 0.15, Z1 - 0.15, 'ladrillo', LAD);
      caja(6.7, 6.9, HC, HP, 21.6, 32.6, 'ladrillo', LAD);
      caja(6.9, c1 - 0.2, HC, HP, 21.4, 21.6, 'ladrillo', LAD);
      caja(6.9, c1 - 0.2, HC, HP, 32.6, 32.8, 'ladrillo', LAD);
    } else {
      caja(c0, c1, 0, HC, Z0 + 0.15, Z1 - 0.15, 'ladrillo', LAD);
      techo(c0, c1, Z0 + 0.15, Z1 - 0.15, HC + 0.04, 'concreto', 0x85827b);
      caja(c0, c0 + 0.2, HC, HP, Z0 + 0.15, Z1 - 0.15, 'ladrillo', LAD);
      caja(c1 - 0.2, c1, HC, HP, Z0 + 0.15, Z1 - 0.15, 'ladrillo', LAD);
    }
    // front and back parapets, raised brick centre
    caja(c0 + 0.2, c1 - 0.2, HC, HP, Z0 + 0.15, Z0 + 0.4, 'ladrillo', LAD);
    caja(c0 + 0.2, c1 - 0.2, HC, HP, Z1 - 0.4, Z1 - 0.15, 'ladrillo', LAD);
    const r = mx(3.3, 13.2);
    caja(r[0], r[1], HC, 31.35, Z0 + 0.4, Z0 + 2.4, 'ladrillo', LAD2);

    // rooftop lift and tank rooms
    const s1 = espejo ? [X + 0.6, X + 5.2] : [X + 5.5, X + 10.5];
    caja(s1[0], s1[1], HC, 32.6, 10, 15, 'concreto', GRIS);
    caja(s1[0] - 0.1, s1[1] + 0.1, 32.6, 32.8, 9.9, 15.1, 'concreto', 0x8f8a7d);
    caja(X + 1, X + 6, HC, 32.6, 46, 52, 'concreto', GRIS);
    caja(X + 0.9, X + 6.1, 32.6, 32.8, 45.9, 52.1, 'concreto', 0x8f8a7d);

    // vertical grey piers, front and back
    const pil = [[0, 3.3], [4.7, 6.1], [10.1, 11.4], [12.8, 16.4]];
    for (const q of pil) {
      const a = mx(q[0], q[1]);
      caja(a[0], a[1], 0, 30.8, Z0, Z0 + 0.15, 'concreto', GRIS);
      caja(a[0], a[1], 0, 30.8, Z1 - 0.15, Z1, 'concreto', GRIS);
    }
    // front and back windows
    const cols = [[3.4, 4.6, 1], [6.2, 8.02, 2], [8.18, 10.0, 2], [11.5, 12.7, 1]];
    for (let k = 0; k < NP; k++) {
      const y = 1.25 + k * PISO;
      for (let c = 0; c < 4; c++) {
        const a = mx(cols[c][0], cols[c][1]);
        const alto = cols[c][2] === 1 ? 1.65 : 1.35;
        const col = tono(k + (espejo ? 2 : 0), c + 1);
        ventana('frente', a[0], a[1], y, y + alto, Z0 + 0.15, {vidrio: col, marco: MARCO, nx: cols[c][2]});
        simple('fondo', a[0], a[1], y, y + alto, Z1 - 0.15, col);
      }
      // small windows in the grey panel, lower storeys only
      if (k < 8) {
        const a = mx(13.0, 13.9);
        ventana('frente', a[0], a[1], y, y + 1.25, Z0, {vidrio: 0x36424a, marco: MARCO});
      }
    }
  };

  torre(0, false);
  torre(28.3, true);
  lado('izq', 0, true, true, false, false);
  lado('der', 16.4, false, false, true, true);
  lado('izq', 28.3, true, true, false, true);
  lado('der', 44.7, false, false, false, false);

  // ---- central brick building, in front of and between the towers ----
  const bx0 = 14.2, bx1 = 30.6, zf = 0.2, zg = 0.5, BH = 18.2;
  caja(bx0, bx1, 0, 17.8, zg, 8.0, 'ladrillo', LAD2);
  techo(bx0, bx1, zg, 8.0, 17.84, 'concreto', 0x8a857c);
  const vanos = [[16.3, 19.75], [20.35, 23.85], [24.5, 28.0]];
  const pilares = [[bx0, 16.3], [19.75, 20.35], [23.85, 24.5], [28.0, bx1]];
  for (const q of pilares) caja(q[0], q[1], 0, 17.8, zf, zg, 'ladrillo', LAD2);
  // parapet
  caja(bx0, bx1, 17.8, BH, zf, zg, 'ladrillo', LAD2);
  caja(bx0, bx0 + 0.25, 17.8, BH, zg, 8.0, 'ladrillo', LAD2);
  caja(bx1 - 0.25, bx1, 17.8, BH, zg, 8.0, 'ladrillo', LAD2);
  caja(bx0 + 0.25, bx1 - 0.25, 17.8, BH, 7.75, 8.0, 'ladrillo', LAD2);

  for (let c = 0; c < 3; c++) {
    const a = vanos[c][0], b = vanos[c][1];
    // ground floor
    caja(a, b, 3.2, 4.85, zf, zg, 'ladrillo', LAD2);
    if (c === 1) {
      ventana('frente', a, b, 0.05, 3.2, zg, {vidrio: 0x2f3a40, marco: 0x3a3d3f, nx: 2});
      caja(a - 0.3, b + 0.3, 3.25, 3.45, -0.8, zf, 'concreto', 0x8f8a7d);
    } else {
      caja(a, b, 0, 0.6, zf, zg, 'ladrillo', LAD2);
      ventana('frente', a, b, 0.6, 3.2, zg, {vidrio: 0x46525a, marco: 0x55585a, nx: 3});
    }
    // five upper storeys
    for (let j = 0; j < 5; j++) {
      const y = 4.85 + j * 2.65, y2 = y + 1.7;
      const tope = j === 4 ? 17.8 : y + 2.65;
      caja(a, b, y2, tope, zf, zg, 'ladrillo', LAD2);
      if (c === 1) {
        ventana('frente', a, b, y, y2, zg, {vidrio: 0x3d474b, marco: 0x77756f});
        if (j < 4) {
          // stair flight visible in the central bay
          cuad([a + 0.4, y + 1.25, 0.41], [b - 0.4, y + 0.1, 0.41],
               [b - 0.4, y + 0.35, 0.41], [a + 0.4, y + 1.5, 0.41], 'liso', 0xc4c1b8);
        }
      } else {
        ventana('frente', a, b, y, y2, zg, {
          vidrio: j === 3 ? 0x8fa5a8 : (j === 1 ? 0x7d8a8a : 0x3f4a4e), marco: 0x8a8880, nx: 3
        });
      }
    }
  }
  // small windows on the exposed flanks
  for (let j = 0; j < 5; j++) {
    const y = 5.0 + j * 2.65;
    simple('izq', 1.0, 1.9, y, y + 1.2, bx0, 0x36424a);
    simple('der', 1.0, 1.9, y, y + 1.2, bx1, 0x36424a);
  }
  // courtyard side
  for (let j = 0; j < 6; j++) {
    const y = 1.3 + j * 2.65;
    simple('fondo', 17.6, 21.4, y, y + 1.5, 8.0, tono(j, 1));
    simple('fondo', 23.2, 27.0, y, y + 1.5, 8.0, tono(j, 2));
  }
}
