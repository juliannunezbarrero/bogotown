export const medidas = { ancho: 52.8, fondo: 12.6, alto: 15.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xbd9269, BRICK2 = 0xa67c57, YEL = 0xcf9c36, DARK = 0x2b2a29, GLASS = 0x4a5a62;
  const CONC = 0xb5aca0, WHITE = 0xd6d2c8, COPE = 0x8a6a50, TILE = 0xb9572f;
  const Y0 = 2.5, H = 2.65, NF = 4, YT = Y0 + H * NF, YR = 13.2, YP = 14.0;

  // Outline: front from left to right, back from left to right
  const front = [[0.35,4.7],[4.0,1.6],[13.75,0.2],[16.9,2.35],[30.9,2.35],[38,3.85],[50,3.85],[52.3,5.75]];
  const back = [[0.35,8.4],[18.2,8.6],[21.3,10.5],[35.4,9.85],[38.4,11.6],[50.3,11.1],[52.3,6.3]];
  const at = (pts, x) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return pts[pts.length - 1][1];
  };

  // Local frame of a wall: s along it, y up, d outwards
  const seg = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, P: (s, y, d) => [a[0] + ux * s + uz * d, y, a[1] + uz * s - ux * d] };
  };
  const rect = (g, s0, s1, y0, y1, d, mat, col) =>
    cuad(g.P(s0, y0, d), g.P(s1, y0, d), g.P(s1, y1, d), g.P(s0, y1, d), mat, col);

  const win = (g, s0, s1, y0, y1, nx) => {
    rect(g, s0, s1, y0, y1, 0.035, 'metal', DARK);
    const t = 0.06, w = (s1 - s0 - t) / nx;
    for (let i = 0; i < nx; i++)
      rect(g, s0 + t + i * w, s0 + (i + 1) * w, y0 + t, y1 - t, 0.06, 'vidrio', GLASS);
    rect(g, s0 - 0.06, s1 + 0.06, y0 - 0.1, y0, 0.05, 'ladrillo', BRICK2);
  };

  const strip = (g, s0, s1) => {
    rect(g, s0, s1, Y0 + 0.1, YT, 0.02, 'liso', YEL);
    const m = (s0 + s1) / 2;
    for (let f = 0; f < NF; f++) {
      const y = Y0 + f * H;
      win(g, m - 0.5, m + 0.5, y + 1.3, y + 2.0, 2);
      rect(g, s0, s1, y + 2.12, y + 2.65, 0.04, 'ladrillo', BRICK);
    }
  };

  // Truly recessed balcony stack
  const loggia = (g, s0, s1) => {
    const D = -0.9;
    for (let f = 0; f < NF; f++) {
      const y = Y0 + f * H, a = y + 0.85, b = y + 2.35;
      rect(g, s0, s1, y, a, 0, 'ladrillo', BRICK);
      rect(g, s0, s1, b, y + H, 0, 'ladrillo', BRICK);
      rect(g, s0, s1, y + 0.05, b, D, 'metal', DARK);
      const n = 3, w = (s1 - s0) / n;
      for (let i = 0; i < n; i++)
        rect(g, s0 + i * w + 0.05, s0 + (i + 1) * w - 0.05, y + 0.12, b - 0.07, D + 0.03, 'vidrio', GLASS);
      cuad(g.P(s0, y + 0.05, 0), g.P(s1, y + 0.05, 0), g.P(s1, y + 0.05, D), g.P(s0, y + 0.05, D), 'concreto', CONC);
      cuad(g.P(s0, b, 0), g.P(s1, b, 0), g.P(s1, b, D), g.P(s0, b, D), 'liso', WHITE);
      for (const s of [s0, s1])
        cuad(g.P(s, y, 0), g.P(s, y, D), g.P(s, b, D), g.P(s, b, 0), 'ladrillo', BRICK2);
      // slim enclosure frame and sill
      for (let i = 0; i <= n; i++) {
        const c = Math.min(Math.max(s0 + i * w, s0 + 0.03), s1 - 0.03);
        rect(g, c - 0.03, c + 0.03, a, b, 0.01, 'metal', DARK);
      }
      rect(g, s0, s1, a - 0.06, a + 0.04, 0.03, 'metal', DARK);
    }
    rect(g, s0, s1, YT, YP, 0, 'ladrillo', BRICK);
  };

  // Wall with solid parts, balcony stacks, windows, yellow strips and coping
  const wall = (a, b, wins, strips, logs) => {
    const g = seg(a, b);
    let s = 0;
    for (const l of logs) {
      if (l[0] > s) rect(g, s, l[0], Y0, YP, 0, 'ladrillo', BRICK);
      loggia(g, l[0], l[1]);
      s = l[1];
    }
    if (s < g.L) rect(g, s, g.L, Y0, YP, 0, 'ladrillo', BRICK);
    const straight = Math.abs(a[1] - b[1]) < 0.001 && b[0] > a[0];
    for (const w of wins) for (let f = 0; f < NF; f++) {
      const y = Y0 + f * H;
      if (straight) {
        ventana('frente', a[0] + w[0], a[0] + w[1], y + 0.85, y + 2.25, a[1],
          { vidrio: GLASS, marco: DARK, grosor: 0.06, nx: 2, ny: 1 });
        rect(g, w[0] - 0.06, w[1] + 0.06, y + 0.75, y + 0.85, 0.05, 'ladrillo', BRICK2);
      } else win(g, w[0], w[1], y + 0.85, y + 2.25, 2);
    }
    for (const t of strips) strip(g, t[0], t[1]);
    rect(g, 0, g.L, YP - 0.16, YP, 0.05, 'ladrillo', COPE);
    cuad(g.P(0, YP, 0.05), g.P(g.L, YP, 0.05), g.P(g.L, YP, -0.2), g.P(0, YP, -0.2), 'ladrillo', COPE);
    rect(g, 0, g.L, YR, YP, -0.2, 'ladrillo', BRICK2);
  };

  // Main facade, following the angled outline
  wall(front[0], front[1], [[1.5, 3.4]], [], []);
  wall(front[1], front[2], [[0.8, 2.6], [5.2, 7.0], [7.7, 9.3]], [[3.2, 4.6]], []);
  wall(front[2], front[3], [], [], [[0.4, 3.3]]);
  wall(front[3], front[4], [[0.8, 2.6], [5.9, 7.9], [11.4, 13.2]], [[3.5, 4.9], [9.0, 10.4]], []);
  wall(front[4], front[5], [[0.7, 2.5]], [], [[3.6, 6.7]]);
  wall(front[5], front[6], [[0.7, 2.5], [5.7, 7.6]], [[3.4, 4.8]], [[8.7, 11.5]]);
  wall(front[6], front[7], [], [], []);

  // Right gable: blank brick
  wall(front[7], back[6], [], [], []);
  wall(back[6], back[5], [], [], []);

  // Rear facade, right to left
  wall(back[5], back[4], [[0.9, 2.7], [5.2, 7.0], [8.8, 10.6]], [[3.3, 4.6]], []);
  wall(back[4], back[3], [[0.8, 2.6]], [], []);
  wall(back[3], back[2], [[0.9, 2.7], [5.4, 7.2], [8.0, 9.8], [11.8, 13.4]], [[3.4, 4.7]], []);
  wall(back[2], back[1], [[0.9, 2.7]], [], []);
  wall(back[1], back[0], [[0.9, 2.7], [5.4, 7.2], [8.2, 10.0], [12.7, 14.5], [15.4, 17.0]], [[3.4, 4.7], [10.7, 12.0]], []);
  // Left side
  wall(back[0], front[0], [[1.1, 2.6]], [], []);

  // Roof slab and soffit over the open parking level
  const xs = front.concat(back).map(p => p[0]).sort((a, b) => a - b).filter((x, i, v) => i === 0 || x - v[i - 1] > 0.01);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    const fa = at(front, a), fb = at(front, b), ba = at(back, a), bb = at(back, b);
    cuad([a, YR, fa], [b, YR, fb], [b, YR, bb], [a, YR, ba], 'concreto', 0x8d8780);
    cuad([a, Y0, fa], [b, Y0, fb], [b, Y0, bb], [a, Y0, ba], 'concreto', 0x9a9185);
  }

  // Inner core down to the ground, behind the pilotis
  caja(3, 41, 0, YR - 0.05, 5.7, 7.4, 'ladrillo', BRICK2);
  // Enclosed ground floor at the right end
  caja(41, 49.6, 0, Y0, 4.05, 10.7, 'ladrillo', BRICK);
  ventana('frente', 42.0, 43.0, 1.3, 2.1, 4.05, { vidrio: GLASS, marco: DARK, nx: 2 });
  pano('frente', 44.4, 46.0, 0, 2.25, 4.02, 'metal', 0x2f4f7a);
  ventana('frente', 44.55, 45.85, 0.1, 2.15, 4.01, { vidrio: GLASS, marco: 0x2f4f7a, nx: 2 });
  ventana('frente', 47.0, 48.9, 0.8, 2.1, 4.05, { vidrio: 0x8a979b, marco: WHITE, nx: 2 });
  ventana('fondo', 43.0, 44.8, 0.9, 2.1, 10.7, { vidrio: GLASS, marco: DARK, nx: 2 });
  ventana('fondo', 46.5, 48.3, 0.9, 2.1, 10.7, { vidrio: GLASS, marco: DARK, nx: 2 });

  // Dark parking bays, storage doors and the glazed lobby
  for (let i = 0; i < 11; i++) {
    const x = 3.6 + i * 3.4;
    if (i === 6) {
      ventana('frente', x, x + 2.7, 0.05, 2.3, 5.7, { vidrio: GLASS, marco: DARK, nx: 3 });
    } else {
      pano('frente', x, x + 2.6, 0, 2.2, 5.67, 'liso', i % 3 === 1 ? 0x6b625a : 0x35312e);
    }
    pano('fondo', x, x + 2.6, 0, 2.2, 7.43, 'liso', i % 3 === 2 ? 0x6b625a : 0x35312e);
  }

  // Pilotis: brick piers, some whitewashed at the bottom
  const pier = (x, z0, z1, white) => {
    caja(x - 0.22, x + 0.22, 0, Y0, z0, z1, 'ladrillo', BRICK);
    if (white) caja(x - 0.25, x + 0.25, 0, 1.7, z0 - 0.03, z1 + 0.03, 'liso', WHITE);
  };
  const px = [0.75, 4.0, 7.2, 10.4, 13.6, 16.9, 20.3, 23.7, 27.2, 30.7, 34.2, 37.7, 40.6, 51.6];
  px.forEach((x, i) => {
    const zf = Math.max(at(front, x - 0.25), at(front, x + 0.25), at(front, x)) + 0.08;
    const zb = Math.min(at(back, x - 0.25), at(back, x + 0.25), at(back, x)) - 0.08;
    if (zb - zf < 2.2) {
      pier(x, zf, zb, false);
    } else {
      pier(x, zf, zf + 0.8, i % 2 === 1);
      pier(x, zb - 0.8, zb, i % 2 === 0);
    }
  });

  // Rooftop stair and tank volumes with sloping clay-tile roofs
  for (const r of [[7.5, 12, 3.6, 7.2], [22.5, 27.5, 4.6, 8.4], [41.5, 46.5, 5.8, 9.6]]) {
    const [x0, x1, z0, z1] = r, ya = 14.5, yb = 15.18;
    caja(x0, x1, YR - 0.05, ya, z0, z1, 'ladrillo', BRICK);
    inclinado(x0, x1, ya, z0, yb, z1, 'ladrillo', TILE);
    cuad([x0, ya, z1], [x1, ya, z1], [x1, yb, z1], [x0, yb, z1], 'ladrillo', BRICK);
    for (const x of [x0, x1])
      cuad([x, ya, z0], [x, ya, z1], [x, yb, z1], [x, (ya + yb) / 2, (z0 + z1) / 2], 'ladrillo', BRICK);
    ventana('frente', (x0 + x1) / 2 - 0.7, (x0 + x1) / 2 + 0.7, 13.7, 14.3, z0, { vidrio: GLASS, marco: DARK, nx: 2 });
  }
}
