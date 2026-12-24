export const medidas = { ancho: 17.7, fondo: 53.6, alto: 18 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d6, GRIS = 0x747981, LAD = 0x774a3b, LAD2 = 0x9d5a45;
  const OSC = 0x34373e, NEGRO = 0x1b1d20, VID = 0x55626c, LOSA = 0xb3aca2, CUB = 0x85847f;
  const B = 1.6, H = 2.7, N = 5, W = 0.6;
  const op = (nx, ny) => ({ vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: nx || 1, ny: ny || 1 });

  // ---------- main volumes ----------
  caja(0, 4.2, 0, 15.9, W, 22, 'liso', BLANCO);
  caja(4.2, 10.2, 0, 15.2, W + 0.15, 22, 'liso', GRIS);
  caja(10.2, 12.1, 0, 15.4, W, 22, 'liso', BLANCO);
  caja(12.1, 13.1, 0, 15.4, 1.6, 22, 'liso', BLANCO);
  caja(13.1, 14.9, 0, 15.2, 3.2, 22, 'liso', 0xc4c2bd);
  caja(14.9, 16.0, 0, 17.8, 2.3, 8.5, 'liso', OSC);
  caja(16.0, 17.7, 0, 15.2, 3.2, 22, 'ladrillo', LAD2);
  caja(14.9, 16.0, 0, 15.2, 8.5, 22, 'ladrillo', LAD2);
  // narrower rear wing
  caja(4.5, 13.2, 0, 14.0, 22, 53, 'liso', BLANCO);

  // roof surfaces
  techo(0.2, 4.0, W + 0.2, 21.8, 15.92, 'concreto', CUB);
  techo(4.4, 14.7, 8.7, 21.8, 15.42, 'concreto', CUB);
  techo(4.7, 13.0, 22.2, 52.8, 14.02, 'concreto', CUB);

  // ---------- tall brick piers ----------
  const pilar = (x0, x1) => {
    caja(x0, x1, 0, 17.0, 0, 2.4, 'ladrillo', LAD);
    caja(x0 - 0.06, x1 + 0.06, 17.0, 17.2, 0, 2.46, 'ladrillo', 0x4d3730);
  };
  pilar(4.0, 5.2);
  pilar(9.2, 10.2);

  // ---------- main facade windows ----------
  for (let k = 0; k < N; k++) {
    const y = B + k * H;
    // left white section
    ventana('frente', 0.4, 1.75, y + 0.95, y + 2.25, W, op(3));
    ventana('frente', 2.5, 3.7, y + 0.85, y + 2.15, W, op(2));
    // central grey section: wide windows between the piers
    ventana('frente', 5.25, 6.35, y + 0.45, y + 2.3, W + 0.15, op(2));
    ventana('frente', 6.35, 8.75, y + 0.45, y + 2.3, W + 0.15, op(1));
    ventana('frente', 8.75, 9.15, y + 0.45, y + 2.3, W + 0.15, op(1));
    caja(5.2, 9.2, y - 0.12, y + 0.1, W, W + 0.2, 'liso', 0x8b9098);
    // right white section
    ventana('frente', 10.4, 11.35, y + 0.85, y + 2.15, W, op(2));
    ventana('frente', 12.3, 12.9, y + 0.7, y + 2.15, 1.6, op(2));
  }
  // top terrace opening in the left parapet
  ventana('frente', 2.0, 3.6, 15.0, 15.45, W, op(2));
  // semi-basement openings
  ventana('frente', 5.5, 8.9, 0.4, 1.3, W + 0.15, op(4));
  ventana('frente', 0.5, 1.7, 0.5, 1.2, W, op(2));

  // ---------- stacked brick balconies ----------
  const bx0 = 12.95, bx1 = 15.15, bz0 = 0.95;
  for (let k = 0; k < N; k++) {
    const y = B + k * H, s = y - 0.18, t = y + 1.05;
    caja(13.1, 14.9, s, y, bz0, 3.25, 'concreto', LOSA);
    caja(bx0, bx1, s, t, bz0, bz0 + 0.16, 'ladrillo', LAD2);
    caja(bx0, bx0 + 0.16, s, t, bz0 + 0.16, 1.62, 'ladrillo', LAD2);
    caja(bx1 - 0.16, bx1, s, t, bz0 + 0.16, 2.32, 'ladrillo', LAD2);
    caja(14.9, bx1 - 0.16, s, y, bz0 + 0.16, 2.32, 'concreto', LOSA);
    cuad([bx0, s - 0.01, bz0], [bx1, s - 0.01, bz0], [bx1, s - 0.01, 2.3], [bx0, s - 0.01, 2.3], 'concreto', LOSA);
    cuad([13.1, s - 0.01, 2.3], [14.9, s - 0.01, 2.3], [14.9, s - 0.01, 3.2], [13.1, s - 0.01, 3.2], 'concreto', LOSA);
    ventana('frente', 13.7, 14.75, y + 0.05, y + 2.2, 3.2, op(2));
    // small service ledge on the dark tower
    caja(15.15, 15.4, y + 0.1, y + 0.75, 2.0, 2.32, 'metal', OSC);
  }
  // entrance under the balconies
  pano('frente', 13.2, 14.8, 0, 1.38, 3.18, 'metal', NEGRO);

  // dark tower cap and roof box
  caja(15.1, 15.8, 17.8, 18.0, 3.4, 5.4, 'metal', 0x4a4e55);

  // ---------- faceted glass stair tower ----------
  const P = [[15.85, 2.4], [16.15, 1.55], [17.15, 1.35], [17.62, 2.1], [17.62, 3.25]];
  const top = 15.6, niveles = 12;
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], top, b[1]], [a[0], top, a[1]], 'vidrio', 0x7d8a90);
    // horizontal transoms, slightly outside of the glass
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / L * 0.035, oz = -dx / L * 0.035;
    for (let j = 0; j <= niveles; j++) {
      const y = j * (top - 0.08) / niveles;
      cuad([a[0] + ox, y, a[1] + oz], [b[0] + ox, y, b[1] + oz],
           [b[0] + ox, y + 0.08, b[1] + oz], [a[0] + ox, y + 0.08, a[1] + oz], 'metal', NEGRO);
    }
    // sloping glass crown
    cuad([a[0], top, a[1]], [b[0], top, b[1]], [16.9, 16.1, 3.2], [16.0, 16.1, 3.2], 'vidrio', 0x9aa8aa);
  }
  for (let i = 0; i < P.length; i++) {
    const p = P[i];
    caja(p[0] - 0.06, p[0] + 0.06, 0, top + 0.04, p[1] - 0.06, p[1] + 0.06, 'metal', NEGRO);
  }
  caja(16.0, 17.7, 15.2, 16.1, 3.2, 8.5, 'ladrillo', LAD2);

  // ---------- glazed roof structures ----------
  const invernadero = (x0, x1, y0, y1, z0, z1, n, m) => {
    caja(x0, x1, y0, y1, z0, z1, 'vidrio', 0x84939b);
    ventana('frente', x0, x1, y0, y1, z0, op(n, 2));
    ventana('izq', z0, z1, y0, y1, x0, op(m, 2));
    ventana('der', z0, z1, y0, y1, x1, op(m, 2));
    ventana('fondo', x0, x1, y0, y1, z1, op(n, 2));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.06) * i / n;
      caja(x, x + 0.06, y1 - 0.02, y1 + 0.05, z0, z1, 'metal', NEGRO);
    }
  };
  invernadero(5.4, 9.1, 15.2, 16.7, 1.2, 5.2, 4, 4);
  invernadero(10.4, 13.0, 15.4, 16.5, 2.5, 8.0, 3, 5);
  baranda('frente', 10.25, 12.05, 15.4, W + 0.1, { alto: 0.9, color: NEGRO, vidrio: 0x7b8a92 });
  // set-back penthouse and chimneys
  caja(1.2, 4.1, 15.9, 17.3, 7, 14, 'liso', BLANCO);
  ventana('frente', 1.6, 3.7, 16.05, 17.0, 7, op(3));
  caja(6.0, 7.0, 15.2, 16.6, 12, 13, 'ladrillo', LAD);
  caja(9.0, 12.0, 15.2, 16.9, 14, 18, 'liso', GRIS);

  // ---------- side facades ----------
  for (let k = 0; k < N; k++) {
    const y = B + k * H;
    for (let i = 0; i < 4; i++) {
      const z = 4 + i * 4.6;
      ventana('izq', z, z + 1.4, y + 0.9, y + 2.2, 0, op(2));
      if (i > 0) ventana('der', z, z + 1.8, y + 0.8, y + 2.2, 17.7, op(2));
    }
    // rear wing, both sides
    if (y + 2.2 < 14) {
      for (let i = 0; i < 7; i++) {
        const z = 24 + i * 4.1;
        ventana('izq', z, z + 2.0, y + 0.8, y + 2.2, 4.5, op(2));
        ventana('der', z, z + 2.0, y + 0.8, y + 2.2, 13.2, op(2));
      }
      // rear facade
      ventana('fondo', 5.2, 7.6, y + 0.6, y + 2.2, 53, op(3));
      ventana('fondo', 10.0, 12.4, y + 0.6, y + 2.2, 53, op(3));
    }
    // exposed back of the front block
    ventana('fondo', 1.2, 3.3, y + 0.8, y + 2.2, 22, op(2));
    ventana('fondo', 14.4, 16.6, y + 0.8, y + 2.2, 22, op(2));
  }
  // brick pier on the left flank and at the rear
  caja(8.3, 9.3, 0, 14.6, 52.6, 53.4, 'ladrillo', LAD);

  // rear roof parapet and equipment
  caja(4.5, 4.7, 14.0, 14.5, 22, 53, 'liso', BLANCO);
  caja(13.0, 13.2, 14.0, 14.5, 22, 53, 'liso', BLANCO);
  caja(4.7, 13.0, 14.0, 14.5, 52.8, 53, 'liso', BLANCO);
  caja(7.0, 10.5, 14.0, 16.2, 34, 38, 'liso', GRIS);
}
