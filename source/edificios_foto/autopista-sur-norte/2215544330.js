export const medidas = { ancho: 16.5, fondo: 23.3, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f2f7d, RIB = 0x263a92, OSC = 0x18235f, POSTE = 0x1d2f8a;
  const BLANCO = 0xe4e6ea, GRIS = 0xb4b6b8, MURO = 0xa7a59f, CHAPA = 0x8b9094;
  const TOP = 7.9, X0 = 0.1, X1 = 16.5;

  // ---------- Massing ----------
  caja(X0, X1, 0, 6.6, 0.6, 16.7, 'concreto', MURO);
  caja(9.1, X1, 0, 6.4, 16.7, 20.6, 'concreto', MURO);
  caja(6.3, 9.1, 0, 6.4, 19.0, 20.6, 'concreto', MURO);
  caja(X0, X1, 0, 6.4, 20.6, 23.1, 'concreto', MURO);

  // Upper facade volume, projecting over the shopfront
  caja(X0, X1, 2.47, TOP, 0.1, 0.6, 'liso', AZUL);
  caja(X0, X1, 2.1, 2.47, 0.2, 0.6, 'liso', OSC);
  caja(X0, X1, 2.46, 2.56, -0.02, 0.12, 'liso', BLANCO);
  caja(X0, X1, TOP - 0.08, TOP, 0.03, 0.62, 'metal', 0x39457f);

  // Corrugated cladding
  const paso = 0.24;
  const nRib = 68;
  for (let i = 0; i < nRib; i++) {
    const x = 0.16 + i * paso;
    caja(x, x + 0.11, 2.56, TOP - 0.08, 0.06, 0.1, 'liso', RIB);
  }

  // Light perforations at both ends of the facade
  for (let i = 0; i < nRib; i++) {
    const x = 0.215 + i * paso;
    const der = x > 11.4 && x < 16.4;
    const izq = x < 5.3;
    if (!der && !izq) continue;
    for (let j = 0; j < 12; j++) {
      const y = 4.95 + j * 0.235 + (i % 2) * 0.117;
      if (y > 7.7) continue;
      if (izq && x > 4.0 && (i + j) % 2) continue;
      pano('frente', x - 0.024, x + 0.024, y - 0.024, y + 0.024, 0.052, 'liso', 0xb9c4ea);
    }
  }

  // Small gable on top of the facade
  const g0 = 7.25, g1 = 9.05, gm = 8.15, gy = 8.62, gz0 = 0.08, gz1 = 1.6;
  cuad([g0, TOP - 0.05, gz0], [g1, TOP - 0.05, gz0], [gm, gy, gz0], [gm, gy, gz0], 'liso', AZUL);
  cuad([g0, TOP - 0.05, gz1], [g1, TOP - 0.05, gz1], [gm, gy, gz1], [gm, gy, gz1], 'liso', OSC);
  cuad([g0, TOP - 0.05, gz0], [gm, gy, gz0], [gm, gy, gz1], [g0, TOP - 0.05, gz1], 'metal', 0x39457f);
  cuad([gm, gy, gz0], [g1, TOP - 0.05, gz0], [g1, TOP - 0.05, gz1], [gm, gy, gz1], 'metal', 0x39457f);
  caja(g0, g1, 6.6, TOP - 0.05, 0.6, gz1, 'liso', OSC);

  // ---------- Shopfront ----------
  caja(X0, X1, 0, 0.1, 0.12, 0.6, 'concreto', 0x77787a);
  caja(X0, 0.65, 0, 2.1, 0.15, 0.6, 'liso', AZUL);
  caja(16.05, X1, 0, 2.1, 0.15, 0.6, 'liso', AZUL);
  for (let k = 0; k < 2; k++) {
    caja(0.17 + k * 0.24, 0.28 + k * 0.24, 0.1, 2.1, 0.11, 0.15, 'liso', RIB);
    caja(16.12 + k * 0.2, 16.22 + k * 0.2, 0.1, 2.1, 0.11, 0.15, 'liso', RIB);
  }
  // bay start, bay end, inner divisions
  const vanos = [
    [0.65, 3.2, [1.7, 2.75]],
    [3.4, 4.5, []],
    [4.7, 7.05, [5.95]],
    [7.25, 9.6, [8.45]],
    [9.8, 12.85, [10.95, 12.05]],
    [13.05, 16.05, [14.15, 15.2]]
  ];
  for (let v = 0; v < vanos.length; v++) {
    const a = vanos[v][0], b = vanos[v][1];
    const c = [a].concat(vanos[v][2], [b]);
    for (let k = 0; k < c.length - 1; k++) {
      ventana('frente', c[k], c[k + 1], 0.1, 2.1, 0.6,
        {vidrio: k === 0 && v > 1 ? 0x7d878c : 0x4a565e, marco: 0xd4d7da, grosor: 0.05, saliente: 0.05});
    }
    // Rolling grille: solid foot and open slats
    caja(a, b, 0.1, 0.32, 0.5, 0.6, 'metal', GRIS);
    for (let s = 0; s < 16; s++) {
      const y = 0.4 + s * 0.105;
      caja(a, b, y, y + 0.025, 0.52, 0.6, 'metal', 0xa9adb1);
    }
    for (let k = 1; k < c.length - 1; k++) {
      caja(c[k] - 0.04, c[k] + 0.04, 0.1, 2.1, 0.48, 0.6, 'metal', BLANCO);
    }
    if (v > 0) caja(vanos[v - 1][1], a, 0, 2.1, 0.36, 0.6, 'liso', POSTE);
  }
  caja(11.15, 11.85, 1.78, 2.06, 0.46, 0.6, 'liso', 0x2a3a78);
  aviso('frente', 11.15, 11.85, 1.78, 2.06, 0.45, 'Confort Center', {fondo: 0x2a3a78, tinta: 0xf2f2f2});

  // ---------- Raised lettering ----------
  const L = {
    C: [[[1, .82], [.75, 1], [.25, 1], [0, .78], [0, .22], [.25, 0], [.75, 0], [1, .18]]],
    O: [[[.25, 0], [0, .22], [0, .78], [.25, 1], [.75, 1], [1, .78], [1, .22], [.75, 0], [.25, 0]]],
    L: [[[0, 1], [0, 0], [1, 0]]],
    H: [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, .5], [1, .5]]],
    N: [[[0, 0], [0, 1], [1, 0], [1, 1]]],
    E: [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, .5], [.8, .5]]],
    S: [[[1, .85], [.75, 1], [.25, 1], [0, .8], [.2, .55], [.8, .45], [1, .2], [.75, 0], [.25, 0], [0, .15]]],
    U: [[[0, 1], [0, .22], [.25, 0], [.75, 0], [1, .22], [1, 1]]],
    I: [[[.5, 0], [.5, 1]]],
    D: [[[0, 0], [0, 1], [.65, 1], [1, .72], [1, .28], [.65, 0], [0, 0]]],
    A: [[[0, 0], [.5, 1], [1, 0]], [[.2, .32], [.8, .32]]],
    T: [[[0, 1], [1, 1]], [[.5, 1], [.5, 0]]],
    o: [[[.25, 0], [0, .2], [0, .5], [.25, .7], [.75, .7], [1, .5], [1, .2], [.75, 0], [.25, 0]]],
    n: [[[0, 0], [0, .7]], [[0, .6], [.4, .7], [.75, .7], [1, .5], [1, 0]]],
    f: [[[1, 1], [.65, 1], [.4, .82], [.4, 0]], [[0, .65], [.9, .65]]],
    r: [[[.1, 0], [.1, .7]], [[.1, .5], [.5, .7], [1, .7]]],
    t: [[[.4, 1], [.4, .15], [.6, 0], [1, 0]], [[0, .68], [1, .68]]],
    e: [[[0, .36], [1, .36], [1, .52], [.75, .7], [.25, .7], [0, .5], [0, .2], [.25, 0], [.95, 0]]]
  };
  L['Ñ'] = L.N.concat([[[.2, 1.28], [.8, 1.28]]]);

  function trazo(ax, ay, bx, by, w, z, color) {
    const dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.001) return;
    const ux = dx / d * w / 2, uy = dy / d * w / 2;
    const e = 0.6;
    const px = ax - ux * e, py = ay - uy * e, qx = bx + ux * e, qy = by + uy * e;
    cuad([px - uy, py + ux, z], [px + uy, py - ux, z], [qx + uy, qy - ux, z], [qx - uy, qy + ux, z], 'liso', color);
  }
  function texto(str, x0, x1, y0, y1, w, ancho, color, sombra) {
    const n = str.length;
    const pitch = (x1 - x0 - ancho) / (n - 1);
    for (let capa = sombra ? 0 : 1; capa < 2; capa++) {
      const off = capa === 0 ? 0.035 : 0;
      const z = capa === 0 ? 0.05 : 0.035;
      const col = capa === 0 ? 0x7f8697 : color;
      for (let i = 0; i < n; i++) {
        const G = L[str[i]];
        if (!G) continue;
        const bx = x0 + i * pitch + w / 2 + off, by = y0 + w / 2 - off;
        const sw = ancho - w, sh = y1 - y0 - w;
        for (let p = 0; p < G.length; p++) {
          for (let k = 0; k < G[p].length - 1; k++) {
            const A = G[p][k], B = G[p][k + 1];
            trazo(bx + A[0] * sw, by + A[1] * sh, bx + B[0] * sw, by + B[1] * sh, w, z, col);
          }
        }
      }
    }
  }
  texto('COLCHONES', 6.1, 11.35, 6.32, 6.7, 0.07, 0.42, 0xc3c7cf, false);
  texto('Confort', 7.75, 11.3, 5.36, 6.16, 0.17, 0.5, 0xeceef0, true);
  texto('Center', 8.05, 11.3, 4.58, 5.33, 0.17, 0.52, 0xeceef0, true);
  texto('CUIDA TUS SUEÑOS', 6.0, 11.1, 3.42, 3.72, 0.055, 0.24, 0xdfe2e8, false);

  // White ball of the logo
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6;
    const cx = 7.0, cy = 5.98, r = 0.25;
    cuad([cx, cy, 0.035], [cx + r * Math.cos(a), cy + r * Math.sin(a), 0.035],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.035], [cx, cy, 0.035], 'liso', 0xeceef0);
  }
  // Light blue swoosh
  const bez = (a, c, b, t) => a * (1 - t) * (1 - t) + 2 * c * t * (1 - t) + b * t * t;
  const nS = 20;
  for (let k = 0; k < nS; k++) {
    const t = k / nS, u = (k + 1) / nS;
    const arr = q => [bez(5.95, 8.0, 11.1, q), bez(5.7, 4.0, 4.4, q), 0.042];
    const aba = q => [bez(5.95, 7.6, 11.1, q), bez(5.7, 3.2, 4.4, q), 0.042];
    cuad(arr(t), arr(u), aba(u), aba(t), 'liso', t < 0.6 ? 0x58ace0 : 0x6dbbe8);
  }

  // ---------- Sign panels ----------
  // Americana de Colchones
  const AM = 0x2860b0;
  caja(0.4, 4.9, 3.5, 4.75, -0.04, 0.1, 'liso', AM);
  aviso('frente', 1.6, 4.75, 4.12, 4.65, -0.05, 'AMERICANA', {fondo: AM, tinta: 0xf4f6fa});
  aviso('frente', 1.6, 4.75, 3.6, 4.1, -0.05, 'DE COLCHONES', {fondo: AM, tinta: 0xf4f6fa});
  pano('frente', 0.52, 1.5, 3.62, 4.63, -0.05, 'liso', 0xeef1f6);
  pano('frente', 0.56, 1.46, 3.66, 4.59, -0.055, 'liso', AM);
  for (let k = 0; k < 3; k++) {
    const d = k * 0.13;
    trazo(0.66 + d, 3.76, 1.01, 4.46 - d * 1.5, 0.06, -0.06, 0xf4f6fa);
    trazo(1.36 - d, 3.76, 1.01, 4.46 - d * 1.5, 0.06, -0.06, 0xf4f6fa);
  }
  // Beautyrest
  caja(11.45, 16.05, 3.5, 4.75, -0.04, 0.1, 'liso', 0x15161c);
  aviso('frente', 11.5, 16.0, 3.55, 4.7, -0.05, 'Beautyrest', {fondo: 0x15161c, tinta: 0xf4f4f4});

  // ---------- Floodlights on the parapet ----------
  const focos = [2.6, 6.7, 13.7];
  for (let k = 0; k < focos.length; k++) {
    const x = focos[k];
    caja(x - 0.05, x + 0.05, TOP - 0.02, TOP + 0.08, 0.2, 0.35, 'metal', 0x555a60);
    cuad([x - 0.02, TOP + 0.02, 0.3], [x + 0.02, TOP + 0.02, 0.3], [x + 0.02, TOP + 0.32, -0.85], [x - 0.02, TOP + 0.32, -0.85], 'metal', 0x555a60);
    cuad([x, TOP, 0.3], [x, TOP + 0.05, 0.3], [x, TOP + 0.34, -0.85], [x, TOP + 0.29, -0.85], 'metal', 0x555a60);
    caja(x - 0.14, x + 0.14, TOP + 0.24, TOP + 0.36, -1.08, -0.82, 'metal', 0x3c4046);
  }
  // Electrical box at the right edge
  caja(16.25, 16.45, 4.1, 4.4, -0.03, 0.1, 'metal', 0x8d9298);

  // ---------- Roof ----------
  caja(X0, 0.3, 6.6, 7.5, 0.6, 16.7, 'concreto', 0x9b9993);
  caja(16.3, X1, 6.6, 7.5, 0.6, 16.7, 'concreto', 0x9b9993);
  inclinado(0.3, 16.3, 6.7, 0.6, 7.4, 8.6, 'metal', CHAPA);
  inclinado(0.3, 16.3, 7.4, 8.6, 6.65, 16.7, 'metal', CHAPA);
  caja(0.3, 16.3, 7.36, 7.46, 8.45, 8.75, 'metal', 0x767b80);
  for (let i = 1; i < 16; i++) {
    const x = 0.3 + i;
    cuad([x - 0.03, 6.72, 0.6], [x + 0.03, 6.72, 0.6], [x + 0.03, 7.42, 8.6], [x - 0.03, 7.42, 8.6], 'metal', 0x7a8085);
    cuad([x - 0.03, 7.42, 8.6], [x + 0.03, 7.42, 8.6], [x + 0.03, 6.67, 16.7], [x - 0.03, 6.67, 16.7], 'metal', 0x7a8085);
  }
  // Translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const x = 2.5 + i * 3.7;
    inclinado(x, x + 0.8, 6.985, 3.6, 7.335, 7.6, 'liso', 0xc3cbc9);
    inclinado(x, x + 0.8, 7.345, 9.6, 6.97, 12.7, 'liso', 0xc3cbc9);
  }
  // Rear flat roofs with low parapets
  techo(9.1, X1, 16.7, 20.6, 6.42, 'concreto', 0x85847f);
  techo(X0, X1, 20.6, 23.1, 6.42, 'concreto', 0x85847f);
  caja(X0, X1, 6.4, 6.75, 22.95, 23.1, 'concreto', 0x9b9993);
  caja(16.35, X1, 6.4, 6.75, 16.7, 22.95, 'concreto', 0x9b9993);
  caja(X0, 0.25, 6.4, 6.75, 20.6, 22.95, 'concreto', 0x9b9993);

  // ---------- Back and courtyard (inferred) ----------
  rejilla(0.8, 15.8, 3.9, 5.3, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 23.1, {vidrio: 0x4c5a62, marco: 0x8f9396, nx: 3});
  }, {margenX: 0.6, margenY: 0});
  caja(6.8, 9.6, 0, 2.7, 23.08, 23.14, 'metal', 0x7f8589);
  for (let k = 1; k < 9; k++) {
    caja(6.8, 9.6, k * 0.3, k * 0.3 + 0.03, 23.12, 23.16, 'metal', 0x6b7175);
  }
  ventana('fondo', 1.2, 3.6, 3.9, 5.2, 16.7, {vidrio: 0x4c5a62, marco: 0x8f9396, nx: 3});
  ventana('fondo', 5.2, 7.6, 3.9, 5.2, 16.7, {vidrio: 0x4c5a62, marco: 0x8f9396, nx: 3});
  caja(4.0, 4.95, 0, 2.15, 16.68, 16.74, 'metal', 0x6b7175);
}
