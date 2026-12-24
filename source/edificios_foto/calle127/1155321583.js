export const medidas = { ancho: 89.8, fondo: 29, alto: 36.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb98860, LAD2 = 0xb07d57, PARDO = 0x8b6e52, GRIS = 0xb2b5b9, LOSA = 0xc3c3bf;
  const MURO = 0xbd9070, OSC = 0x24282c, BLANCO = 0xe4e6e7, METAL = 0xb9bdc0;
  const N = 11, H = 2.65, Y0 = 3.8, TOP = Y0 + N * H;   // 11 upper storeys over a raised ground floor
  const ZF = 2.5, ZW = 2.9, ZB = 4.7, ZN = 5.5, ZT = 17.2, ZE = 17.5;
  const XI = 0.1, XD = 89.7;

  // ---- layout along the street ----
  const bloques = [[XI, 12.3], [16.04, 43.64], [47.38, 71.58], [75.32, XD]];
  const nucleos = [[12.3, 16.04, 1], [43.64, 47.38, 0], [71.58, 75.32, 0]]; // 1 = window slot on the right
  const aletas = [[XI, 0.95], [11.25, 12.3], [16.04, 17.0], [28.75, 29.75], [42.45, 43.64],
                  [47.38, 48.35], [58.45, 59.4], [70.55, 71.58], [75.32, 76.3], [88.6, XD]];
  // window zones: t 'S' = window + small window + window, 'D' = two windows
  // inv = true when the balcony is on the right-hand side of the zone
  const zonas = [
    [0.95, 6.35, 'D', true], [21.35, 28.75, 'S', false], [29.75, 37.0, 'S', true],
    [52.95, 58.45, 'D', false], [59.4, 64.95, 'D', true], [80.9, 88.6, 'S', false]
  ];
  // balconies: [x0, x1, column x or 0]
  const balcones = [[6.35, 11.25, 6.75], [17.0, 21.35, 0], [37.0, 42.45, 0],
                    [48.35, 52.95, 0], [64.95, 70.55, 65.4], [76.3, 80.9, 0]];

  // ---- massing ----
  for (const [a, b] of bloques) {
    caja(a, b, 0, 1.0, 0.3, ZE, 'concreto', 0x9c9a95);
    caja(a, b, TOP - 0.1, TOP + 0.4, ZF, ZE, 'ladrillo', LAD2);
    techo(a + 0.3, b - 0.3, ZF + 0.3, ZE - 0.3, TOP + 0.42, 'concreto', 0x8f8d88);
  }
  for (const [a, b] of aletas) caja(a, b, 0, TOP + 0.4, ZF, ZE, 'ladrillo', LAD);
  for (const [a, b] of zonas) caja(a, b, 0, TOP, ZW, ZT, 'liso', GRIS);
  for (const [a, b] of balcones) caja(a, b, 0, TOP, ZB, ZT, 'liso', 0x8e8d89);
  caja(XI, XD, 0, TOP, ZT, ZE, 'ladrillo', LAD2);

  // ---- window zones ----
  const vidrios = [0x8b9aa5, 0xc9ced0, 0x74838e, 0xb4bcc1, 0x5f6d77];
  zonas.forEach(([a, b, tipo, inv], q) => {
    const w = b - a;
    const X = (u, v) => inv ? [b - v * w, b - u * w] : [a + u * w, a + v * w]; // u: 0 at balcony, 1 at fin
    for (let k = 0; k < N; k++) {
      const f = Y0 + k * H, r = N - 1 - k, alt = Math.floor(r / 2) % 2;
      const y0 = f + 0.22, y1 = f + H - 0.24;
      let vent, bricks;
      if (tipo === 'S') {
        const s = alt ? 0.78 : 0.62;
        vent = [[0.14, 0.35], [s, s + 0.22]];
        bricks = [[0, 0.14], [0.35, s]];
        if (!alt) bricks.push([0.84, 1]);
      } else if (alt) {
        vent = [[0, 0.25], [0.5, 0.75]];
        bricks = [[0.25, 0.5], [0.75, 1]];
      } else {
        vent = [[0.25, 0.5], [0.75, 1]];
        bricks = [[0, 0.25], [0.5, 0.75]];
      }
      for (const [u, v] of bricks) {
        const [p, s] = X(u, v);
        caja(p, s, y0, y1, ZW - 0.06, ZW + 0.05, 'ladrillo', PARDO);
      }
      vent.forEach(([u, v], i) => {
        const [p, s] = X(u, v);
        ventana('frente', p + 0.03, s - 0.03, f + 0.85, y1, ZW, {
          vidrio: vidrios[(k * 3 + q * 2 + i * 4 + (k * q) % 3) % 5],
          marco: 0xd5d8da, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1
        });
      });
      if (tipo === 'S') {
        const [p, s] = X(0.44, 0.515);
        pano('frente', p, s, f + 1.55, y1, ZW - 0.08, 'vidrio', OSC);
      }
    }
    // ground floor windows, seen just above the fence
    for (const [u, v] of [[0.12, 0.38], [0.6, 0.86]]) {
      const [p, s] = X(u, v);
      ventana('frente', p, s, 1.9, 3.4, ZW, { vidrio: 0x5f6d77, marco: 0xd5d8da, nx: 2, ny: 1 });
    }
  });

  // ---- recessed balconies ----
  balcones.forEach(([a, b, col], q) => {
    const w = b - a;
    for (let k = 0; k < N; k++) {
      const f = Y0 + k * H;
      caja(a, b, f - 0.3, f + 0.12, ZF + 0.2, ZB, 'liso', LOSA);
      pano('frente', a + 0.25, b - 0.25, f + 0.14, f + 2.2, ZB - 0.03, 'vidrio', (k + q) % 3 ? 0x4d5960 : 0x87939a);
      for (let i = 1; i < 4; i++) {
        const x = a + 0.25 + (w - 0.5) * i / 4;
        pano('frente', x - 0.035, x + 0.035, f + 0.12, f + 2.2, ZB - 0.05, 'metal', 0xd0d3d4);
      }
      // railing with horizontal bars
      caja(a, b, f + 1.02, f + 1.08, ZF + 0.28, ZF + 0.34, 'metal', METAL);
      for (let i = 0; i < 3; i++)
        pano('frente', a, b, f + 0.32 + i * 0.22, f + 0.36 + i * 0.22, ZF + 0.31, 'metal', METAL);
      for (let i = 1; i < 4; i++) {
        const x = a + w * i / 4;
        pano('frente', x - 0.025, x + 0.025, f + 0.1, f + 1.04, ZF + 0.3, 'metal', METAL);
      }
    }
    if (col) caja(col - 0.2, col + 0.2, 0.9, TOP, 3.35, 3.75, 'liso', 0xcfd0ce);
    // ground floor: glazing and canopy
    ventana('frente', a + 0.3, b - 0.3, 1.05, 3.3, ZB, { vidrio: 0x4d5960, marco: 0xd0d3d4, nx: 4, ny: 1 });
    caja(a - 0.4, b + 0.4, 3.3, 3.42, 1.3, ZW, 'metal', 0x8f989c);
    for (const x of [a + 0.1, (a + b) / 2, b - 0.1])
      caja(x - 0.05, x + 0.05, 0.9, 3.35, 1.4, 1.5, 'metal', 0xc8cccd);
  });

  // ---- recessed stair cores with their window strip, and roof towers ----
  for (const [a, b, der] of nucleos) {
    caja(a, b, 0, TOP + 0.6, ZN, ZE, 'ladrillo', LAD);
    caja(a - 1.0, b + 0.95, TOP + 0.3, 35.8, ZN, 11.5, 'ladrillo', LAD);
    techo(a - 0.8, b + 0.75, ZN + 0.2, 11.3, 35.82, 'concreto', 0x8f8d88);
    caja(a, b, 0, 1.0, 2.4, ZN, 'concreto', 0x9c9a95);
    caja(a, b, 0, 0.66, 1.9, 2.4, 'concreto', 0xa7a5a0);
    caja(a, b, 0, 0.33, 1.4, 1.9, 'concreto', 0xa7a5a0);
    const s0 = der ? b - 1.3 : a + 0.3, s1 = s0 + 1.0;
    caja(s0 - 0.05, s1 + 0.05, Y0 - 0.2, TOP - 1.0, ZN - 0.06, ZN + 0.05, 'liso', 0x8d9295);
    for (let k = 0; k < N; k++) {
      const f = Y0 + k * H, t = k === N - 1 ? 1.55 : 2.3;
      pano('frente', s0, s1, f + 0.15, f + t, ZN - 0.08, 'vidrio', k % 3 ? 0x7d8a92 : 0xa4adb2);
    }
    ventana('frente', a + 0.5, b - 0.5, 1.0, 3.3, ZN, { vidrio: 0x46525a, marco: 0xc8cccd, nx: 2, ny: 1 });
    // chimneys / vents at the front edge
    for (const x of [a - 0.65, b + 0.35])
      caja(x, x + 0.35, TOP + 0.3, TOP + 1.1, ZF + 0.5, ZF + 0.85, 'metal', 0x3b3d3f);
    // rear lift and stair volume
    caja(a - 2.2, b + 2.2, 0, TOP + 0.4, ZE, 22, 'ladrillo', LAD);
    techo(a - 2, b + 2, ZE, 21.8, TOP + 0.42, 'concreto', 0x8f8d88);
    for (let k = 0; k < N; k++) {
      const f = Y0 + k * H, m = (a + b) / 2;
      pano('fondo', m - 0.85, m + 0.85, f + 0.75, f + 2.35, 22.02, 'liso', 0xd0d3d4);
      pano('fondo', m - 0.77, m + 0.77, f + 0.83, f + 2.27, 22.04, 'vidrio', 0x6d7b85);
    }
    caja((a + b) / 2 - 0.3, (a + b) / 2 + 0.3, 35.7, 36.2, 7, 7.6, 'metal', 0x55585a);
  }

  // ---- back facade ----
  const traseras = [];
  for (const [a, b] of zonas) { traseras.push([a + 0.9, a + 2.7]); traseras.push([b - 2.7, b - 0.9]); }
  for (const [a, b] of [[XI, 10.0], [18.3, 41.4], [49.6, 69.3], [77.6, XD]])
    for (let k = 0; k <= N; k++)
      pano('fondo', a, b, Y0 + k * H - 0.25, Y0 + k * H + 0.18, ZE + 0.02, 'liso', GRIS);
  for (const [a, b] of traseras)
    for (let k = -1; k < N; k++) {
      const f = Y0 + k * H;
      pano('fondo', a, b, f + 0.75, f + 2.35, ZE + 0.03, 'liso', 0xd0d3d4);
      pano('fondo', a + 0.08, b - 0.08, f + 0.83, f + 2.27, ZE + 0.05, 'vidrio', (k + 1) % 3 ? 0x6d7b85 : 0xaab3b8);
    }

  // ---- side facades: brick end walls with small windows ----
  for (const [cara, p, s] of [['izq', XI, -1], ['der', XD, 1]])
    for (const [z0, z1] of [[7.4, 8.4], [12.6, 14.2]])
      for (let k = 0; k < N; k++) {
        const f = Y0 + k * H;
        pano(cara, z0, z1, f + 0.85, f + 2.35, p + s * 0.02, 'liso', 0xd0d3d4);
        pano(cara, z0 + 0.08, z1 - 0.08, f + 0.93, f + 2.27, p + s * 0.04, 'vidrio', 0x62707a);
      }

  // ---- street wall of the semi-basement: brick, louvres, fence ----
  for (const [a, b] of bloques) {
    caja(a, b, 0, 2.7, 0.05, 0.35, 'ladrillo', MURO);
    caja(a, b, 2.7, 2.78, 0.03, 0.37, 'concreto', 0xb59a84);
    caja(a, b, 2.9, 2.96, 0.17, 0.23, 'metal', BLANCO);
    caja(a, b, 3.28, 3.34, 0.17, 0.23, 'metal', BLANCO);
    const n = Math.round((b - a) / 0.4);
    for (let i = 0; i <= n; i++) {
      const g = i % 6 === 0 ? 0.06 : 0.03;
      const x = a + 0.07 + (b - a - 0.14) * i / n;
      pano('frente', x - g, x + g, 2.76, 3.55, 0.16, 'metal', BLANCO);
    }
  }
  for (const [a, b] of [[1.2, 9.2], [18.2, 27.4], [31.4, 40.2], [49.2, 56.6], [61.0, 69.0], [78.0, 86.6]]) {
    caja(a, b, 0.6, 1.32, 0.02, 0.1, 'metal', 0x54585b);
    for (let i = 0; i < 5; i++)
      pano('frente', a, b, 0.63 + i * 0.14, 0.71 + i * 0.14, 0.005, 'metal', 0xa9adaf);
  }

  // ---- entrance gates in front of each core ----
  for (const [a, b] of nucleos) {
    for (const y of [0.12, 1.6, 3.15]) caja(a, b, y, y + 0.08, 0.16, 0.24, 'metal', BLANCO);
    const m = (a + b) / 2;
    for (const x of [a + 0.07, m, b - 0.07]) caja(x - 0.06, x + 0.06, 0, 3.35, 0.14, 0.26, 'metal', BLANCO);
    const n = 20;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.02, x + 0.02, 0.12, 3.3, 0.15, 'metal', BLANCO);
    }
  }
}
