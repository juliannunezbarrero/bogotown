export const medidas = { ancho: 29.9, fondo: 27.7, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e9eb, W2 = 0xd6d8da, BG = 0x9d917b, FR = 0x23282b;
  const GL = 0x59636a, GB = 0x5e5547, GD = 0x3b4246, DK = 0x17191a, GR = 0x8d8d89;
  const F0 = 4.15, H = 2.7, TOP = 15.9;
  const ZG = 1.5, ZU = 1.1;
  const op = (nx, ny, v) => ({ vidrio: v || GL, marco: FR, grosor: 0.07, saliente: 0.06, nx: nx, ny: ny || 1 });

  // ---------- Ground floor, raised over a semi-basement ----------
  caja(4.8, 12.2, 1.25, F0, ZG, 11, 'liso', W);
  caja(4.8, 7.4, 0, 1.25, ZG, 11, 'liso', W);
  caja(10.9, 12.2, 0, 1.25, ZG, 11, 'liso', W);
  caja(7.4, 10.9, 0, 1.25, 3.6, 11, 'liso', DK);
  caja(12.2, 15.7, 0, F0, 3.4, 11, 'liso', W2);
  caja(12.2, 15.7, 0, 1.6, ZG, 3.4, 'concreto', 0x8a857d);
  caja(15.7, 25.2, 0, F0, ZG, 11, 'liso', W);
  // thin projecting line on the plinth
  caja(0.1, 12.2, 1.5, 1.57, ZG - 0.04, ZG, 'liso', W2);
  caja(15.7, 29.9, 1.5, 1.57, ZG - 0.04, ZG, 'liso', W2);

  // ---------- One-storey side wings with terraces ----------
  const wings = [[0.1, 4.8], [25.2, 29.9]];
  for (let k = 0; k < 2; k++) {
    const a = wings[k][0], b = wings[k][1];
    caja(a, b, 0, 4.5, ZG, 11, 'liso', W);
    techo(a, b, ZG, 11, 4.52, 'concreto', GR);
    caja(a, b, 4.2, 5.4, ZG - 0.06, ZG + 0.14, 'concreto', BG);
    caja(a, b, 4.76, 4.8, ZG - 0.08, ZG - 0.06, 'liso', 0x7d725f);
    caja(a, b, 4.5, 5.4, 10.8, 11, 'liso', W);
    const xs = k === 0 ? a : b - 0.2;
    caja(xs, xs + 0.2, 4.5, 5.4, ZG + 0.14, 10.8, 'liso', W);
    baranda('frente', a + 0.05, b - 0.05, 5.4, ZG + 0.04, { alto: 1.15, color: FR, cada: 0.17 });
    baranda(k === 0 ? 'izq' : 'der', ZG + 0.1, 10.9, 5.4, xs + 0.1, { alto: 1.15, color: FR, cada: 0.3 });
    ventana('fondo', a + 1, b - 1, 2.5, 4.0, 11, op(3));
  }
  ventana('frente', 0.6, 4.5, 2.5, 4.02, ZG, op(3, 1, GB));
  ventana('frente', 25.5, 27.2, 2.5, 4.02, ZG, op(2, 1, GD));
  ventana('frente', 27.5, 29.6, 2.5, 4.02, ZG, op(3, 1, GD));

  // tower ground floor windows
  ventana('frente', 5.5, 8.4, 2.5, 4.05, ZG, op(3, 1, GB));
  pano('frente', 5.72, 6.42, 2.6, 3.95, ZG - 0.075, 'liso', 0xd5d7d4);
  ventana('frente', 8.4, 11.6, 2.5, 4.05, ZG, op(3, 1, GD));
  ventana('frente', 15.95, 18.0, 2.3, 4.05, ZG, op(3, 1, GD));
  ventana('frente', 18.5, 21.8, 2.5, 4.05, ZG, op(4, 1, GD));
  ventana('frente', 21.8, 24.9, 2.5, 4.05, ZG, op(4, 1, GD));

  // recessed entrance
  ventana('frente', 12.4, 15.5, 1.62, 4.0, 3.4, op(4, 1, GD));
  caja(13.9, 13.98, 2.4, 3.1, 3.28, 3.4, 'metal', 0xb8b8b4);
  for (let i = 0; i < 6; i++) {
    caja(12.6, 15.4, 0, 1.6 - i * 0.265, ZG - 0.32 * (i + 1), ZG - 0.32 * i, 'concreto', 0xa39e94);
  }
  // white handrails following the stairs
  for (let k = 0; k < 2; k++) {
    const x = k === 0 ? 12.64 : 15.3;
    caja(x, x + 0.05, 1.5, 2.5, 1.3, 1.35, 'metal', 0xe4e4e0);
    caja(x, x + 0.05, 0.2, 1.15, -0.36, -0.31, 'metal', 0xe4e4e0);
    inclinado(x, x + 0.06, 1.12, -0.36, 2.5, 1.35, 'metal', 0xe4e4e0);
    cuad([x, 1.05, -0.36], [x, 1.12, -0.36], [x, 2.5, 1.35], [x, 2.43, 1.35], 'metal', 0xe4e4e0);
  }
  // entrance canopy with the building's name
  caja(11.95, 18.4, 4.08, 4.72, -0.45, ZG, 'liso', W);
  caja(11.95, 18.4, 4.02, 4.08, -0.35, ZG, 'liso', W2);
  aviso('frente', 15.9, 17.5, 4.22, 4.6, -0.47, 'ALPADI 1', { fondo: W, tinta: 0x202224 });
  caja(18.05, 18.35, 0, F0, ZU + 0.05, ZG, 'liso', W);

  // ---------- Tower ----------
  caja(4.8, 25.2, F0, TOP, ZU, 17.7, 'liso', W);
  caja(4.8, 25.2, 0, F0, 11, 17.7, 'liso', W);
  caja(3.85, 26.15, 0, TOP, 17.7, 27.6, 'liso', W);

  // roof surfaces and parapets
  techo(5.0, 25.0, ZU + 0.2, 17.7, TOP + 0.02, 'concreto', GR);
  techo(4.05, 25.95, 17.7, 27.4, TOP + 0.02, 'concreto', GR);
  const PT = TOP + 0.5;
  caja(4.75, 25.25, TOP, PT, ZU - 0.05, ZU + 0.2, 'concreto', 0xb3a68e);
  caja(4.8, 5.0, TOP, PT, ZU + 0.2, 17.7, 'liso', W);
  caja(25.0, 25.2, TOP, PT, ZU + 0.2, 17.7, 'liso', W);
  caja(3.85, 4.05, TOP, PT, 17.7, 27.6, 'liso', W);
  caja(25.95, 26.15, TOP, PT, 17.7, 27.6, 'liso', W);
  caja(4.05, 25.95, TOP, PT, 27.4, 27.6, 'liso', W);
  caja(4.05, 5.0, TOP, PT, 17.7, 17.9, 'liso', W);
  caja(25.0, 25.95, TOP, PT, 17.7, 17.9, 'liso', W);
  // lift and stair housing
  caja(12.6, 17.4, TOP, 18.0, 11.5, 16.5, 'liso', W2);
  caja(12.5, 17.5, 18.0, 18.15, 11.4, 16.6, 'concreto', GR);
  ventana('frente', 13.4, 14.6, 16.7, 17.5, 11.5, op(2));
  caja(16.0, 16.9, TOP, 17.9, 11.44, 11.5, 'metal', 0x55595a);

  // ---------- Faceted glass bays ----------
  const levels = [];
  for (let i = 0; i < 4; i++) { levels.push(F0 + i * H); levels.push(F0 + i * H + 0.95); }
  levels.push(F0 + 4 * H);
  levels.push(TOP - 0.05);

  function bay(P, cuts, tint) {
    const n = [P[0], P[1]];
    for (let i = 0; i < cuts.length; i++) {
      const t = cuts[i];
      n.push([P[1][0] + (P[2][0] - P[1][0]) * t, P[1][1] + (P[2][1] - P[1][1]) * t]);
    }
    n.push(P[2]);
    n.push(P[3]);
    const yb = levels[0], yt = levels[levels.length - 1];
    for (let s = 0; s < n.length - 1; s++) {
      const a = n[s], b = n[s + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
      const ox = dz / L * 0.035, oz = -dx / L * 0.035;
      for (let r = 0; r < levels.length - 1; r++) {
        const y0 = levels[r], y1 = levels[r + 1];
        const col = r % 2 === 0 ? GB : (tint && r % 4 === 1 ? 0x7c705c : GL);
        cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'vidrio', col);
      }
      for (let r = 0; r < levels.length; r++) {
        const y0 = Math.max(yb, levels[r] - 0.05), y1 = Math.min(yt, levels[r] + 0.05);
        cuad([a[0] + ox, y0, a[1] + oz], [b[0] + ox, y0, b[1] + oz],
             [b[0] + ox, y1, b[1] + oz], [a[0] + ox, y1, a[1] + oz], 'metal', FR);
      }
    }
    for (let s = 0; s < n.length; s++) {
      caja(n[s][0] - 0.045, n[s][0] + 0.045, yb, yt, n[s][1] - 0.045, n[s][1] + 0.045, 'metal', FR);
    }
    cuad([P[0][0], yb, P[0][1]], [P[1][0], yb, P[1][1]], [P[2][0], yb, P[2][1]], [P[3][0], yb, P[3][1]], 'liso', FR);
    cuad([P[0][0], yt, P[0][1]], [P[1][0], yt, P[1][1]], [P[2][0], yt, P[2][1]], [P[3][0], yt, P[3][1]], 'metal', 0x4a4d4e);
  }
  // two main bays on the street front, with the close pair of central mullions
  bay([[8.2, ZU], [8.75, 0.35], [11.3, 0.35], [11.85, ZU]], [0.43, 0.57], false);
  bay([[18.15, ZU], [18.7, 0.35], [21.25, 0.35], [21.8, ZU]], [0.43, 0.57], false);
  // narrower bays on the side walls, next to the front corners
  bay([[4.8, 3.8], [4.25, 3.25], [4.25, 1.85], [4.8, 1.3]], [0.5], true);
  bay([[25.2, 1.3], [25.75, 1.85], [25.75, 3.25], [25.2, 3.8]], [0.5], true);

  // saw-tooth window on a side wall: glazed front, slanted cheek
  function wedge(x, s, z, y0, y1) {
    const xo = x + s * 0.55, zb = z + 1.3;
    cuad([x, y0, z], [xo, y0, z], [xo, y1, z], [x, y1, z], 'vidrio', GL);
    cuad([xo, y0, z], [x, y0, zb], [x, y1, zb], [xo, y1, z], 'vidrio', GD);
    cuad([x, y1, z], [xo, y1, z], [x, y1, zb], [x, y1, zb], 'liso', W2);
    cuad([x, y0, z], [xo, y0, z], [x, y0, zb], [x, y0, zb], 'liso', W2);
    caja(xo - 0.04, xo + 0.04, y0, y1, z - 0.04, z + 0.04, 'metal', FR);
    const xa = Math.min(x, xo), xb = Math.max(x, xo);
    caja(xa, xb, y0 - 0.04, y0 + 0.04, z - 0.04, z + 0.03, 'metal', FR);
    caja(xa, xb, y1 - 0.04, y1 + 0.04, z - 0.04, z + 0.03, 'metal', FR);
  }

  // ---------- Windows of the four upper floors ----------
  for (let i = 0; i < 4; i++) {
    const y0 = 5.3 + i * H, y1 = y0 + 1.55;
    ventana('frente', 5.25, 7.35, y0, y1, ZU, op(3));
    ventana('frente', 12.6, 17.4, y0, y1, ZU, op(5));
    ventana('frente', 22.65, 24.75, y0, y1, ZU, op(3));
    // projecting sills
    caja(5.2, 7.4, y0 - 0.07, y0, ZU - 0.08, ZU, 'liso', W2);
    caja(12.55, 17.45, y0 - 0.07, y0, ZU - 0.08, ZU, 'liso', W2);
    caja(22.6, 24.8, y0 - 0.07, y0, ZU - 0.08, ZU, 'liso', W2);

    wedge(4.8, -1, 5.8, y0 + 0.2, y1);
    wedge(4.8, -1, 8.8, y0 + 0.2, y1);
    wedge(25.2, 1, 5.8, y0 + 0.2, y1);
    wedge(25.2, 1, 8.8, y0 + 0.2, y1);

    ventana('izq', 12.4, 14.2, y0, y1, 4.8, op(2));
    ventana('izq', 15.0, 16.6, y0, y1, 4.8, op(2));
    ventana('der', 12.4, 14.2, y0, y1, 25.2, op(2));
    ventana('der', 15.0, 16.6, y0, y1, 25.2, op(2));
  }

  // ---------- Rear elevation and rear block sides ----------
  for (let i = 0; i < 5; i++) {
    const y0 = 2.5 + (i === 0 ? 0 : 0.1 + i * H), y1 = y0 + 1.5;
    ventana('fondo', 4.8, 7.4, y0, y1, 27.6, op(3));
    ventana('fondo', 8.6, 11.8, y0 - 0.5, y1, 27.6, op(4));
    ventana('fondo', 13.2, 14.4, y0 + 0.4, y1, 27.6, op(2));
    ventana('fondo', 15.6, 16.8, y0 + 0.4, y1, 27.6, op(2));
    ventana('fondo', 18.2, 21.4, y0 - 0.5, y1, 27.6, op(4));
    ventana('fondo', 22.6, 25.2, y0, y1, 27.6, op(3));
    ventana('izq', 20.0, 21.4, y0 + 0.2, y1, 3.85, op(2));
    ventana('izq', 23.8, 25.2, y0 + 0.2, y1, 3.85, op(2));
    ventana('der', 20.0, 21.4, y0 + 0.2, y1, 26.15, op(2));
    ventana('der', 23.8, 25.2, y0 + 0.2, y1, 26.15, op(2));
  }
}
