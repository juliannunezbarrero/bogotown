export const medidas = { ancho: 81.8, fondo: 16.4, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x304b5d, OSC = 0x1d2d40, LAD = 0xb0704a, GRIS = 0x9a9da8, MARCO = 0xc3c6c8;
  const VID = [0xa9aaa5, 0x59636b, 0xb8b6ac, 0x79828a, 0x989b9a, 0x4b555e, 0xaeb3b5];
  const H = 2.75, ZB = 1.7, HI = 2.8, LO = 1.85;
  let n = 0;
  const color = () => VID[(n++ * 3) % VID.length];

  // large window with the uneven sliding-pane rhythm of the photos
  function grande(a, b, y0, y1, p, flip, vid) {
    ventana('frente', a, b, y0, y1, p, { vidrio: vid || color(), marco: MARCO, grosor: 0.07, saliente: 0.05 });
    const w = b - a;
    for (const f of [0.14, 0.27, 0.85]) {
      const x = flip ? b - w * f : a + w * f;
      caja(x - 0.03, x + 0.03, y0 + 0.04, y1 - 0.04, p - 0.05, p + 0.02, 'metal', MARCO);
    }
  }
  function angosta(a, b, y, p) {
    ventana('frente', a, b, y + 1.75, y + 2.55, p, { vidrio: color(), marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 5 });
  }

  // brick floor: grey slab edge, brick sill, set-back window band
  function pisoL(x0, x1, z, y, vents, flip) {
    caja(x0, x1, y, y + 0.15, z - 0.05, ZB, 'liso', GRIS);
    caja(x0, x1, y + 0.15, y + 1.2, z, ZB, 'ladrillo', LAD);
    caja(x0 + 0.05, x1 - 0.05, y + 1.2, y + H, z + 0.1, ZB, 'concreto', AZUL);
    for (const v of vents) {
      if (v[2] === 'n') {
        caja(v[0] - 0.08, x1 === v[3] ? x1 : v[1] + 0.05, y + 1.2, y + 1.75, z, z + 0.15, 'ladrillo', LAD);
        angosta(v[0], v[1], y, z + 0.1);
      } else grande(v[0], v[1], y + 1.22, y + 2.7, z + 0.1, flip, v[2]);
    }
  }
  function pisoA(x0, x1, z, y, tipo, flip) {
    caja(x0, x1, y, y + H, z, ZB, 'concreto', AZUL);
    if (tipo === 'n') angosta(x0 + 0.12, x1 - 0.12, y, z);
    if (tipo === 'g') grande(x0 + 0.08, x1 - 0.08, y + 1.15, y + 2.68, z, flip);
  }
  function remate(x0, x1, z, base, extra) {
    const y = base + 4 * H;
    caja(x0, x1, y, y + 0.15, z - 0.05, ZB, 'liso', GRIS);
    caja(x0, x1, y + 0.15, y + 0.85 + extra, z, ZB, 'concreto', AZUL);
    caja(x0, x1, y + 0.85 + extra, y + 0.92 + extra, z - 0.04, ZB, 'liso', 0x263b4a);
  }
  function sofito(x0, x1, z, y) {
    cuad([x0, y, z], [x1, y, z], [x1, y, ZB], [x0, y, ZB], 'liso', 0x7d828c);
  }
  // brick bay with nv equal windows on all four floors
  function bahia(x0, x1, z, base, nv, extra, flip, rosa) {
    for (let k = 0; k < 4; k++) {
      const vs = [], w = (x1 - x0 - 0.12) / nv;
      for (let i = 0; i < nv; i++)
        vs.push([x0 + 0.06 + i * w, x0 + 0.06 + (i + 1) * w, rosa && k === 1 ? 0xb05a78 : 0]);
      pisoL(x0, x1, z, base + k * H, vs, flip);
    }
    remate(x0, x1, z, base, extra);
    sofito(x0, x1, z, base);
  }
  function azul(x0, x1, zs, base, tipos, extra, flip) {
    for (let k = 0; k < 4; k++) pisoA(x0, x1, zs[k], base + k * H, tipos[k], flip);
    remate(x0, x1, zs[3], base, extra);
    sofito(x0, x1, zs[0], base);
  }
  function franja(x0, x1) {
    for (let k = 0; k < 4; k++) {
      const y = HI + k * H;
      caja(x0, x1, y, y + H, 0.12, ZB, 'concreto', AZUL);
      caja(x0, x1, y, y + 0.13, 0.02, 0.14, 'liso', GRIS);
      if (k === 2) ventana('frente', x0 + 0.35, x1 - 0.4, y + 1.95, y + 2.4, 0.12, { vidrio: 0x5b646a, marco: 0xd2d3d3, nx: 2 });
    }
    remate(x0, x1, 0, HI, 0.22);
    sofito(x0, x1, 0.12, HI);
  }
  // wide brick bay; esp = true when mirrored (right-hand end)
  function ancha(x0, x1, esp) {
    const L = x1 - x0;
    const m = (a, b, t) => esp ? [x1 - b, x1 - a, t, 0] : [x0 + a, x0 + b, t, 0];
    for (let k = 0; k < 4; k++) {
      let vs;
      if (k < 2) vs = [m(0.06, L * 0.46, 0), m(L * 0.46, L - 0.06, 0)];
      else if (k === 2) vs = [m(0.1, L * 0.43, 'n'), m(L * 0.46, L - 0.06, 0)];
      else vs = [m(0.06, L * 0.42, 0), m(L * 0.54, L - 0.06, 0)];
      pisoL(x0, x1, 0, HI + k * H, vs, esp);
    }
    remate(x0, x1, 0, HI, 0.22);
    sofito(x0, x1, 0, HI);
  }

  // ---- core volumes, roofs and parapets ----
  const mods = [[1.7, 17.1, HI], [17.1, 47.5, LO], [47.5, 79.7, HI]];
  for (const [a, b, base] of mods) {
    const t = base + 4 * H + 0.3, p = base + 4 * H + 0.92;
    caja(a, b, 0, t, ZB, 15.4, 'concreto', AZUL);
    techo(a + 0.2, b - 0.2, ZB, 15.2, t + 0.02, 'concreto', 0x7c7f80);
    caja(a, b, t, p, 15.2, 15.4, 'concreto', AZUL);
    caja(a, a + 0.2, t, p, ZB, 15.2, 'concreto', AZUL);
    caja(b - 0.2, b, t, p, ZB, 15.2, 'concreto', AZUL);
    caja(a, b, 0, base, base === HI ? 1.2 : 1.45, ZB, 'liso', OSC);
    // back facade
    const nb = Math.round((b - a) / 3.9), w = (b - a) / nb;
    for (let k = 0; k < 4; k++) {
      const y = base + k * H;
      caja(a, b, y, y + 0.15, 15.4, 15.55, 'liso', GRIS);
      caja(a, b, y + 0.15, y + 1.15, 15.4, 15.5, 'ladrillo', LAD);
      for (let i = 0; i < nb; i++) {
        const c = a + (i + 0.5) * w, h = i % 3 === 1 ? 0.8 : 1.45;
        ventana('fondo', c - w * 0.36, c + w * 0.36, y + 2.65 - h, y + 2.65, 15.4, { vidrio: color(), marco: MARCO });
      }
    }
  }

  // ---- main facade, left to right ----
  bahia(1.7, 4.6, 0, HI, 1, 0.22, false);
  franja(4.6, 6.3);
  ancha(6.3, 13.8, false);
  azul(13.8, 17.1, [0.4, 0.4, 0.4, 0.4], HI, ['n', 'n', 'n', 'g'], 0, false);
  azul(17.1, 20.5, [0.85, 0.85, 0.85, 0.85], LO, ['n', 'n', 'n', 'n'], 0);
  bahia(20.5, 24.7, 0.3, LO, 1, 0.22, false);
  bahia(24.7, 30, 0.85, LO, 2, 0, false);
  azul(30, 34.2, [1.3, 1.3, 1.3, 1.3], LO, ['g', 'g', 'g', 'g'], -0.1, true);
  bahia(34.2, 39.9, 0.55, LO, 2, 0, true);
  bahia(39.9, 44, 0.2, LO, 1, 0.22, true);
  azul(44, 47.5, [0.95, 0.95, 0.95, 0.95], LO, ['n', 'n', 'n', 'n'], 0);
  for (let k = 0; k < 3; k++) pisoA(47.5, 50.6, 0.6, HI + k * H, 'n');
  pisoL(47.5, 50.6, 0.6, HI + 3 * H, [[47.56, 50.54, 0xb79a80]], true);
  remate(47.5, 50.6, 0.6, HI, 0);
  sofito(47.5, 50.6, 0.6, HI);
  bahia(50.6, 54.2, 0, HI, 1, 0.22, true);
  bahia(54.2, 57.2, 0.35, HI, 1, 0, false);
  bahia(57.2, 60.8, 0, HI, 1, 0.22, false, true);
  azul(60.8, 64.2, [1.3, 1.3, 0.8, 0.8], HI, ['g', 'g', 'n', 'g'], 0, false);
  azul(64.2, 67.5, [0.7, 0.7, 0.8, 0.8], HI, ['n', 'n', 'n', 'g'], 0, false);
  ancha(67.5, 75, true);
  franja(75, 76.8);
  bahia(76.8, 79.7, 0, HI, 1, 0.22, true);

  // corner glass returning on exposed sides
  for (let k = 0; k < 4; k++) {
    const y = HI + k * H;
    ventana('izq', 0.2, 1.6, y + 1.22, y + 2.7, 1.75, { vidrio: 0x8f9699, marco: MARCO });
    ventana('der', 0.2, 1.6, y + 1.22, y + 2.7, 79.65, { vidrio: 0x8f9699, marco: MARCO });
    ventana('der', 0.2, 1.2, y + 1.22, y + 2.7, 60.75, { vidrio: 0x8f9699, marco: MARCO });
  }

  // downpipes
  caja(54.2, 54.3, 0, HI + 4 * H, 0.24, 0.36, 'metal', 0x26323e);
  caja(74.95, 75.05, HI, HI + 4 * H, -0.09, 0.14, 'metal', 0x26323e);
  caja(17.1, 17.2, 0, LO + 4 * H, 0.74, 0.87, 'metal', 0x26323e);

  // ---- side bays ----
  function lateral(x0, x1, z0, z1, cara) {
    const izq = cara === 'izq';
    for (let k = 0; k < 4; k++) {
      const y = HI + k * H;
      caja(x0, x1, y, y + 0.15, z0, z1, 'liso', GRIS);
      caja(x0, x1, y + 0.15, y + 1.2, z0, z1, 'ladrillo', LAD);
      const a = izq ? x0 + 0.1 : x0, b = izq ? x1 : x1 - 0.1;
      caja(a, b, y + 1.2, y + H, z0 + 0.1, z1 - 0.1, 'concreto', AZUL);
      ventana(cara, z0 + 0.2, z1 - 0.2, y + 1.22, y + 2.68, izq ? a : b, { vidrio: color(), marco: MARCO, nx: 4 });
      ventana('frente', a + 0.08, b - 0.08, y + 1.22, y + 2.68, z0 + 0.1, { vidrio: 0x8f9699, marco: MARCO });
    }
    const t = HI + 4 * H;
    caja(x0, x1, t, t + 0.15, z0, z1, 'liso', GRIS);
    caja(x0, x1, t + 0.15, t + 0.92, z0, z1, 'concreto', AZUL);
    cuad([x0, HI, z0], [x1, HI, z0], [x1, HI, z1], [x0, HI, z1], 'liso', 0x7d828c);
  }
  lateral(0.3, 1.7, 4.6, 11.4, 'izq');
  lateral(79.7, 81.6, 6, 11.9, 'der');
  ventana('izq', 6, 9.5, 0.9, 2.4, 1.7, { vidrio: 0x6d767c, marco: MARCO, nx: 3 });
  ventana('der', 7, 10.5, 0.9, 2.4, 79.7, { vidrio: 0x6d767c, marco: MARCO, nx: 3 });

  // ---- ground floor windows ----
  for (const [a, b] of [[2, 4.5], [6.9, 9.7], [10.6, 13.4], [51, 53.9], [54.7, 57], [57.4, 58.9], [61, 64], [67.8, 71], [72, 74.8], [77, 79.4]])
    ventana('frente', a, b, 0.85, 2.55, 1.2, { vidrio: color(), marco: 0xd0d2d2, nx: 3 });
  ventana('frente', 75.3, 76.3, 1.95, 2.55, 1.2, { vidrio: 0x3f4a54, marco: 0xd0d2d2, nx: 2 });
  for (const [a, b] of [[21, 24.3], [25.2, 27.3], [27.8, 29.8], [30.5, 33.8], [34.8, 37], [37.5, 39.6], [40.4, 43.5]])
    ventana('frente', a, b, 0.4, 1.65, 1.45, { vidrio: color(), marco: 0xd0d2d2, nx: 3 });

  // ---- entrances: steps, white grille doors, sidelight, railings ----
  function entrada(a, b, alto) {
    const e = alto / 3;
    for (let i = 0; i < 3; i++)
      caja(a + 0.15, b - 0.9, 0, e * (i + 1), 0.1 + i * 0.32, 1.2, 'ladrillo', 0x74483d);
    ventana('frente', a + 0.2, b - 1.1, alto, 2.6, 1.2, { vidrio: 0x7f8a8e, marco: 0xdedfdc, nx: 5, ny: 2 });
    ventana('frente', b - 0.8, b - 0.35, 0.7, 2.5, 1.2, { vidrio: 0x3f4a54, marco: 0xdedfdc, ny: 3 });
    baranda('izq', 0.74, 1.2, alto, a + 0.2, { alto: 0.9, color: 0xe2e3e0, cada: 0.15 });
    baranda('der', 0.74, 1.2, alto, b - 0.95, { alto: 0.9, color: 0xe2e3e0, cada: 0.15 });
  }
  entrada(13.8, 17.1, 0.6);
  entrada(47.5, 50.6, 0.6);
  entrada(64.2, 67.5, 0.3);

  // exhaust flue and rooftop stair / tank volumes
  caja(72.05, 72.2, HI + 2 * H + 2.3, HI + 3 * H + 0.4, -0.14, 0.02, 'metal', 0x6b6f72);
  for (const [x, base] of [[13.5, HI], [31, LO], [64, HI]]) {
    const t = base + 4 * H + 0.3;
    caja(x, x + 3.4, t, t + 0.85, 8, 11.5, 'concreto', 0x51616c);
  }
}
