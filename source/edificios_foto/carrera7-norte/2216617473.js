export const medidas = { ancho: 5, fondo: 19, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a40, LAD2 = 0x874a36, OSC = 0x5f3a2e, CON = 0x77736a;
  const VERDE = 0x9fb0a4, NEGRO = 0x1b1b1d, H = 3.6;

  // ---- Street wall (blind brick, painted with graffiti) ----
  caja(0, 5, 0, H - 0.12, 0, 0.25, 'ladrillo', LAD);
  caja(0, 5, H - 0.12, H, -0.03, 0.28, 'ladrillo', OSC);
  caja(0, 5, 0, 0.14, -0.03, 0.02, 'concreto', 0x5e5a52);
  // exposed concrete column and brick pier
  caja(1.95, 2.3, 0, H - 0.12, -0.03, 0.27, 'concreto', CON);
  caja(4.82, 5, 0, H - 0.12, -0.05, 0.27, 'ladrillo', LAD2);
  // damp stains near the coping
  pano('frente', 0.05, 1.93, 3.2, 3.46, -0.006, 'ladrillo', 0x74432f);
  pano('frente', 2.32, 4.8, 3.12, 3.46, -0.006, 'ladrillo', 0x7c4733);
  // weathered plaster on the left corner
  pano('frente', 0, 0.09, 0.14, 3.3, -0.008, 'concreto', 0xb79b8a);

  // ---- Party walls ----
  caja(0.12, 0.32, 0, H - 0.15, 0.25, 19, 'ladrillo', LAD);
  caja(4.8, 5, 0, H - 0.15, 0.25, 19, 'ladrillo', LAD);
  for (let i = 0; i < 7; i++) {
    const z = 0.25 + i * 3.05;
    caja(0, 0.14, 0, H - 0.2, z, z + 0.35, 'ladrillo', LAD2);
  }
  caja(0.1, 0.34, H - 0.15, H - 0.07, 0.25, 19, 'concreto', 0x6d625a);
  caja(4.78, 5, H - 0.15, H - 0.07, 0.25, 19, 'concreto', 0x6d625a);

  // ---- Front yard and low single-storey volume behind the wall ----
  caja(0.3, 4.82, 0, 0.06, 0.2, 3.1, 'concreto', 0x86827a);
  caja(0.3, 4.82, 0, 3.3, 3, 19, 'ladrillo', LAD2);
  inclinado(0.3, 4.82, 3.36, 2.8, 3.84, 19, 'metal', 0x85827c);
  cuad([0.32, 3.28, 3], [0.32, 3.28, 19], [0.32, 3.84, 19], [0.32, 3.37, 3], 'ladrillo', LAD2);
  cuad([4.8, 3.28, 3], [4.8, 3.28, 19], [4.8, 3.84, 19], [4.8, 3.37, 3], 'ladrillo', LAD2);
  pano('frente', 0.3, 4.82, 3.28, 3.37, 3, 'ladrillo', LAD2);
  pano('fondo', 0.3, 4.82, 3.28, 3.84, 19, 'ladrillo', LAD2);
  // yard-facing glazing and door (inferred, hidden from the street by the wall)
  ventana('frente', 0.5, 2.15, 0.9, 2.7, 3, {vidrio: 0x53636b, marco: 0x3a3a3a, nx: 3, ny: 2});
  ventana('frente', 3.3, 4.65, 0.9, 2.7, 3, {vidrio: 0x53636b, marco: 0x3a3a3a, nx: 2, ny: 2});
  caja(2.3, 3.15, 0.05, 2.3, 2.94, 3.02, 'metal', 0x4b4f50);
  // back
  ventana('fondo', 0.8, 2.1, 1.1, 2.4, 19, {vidrio: 0x53636b, marco: 0x3a3a3a, nx: 2});
  // steel stub rising from the column
  caja(2.1, 2.13, H - 0.05, 3.85, 0.1, 0.13, 'metal', 0x35302c);

  // ---- Graffiti helpers: shapes as rows [y, left, right], and strokes ----
  function mancha(filas, borde) {
    const n = filas.length;
    for (let i = 0; i < n - 1; i++) {
      const a = filas[i], b = filas[i + 1];
      const ya = i === 0 ? a[0] - borde : a[0];
      const yb = i === n - 2 ? b[0] + borde : b[0];
      cuad([a[1] - borde, ya, -0.012], [a[2] + borde, ya, -0.012],
           [b[2] + borde, yb, -0.012], [b[1] - borde, yb, -0.012], 'liso', NEGRO);
      cuad([a[1], a[0], -0.02], [a[2], a[0], -0.02],
           [b[2], b[0], -0.02], [b[1], b[0], -0.02], 'ladrillo', VERDE);
    }
  }
  function trazo(puntos, g, color) {
    for (let i = 0; i < puntos.length - 1; i++) {
      const a = puntos[i], b = puntos[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, -0.028], [b[0] + nx, b[1] + ny, -0.028],
           [b[0] - nx, b[1] - ny, -0.028], [a[0] - nx, a[1] - ny, -0.028], 'liso', color);
    }
  }

  // Left piece: leaf-shaped "S"
  mancha([[0.72, 1.15, 1.6], [0.9, 0.8, 1.76], [1.2, 0.54, 1.86], [1.55, 0.36, 1.88],
          [1.85, 0.2, 1.62], [2.1, 0.5, 1.4], [2.4, 0.68, 1.28], [2.7, 0.9, 1.12]], 0.05);
  trazo([[0.12, 1.9], [0.65, 1.72], [1.2, 1.4], [1.4, 1.5], [1.25, 1.66], [0.95, 1.85],
         [0.92, 2.1], [1.08, 2.3]], 0.12, NEGRO);
  trazo([[1.12, 1.8], [1.5, 1.68], [1.86, 1.57]], 0.07, NEGRO);
  trazo([[0.92, 2.5], [0.98, 2.56]], 0.05, NEGRO);
  trazo([[1.05, 2.56], [1.1, 2.5]], 0.05, NEGRO);
  for (let i = 0; i < 7; i++) {
    const x = 0.45 + i * 0.19;
    trazo([[x, 2.72 + (i % 2) * 0.08], [x + (i - 3) * 0.03, 2.94 + (i % 2) * 0.06]], 0.035, 0x3a2723);
  }
  trazo([[0.35, 0.95], [0.6, 0.72], [0.85, 0.62]], 0.05, 0x4c6480);
  trazo([[1.3, 0.55], [1.6, 0.5], [1.85, 0.66]], 0.05, 0x4c6480);

  // Letter B
  mancha([[0.45, 2.42, 2.95], [0.95, 2.4, 3.05], [1.35, 2.42, 3.12], [1.65, 2.5, 2.96],
          [1.95, 2.42, 3.08], [2.3, 2.46, 2.98], [2.72, 2.52, 2.62]], 0.045);
  trazo([[2.62, 1.1], [2.64, 2.1], [2.88, 2.0], [2.7, 1.66], [2.95, 1.42], [2.62, 1.1]], 0.09, NEGRO);
  // Letter M / T
  mancha([[0.35, 3.2, 3.95], [0.8, 3.26, 3.84], [1.3, 3.3, 3.8], [1.8, 3.24, 3.88],
          [2.2, 3.14, 4.02], [2.5, 3.1, 4.06], [2.74, 3.08, 4.08]], 0.045);
  trazo([[3.1, 2.7], [3.4, 2.54], [3.6, 2.5], [3.82, 2.54], [4.06, 2.72]], 0.07, NEGRO);
  trazo([[3.58, 2.48], [3.58, 2.2]], 0.05, NEGRO);
  trazo([[3.3, 1.95], [3.48, 1.62], [3.6, 1.95], [3.74, 1.6], [3.86, 1.95]], 0.07, NEGRO);
  trazo([[3.42, 0.35], [3.56, 0.95], [3.72, 0.35]], 0.08, NEGRO);
  // Letter E
  mancha([[0.5, 4.3, 4.5], [0.8, 4.14, 4.66], [1.2, 4.12, 4.75], [1.7, 4.14, 4.76],
          [2.1, 4.14, 4.74], [2.45, 4.16, 4.6], [2.7, 4.18, 4.32]], 0.045);
  trazo([[4.7, 1.2], [4.42, 1.1], [4.27, 1.4], [4.32, 1.8], [4.56, 1.92], [4.64, 1.66], [4.3, 1.56]], 0.09, NEGRO);
  // Paint splashes on the concrete column
  cuad([2.0, 0.5, -0.036], [2.2, 0.4, -0.036], [2.26, 1.7, -0.036], [2.08, 1.9, -0.036], 'liso', 0x98a398);
  cuad([2.05, 2.2, -0.036], [2.18, 2.1, -0.036], [2.2, 2.9, -0.036], [2.08, 3.0, -0.036], 'liso', 0x59564f);
}
