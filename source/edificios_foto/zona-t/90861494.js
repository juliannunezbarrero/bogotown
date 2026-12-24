export const medidas = { ancho: 12.1, fondo: 21.5, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Fenced lot: blue corrugated hoarding, torn sign on a frame, low rear sheds (inferred)
  const AZUL = 0x1f479f, AZUL2 = 0x183a88, AZUL3 = 0x2f5cb8;
  const CLARO = 0x7f9fd2, HALO = 0xb4c6e4, NAVY = 0x10152f;
  const TEAL = 0x3f858b, BLANCO = 0xe2e3df, OXIDO = 0x57403a;
  const H = 3.3;

  // ---------- yard ----------
  caja(0.15, 11.95, 0, 0.05, 0.25, 9.15, 'concreto', 0x85817a);
  caja(3.05, 11.95, 0, 0.05, 9.1, 9.5, 'concreto', 0x85817a);

  // ---------- front fence ----------
  caja(0.1, 12.08, 0, H, 0.22, 0.28, 'metal', AZUL);
  for (let i = 0; i < 48; i++) {
    const x = 0.14 + i * 0.25;
    caja(x, x + 0.09, 0, H, 0.185, 0.225, 'metal', i % 2 ? AZUL3 : AZUL);
  }
  for (const x of [1.9, 3.05, 6.1, 9.1]) pano('frente', x, x + 0.025, 0, H, 0.18, 'liso', AZUL2);
  for (const y of [0.5, 1.7, 2.9]) caja(0.2, 12.0, y, y + 0.07, 0.28, 0.34, 'metal', 0x6d7078);
  for (let i = 0; i < 6; i++) {
    const x = 0.3 + i * 2.3;
    caja(x, x + 0.08, 0, H - 0.05, 0.3, 0.38, 'metal', 0x6d7078);
  }

  // ---------- right side fence return ----------
  caja(11.96, 12.0, 0, H + 0.1, 0.25, 9.5, 'metal', AZUL);
  for (let i = 0; i < 30; i++) {
    const z = 0.35 + i * 0.3;
    caja(12.0, 12.03, 0, H + 0.1, z, z + 0.1, 'metal', AZUL3);
    caja(11.93, 11.96, 0, H + 0.1, z, z + 0.1, 'metal', AZUL2);
  }

  // ---------- left weathered party wall ----------
  caja(0.12, 0.28, 0, 3.15, 0.28, 9.1, 'ladrillo', 0x8a7465);
  caja(0.11, 0.31, 3.15, 3.23, 0.28, 9.1, 'concreto', 0x77736c);

  // ---------- graffiti ----------
  const trazo = (pts, w, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / l * w * 0.35, uy = dy / l * w * 0.35;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([ax - ux + nx, ay - uy + ny, z], [bx + ux + nx, by + uy + ny, z],
           [bx + ux - nx, by + uy - ny, z], [ax - ux - nx, ay - uy - ny, z], 'liso', col);
    }
  };
  const linea = (pts, w = 0.09) => {
    trazo(pts, w + 0.11, 0.168, HALO);
    trazo(pts, w, 0.158, NAVY);
  };
  // fill: [x, bottom y, top y]
  const relleno = (c) => {
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1];
      cuad([a[0], a[1], 0.176], [b[0], b[1], 0.176], [b[0], b[2], 0.176], [a[0], a[2], 0.176], 'liso', CLARO);
    }
  };
  const letras = [
    [[0.35, 1.0, 1.7], [0.6, 0.7, 2.2], [0.9, 1.0, 1.7], [1.2, 0.6, 2.25], [1.5, 0.9, 1.8], [1.75, 0.8, 2.2]],
    [[1.95, 0.9, 1.9], [2.1, 0.55, 2.3], [2.7, 0.45, 2.35], [3.2, 0.42, 2.4], [3.9, 0.4, 2.2], [4.15, 0.5, 2.0]],
    [[4.25, 0.45, 1.85], [4.6, 0.35, 2.2], [5.2, 0.32, 2.3], [5.8, 0.35, 2.2], [6.1, 0.55, 1.9]],
    [[6.2, 0.55, 2.2], [6.5, 0.4, 2.3], [7.0, 0.25, 2.2], [7.5, 0.25, 2.3], [8.0, 0.35, 2.3], [8.3, 0.5, 2.2]],
    [[9.1, 0.2, 2.15], [9.5, 0.15, 2.3], [10.2, 0.15, 2.3], [10.7, 0.15, 2.2], [11.0, 0.2, 1.9], [11.3, 0.6, 1.0]]
  ];
  for (const c of letras) {
    relleno(c);
    const pts = c.map(p => [p[0], p[2]]);
    for (let i = c.length - 1; i >= 0; i--) pts.push([c[i][0], c[i][1]]);
    pts.push([c[0][0], c[0][2]]);
    linea(pts);
  }
  // inner letter strokes
  linea([[2.3, 1.75], [2.8, 1.85], [3.3, 1.7]], 0.06);
  linea([[2.4, 1.4], [2.7, 1.25], [3.1, 1.4], [3.4, 1.2]], 0.06);
  linea([[2.5, 0.95], [3.0, 0.85], [3.5, 0.95]], 0.06);
  linea([[4.7, 1.3], [5.1, 1.45], [5.6, 1.3]], 0.07);
  linea([[6.8, 2.1], [6.75, 1.3], [7.0, 0.8], [7.25, 1.3], [7.3, 2.1]], 0.08);
  linea([[9.65, 0.2], [9.6, 1.3], [9.75, 1.75], [10.0, 1.6], [10.25, 0.9], [10.4, 0.25]], 0.09);
  // spiral
  const esp = [];
  for (let i = 0; i <= 18; i++) {
    const t = i * 0.7, r = 0.05 + i * 0.019;
    esp.push([4.75 + Math.cos(t) * r * 1.2, 2.68 + Math.sin(t) * r * 0.75]);
  }
  trazo(esp, 0.05, 0.17, 0x7d9bd6);
  // white stars
  for (const [x, y] of [[2.0, 1.5], [3.7, 1.8], [6.45, 1.9], [6.5, 1.0], [7.9, 1.6], [9.35, 1.5], [9.4, 0.8], [10.6, 1.7], [10.75, 0.8]]) {
    for (let k = 0; k < 3; k++) {
      const a = 0.3 + k * Math.PI / 3, c = Math.cos(a) * 0.13, s = Math.sin(a) * 0.13;
      trazo([[x - c, y - s], [x + c, y + s]], 0.04, 0.15, 0xdfe7f5);
    }
  }
  // small marks above the letters
  for (const x of [1.95, 3.1, 5.9, 8.1]) trazo([[x, 2.55], [x + 0.08, 2.65], [x + 0.17, 2.55]], 0.035, 0.17, HALO);

  // ---------- teal posters, two rows ----------
  rejilla(4.0, 6.1, 0.75, 2.05, 4, 2, (a0, a1, y0, y1, i, j) => {
    const q = (i * 3 + j * 5) % 4;
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.03, y1 - 0.02, 0.145, 'liso', q === 1 ? 0x2f5f78 : 0x2b5068);
    aviso('frente', a0 + 0.06, a0 + 0.36, y1 - 0.2, y1 - 0.07, 0.138, 'CONTRA', {fondo: 0x2b5068, tinta: 0xdce6ea});
    cuad([a0 + 0.1, y0 + 0.2, 0.138], [a1 - 0.08, y0 + 0.25, 0.138], [a1 - 0.14, y0 + 0.36, 0.138], [a0 + 0.16, y0 + 0.33, 0.138], 'liso', 0x7fb0c4);
    if (q > 1) cuad([a1 - 0.22, y0 + 0.4, 0.132], [a1 - 0.03, y0 + 0.33, 0.132], [a1 - 0.05, y1 - 0.06, 0.132], [a1 - 0.15, y1 - 0.15, 0.132], 'liso', 0xdfe3e6);
  });
  pano('frente', 5.08, 5.36, 1.68, 2.08, 0.128, 'liso', 0xc9c5b8);
  pano('frente', 5.11, 5.33, 1.92, 2.04, 0.122, 'liso', 0xb4574b);
  pano('frente', 5.11, 5.33, 1.74, 1.86, 0.122, 'liso', 0x6d9a8b);

  // ---------- two large concert posters ----------
  for (const [x, y] of [[8.3, 1.32], [8.2, 0.12]]) {
    pano('frente', x, x + 0.85, y, y + 1.18, 0.14, 'liso', 0x33231f);
    for (let i = 0; i < 7; i++) {
      const px = x + 0.3 + (i % 4) * 0.13, py = y + 0.88 + Math.floor(i / 4) * 0.12;
      pano('frente', px, px + 0.07, py, py + 0.09, 0.133, 'liso', i % 2 ? 0x7a5140 : 0x94684f);
    }
    cuad([x + 0.08, y + 0.05, 0.133], [x + 0.36, y + 0.05, 0.133], [x + 0.3, y + 0.62, 0.133], [x + 0.12, y + 0.6, 0.133], 'liso', 0x4a3a35);
    cuad([x + 0.44, y + 0.05, 0.133], [x + 0.74, y + 0.05, 0.133], [x + 0.68, y + 0.72, 0.133], [x + 0.5, y + 0.7, 0.133], 'liso', 0xa58668);
    pano('frente', x + 0.15, x + 0.28, y + 0.6, y + 0.77, 0.126, 'liso', 0xb98a6c);
    pano('frente', x + 0.53, x + 0.65, y + 0.7, y + 0.87, 0.126, 'liso', 0xbd9170);
    trazo([[x + 0.24, y + 0.5], [x + 0.42, y + 0.6], [x + 0.56, y + 0.52]], 0.07, 0.126, 0xb98a6c);
    trazo([[x + 0.06, y + 1.04], [x + 0.28, y + 1.09]], 0.09, 0.126, 0xb52f3a);
    trazo([[x + 0.05, y + 0.92], [x + 0.26, y + 0.94]], 0.08, 0.126, 0xb52f3a);
  }
  cuad([8.55, 0.75, 0.12], [8.68, 0.7, 0.12], [8.75, 1.2, 0.12], [8.62, 1.27, 0.12], 'liso', 0xdce3ee);

  // ---------- ESCANDON sign on rusty frame, behind the fence ----------
  caja(2.6, 2.7, 0, 4.92, 0.45, 0.55, 'metal', OXIDO);
  caja(5.5, 5.6, 0, 5.0, 0.45, 0.55, 'metal', OXIDO);
  caja(2.6, 5.6, 4.9, 5.0, 0.45, 0.55, 'metal', OXIDO);
  caja(2.6, 5.6, 3.3, 3.37, 0.45, 0.55, 'metal', OXIDO);
  for (const x of [2.65, 5.55]) {
    cuad([x, 4.8, 0.52], [x, 4.7, 0.52], [x, 0.05, 2.0], [x, 0.05, 2.1], 'metal', OXIDO);
  }
  cuad([2.7, 3.33, 0.44], [5.5, 3.33, 0.44], [5.5, 4.92, 0.44], [5.1, 4.7, 0.44], 'liso', BLANCO);
  pano('frente', 4.35, 5.38, 3.5, 4.2, 0.43, 'liso', TEAL);
  aviso('frente', 4.42, 5.31, 3.63, 3.8, 0.42, 'ESCANDÓN', {fondo: TEAL, tinta: 0xf0f3f1});
  aviso('frente', 4.0, 5.4, 3.37, 3.47, 0.42, 'escandonconstructores@gmail.com', {fondo: BLANCO, tinta: 0x4e6668});
  for (let k = 0; k < 3; k++) {
    trazo([[4.74, 4.02 - k * 0.06], [4.87, 3.95 - k * 0.06], [5.0, 4.02 - k * 0.06]], 0.03, 0.42, 0xf0f3f1);
  }
  pano('frente', 5.1, 5.38, 4.32, 4.62, 0.43, 'liso', 0x4d4a44);
  // torn banner
  cuad([5.48, 4.95, 0.4], [5.15, 4.85, 0.36], [3.9, 4.1, 0.24], [4.5, 3.8, 0.26], 'liso', 0xd6d6d2);
  cuad([4.5, 3.8, 0.26], [3.9, 4.1, 0.24], [2.65, 3.55, 0.15], [3.65, 3.33, 0.15], 'liso', 0xcac9c4);
  cuad([3.65, 3.33, 0.15], [2.65, 3.55, 0.15], [2.85, 3.28, 0.13], [3.35, 3.08, 0.12], 'liso', 0xbdbcb6);
  trazo([[2.85, 3.5], [3.9, 3.88]], 0.03, 0.14, 0xa9a8a3);

  // ---------- BIENVENIDO 24 HORAS blade sign ----------
  caja(11.72, 11.84, 1.5, 4.05, -0.75, 0.24, 'liso', BLANCO);
  caja(11.74, 11.82, 0, 4.0, 0.15, 0.24, 'metal', 0x777b7d);
  for (const [cara, p, s] of [['izq', 11.72, -1], ['der', 11.84, 1]]) {
    pano(cara, -0.7, -0.12, 1.58, 3.7, p + s * 0.01, 'liso', TEAL);
    aviso(cara, -0.65, -0.17, 3.74, 3.98, p + s * 0.012, 'P', {fondo: BLANCO, tinta: TEAL});
    const t = 'BIENVENIDO';
    for (let i = 0; i < t.length; i++) {
      aviso(cara, -0.52, -0.3, 3.5 - i * 0.135, 3.63 - i * 0.135, p + s * 0.02, t[i], {fondo: TEAL, tinta: 0xffffff});
    }
    aviso(cara, -0.66, -0.16, 1.85, 2.2, p + s * 0.02, '24', {fondo: TEAL, tinta: 0xffffff});
    aviso(cara, -0.66, -0.16, 1.65, 1.82, p + s * 0.02, 'HORAS', {fondo: TEAL, tinta: 0xffffff});
  }

  // ---------- low rear sheds following the cadastral outline (inferred) ----------
  const MURO = 0xc9c4b6, ZINC = 0x8b8f91;
  caja(3.05, 5.95, 0, 2.75, 9.5, 13.75, 'concreto', MURO);
  caja(0.15, 11.95, 0, 2.85, 13.75, 17.6, 'concreto', MURO);
  caja(0.15, 5.85, 0, 2.85, 17.6, 21.35, 'ladrillo', 0x94705c);

  // sheet roofs with ribs and closed ends
  const cubierta = (x0, x1, z0, z1, ya, yb) => {
    const base = Math.min(ya, yb) - 0.02;
    inclinado(x0, x1, ya, z0, yb, z1, 'metal', ZINC);
    for (const x of [x0, x1]) {
      cuad([x, base, z0], [x, base, z1], [x, yb, z1], [x, ya, z0], 'liso', MURO);
    }
    const zAlto = ya > yb ? z0 : z1;
    pano(ya > yb ? 'frente' : 'fondo', x0, x1, base, Math.max(ya, yb), zAlto, 'liso', MURO);
    const n = Math.floor((x1 - x0) / 0.6);
    for (let i = 1; i < n; i++) {
      const x = x0 + i * (x1 - x0) / n;
      inclinado(x - 0.03, x + 0.03, ya + 0.025, z0, yb + 0.025, z1, 'metal', 0x73787a);
    }
  };
  cubierta(3.05, 5.95, 9.5, 13.75, 2.77, 3.1);
  cubierta(0.15, 11.95, 13.75, 17.6, 2.87, 3.25);
  cubierta(0.15, 5.85, 17.6, 21.35, 3.25, 2.87);

  // sheds: glazing and doors facing the street and yard
  const V = { vidrio: 0x4d5f69, marco: 0xd5d6d2, nx: 3, ny: 2 };
  ventana('frente', 3.2, 4.75, 0.8, 2.45, 9.5, V);
  ventana('frente', 4.9, 5.8, 0.05, 2.45, 9.5, { vidrio: 0x4d5f69, marco: 0x5a5e60, nx: 1, ny: 3 });
  ventana('frente', 6.3, 8.0, 0.8, 2.5, 13.75, V);
  ventana('frente', 8.2, 9.2, 0, 2.5, 13.75, { vidrio: 0x4d5f69, marco: 0x5a5e60, nx: 1, ny: 3 });
  ventana('frente', 9.4, 11.7, 0.8, 2.5, 13.75, V);
  ventana('frente', 0.6, 2.6, 0.9, 2.4, 13.75, V);
  ventana('der', 10.4, 12.6, 1.0, 2.4, 5.95, V);
  ventana('fondo', 7.0, 8.6, 1.0, 2.4, 17.6, V);
  ventana('fondo', 9.4, 11.0, 1.0, 2.4, 17.6, V);
  ventana('fondo', 1.0, 2.4, 1.1, 2.3, 21.35, V);
  ventana('fondo', 3.4, 4.8, 1.1, 2.3, 21.35, V);
}
