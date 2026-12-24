// NOTE: the photos only show a graffitied brick boundary wall with trees behind it.
// The wall is modelled from the photos; the low, set-back single-storey volume behind it
// (with its windows, door and roof) is NOT visible and is a conservative inference.
export const medidas = { ancho: 7.0, fondo: 15.5, alto: 3.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0, D = 15.5, H = 2.55;
  const brick = 0xa56f50, cop = [0x9a5140, 0x88483a, 0xa85e49];
  const white = 0xc9c6c3, lilac = 0xaaa8bd, black = 0x202024;

  // Perimeter walls and yard
  caja(0, W, 0, H, 0, 0.25, 'ladrillo', brick);
  caja(0, 0.2, 0, H, 0.25, D, 'ladrillo', brick);
  caja(W - 0.2, W, 0, H, 0.25, D, 'ladrillo', brick);
  caja(0.2, W - 0.2, 0, H, D - 0.2, D, 'ladrillo', brick);
  caja(0.2, W - 0.2, 0, 0.05, 0.25, 5, 'concreto', 0x77736a);

  // Stained base and projecting courses on the street wall
  caja(0, W, 0, 0.16, -0.03, 0, 'concreto', 0x77706a);
  caja(0, W, H - 0.1, H, -0.04, 0, 'ladrillo', 0x8d583f);

  // Soldier-course brick coping
  const n = 60, s = W / n;
  for (let i = 0; i < n; i++) {
    caja(i * s + 0.006, (i + 1) * s - 0.006, H, H + 0.16, -0.08, 0.29, 'liso', cop[(i * 7 + (i >> 2)) % 3]);
  }
  caja(0, 0.24, H, H + 0.13, 0.29, D, 'ladrillo', cop[1]);
  caja(W - 0.24, W, H, H + 0.13, 0.29, D, 'ladrillo', cop[1]);
  caja(0.24, W - 0.24, H, H + 0.13, D - 0.24, D, 'ladrillo', cop[1]);

  // Graffiti helpers
  const blob = (cx, cy, rx, ry, col, z) => {
    const k = 10, e = 0.12;
    for (let i = 0; i < k; i++) {
      const t0 = e + (Math.PI - 2 * e) * i / k;
      const t1 = e + (Math.PI - 2 * e) * (i + 1) / k;
      const xa = cx + rx * Math.cos(t0), xb = cx + rx * Math.cos(t1);
      const ya = ry * Math.sin(t0), yb = ry * Math.sin(t1);
      cuad([xa, cy - ya, z], [xb, cy - yb, z], [xb, cy + yb, z], [xa, cy + ya, z], 'liso', col);
    }
  };
  const stroke = (pts, w) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.25, ey = dy / l * w * 0.25;
      cuad([a[0] + nx - ex, a[1] + ny - ey, -0.03], [b[0] + nx + ex, b[1] + ny + ey, -0.03],
           [b[0] - nx + ex, b[1] - ny + ey, -0.03], [a[0] - nx - ex, a[1] - ny - ey, -0.03], 'liso', black);
    }
  };
  const arc = (cx, cy, rx, ry, d0, d1, w) => {
    const pts = [], k = 14;
    for (let i = 0; i <= k; i++) {
      const t = (d0 + (d1 - d0) * i / k) * Math.PI / 180;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    stroke(pts, w);
  };

  // Large rounded pale letters with dark outlines
  blob(1.05, 1.62, 0.78, 0.62, white, -0.015);
  blob(1.0, 0.75, 0.68, 0.42, white, -0.018);
  blob(0.98, 1.78, 0.36, 0.2, lilac, -0.022);
  arc(1.05, 1.62, 0.8, 0.64, -50, 215, 0.09);
  arc(1.0, 0.75, 0.7, 0.44, 150, 395, 0.08);
  blob(0.72, 1.2, 0.24, 0.13, black, -0.026);
  arc(1.45, 1.12, 0.26, 0.2, 0, 360, 0.06);

  blob(2.95, 1.7, 0.85, 0.52, white, -0.015);
  blob(3.0, 0.82, 0.7, 0.38, white, -0.018);
  blob(2.75, 1.85, 0.34, 0.16, lilac, -0.022);
  arc(2.95, 1.7, 0.87, 0.54, -35, 170, 0.09);
  arc(3.0, 0.82, 0.72, 0.4, 170, 375, 0.08);
  stroke([[2.15, 1.05], [2.55, 1.28], [3.05, 1.3], [3.55, 1.42]], 0.1);
  blob(2.75, 0.68, 0.32, 0.09, black, -0.026);

  blob(4.7, 1.25, 0.72, 0.5, white, -0.015);
  blob(5.05, 1.95, 0.42, 0.36, white, -0.018);
  blob(5.02, 1.98, 0.22, 0.18, lilac, -0.022);
  arc(5.05, 1.95, 0.44, 0.38, -40, 235, 0.08);
  arc(4.7, 1.25, 0.74, 0.52, 60, 330, 0.09);
  blob(4.75, 0.98, 0.36, 0.13, black, -0.026);
  stroke([[4.1, 0.5], [4.45, 0.82], [4.9, 0.68], [5.3, 0.42]], 0.09);

  blob(6.2, 1.2, 0.6, 0.72, white, -0.015);
  blob(6.2, 1.45, 0.28, 0.24, lilac, -0.022);
  arc(6.2, 1.2, 0.62, 0.74, -60, 240, 0.09);
  stroke([[5.75, 0.45], [6.05, 0.85], [6.4, 0.8], [6.65, 0.4]], 0.1);
  arc(6.35, 2.0, 0.32, 0.22, 20, 200, 0.06);

  // Inferred low building, set back behind the wall
  const zf = 5, zb = 13.5, top = 2.85;
  caja(0.2, W - 0.2, 0, top, zf, zb, 'ladrillo', 0xa07052);
  caja(0.1, W - 0.1, top, top + 0.1, zf - 0.35, zb + 0.2, 'concreto', 0x8c8982);
  caja(0.1, W - 0.1, top + 0.1, 3.05, zf - 0.35, zf - 0.23, 'concreto', 0x85827b);
  caja(0.1, W - 0.1, top + 0.1, 3.05, zb + 0.08, zb + 0.2, 'concreto', 0x85827b);
  caja(0.1, 0.22, top + 0.1, 3.05, zf - 0.23, zb + 0.08, 'concreto', 0x85827b);
  caja(W - 0.22, W - 0.1, top + 0.1, 3.05, zf - 0.23, zb + 0.08, 'concreto', 0x85827b);
  techo(0.22, W - 0.22, zf - 0.23, zb + 0.08, top + 0.11, 'concreto', 0x74736e);

  const glass = { vidrio: 0x4b5a60, marco: 0xd0cec6, nx: 3, ny: 1 };
  ventana('frente', 0.6, 2.8, 0.9, 2.3, zf, glass);
  ventana('frente', 4.2, 6.4, 0.9, 2.3, zf, glass);
  caja(3.05, 3.95, 0.05, 2.2, zf - 0.05, zf, 'metal', 0x55504a);
  ventana('fondo', 0.8, 2.6, 0.9, 2.2, zb, glass);
  ventana('fondo', 4.4, 6.2, 0.9, 2.2, zb, glass);
  caja(3.05, 3.95, 0, 2.1, zb, zb + 0.05, 'metal', 0x55504a);
  caja(0.2, W - 0.2, 0, 0.05, zb, D - 0.2, 'concreto', 0x77736a);
}
