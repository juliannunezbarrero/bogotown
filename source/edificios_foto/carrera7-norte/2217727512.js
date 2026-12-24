export const medidas = { ancho: 8.1, fondo: 23.0, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, D = 23.0, H = 5.3;
  const ROSA = 0xb4535a, ROSA_OSC = 0x9c454c, ROJO = 0x8c3a35;
  const GRIS = 0x54565d, GRIS_OSC = 0x3f4147, MURO = 0xa8a095;

  // ---------- Main volume and parapets ----------
  caja(0, W, 0, 4.65, 0, D, 'liso', ROJO);
  caja(0, W, 4.65, 5.2, 0, 0.25, 'liso', ROJO);
  caja(0, W, 4.65, 5.2, D - 0.2, D, 'concreto', MURO);
  caja(0, 0.2, 4.65, 5.2, 0.25, D - 0.2, 'concreto', MURO);
  caja(W - 0.2, W, 4.65, 5.2, 0.25, D - 0.2, 'concreto', MURO);

  // Copings
  caja(0, W, 5.2, H, -0.2, 0.3, 'metal', GRIS_OSC);
  caja(0, W, 5.2, 5.26, D - 0.25, D, 'concreto', 0x8f8a82);
  caja(0, 0.25, 5.2, 5.26, 0.3, D - 0.25, 'concreto', 0x8f8a82);
  caja(W - 0.25, W, 5.2, 5.26, 0.3, D - 0.25, 'concreto', 0x8f8a82);

  // ---------- Roof: flat slab with low metal sheeting behind the parapet ----------
  techo(0.2, W - 0.2, 0.25, D - 0.2, 4.67, 'concreto', 0x8b8780);
  inclinado(0.2, W - 0.2, 4.68, 1.2, 5.1, 11.5, 'metal', 0x9a9a96);
  inclinado(0.2, W - 0.2, 4.68, 21.8, 5.1, 11.5, 'metal', 0x92928e);
  caja(0.2, W - 0.2, 5.04, 5.14, 11.4, 11.6, 'metal', 0x7d7d7a);

  // ---------- Perforated screens ----------
  const azar = (n) => {
    const s = Math.sin(n * 12.9898 + 4.137) * 43758.5453;
    return s - Math.floor(s);
  };
  let semilla = 1;
  const zc = -0.05;

  function barra(a, b, w) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.sqrt(dx * dx + dy * dy);
    if (l < 0.02) return;
    const px = -dy / l * w / 2, py = dx / l * w / 2;
    cuad([a[0] + px, a[1] + py, zc], [b[0] + px, b[1] + py, zc],
         [b[0] - px, b[1] - py, zc], [a[0] - px, a[1] - py, zc], 'liso', GRIS);
  }

  function celosia(x0, x1, y0, y1) {
    const m = 0.045;
    // Frame, fixed to the wall
    caja(x0, x0 + m, y0, y1, -0.08, 0, 'metal', GRIS);
    caja(x1 - m, x1, y0, y1, -0.08, 0, 'metal', GRIS);
    caja(x0 + m, x1 - m, y0, y0 + m, -0.08, 0, 'metal', GRIS);
    caja(x0 + m, x1 - m, y1 - m, y1, -0.08, 0, 'metal', GRIS);
    const a0 = x0 + m, a1 = x1 - m, b0 = y0 + m, b1 = y1 - m;
    const nx = Math.max(3, Math.round((a1 - a0) / 0.22));
    const ny = Math.max(3, Math.round((b1 - b0) / 0.27));
    const sx = (a1 - a0) / nx, sy = (b1 - b0) / ny;
    const v = [];
    for (let j = 0; j <= ny; j++) {
      const fila = [];
      for (let i = 0; i <= nx; i++) {
        const jx = (i === 0 || i === nx) ? 0 : (azar(semilla++) - 0.5) * sx * 0.8;
        const jy = (j === 0 || j === ny) ? 0 : (azar(semilla++) - 0.5) * sy * 0.85;
        fila.push([a0 + i * sx + jx, b0 + j * sy + jy]);
      }
      v.push(fila);
    }
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        if (i < nx && j > 0 && j < ny) barra(v[j][i], v[j][i + 1], 0.05);
        if (j < ny && i > 0 && i < nx && (i + j) % 2 === 0) barra(v[j][i], v[j + 1][i], 0.055);
      }
    }
  }

  // Full-height bays: narrow / double / double screens
  const yBase = 0.12, yMedio = 2.55, yAlto = 5.2;
  const paneles = [[0, 0.75], [0.75, 1.5], [2.9, 3.9], [3.9, 4.9], [6.3, 7.2], [7.2, 8.1]];
  for (const [a, b] of paneles) {
    // Red-tinted glazing concealed behind the upper screen
    ventana('frente', a + 0.1, b - 0.1, 2.75, 4.5, 0,
      {vidrio: 0x7a302d, marco: ROJO, grosor: 0.04, saliente: 0.015});
    celosia(a, b, yBase, yMedio);
    celosia(a, b, yMedio, yAlto);
  }

  // ---------- Projecting pink panels, with low screens beneath ----------
  const rosas = [[1.5, 2.9], [4.9, 6.3]];
  for (const [a, b] of rosas) {
    caja(a, b, 1.2, 5.2, -0.16, 0, 'liso', ROSA);
    caja(a, b, 1.14, 1.2, -0.17, 0, 'liso', ROSA_OSC);
    caja(a, a + 0.03, 1.2, 5.2, -0.175, -0.16, 'liso', ROSA_OSC);
    caja(b - 0.03, b, 1.2, 5.2, -0.175, -0.16, 'liso', ROSA_OSC);
    const c = (a + b) / 2;
    celosia(a, c, yBase, 1.14);
    celosia(c, b, yBase, 1.14);
  }

  // Round white wall fitting on the second pink panel
  {
    const cx = 5.5, cy = 2.2, r = 0.13, z = -0.175, n = 12;
    caja(cx - 0.07, cx + 0.07, cy - 0.07, cy + 0.07, -0.175, -0.16, 'liso', 0xd8d3c4);
    for (let k = 0; k < n; k += 2) {
      const p = (q) => {
        const t = q / n * Math.PI * 2;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      };
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', 0xd8d3c4);
    }
  }

  // Base plinth
  caja(0, W, 0, yBase, -0.1, 0, 'concreto', 0x68655f);

  // ---------- Side party walls ----------
  pano('izq', 0.3, D, 0, 4.65, 0, 'concreto', MURO);
  pano('der', 0.3, D, 0, 4.65, W, 'concreto', MURO);

  // ---------- Back facade ----------
  pano('fondo', 0, W, 0, 4.65, D, 'concreto', MURO);
  ventana('fondo', 0.9, 2.5, 2.7, 3.8, D,
    {vidrio: 0x4a5a62, marco: GRIS_OSC, saliente: 0, nx: 2});
  ventana('fondo', 5.6, 7.2, 2.7, 3.8, D,
    {vidrio: 0x4a5a62, marco: GRIS_OSC, saliente: 0, nx: 2});
  pano('fondo', 3.5, 4.6, 0, 2.2, D, 'metal', GRIS);
}
