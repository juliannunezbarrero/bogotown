export const medidas = { ancho: 41.2, fondo: 18.9, alto: 19 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27c5f, LAD2 = 0xa87052, CLARO = 0xc4a78f, NEGRO = 0x27282a, GRIS = 0x8a8782;
  const VID = [0x4a5156, 0x5c6468, 0x3a4045, 0x8f9492, 0x50575b, 0x30363a, 0xa3a49d];
  const H = 3, S = 1.0, T = 2.65, R = 0.35, TOPE = 15;

  // box whose x limits may come in any order
  const bx = (xa, xb, y0, y1, z0, z1, m, c) =>
    caja(Math.min(xa, xb), Math.max(xa, xb), y0, y1, z0, z1, m, c);

  // Front body: ext = outer corner (glass wraps it), pil = pier edge, gap = side facing the gap
  function cuerpo(ext, pil, gap, d, div, sem) {
    const cara = d > 0 ? 'izq' : 'der';
    const e = ext + d * R;
    bx(e, pil, 0, TOPE, R, 2, 'ladrillo', LAD2);
    bx(ext, gap, 0, TOPE, 2, 8, 'ladrillo', LAD);
    bx(pil, gap, 0, 16.6, 0, 2, 'ladrillo', LAD);
    bx(ext, pil, 0, S, 0, 2, 'ladrillo', LAD);
    for (let i = 0; i < 5; i++) {
      const y0 = i * H + S, y1 = i * H + T;
      bx(ext, pil, y1, i === 4 ? TOPE : y0 + H, 0, 2, 'ladrillo', LAD);
      // dark sill and light brick lintel course
      bx(ext - d * 0.04, pil, y0 - 0.07, y0 + 0.03, -0.05, 2.0, 'metal', NEGRO);
      bx(ext - d * 0.02, pil, y1 - 0.02, y1 + 0.09, -0.03, 2.0, 'liso', CLARO);
      // front glazing in two runs, split by a dark divider
      const lo = Math.min(e, pil), hi = Math.max(e, pil);
      const tramos = [[lo, div - 0.45], [div + 0.45, hi]];
      for (let t = 0; t < 2; t++) {
        const a = tramos[t][0], b = tramos[t][1];
        const n = Math.max(2, Math.round((b - a) / 2.7));
        for (let k = 0; k < n; k++) {
          const w = (b - a) / n;
          ventana('frente', a + k * w, a + (k + 1) * w, y0 + 0.03, y1 - 0.02, R, {
            vidrio: VID[(i * 3 + k * 2 + t * 5 + sem) % 7], marco: NEGRO,
            grosor: 0.04, saliente: 0.04,
            nx: i === 0 ? 4 : 1, ny: i === 0 ? 3 : 1
          });
        }
      }
      caja(div - 0.45, div + 0.45, y0, y1, 0.14, R + 0.05, 'metal', 0x36393c);
      caja(div - 0.02, div + 0.08, y0, y1, 0.08, 0.2, 'metal', 0xc8c9c6);
      // glass return around the outer corner
      ventana(cara, R, 1.98, y0 + 0.03, y1 - 0.02, e, {
        vidrio: VID[(i + sem) % 7], marco: NEGRO, grosor: 0.05, saliente: 0.04
      });
    }
    // security bars on the ground floor
    baranda('frente', Math.min(e, pil), Math.max(e, pil), S + 0.02, 0.12,
      { alto: 1.6, color: 0x2b2a28, cada: 0.35 });
  }
  cuerpo(1.0, 16.2, 17.7, 1, 9.9, 1);
  cuerpo(40.2, 20.5, 19.9, -1, 31.3, 3);

  // Rear bodies and recessed connector
  caja(0, 13, 0, TOPE, 8, 18.9, 'ladrillo', LAD);
  caja(13, 17.7, 0, TOPE, 8, 14, 'ladrillo', LAD);
  caja(28, 41.2, 0, TOPE, 8, 18.9, 'ladrillo', LAD);
  caja(19.9, 28, 0, TOPE, 8, 14, 'ladrillo', LAD);
  caja(17.7, 19.9, 0, 15.9, 8, 14, 'ladrillo', LAD2);

  // Terraces / flat roofs
  techo(1.02, 17.68, 0.02, 8, TOPE + 0.02, 'concreto', GRIS);
  techo(19.92, 40.18, 0.02, 8, TOPE + 0.02, 'concreto', GRIS);
  techo(0.02, 13, 8, 18.88, TOPE + 0.02, 'concreto', GRIS);
  techo(13, 17.68, 8, 13.98, TOPE + 0.02, 'concreto', GRIS);
  techo(28, 41.18, 8, 18.88, TOPE + 0.02, 'concreto', GRIS);
  techo(19.92, 28, 8, 13.98, TOPE + 0.02, 'concreto', GRIS);
  techo(17.72, 19.88, 8.02, 13.98, 15.92, 'concreto', GRIS);

  // Parapets with dark coping
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, TOPE, 15.9, z0, z1, 'ladrillo', LAD);
    caja(x0 - (x0 > 0.1 ? 0.03 : 0), x1 + (x1 < 41.1 ? 0.03 : 0), 15.9, 15.96,
      z0 - 0.03, z1 + (z1 < 18.8 ? 0.03 : 0), 'metal', NEGRO);
  };
  par(1.0, 4.8, 0, 0.25);
  par(11, 16.2, 0, 0.25);
  par(20.5, 25.5, 0, 0.25);
  par(34, 40.2, 0, 0.25);
  par(1.0, 1.25, 0.25, 8);
  par(39.95, 40.2, 0.25, 8);
  par(17.45, 17.7, 2, 8);
  par(19.9, 20.15, 2, 8);
  par(0, 1.25, 8, 8.25);
  par(39.95, 41.2, 8, 8.25);
  par(0, 0.25, 8.25, 18.65);
  par(40.95, 41.2, 8.25, 18.65);
  par(0, 13, 18.65, 18.9);
  par(28, 41.2, 18.65, 18.9);
  par(12.75, 13, 14, 18.65);
  par(28, 28.25, 14, 18.65);
  par(13, 17.7, 13.75, 14);
  par(19.9, 28, 13.75, 14);

  // Top storey: set-back body plus the tall brick wall flush with the facade
  const atico = (p0, p1, c0, c1) => {
    caja(p0, p1, TOPE, 17.9, 2.5, 13, 'ladrillo', LAD2);
    techo(p0, p1, 2.5, 13, 17.92, 'concreto', GRIS);
    caja(p0 - 0.03, p1 + 0.03, 17.82, 17.9, 2.44, 2.56, 'metal', NEGRO);
    caja(c0, c1, TOPE, 18.2, 0, 2.7, 'ladrillo', LAD);
    caja(c0 - 0.04, c1 + 0.04, 18.2, 18.28, -0.04, 2.74, 'metal', NEGRO);
  };
  atico(1.3, 17.4, 4.8, 11);
  atico(20.2, 39.9, 25.5, 34);

  // Left-hand terraces of each block
  ventana('frente', 1.6, 4.6, 15.2, 17.4, 2.5, { vidrio: VID[2], marco: NEGRO, nx: 3 });
  ventana('frente', 20.8, 25.2, 15.2, 17.4, 2.5, { vidrio: VID[2], marco: NEGRO, nx: 4 });
  ventana('izq', 0.5, 2.2, 15.9, 17.6, 25.5, { vidrio: VID[5], marco: NEGRO });
  ventana('izq', 0.5, 2.2, 15.9, 17.6, 4.8, { vidrio: VID[5], marco: NEGRO });

  // Left block: covered loggia at the right
  caja(11, 16.2, 17.5, 17.95, 0, 2.5, 'ladrillo', LAD);
  caja(16.2, 17.7, 16.6, 17.95, 0, 2.5, 'ladrillo', LAD);
  caja(11, 17.74, 17.95, 18.02, -0.04, 2.5, 'metal', NEGRO);
  caja(11, 16.2, TOPE, 17.5, 1.1, 2.5, 'ladrillo', LAD2);
  ventana('frente', 11.1, 16.1, 15.2, 17.45, 1.1, { vidrio: VID[2], marco: NEGRO, nx: 4 });

  // Right block: glazed corner conservatory with sloping glass roof
  caja(34, 40.1, TOPE, 17.3, 0.1, 2.5, 'liso', 0x55595b);
  ventana('frente', 34, 40.1, 15.96, 17.3, 0.1, { vidrio: 0x7d8687, marco: NEGRO, nx: 6, saliente: 0.08 });
  ventana('der', 0.1, 2.5, 15.96, 17.3, 40.1, { vidrio: 0x7d8687, marco: NEGRO, nx: 2 });
  inclinado(34, 40.1, 17.3, 0.1, 17.9, 2.5, 'vidrio', 0x9aa3a4);
  cuad([40.1, 17.3, 0.1], [40.1, 17.3, 2.5], [40.1, 17.9, 2.5], [40.1, 17.3, 0.1], 'vidrio', 0x7d8687);
  for (let k = 0; k <= 6; k++) {
    const x = 34 + k * (6.1 - 0.07) / 6;
    cuad([x, 17.33, 0.1], [x + 0.07, 17.33, 0.1], [x + 0.07, 17.93, 2.5], [x, 17.93, 2.5], 'metal', 0xb9bbb8);
  }

  // Roof machine rooms
  caja(7, 10.5, 17.9, 18.95, 7.5, 11, 'ladrillo', LAD2);
  techo(7, 10.5, 7.5, 11, 18.97, 'concreto', GRIS);
  caja(29, 32.5, 17.9, 18.95, 7.5, 11, 'ladrillo', LAD2);
  techo(29, 32.5, 7.5, 11, 18.97, 'concreto', GRIS);

  // Gap between blocks: fence, door, small windows
  baranda('frente', 17.7, 19.9, 0, 0.6, { alto: 2.3, color: 0x1c1c1e, cada: 0.18 });
  ventana('frente', 18.1, 19.5, 0.05, 2.4, 8, { vidrio: VID[2], marco: NEGRO, nx: 2 });
  const op = { vidrio: VID[5], marco: NEGRO, grosor: 0.05, saliente: 0.04 };
  for (let i = 0; i < 5; i++) {
    const y = i * H;
    if (i > 0) ventana('frente', 18.4, 19.2, y + 1.2, y + 2.2, 8, op);
    // slit windows on the side walls
    ventana('der', 5.8, 6.3, y + 1.1, y + 2.4, 17.7, op);
    ventana('izq', 5.8, 6.3, y + 1.1, y + 2.4, 19.9, op);
    ventana('der', 6.3, 6.8, y + 1.1, y + 2.4, 40.2, op);
    ventana('izq', 6.3, 6.8, y + 1.1, y + 2.4, 1.0, op);
    const zs = [[9.2, 10.1, 1.6], [12.2, 12.7, 1.1], [15.6, 16.1, 1.1]];
    for (let k = 0; k < 3; k++) {
      ventana('der', zs[k][0], zs[k][1], y + zs[k][2], y + 2.4, 41.2 - 0.0, { vidrio: VID[5], marco: NEGRO, grosor: 0.05, saliente: 0 });
      ventana('izq', zs[k][0], zs[k][1], y + zs[k][2], y + 2.4, 0, { vidrio: VID[5], marco: NEGRO, grosor: 0.05, saliente: 0 });
    }
    // rear facade
    const f = [[1, 5.8], [7.2, 12], [29.2, 34], [35.4, 40.2]];
    for (let k = 0; k < 4; k++) {
      ventana('fondo', f[k][0], f[k][1], y + S, y + T, 18.9, { vidrio: VID[(i + k * 2) % 7], marco: NEGRO, saliente: 0, nx: 3 });
    }
    ventana('fondo', 14, 17, y + S, y + T, 14, { vidrio: VID[(i + 1) % 7], marco: NEGRO, nx: 2 });
    ventana('fondo', 18.3, 19.3, y + 1.2, y + 2.4, 14, op);
    ventana('fondo', 21, 26.8, y + S, y + T, 14, { vidrio: VID[(i + 4) % 7], marco: NEGRO, nx: 3 });
  }
  // rear windows of the top storey
  ventana('fondo', 3, 8, 16, 17.5, 13, { vidrio: VID[1], marco: NEGRO, nx: 3 });
  ventana('fondo', 10, 15.5, 16, 17.5, 13, { vidrio: VID[4], marco: NEGRO, nx: 3 });
  ventana('fondo', 22, 28, 16, 17.5, 13, { vidrio: VID[1], marco: NEGRO, nx: 3 });
  ventana('fondo', 31, 38, 16, 17.5, 13, { vidrio: VID[4], marco: NEGRO, nx: 4 });
}
