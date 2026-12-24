export const medidas = { ancho: 23.1, fondo: 16.0, alto: 22.6 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}) {
  const BR = 0xb4715a, BR2 = 0xa9674f, OSC = 0x7c4a3b, COR = 0x68453a;
  const VID = 0x64716f, MAR = 0x4b3a31, MET = 0x26302e, BLA = 0xdedfda, PISO = 0x9a8f85;
  const N = 7, H = 2.75, RY = N * H, PY = RY + 0.85;

  // ---------- main volume ----------
  caja(0.5, 22.8, 0, RY, 3.2, 16, 'ladrillo', BR);
  techo(0.5, 22.8, 3.2, 16, RY + 0.02, 'concreto', PISO);

  // ---------- stepped front bays: x0, x1, z, windows [a0, a1, nx] ----------
  const bays = [
    [0.1, 3.95, 0.4, [[1.45, 3.65, 3]]],
    [3.95, 7.0, 0.85, [[4.6, 6.7, 3]]],
    [7.0, 8.55, 1.15, [[7.2, 8.3, 2]]],
    [8.55, 10.1, 1.4, [[8.8, 9.85, 2]]],
    [10.1, 13.1, 1.4, []],
    [13.1, 16.9, 1.8, [[14.3, 16.55, 3]]],
    [16.9, 19.7, 2.3, [[17.9, 19.4, 2]]],
    [19.7, 23.05, 2.75, [[19.95, 21.6, 2]]]
  ];

  function hueco(a0, a1, y0, y1, z, nx) {
    ventana('frente', a0, a1, y0, y1, z, { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.05, nx: nx, ny: 1 });
    caja(a0 - 0.12, a1 + 0.12, y1, y1 + 0.2, z - 0.1, z + 0.05, 'ladrillo', OSC);
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0, z - 0.12, z + 0.05, 'ladrillo', OSC);
  }

  for (let b = 0; b < bays.length; b++) {
    const x0 = bays[b][0], x1 = bays[b][1], z = bays[b][2], ws = bays[b][3];
    const arco = b === 4;
    caja(x0, x1, 0, RY, z, b === 0 ? 4 : 5, 'ladrillo', BR);
    techo(x0, x1, z, 3.25, RY + 0.02, 'concreto', PISO);
    if (!arco) {
      // parapet, with a dark stepped cornice
      caja(x0, x1, RY, PY, z, z + 0.95, 'ladrillo', BR);
      caja(x0, x1, PY - 0.3, PY - 0.18, z - 0.06, z + 0.95, 'ladrillo', OSC);
      caja(x0, x1, PY - 0.14, PY + 0.06, z - 0.12, z + 1.0, 'ladrillo', COR);
      // stone plinth
      caja(x0, x1, 0, 0.45, z - 0.06, z + 0.1, 'concreto', 0x8c7a6e);
    }
    for (let f = 0; f < N; f++) {
      const y = f * H;
      for (let w = 0; w < ws.length; w++) {
        hueco(ws[w][0], ws[w][1], y + 0.85, y + 2.35, z, ws[w][2]);
      }
    }
  }

  // ---------- arched central bay ----------
  const zw = 1.4, zf = 1.1, cx = 11.65, r = 1.1, ys = 18.9, yt = 20.7;
  caja(10.1, 13.1, RY, yt, zw, zw + 1.1, 'ladrillo', BR2);
  caja(10.1, cx - r, 0, yt, zf, zw + 0.05, 'ladrillo', BR);
  caja(cx + r, 13.1, 0, yt, zf, zw + 0.05, 'ladrillo', BR);
  caja(10.1, 13.1, yt, yt + 0.18, zf - 0.12, zw + 1.15, 'ladrillo', COR);
  caja(10.1, 13.1, yt - 0.16, yt - 0.06, zf - 0.06, zw + 0.05, 'ladrillo', OSC);
  const S = 14, ro = r + 0.2, zr = zf - 0.06;
  for (let k = 0; k < S; k++) {
    const t0 = Math.PI * (1 - k / S), t1 = Math.PI * (1 - (k + 1) / S);
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const ax = cx + r * c0, ay = ys + r * s0, bx = cx + r * c1, by = ys + r * s1;
    const ox = cx + ro * c0, oy = ys + ro * s0, px = cx + ro * c1, py = ys + ro * s1;
    // spandrel above the arch
    cuad([ax, ay, zf], [bx, by, zf], [bx, yt, zf], [ax, yt, zf], 'ladrillo', BR);
    // underside of the arch
    cuad([ax, ay, zr], [bx, by, zr], [bx, by, zw], [ax, ay, zw], 'ladrillo', OSC);
    // projecting arch ring
    cuad([ax, ay, zr], [bx, by, zr], [px, py, zr], [ox, oy, zr], 'ladrillo', OSC);
    cuad([ox, oy, zr], [px, py, zr], [px, py, zf], [ox, oy, zf], 'ladrillo', OSC);
    // inner concentric brick ring on the tympanum
    const q = 0.68, u = 0.8, zt = zw - 0.02;
    cuad([cx + q * c0, ys + q * s0, zt], [cx + q * c1, ys + q * s1, zt],
         [cx + u * c1, ys + u * s1, zt], [cx + u * c0, ys + u * s0, zt], 'ladrillo', OSC);
  }
  for (let f = 1; f < N; f++) {
    const y = f * H;
    ventana('frente', 10.6, 12.7, y + 0.8, y + 2.3, zw, { vidrio: VID, marco: MAR, grosor: 0.08, saliente: 0.05, nx: 3, ny: 1 });
    caja(cx - r, cx + r, y + 2.3, y + 2.5, zw - 0.14, zw + 0.05, 'ladrillo', OSC);
    caja(cx - r, cx + r, y + 0.66, y + 0.8, zw - 0.14, zw + 0.05, 'ladrillo', OSC);
  }
  // entrance
  ventana('frente', 10.65, 12.65, 0.05, 2.35, zw, { vidrio: 0x4c5856, marco: MET, grosor: 0.09, saliente: 0.06, nx: 2, ny: 1 });
  caja(10.1, 13.1, 2.45, 2.62, 0.75, zw + 0.05, 'concreto', 0x8c7a6e);
  caja(10.55, 12.75, 0, 0.06, zf, zw + 0.05, 'concreto', 0x8c7a6e);

  // ---------- side and rear parapets ----------
  caja(0.5, 0.75, RY, PY, 1.3, 16, 'ladrillo', BR);
  caja(22.55, 22.8, RY, PY, 3.6, 16, 'ladrillo', BR);
  caja(0.75, 22.55, RY, PY, 15.75, 16, 'ladrillo', BR);
  caja(0.45, 0.8, PY, PY + 0.08, 1.35, 16, 'ladrillo', COR);
  caja(22.5, 22.85, PY, PY + 0.08, 3.7, 16, 'ladrillo', COR);
  caja(0.8, 22.5, PY, PY + 0.08, 15.7, 16, 'ladrillo', COR);

  // ---------- right side and rear windows; the left is a party wall ----------
  for (let f = 0; f < N; f++) {
    const y = f * H;
    const lat = [[6.4, 7.9], [9.6, 11.1], [12.9, 14.4]];
    for (let i = 0; i < lat.length; i++) {
      ventana('der', lat[i][0], lat[i][1], y + 0.85, y + 2.35, 22.8, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    }
  }
  rejilla(1.2, 22.1, 0, RY, 7, N, function (a0, a1, y0, y1, i, j) {
    const m = (a0 + a1) / 2, w = i === 3 ? 0.6 : 1.0, b = j * H;
    ventana('fondo', m - w, m + w, b + 0.85, b + 2.35, 15.99, { vidrio: VID, marco: MAR, saliente: 0.01, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });

  // ---------- rooftop pergola: two dark glazed canopies ----------
  function pergola(x0, x1, z0, z1, yA, yB, n) {
    // yA = front edge height, yB = rear edge height
    cuad([x0, yA, z0], [x1, yA, z0], [x1, yB, z1], [x0, yB, z1], 'vidrio', 0x35423f);
    caja(x0, x1, yA - 0.14, yA + 0.04, z0 - 0.06, z0 + 0.06, 'metal', MET);
    caja(x0, x1, yB - 0.14, yB + 0.04, z1 - 0.06, z1 + 0.06, 'metal', MET);
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.04 + (x1 - x0 - 0.08) * i / n;
      cuad([x, yA - 0.14, z0], [x, yA + 0.02, z0], [x, yB + 0.02, z1], [x, yB - 0.14, z1], 'metal', MET);
    }
    const xs = [x0 + 0.1, (x0 + x1) / 2, x1 - 0.1];
    for (let i = 0; i < 3; i++) {
      caja(xs[i] - 0.05, xs[i] + 0.05, RY, yA - 0.02, z0 - 0.05, z0 + 0.05, 'metal', MET);
      caja(xs[i] - 0.05, xs[i] + 0.05, RY, yB - 0.02, z1 - 0.05, z1 + 0.05, 'metal', MET);
    }
  }
  pergola(1.3, 7.9, 2.4, 6.8, 22.25, 21.75, 9);
  pergola(8.0, 11.5, 2.9, 6.8, 22.5, 21.8, 5);
  // glazed enclosure behind the pergola
  caja(1.6, 11.4, RY, 21.65, 6.9, 10.5, 'liso', 0x8d7768);
  techo(1.6, 11.4, 6.9, 10.5, 21.66, 'concreto', PISO);
  rejilla(1.8, 11.2, RY + 0.15, 21.5, 5, 1, function (a0, a1, y0, y1) {
    ventana('frente', a0, a1, y0, y1, 6.9, { vidrio: 0x46524f, marco: MET, nx: 2, ny: 1 });
  }, { margenX: 0.08, margenY: 0.02 });

  // ---------- white stair / lift block with a slanted glazed side ----------
  caja(11.6, 13.7, RY, 22.2, 3.6, 8.5, 'liso', BLA);
  caja(11.5, 13.8, 22.2, 22.34, 3.5, 8.6, 'liso', 0xf0f0ec);
  cuad([13.7, 22.2, 3.6], [13.7, 22.2, 8.5], [14.8, RY, 8.5], [14.8, RY, 3.6], 'vidrio', 0xa9b8ba);
  cuad([13.7, RY, 3.6], [14.8, RY, 3.6], [13.7, 22.2, 3.6], [13.7, 22.2, 3.6], 'liso', BLA);
  cuad([13.7, RY, 8.5], [14.8, RY, 8.5], [13.7, 22.2, 8.5], [13.7, 22.2, 8.5], 'liso', BLA);

  // rear service block
  caja(14.5, 18.5, RY, 21.4, 11, 14.8, 'ladrillo', BR2);
  techo(14.5, 18.5, 11, 14.8, 21.41, 'concreto', PISO);

  // ---------- terrace railings above the right-hand parapets ----------
  const rail = { alto: 0.6, color: 0xb9c0c2, vidrio: 0xb4c6cc };
  baranda('frente', 13.3, 16.8, PY + 0.06, 2.3, rail);
  baranda('frente', 17.0, 19.6, PY + 0.06, 2.8, rail);
  baranda('frente', 19.8, 22.7, PY + 0.06, 3.25, rail);
  baranda('der', 3.8, 15.8, PY + 0.08, 22.67, rail);
  // low dark railing on the left terrace
  baranda('frente', 4.1, 9.9, PY + 0.06, 1.7, { alto: 0.45, color: MET, cada: 0.4 });
}
