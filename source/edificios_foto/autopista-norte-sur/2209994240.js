export const medidas = { ancho: 6.3, fondo: 12.5, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos only show a white sheet-clad perimeter wall between the marks.
  // Inferred: the low roof hidden behind it, the sides and the back.
  const W = 6.3, D = 12.5, H = 2.9;
  const blanco = 0xc9cac6, junta = 0xb4b6b2, sucio = 0xa9aaa4;
  const negro = 0x24262a, gris = 0x8d908f, tinta = 0x85888a;
  const e = 0.04;            // side/back inset, leaves room for the seams
  const t = 0.14;            // parapet thickness
  const yr = 2.55;           // hidden roof level

  // Massing: low volume with parapet on all four sides
  caja(e, W - e, 0, yr, 0, D - e, 'liso', blanco);
  caja(e, W - e, yr, H, 0, t, 'liso', blanco);
  caja(e, W - e, yr, H, D - e - t, D - e, 'liso', blanco);
  caja(e, e + t, yr, H, t, D - e - t, 'liso', blanco);
  caja(W - e - t, W - e, yr, H, t, D - e - t, 'liso', blanco);
  techo(e + t, W - e - t, t, D - e - t, yr + 0.015, 'metal', gris);
  for (let i = 1; i < 12; i++) {
    const z = t + i * (D - e - 2 * t) / 12;
    caja(e + t, W - e - t, yr, yr + 0.05, z - 0.025, z + 0.025, 'metal', 0x7f8382);
  }

  // Weathered top edge
  caja(e, W - e, H - 0.05, H, -0.03, 0, 'metal', sucio);

  // Vertical sheet joints, front and back
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const x = e + 0.02 + i * (W - 2 * e - 0.04) / n;
    const enPanel = x > 0.1 && x < 1.4;
    if (enPanel) {
      caja(x - 0.015, x + 0.015, 1.85, H - 0.05, -0.02, 0, 'liso', junta);
      caja(x - 0.015, x + 0.015, 0, 0.7, -0.02, 0, 'liso', junta);
    } else {
      caja(x - 0.015, x + 0.015, 0, H - 0.05, -0.02, 0, 'liso', junta);
    }
    caja(x - 0.015, x + 0.015, 0, H, D - e, D - e + 0.02, 'liso', junta);
  }
  // Sheet joints on both sides
  for (let i = 0; i <= 13; i++) {
    const z = 0.03 + i * (D - e - 0.06) / 13;
    caja(e - 0.02, e, 0, H, z - 0.015, z + 0.015, 'liso', junta);
    caja(W - e, W - e + 0.02, 0, H, z - 0.015, z + 0.015, 'liso', junta);
  }

  // Rain streaks below the top edge
  const manchas = [[0.55, 0.35], [1.6, 0.5], [2.35, 0.3], [3.1, 0.6], [4.05, 0.45], [4.9, 0.7], [5.75, 0.4]];
  for (const [x, l] of manchas) {
    pano('frente', x, x + 0.05, H - 0.05 - l, H - 0.05, -0.008, 'liso', 0xb7b8b2);
  }

  // Framed grey panel at the left: the only opening-like element visible,
  // interpreted as a pale glazed window
  ventana('frente', 0.12, 1.32, 0.78, 1.76, 0, {
    vidrio: 0xa9afb0, marco: 0xb0b1ac, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1
  });

  // Faint graffiti to the right of the panel
  const trazo = (pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya;
      const L = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / L * 0.014, ny = dx / L * 0.014;
      cuad([xa + nx, ya + ny, -0.025], [xb + nx, yb + ny, -0.025],
           [xb - nx, yb - ny, -0.025], [xa - nx, ya - ny, -0.025], 'liso', tinta);
    }
  };
  const ovalo = (cx, cy, rx, ry) => {
    const p = [];
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * Math.PI * 2;
      p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    trazo(p);
  };
  ovalo(1.68, 1.72, 0.17, 0.2);
  ovalo(1.66, 1.24, 0.21, 0.27);
  ovalo(2.08, 1.3, 0.15, 0.3);
  trazo([[1.92, 1.75], [2.1, 2.0], [2.26, 1.82], [2.2, 1.5], [2.32, 1.05]]);
  trazo([[2.42, 1.95], [2.36, 1.5], [2.44, 1.08], [2.66, 1.02], [2.76, 1.3]]);
  trazo([[2.56, 1.98], [2.7, 2.04], [2.72, 1.6], [2.58, 1.42]]);
  trazo([[2.84, 1.5], [2.96, 1.12], [3.1, 1.42], [3.2, 1.06], [3.36, 1.2]]);
  trazo([[1.45, 0.96], [2.1, 0.9], [2.8, 0.95], [3.3, 0.9]]);

  // Black tarp along the base, with its uneven upper edge
  const lona = [[e, 0.36], [0.9, 0.38], [1.8, 0.42], [2.7, 0.5], [3.5, 0.66],
                [4.3, 0.74], [5.1, 0.72], [5.7, 0.66], [W - e, 0.56]];
  for (let i = 0; i < lona.length - 1; i++) {
    const [xa, ya] = lona[i], [xb, yb] = lona[i + 1];
    const ma = ya * 0.5, mb = yb * 0.5;
    cuad([xa, ma, -0.1], [xb, mb, -0.1], [xb, yb, -0.022], [xa, ya, -0.022], 'liso', negro);
    cuad([xa, 0, -0.2], [xb, 0, -0.2], [xb, mb, -0.1], [xa, ma, -0.1], 'liso', 0x1c1e21);
  }
  // Tarp end closures
  cuad([e, 0, 0], [e, 0, -0.2], [e, 0.18, -0.1], [e, 0.36, 0], 'liso', negro);
  cuad([W - e, 0, 0], [W - e, 0, -0.2], [W - e, 0.28, -0.1], [W - e, 0.56, 0], 'liso', negro);

  // Floodlight mast seen rising behind the wall
  const mx = 1.3, mz = 9;
  caja(mx - 0.14, mx + 0.14, yr, yr + 0.08, mz - 0.14, mz + 0.14, 'metal', gris);
  caja(mx - 0.035, mx + 0.035, yr, 4.5, mz - 0.035, mz + 0.035, 'metal', 0x777b7d);
  caja(mx - 0.24, mx + 0.24, 4.36, 4.42, mz - 0.04, mz + 0.04, 'metal', 0x6b6f71);
  for (const s of [-1, 1]) {
    const c = mx + s * 0.13;
    caja(c - 0.11, c + 0.11, 4.4, 4.7, mz - 0.12, mz + 0.03, 'metal', 0x5f6365);
    pano('frente', c - 0.085, c + 0.085, 4.44, 4.66, mz - 0.125, 'vidrio', 0xd5dadb);
  }
}
