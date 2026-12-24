export const medidas = { ancho: 8, fondo: 22.2, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x8f3b38, ROJO_BANDA = 0x883436, ROJO_OSC = 0x6f2a2c;
  const MURO = 0xa39c92, GRIS = 0xb9b9b6, REJA = 0xb4b1ab, BLANCO = 0xe9e8e4;
  const W = 8, D = 22.1, H = 5.6, R = 0.35;
  const A0 = 0.75, A1 = 7.2, YB = 4.1;

  // ---- Massing ----
  caja(0, W, 0, 4.9, R, D, 'concreto', MURO);
  // Front frame: piers and sign band, with a recessed opening
  caja(0, A0, 0, YB, 0, R, 'liso', ROJO);
  caja(A1, W, 0, YB, 0, R, 'liso', ROJO);
  caja(0, W, YB, H, 0, R, 'liso', ROJO_BANDA);
  caja(0, W, H, 5.66, 0, R + 0.05, 'liso', ROJO_OSC);
  // Side and rear parapets
  caja(0, 0.2, 4.9, 5.4, R, D, 'concreto', MURO);
  caja(W - 0.2, W, 4.9, 5.4, R, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 4.9, 5.2, D - 0.2, D, 'concreto', MURO);

  // ---- Roof: low metal slope behind the parapet ----
  inclinado(0.2, W - 0.2, 5.3, R, 4.95, D - 0.2, 'metal', 0x8b9092);
  const yTecho = z => 5.3 - 0.35 * (z - R) / (D - 0.2 - R);
  for (let i = 1; i < 13; i++) {
    const x = 0.2 + i * 7.6 / 13;
    inclinado(x - 0.03, x + 0.03, yTecho(R) + 0.02, R, yTecho(D - 0.2) + 0.02, D - 0.2, 'metal', 0x747a7d);
  }
  for (let k = 0; k < 3; k++) {
    const z0 = 4 + k * 5.5, z1 = z0 + 2.4;
    for (const x of [2.0, 5.0]) {
      inclinado(x, x + 1.0, yTecho(z0) + 0.035, z0, yTecho(z1) + 0.035, z1, 'vidrio', 0xb8c4c4);
    }
  }

  // ---- Shopfront glazing ----
  const paso = (A1 - A0) / 3;
  for (let i = 0; i < 3; i++) {
    const a = A0 + i * paso, b = a + paso;
    ventana('frente', a, b, 2.62, YB, R, { vidrio: 0x59615f, marco: 0xa9aaa6, grosor: 0.035, saliente: 0.04 });
    ventana('frente', a, b, 0.05, 2.5, R, { vidrio: 0x343a3d, marco: 0x77797a, grosor: 0.05, saliente: 0.04 });
  }
  caja(A0, A1, 0, 0.05, 0.02, R, 'concreto', 0x77716b);
  // Pale beam above the gate
  caja(A0, A1, 2.48, 2.64, 0.04, R, 'metal', 0xc9c8c4);

  // ---- Folding scissor gate ----
  const zg = 0.13;
  caja(A0, A1, 0.05, 0.1, zg - 0.03, zg + 0.04, 'metal', 0x8d8b87);
  const nb = 40, db = (A1 - A0) / nb;
  for (let i = 0; i <= nb; i++) {
    const x = Math.min(A1 - 0.012, Math.max(A0 + 0.012, A0 + i * db));
    caja(x - 0.012, x + 0.012, 0.05, 2.48, zg - 0.012, zg + 0.012, 'metal', REJA);
  }
  const filas = 6, y0g = 0.12, dy = (2.46 - y0g) / filas, t = 0.014;
  for (let i = 0; i < nb; i++) {
    const xa = A0 + i * db, xb = xa + db;
    for (let j = 0; j < filas; j++) {
      const ya = y0g + j * dy + 0.03, yb = ya + dy - 0.08;
      cuad([xb, yb - t, zg - 0.013], [xa, ya - t, zg - 0.013], [xa, ya + t, zg - 0.013], [xb, yb + t, zg - 0.013], 'metal', REJA);
      cuad([xb, ya - t, zg - 0.013], [xa, yb - t, zg - 0.013], [xa, yb + t, zg - 0.013], [xb, ya + t, zg - 0.013], 'metal', REJA);
    }
  }
  // Meeting posts and end posts
  for (const x of [A0 + 0.04, 3.79, 3.91, A1 - 0.04]) {
    caja(x - 0.035, x + 0.035, 0.05, 2.48, zg - 0.035, zg + 0.035, 'metal', 0x99958f);
  }
  caja(3.75, 3.95, 1.05, 1.2, zg - 0.05, zg + 0.03, 'metal', 0x6b6a68);

  // ---- "Spring" lettering, extruded strokes ----
  const letras = [
    [0, [[[0.76,0.68],[0.70,0.81],[0.56,0.885],[0.34,0.885],[0.18,0.81],[0.14,0.69],[0.23,0.58],[0.44,0.51],[0.66,0.43],[0.74,0.30],[0.69,0.18],[0.54,0.115],[0.34,0.115],[0.18,0.18],[0.12,0.32]]], 0.23],
    [0.92, [[[0.13,-0.27],[0.13,0.74]],
      [[0.13,0.52],[0.26,0.63],[0.44,0.63],[0.58,0.53],[0.63,0.37],[0.58,0.20],[0.44,0.10],[0.26,0.10],[0.13,0.21]]], 0.22],
    [1.72, [[[0.13,0],[0.13,0.74]], [[0.13,0.42],[0.20,0.55],[0.32,0.62],[0.46,0.63]]], 0.23],
    [2.22, [[[0.13,0],[0.13,0.74]], [[0.13,0.83],[0.13,1.0]]], 0.24],
    [2.53, [[[0.13,0],[0.13,0.74]], [[0.13,0.45],[0.24,0.59],[0.40,0.63],[0.53,0.56],[0.57,0.42],[0.57,0]]], 0.23],
    [3.28, [[[0.62,0.74],[0.62,-0.04],[0.55,-0.18],[0.38,-0.25],[0.22,-0.24],[0.10,-0.15]],
      [[0.62,0.52],[0.49,0.63],[0.31,0.63],[0.17,0.53],[0.12,0.37],[0.17,0.20],[0.31,0.10],[0.49,0.10],[0.62,0.21]]], 0.21]
  ];
  const trazo = (pts, w, X, Y, zf, zb, color, canto) => {
    const n = pts.length, L = [], Q = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[Math.min(n - 1, i + 1)];
      let d1 = [b[0] - a[0], b[1] - a[1]], d2 = [c[0] - b[0], c[1] - b[1]];
      if (i === 0) d1 = d2;
      if (i === n - 1) d2 = d1;
      const l1 = Math.hypot(d1[0], d1[1]), l2 = Math.hypot(d2[0], d2[1]);
      const n1 = [-d1[1] / l1, d1[0] / l1], n2 = [-d2[1] / l2, d2[0] / l2];
      let mx = n1[0] + n2[0], my = n1[1] + n2[1];
      const lm = Math.hypot(mx, my);
      mx /= lm; my /= lm;
      const k = (w / 2) / Math.max(0.6, mx * n1[0] + my * n1[1]);
      L.push([X(b[0] + mx * k), Y(b[1] + my * k)]);
      Q.push([X(b[0] - mx * k), Y(b[1] - my * k)]);
    }
    const lado = (p, q) => cuad([p[0], p[1], zf], [q[0], q[1], zf], [q[0], q[1], zb], [p[0], p[1], zb], 'liso', canto);
    for (let i = 0; i < n - 1; i++) {
      cuad([L[i][0], L[i][1], zf], [L[i + 1][0], L[i + 1][1], zf], [Q[i + 1][0], Q[i + 1][1], zf], [Q[i][0], Q[i][1], zf], 'liso', color);
      lado(L[i], L[i + 1]);
      lado(Q[i + 1], Q[i]);
    }
    lado(Q[0], L[0]);
    lado(L[n - 1], Q[n - 1]);
  };
  const palabra = (x0, yBase, sx, sy, zf, zb, color, canto) => {
    for (const [dx, trazos, w] of letras) {
      for (const pts of trazos) {
        trazo(pts, w, u => x0 + (u + dx) * sx, v => yBase + v * sy, zf, zb, color, canto);
      }
    }
  };
  // Large white facade logo
  palabra(1.8, 4.5, 1.04, 0.95, -0.16, 0, BLANCO, 0xb9b8b5);
  // Smaller dark red logo at the upper glazing
  palabra(4.15, 2.92, 0.675, 0.66, 0.27, R, 0x7d2029, 0x5c171e);
  // Small notice on the glass
  caja(3.88, 4.14, 2.7, 2.88, 0.29, R, 'liso', 0xe4e4df);

  // ---- Facade details ----
  // Downpipe on the right-hand edge
  caja(7.84, 7.93, 0, 5.5, -0.08, 0, 'metal', 0x8b8583);
  for (const y of [0.8, 2.4, 4.0, 5.2]) caja(7.81, 7.96, y, y + 0.05, -0.095, 0, 'metal', 0x6f6b69);
  // Utility boxes on the left pier
  caja(0.3, 0.56, 1.55, 1.95, -0.09, 0, 'metal', GRIS);
  caja(0.32, 0.54, 1.18, 1.48, -0.07, 0, 'metal', 0xcac8c2);
  caja(0.41, 0.45, 0, 1.18, -0.04, 0, 'metal', 0x8b8583);

  // ---- Back facade (inferred) ----
  caja(0.9, 2.0, 0, 2.2, D, D + 0.04, 'metal', 0x6e7375);
  ventana('fondo', 2.9, 4.7, 2.5, 3.6, D, { vidrio: 0x4b555a, marco: 0x8a8d8e, nx: 3 });
  ventana('fondo', 5.3, 7.1, 2.5, 3.6, D, { vidrio: 0x4b555a, marco: 0x8a8d8e, nx: 3 });
}
