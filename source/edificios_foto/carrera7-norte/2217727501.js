export const medidas = { ancho: 17.1, fondo: 25.1, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.1, D = 25.1;
  const ROJO = 0xa94f4c, ROJO_OSC = 0x7c3329, GRIS = 0x5b5d66, REMATE = 0x74403c;
  const CHAPA = 0xa5a7a8, AMARILLO = 0xd2b878, NEGRO = 0x24252a, BLANCO = 0xe9e9ea;
  const HR = 6.2, HP = 6.5, ZB = 0.15, ZG = 7;

  // ---- main volumes ----
  caja(5.7, W, 0, HR, ZB, D, 'liso', ROJO_OSC);
  caja(0, 5.7, 0, HR, ZG, D, 'liso', ROJO);
  caja(0, 5.7, 4.1, HR, 0, ZG, 'liso', ROJO);
  caja(0, 0.45, 0, 4.1, 0, ZG, 'liso', ROJO);

  // roof and parapets
  techo(0.2, W - 0.2, 0.4, D - 0.2, HR + 0.02, 'concreto', 0x85827d);
  caja(5.7, W, HR, HP, ZB, 0.4, 'liso', ROJO);
  caja(0, 5.7, HR, HP, 0, 0.4, 'liso', ROJO);
  caja(0, 0.2, HR, HP, 0.4, D, 'liso', ROJO);
  caja(W - 0.2, W, HR, HP, 0.4, D, 'liso', ROJO);
  caja(0.2, W - 0.2, HR, HP, D - 0.2, D, 'liso', ROJO);
  caja(0, W, HP, HP + 0.07, -0.07, 0.45, 'metal', REMATE);
  caja(0, 0.25, HP, HP + 0.07, 0.45, D, 'metal', REMATE);
  caja(W - 0.25, W, HP, HP + 0.07, 0.45, D, 'metal', REMATE);
  caja(0.25, W - 0.25, HP, HP + 0.07, D - 0.25, D, 'metal', REMATE);

  // side party walls
  pano('der', ZB, D, 0, HR, W, 'liso', 0x9b4b47);

  // ---- red vertical bands of the main facade ----
  const bandas = [[5.7, 6.85], [8.4, 9.55], [11.1, 12.25], [13.8, 14.95]];
  for (const [a, b] of bandas) caja(a, b, 0, HP, 0, ZB, 'liso', ROJO);
  caja(16.5, W, 1.1, HP, 0, ZB, 'liso', ROJO);
  caja(16.5, W, 1.02, 1.1, -0.06, ZB, 'liso', 0xb9625d);

  // ---- irregular metal lattice ----
  const N = [[0, .2], [.22, .3], [.35, 0], [.3, .55], [0, .6], [.2, .78], [.12, 1],
    [.5, .42], [.62, .18], [.8, 0], [1, .25], [.78, .4], [1, .58], [.7, .65],
    [.48, .72], [.55, 1], [.85, .85], [1, .9], [.8, 1]];
  const E = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [4, 5], [5, 6], [3, 7], [7, 8], [8, 2],
    [8, 9], [8, 10], [8, 11], [11, 10], [7, 11], [11, 12], [11, 13], [7, 14], [13, 14],
    [14, 5], [14, 15], [13, 16], [16, 17], [16, 18], [12, 16], [1, 7], [5, 15], [12, 13]];
  const trazo = (x0, y0, x1, y1, w, z, mat, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], mat, col);
  };
  const celosia = (a, b, y0, y1, filas, k) => {
    const m = 0.05, h = (y1 - y0) / filas;
    caja(a, a + 0.07, y0, y1, 0.04, ZB, 'metal', GRIS);
    caja(b - 0.07, b, y0, y1, 0.04, ZB, 'metal', GRIS);
    for (let j = 0; j <= filas; j++) {
      const y = Math.min(y1 - 0.07, Math.max(y0, y0 + j * h - 0.035));
      caja(a + 0.07, b - 0.07, y, y + 0.07, 0.05, ZB, 'metal', GRIS);
    }
    for (let j = 0; j < filas; j++) {
      const fx = (j + k) % 2 === 1, fy = (j + 2 * k) % 4 > 1;
      const px = u => a + m + (fx ? 1 - u : u) * (b - a - 2 * m);
      const py = v => y0 + j * h + m + (fy ? 1 - v : v) * (h - 2 * m);
      for (const [p, q] of E)
        trazo(px(N[p][0]), py(N[p][1]), px(N[q][0]), py(N[q][1]), 0.075, 0.115, 'metal', GRIS);
    }
  };
  const paneles = [[6.85, 8.4], [9.55, 11.1], [12.25, 13.8], [14.95, 16.5]];
  paneles.forEach(([a, b], k) => celosia(a, b, 0, 6.45, 4, k));
  celosia(16.5, W, 0, 1.02, 1, 1);

  // round wall lamp on the right-hand red band
  {
    const cx = 16.83, cy = 3.5, r = 0.17, n = 12, z = -0.05;
    caja(cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, -0.045, 0, 'metal', 0x9b9b95);
    for (let i = 0; i < n; i += 2) {
      const p = t => [cx + r * Math.cos(t * 2 * Math.PI / n), cy + r * Math.sin(t * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', 0xdcdacb);
    }
    caja(cx - 0.01, cx + 0.01, 2.6, cy - 0.08, -0.02, 0, 'liso', 0x87433f);
  }

  // ---- vehicle entrance: portal and grey corrugated fascia ----
  caja(0, 0.5, 0, 4.1, -0.1, 0.5, 'liso', 0xb45a57);
  caja(5.3, 5.7, 0, 4.1, -0.1, 0.5, 'liso', 0xb45a57);
  caja(0, 5.7, 4.0, 4.35, -0.1, 0.3, 'liso', 0xb45a57);
  caja(0.05, 5.65, 4.35, 6.48, -0.14, 0, 'metal', CHAPA);
  for (let i = 0; i <= 28; i++) {
    const x = 0.05 + i * (5.56 / 28);
    caja(x, x + 0.04, 4.35, 6.48, -0.17, -0.14, 'metal', i % 3 === 0 ? 0x8d9092 : 0xb4b6b6);
  }
  // floodlights on arms above the fascia
  for (const x of [0.7, 4.5]) {
    caja(x, x + 0.06, 6.55, 6.85, 0.1, 0.16, 'metal', NEGRO);
    caja(x, x + 0.06, 6.79, 6.85, -0.8, 0.1, 'metal', NEGRO);
    caja(x - 0.2, x + 0.26, 6.7, 6.82, -1.05, -0.75, 'metal', NEGRO);
  }

  // recessed yellow front at the end of the passage
  pano('frente', 0.45, 5.7, 0, 4.1, ZG - 0.02, 'liso', AMARILLO);
  caja(5.6, 5.7, 0, 4.1, 0.5, ZG, 'liso', ROJO);
  ventana('frente', 0.7, 2.9, 0.05, 2.5, ZG - 0.02, { vidrio: 0x2b3238, marco: 0x4a3027, nx: 2, ny: 1 });
  ventana('frente', 3.15, 5.4, 0.05, 2.5, ZG - 0.02, { vidrio: 0x2b3238, marco: 0x4a3027, nx: 2, ny: 1 });
  ventana('frente', 0.7, 2.9, 2.85, 3.85, ZG - 0.02, { vidrio: 0x3f4d55, marco: 0x4a3027, nx: 3 });
  ventana('frente', 3.15, 5.4, 2.85, 3.85, ZG - 0.02, { vidrio: 0x3f4d55, marco: 0x4a3027, nx: 3 });
  caja(0.45, 5.6, 2.58, 2.72, ZG - 0.3, ZG, 'liso', 0x8a4a3a);

  // ---- rooftop block and billboard with the two hearts ----
  caja(1.3, 5.5, HR, 8.3, 3.7, 6.2, 'metal', 0x7d8b95);
  for (let i = 1; i < 6; i++)
    caja(1.3, 5.5, HR + i * 0.35, HR + i * 0.35 + 0.03, 3.67, 3.7, 'metal', 0x64717b);
  const SX0 = 0.5, SX1 = 6.5, SY0 = 7.6, SY1 = 10.65, SZ = 3.0;
  caja(SX0, SX1, SY0, SY1, SZ, 3.5, 'liso', BLANCO);
  caja(SX0, SX1, SY0 - 0.08, SY0, SZ, 3.5, 'metal', 0x77797c);
  for (const x of [0.6, 2.3, 4.5, 6.28])
    caja(x, x + 0.12, HR, SY0 - 0.08, 3.15, 3.27, 'metal', 0xd4d6d7);
  caja(2.2, 2.4, 8.0, 8.2, 3.5, 3.7, 'metal', 0x77797c);
  caja(4.4, 4.6, 8.0, 8.2, 3.5, 3.7, 'metal', 0x77797c);

  const corazon = (cx, cy, s, z, color, canto) => {
    const n = 40, P = [];
    for (let i = 0; i <= n; i++) {
      const t = i * 2 * Math.PI / n, q = Math.sin(t);
      P.push([cx + s * 16 * q * q * q,
        cy + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]);
    }
    for (let i = 0; i < n; i += 2)
      cuad([cx, cy, z], [P[i][0], P[i][1], z], [P[i + 1][0], P[i + 1][1], z], [P[i + 2][0], P[i + 2][1], z], 'liso', color);
    for (let i = 0; i < n; i++)
      cuad([P[i][0], P[i][1], z], [P[i + 1][0], P[i + 1][1], z],
        [P[i + 1][0], P[i + 1][1], SZ], [P[i][0], P[i][1], SZ], 'liso', canto);
  };
  corazon(2.0, 9.25, 0.082, SZ - 0.16, 0xd23a3a, 0x982626);
  corazon(4.2, 9.3, 0.088, SZ - 0.24, 0x2440b4, 0x182a7c);

  // handwritten neon-style lettering on the hearts
  const letra = (pts, x, y, z) => {
    for (let i = 0; i + 1 < pts.length; i++)
      trazo(x + pts[i][0], y + pts[i][1], x + pts[i + 1][0], y + pts[i + 1][1], 0.045, z, 'liso', 0xe6e4ea);
  };
  const zr = SZ - 0.175, za = SZ - 0.255;
  letra([[0.2, 0.6], [0.1, 0.3], [0, 0.02], [0.2, 0.06], [0.42, 0]], 1.45, 9.0, zr);
  letra([[0.25, 0.25], [0.05, 0.22], [0, 0.05], [0.15, 0], [0.27, 0.22], [0.3, 0.02], [0.45, 0.1]], 1.98, 9.0, zr);
  letra([[0, 0], [0.12, 0.6], [0.32, 0.04], [0.46, 0.68]], 3.4, 9.0, za);
  letra([[0, 0.25], [0.04, 0.02], [0.18, 0.05], [0.24, 0.28]], 3.97, 9.05, za);
  letra([[0.08, 0.55], [0, 0.04], [0.16, 0.03], [0.22, 0.3]], 4.33, 9.07, za);
  letra([[0.25, 0.25], [0.05, 0.22], [0, 0.05], [0.15, 0], [0.27, 0.22], [0.3, 0.02], [0.45, 0.1]], 4.66, 9.1, za);

  // ---- back facade: plausible two-storey rhythm ----
  rejilla(0.8, W - 0.8, 0.9, 5.9, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: 0x46545c, marco: 0x3a3b40, nx: 2, saliente: 0.06 });
  }, { margenX: 0.8, margenY: 0.6 });

  // discreet roof equipment
  caja(9, 11, HR, 7.0, 14, 16, 'concreto', 0x9a958e);
  caja(13, 14.2, HR, 6.9, 9, 10.2, 'metal', 0x9da1a4);
}
