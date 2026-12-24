export const medidas = { ancho: 20.1, fondo: 38.1, alto: 15.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc3a3, CREMA2 = 0xc6ba9a, PARCHE = 0x978a76, PARCHE2 = 0xa79b86;
  const VID = 0x55636d, MARCO = 0x2f3132, LADR = 0x8a4a38, CUB = 0x8b8780, BORDE = 0xb9ad90;
  const N = 5, H = 2.7, B = 0.3, T = 13.8;
  const f = j => B + H * j;

  // ---------- Main volumes (light courts on the left side) ----------
  caja(0.15, 19.8, 0, T, 0.6, 9.7, 'liso', CREMA);
  caja(6.3, 19.8, 0, T, 9.7, 28.7, 'liso', CREMA);
  caja(0.15, 6.3, 0, T, 15.65, 22.4, 'liso', CREMA);
  caja(0.15, 19.8, 0, T, 28.7, 37.9, 'liso', CREMA);
  // front relief: the bay with French windows stays recessed
  caja(0.15, 6.3, 0, T, 0.3, 0.6, 'liso', CREMA);
  caja(12.1, 16.3, 0, T, 0.3, 0.6, 'liso', CREMA);
  caja(16.3, 19.8, 0, T, 0.15, 0.6, 'liso', CREMA);

  // ---------- Roof ----------
  techo(0.15, 19.8, 0.6, 9.7, T + 0.02, 'concreto', CUB);
  techo(6.3, 19.8, 9.7, 28.7, T + 0.02, 'concreto', CUB);
  techo(0.15, 6.3, 15.65, 22.4, T + 0.02, 'concreto', CUB);
  techo(0.15, 19.8, 28.7, 37.9, T + 0.02, 'concreto', CUB);

  // ---------- Parapets ----------
  const par = (x0, x1, z0, z1, h) => {
    caja(x0, x1, T, h, z0, z1, 'liso', CREMA);
    techo(x0, x1, z0, z1, h + 0.012, 'concreto', BORDE);
  };
  par(0.15, 3.4, 0.3, 0.5, 14.4);
  par(3.4, 6.3, 0.3, 0.5, 14.25);
  par(6.3, 10.2, 0.6, 0.8, 14.35);
  par(10.2, 12.1, 0.6, 0.8, 14.6);
  par(12.1, 16.3, 0.3, 0.5, 14.35);
  par(16.3, 19.8, 0.15, 0.35, 14.55);
  par(19.6, 19.8, 0.35, 12.6, 14.5);
  par(19.6, 19.8, 12.6, 26.6, 14.35);
  par(19.6, 19.8, 26.6, 37.7, 14.5);
  par(0.15, 19.8, 37.7, 37.9, 14.4);
  par(0.15, 0.35, 0.5, 9.5, 14.4);
  par(0.15, 6.5, 9.5, 9.7, 14.4);
  par(6.3, 6.5, 9.7, 15.65, 14.4);
  par(0.15, 6.5, 15.65, 15.85, 14.4);
  par(0.15, 0.35, 15.85, 22.2, 14.4);
  par(0.15, 6.5, 22.2, 22.4, 14.4);
  par(6.3, 6.5, 22.4, 28.7, 14.4);
  par(0.15, 6.5, 28.7, 28.9, 14.4);
  par(0.15, 0.35, 28.9, 37.7, 14.4);

  // rooftop stair head
  caja(9.6, 12.8, T, 15.2, 17, 21, 'liso', CREMA2);
  techo(9.5, 12.9, 16.9, 21.1, 15.22, 'concreto', CUB);
  pano('frente', 10.6, 11.5, T + 0.05, 15.0, 16.98, 'metal', 0x6b6a66);

  // ---------- Chimney shafts with dark vents ----------
  const sombrero = (x, z, y) => {
    caja(x - 0.1, x + 0.1, y, y + 0.3, z - 0.1, z + 0.1, 'metal', 0x3a3a3a);
    caja(x - 0.19, x + 0.19, y + 0.25, y + 0.62, z - 0.19, z + 0.19, 'metal', 0x252628);
  };
  for (const [a, b] of [[6.1, 7.05], [11.55, 12.9]]) {
    caja(a, b, 0, 15.1, 0.15, 1.3, 'liso', CREMA);
    caja(a - 0.05, b + 0.05, 15.1, 15.22, 0.12, 1.35, 'concreto', BORDE);
    sombrero((a + b) / 2, 0.75, 15.22);
  }
  for (const z of [5.6, 12.6, 19.6, 26.6, 33.4]) {
    caja(18.9, 20.03, 0, 15.1, z - 0.6, z + 0.6, 'liso', CREMA);
    caja(18.85, 20.06, 15.1, 15.22, z - 0.65, z + 0.65, 'concreto', BORDE);
    sombrero(19.45, z, 15.22);
  }

  // ---------- Low brick plinth ----------
  pano('frente', 0.15, 6.1, 0, 0.4, 0.275, 'ladrillo', LADR);
  pano('frente', 7.05, 11.55, 0, 0.4, 0.575, 'ladrillo', LADR);
  pano('frente', 12.9, 16.3, 0, 0.4, 0.275, 'ladrillo', LADR);
  pano('frente', 16.3, 19.8, 0, 0.4, 0.125, 'ladrillo', LADR);

  // ---------- Main facade ----------
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx || 2, ny: ny || 1 });
  for (let j = 0; j < N; j++) {
    const y = f(j);
    for (const [a, b] of [[1.35, 2.7], [4.4, 5.75]]) {
      ventana('frente', a, b, y + 0.85, y + 2.2, 0.3, op(2));
      caja(a - 0.05, b + 0.05, y + 0.77, y + 0.85, 0.22, 0.32, 'concreto', BORDE);
    }
    // French windows with railings
    for (const [a, b] of [[7.3, 8.75], [9.85, 11.35]]) {
      ventana('frente', a, b, y + 0.28, y + 2.2, 0.6, op(2));
      caja(a - 0.05, b + 0.05, y + 0.16, y + 0.27, 0.32, 0.62, 'concreto', BORDE);
      baranda('frente', a, b, y + 0.27, 0.4, { alto: 0.65, color: 0x242628, cada: 0.14 });
    }
    ventana('frente', 13.35, 14.75, y + 0.85, y + 2.2, 0.3, op(2));
    caja(13.3, 14.8, y + 0.77, y + 0.85, 0.22, 0.32, 'concreto', BORDE);
    ventana('frente', 15.5, 15.98, y + 0.85, y + 2.2, 0.3, op(1));
    ventana('frente', 16.75, 19.35, y + 0.8, y + 2.2, 0.15, op(3));
    caja(16.7, 19.4, y + 0.72, y + 0.8, 0.07, 0.17, 'concreto', BORDE);
  }

  // ---------- Crack repair patches ----------
  // jagged horizontal band made of irregular quads
  const banda = (x0, x1, y, z, s) => {
    const n = Math.max(2, Math.round((x1 - x0) / 0.35));
    const d = (x1 - x0) / n;
    const top = i => y + 0.09 + 0.07 * Math.sin(i * 2.3 + s);
    const bot = i => y - 0.07 + 0.06 * Math.sin(i * 1.7 + s * 2.1);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d;
      cuad([a, bot(i), z], [b, bot(i + 1), z], [b, top(i + 1), z], [a, top(i), z], 'concreto', i % 3 ? PARCHE : PARCHE2);
    }
  };
  // stepped vertical / diagonal repair
  const grieta = (x, y, dx, dy, z, w) => {
    for (let i = 0; i < 4; i++) {
      const o = i % 2 ? 0.06 : -0.04, q = i % 2 ? -0.04 : 0.06;
      const xa = x + dx * i / 4 + o, xb = x + dx * (i + 1) / 4 + q;
      const ya = y + dy * i / 4, yb = y + dy * (i + 1) / 4;
      cuad([xa, ya, z], [xa + w, ya, z], [xb + w, yb, z], [xb, yb, z], 'concreto', PARCHE);
    }
  };
  for (let j = 0; j < N; j++) {
    const y = f(j) + 2.5;
    banda(0.3 + 0.12 * j, 1.7 + 0.2 * (j % 3), y, 0.28, j);
    banda(2.7 - 0.1 * j, 4.1 + 0.25 * (j % 2), y - 0.03, 0.28, j + 2);
    banda(5.1, 6.05, y + 0.05, 0.28, j + 4);
    banda(8.5, 10.1 + 0.2 * (j % 3), y, 0.58, j + 1);
    banda(13.0, 14.3 + 0.2 * (j % 2), y, 0.28, j + 3);
    if (j % 2 === 0) banda(16.4, 18.1, y, 0.13, j + 5);
    else banda(17.6, 19.6, y, 0.13, j + 6);
  }
  grieta(3.1, f(4) + 1.0, 0.45, 1.45, 0.28, 0.14);
  grieta(3.3, f(3) + 0.7, 0.55, 0.8, 0.28, 0.16);
  grieta(2.95, f(2) + 1.4, 0.7, 1.0, 0.28, 0.13);
  grieta(3.7, f(1) + 0.5, -0.6, 0.9, 0.28, 0.13);
  grieta(0.6, f(1) + 1.0, 0.25, 1.4, 0.28, 0.12);
  grieta(0.5, f(3) + 0.4, 0.3, 1.2, 0.28, 0.12);
  grieta(9.1, f(4) + 1.2, 0.3, 1.2, 0.58, 0.14);
  grieta(9.2, f(2) + 0.8, 0.25, 1.5, 0.58, 0.12);
  grieta(14.95, f(4) + 0.6, 0.25, 1.7, 0.28, 0.17);
  grieta(15.05, f(3) + 0.5, -0.1, 1.6, 0.28, 0.17);
  grieta(16.42, f(4) + 0.3, 0.05, 1.9, 0.13, 0.15);
  // round-ish stain between the first two window columns
  cuad([3.3, f(1) + 1.45, 0.275], [3.55, f(1) + 1.25, 0.275], [3.85, f(1) + 1.45, 0.275], [3.58, f(1) + 1.68, 0.275], 'concreto', 0x7d6a55);
  // unpainted parapet close to the right corner
  pano('frente', 17.2, 19.8, 13.75, 14.5, 0.13, 'concreto', PARCHE2);
  pano('der', 0.15, 4.95, 13.3, 14.45, 19.82, 'concreto', PARCHE2);

  // ---------- Right side facade ----------
  const colsDer = [[1.2, 3.9], [6.9, 8.3], [9.8, 11.2], [14.0, 15.4], [16.8, 18.2],
                   [21.0, 22.4], [23.8, 25.2], [28.0, 29.4], [30.8, 32.2], [34.8, 36.9]];
  for (let j = 0; j < N; j++) {
    const y = f(j);
    colsDer.forEach(([a, b], i) => {
      if (j === 0 && i === 4) return;
      const frances = i === 2 || i === 5 || i === 8;
      ventana('der', a, b, y + (frances ? 0.28 : 0.85), y + 2.2, 19.8, op(b - a > 2 ? 3 : 2));
      if (frances) {
        caja(19.78, 20.04, y + 0.16, y + 0.27, a - 0.05, b + 0.05, 'concreto', BORDE);
        baranda('der', a, b, y + 0.27, 19.98, { alto: 0.65, color: 0x242628, cada: 0.2 });
      }
    });
  }
  // side entrance
  ventana('der', 16.5, 18.5, 0.05, 2.4, 19.8, { vidrio: 0x46525a, marco: 0x2b2b2b, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1 });
  caja(19.75, 20.05, 2.5, 2.65, 16.2, 18.8, 'concreto', BORDE);
  pano('der', 0.15, 5.0, 0, 0.4, 19.825, 'ladrillo', LADR);

  // ---------- Back facade ----------
  for (let j = 0; j < N; j++) {
    const y = f(j);
    for (const [a, b] of [[1.5, 3.3], [4.9, 6.3], [8.0, 9.4], [10.8, 12.2], [13.8, 15.2], [16.8, 18.6]])
      ventana('fondo', a, b, y + 0.85, y + 2.2, 37.9, op(2));
  }

  // ---------- Light courts on the left (outer left walls are blank) ----------
  for (let j = 0; j < N; j++) {
    const y = f(j);
    ventana('fondo', 2.2, 3.8, y + 0.85, y + 2.2, 9.7, op(2));
    ventana('frente', 2.2, 3.8, y + 0.85, y + 2.2, 15.65, op(2));
    ventana('fondo', 2.2, 3.8, y + 0.85, y + 2.2, 22.4, op(2));
    ventana('frente', 2.2, 3.8, y + 0.85, y + 2.2, 28.7, op(2));
    ventana('izq', 11.9, 13.4, y + 0.85, y + 2.2, 6.3, op(2));
    ventana('izq', 24.8, 26.3, y + 0.85, y + 2.2, 6.3, op(2));
  }
}
