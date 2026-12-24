export const medidas = { ancho: 11.2, fondo: 15.9, alto: 13.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x966450, TEJA = 0x4b4541, BORDE = 0x3a302a, PIEDRA = 0x8f8371;
  const VID = 0x3d4a50, MAR = 0x3b2d24, DINTEL = 0xa8998a;

  // Pitched roof (45 degrees) with thickness, ridge parallel to z
  function tejado(xa, xc, xb, yc, z0, z1){
    const g = 0.2;
    for (const xe of [xa, xb]) {
      const ye = yc - Math.abs(xe - xc);
      cuad([xe, ye, z0], [xc, yc, z0], [xc, yc, z1], [xe, ye, z1], 'liso', TEJA);
      cuad([xe, ye - g, z0], [xc, yc - g, z0], [xc, yc - g, z1], [xe, ye - g, z1], 'liso', BORDE);
      cuad([xe, ye - g, z0], [xe, ye, z0], [xe, ye, z1], [xe, ye - g, z1], 'liso', BORDE);
      for (const z of [z0, z1])
        cuad([xe, ye - g, z], [xc, yc - g, z], [xc, yc, z], [xe, ye, z], 'liso', BORDE);
      // tile courses
      const L = Math.abs(xe - xc), n = Math.floor(L / 0.7), s = xe < xc ? -1 : 1;
      for (let i = 1; i <= n; i++) {
        const d = i * L / (n + 1);
        const x1 = xc + s * d, x2 = xc + s * (d + 0.06);
        cuad([x1, yc - d + 0.012, z0], [x2, yc - d - 0.048, z0],
             [x2, yc - d - 0.048, z1], [x1, yc - d + 0.012, z1], 'liso', BORDE);
      }
    }
  }
  function hastial(xa, xc, xb, yb, ya, z){
    cuad([xa, yb, z], [xc, yb, z], [xb, yb, z], [xc, ya, z], 'ladrillo', LAD);
  }
  function vent(cara, a0, a1, y0, y1, p, nx, ny){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, nx: nx || 2, ny: ny || 1});
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * 0.09), q1 = Math.max(p, p + s * 0.09);
    if (cara === 'frente' || cara === 'fondo')
      caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, q0, q1, 'concreto', DINTEL);
    else
      caja(q0, q1, y0 - 0.12, y0, a0 - 0.08, a1 + 0.08, 'concreto', DINTEL);
  }

  // Main volumes
  caja(0.2, 11.0, 0, 7.45, 2.4, 7.8, 'ladrillo', LAD);
  caja(0.2, 8.8, 0, 7.45, 7.8, 11.2, 'ladrillo', LAD);
  caja(4.6, 8.8, 0, 4.9, 0.2, 2.4, 'ladrillo', LAD);
  caja(4.6, 8.8, 0, 4.9, 11.2, 15.65, 'ladrillo', LAD);

  // Stone base
  caja(0.13, 11.07, 0, 0.45, 2.34, 7.86, 'concreto', PIEDRA);
  caja(0.13, 8.87, 0, 0.45, 7.8, 11.26, 'concreto', PIEDRA);
  caja(4.53, 8.87, 0, 0.45, 0.13, 2.4, 'concreto', PIEDRA);
  caja(4.53, 8.87, 0, 0.45, 11.2, 15.72, 'concreto', PIEDRA);

  // Main gable and its roof
  hastial(0.2, 5.6, 11.0, 7.45, 12.85, 2.4);
  hastial(0.2, 5.6, 11.0, 7.45, 12.85, 7.8);
  cuad([0.2, 7.45, 11.2], [8.8, 7.45, 11.2], [8.8, 9.65, 11.2], [5.6, 12.85, 11.2], 'ladrillo', LAD);
  cuad([8.8, 7.45, 7.8], [8.8, 7.45, 11.2], [8.8, 9.65, 11.2], [8.8, 9.65, 7.8], 'ladrillo', LAD);
  tejado(0.02, 5.6, 11.18, 13.03, 2.1, 7.88);
  tejado(0.02, 5.6, 8.9, 13.03, 7.88, 11.3);
  caja(5.5, 5.7, 12.88, 13.05, 2.1, 11.3, 'liso', BORDE);

  // Lower front and rear wings
  hastial(4.6, 6.7, 8.8, 4.9, 7.0, 0.2);
  hastial(4.6, 6.7, 8.8, 4.9, 7.0, 15.65);
  tejado(4.5, 6.7, 8.9, 7.2, 0.02, 2.4);
  tejado(4.5, 6.7, 8.9, 7.2, 11.2, 15.78);

  // Front wing
  vent('frente', 5.2, 8.2, 0.75, 2.25, 0.2, 4, 1);
  vent('frente', 5.4, 8.0, 3.2, 4.6, 0.2, 3, 1);
  vent('frente', 6.3, 7.1, 5.2, 6.0, 0.2, 2, 1);
  vent('izq', 0.8, 1.9, 3.2, 4.5, 4.6, 2, 1);
  vent('der', 0.8, 1.9, 0.9, 2.2, 8.8, 2, 1);
  vent('der', 0.8, 1.9, 3.2, 4.5, 8.8, 2, 1);

  // Set-back main facade: entrance and windows
  caja(3.15, 4.4, 0, 0.12, 1.9, 2.4, 'concreto', PIEDRA);
  caja(3.2, 4.35, 0.12, 2.4, 2.3, 2.4, 'liso', MAR);
  pano('frente', 3.32, 4.05, 0.17, 2.28, 2.29, 'liso', 0x684a34);
  ventana('frente', 4.1, 4.3, 0.3, 2.25, 2.3, {vidrio: VID, marco: MAR, grosor: 0.03, saliente: 0.03});
  caja(3.0, 4.6, 2.5, 2.64, 1.75, 2.4, 'liso', BORDE);
  vent('frente', 0.8, 2.6, 0.85, 2.25, 2.4, 2, 1);
  vent('frente', 0.8, 3.8, 3.2, 4.6, 2.4, 4, 1);
  vent('frente', 1.0, 3.6, 5.7, 7.0, 2.4, 3, 1);
  vent('frente', 9.4, 10.6, 0.85, 2.25, 2.4, 2, 1);
  vent('frente', 9.4, 10.6, 3.2, 4.6, 2.4, 2, 1);
  vent('frente', 9.2, 10.4, 5.7, 7.0, 2.4, 2, 1);
  vent('frente', 4.5, 6.7, 8.2, 9.9, 2.4, 3, 2);
  caja(0.2, 4.6, 2.72, 2.86, 2.34, 2.4, 'concreto', DINTEL);
  caja(8.8, 11.0, 2.72, 2.86, 2.34, 2.4, 'concreto', DINTEL);

  // Side facades
  const pisos = [[0.85, 2.25], [3.2, 4.6], [5.6, 6.9]];
  for (const [y0, y1] of pisos) {
    vent('izq', 3.3, 4.9, y0, y1, 0.2, 2, 1);
    vent('izq', 6.0, 7.6, y0, y1, 0.2, 2, 1);
    vent('izq', 8.8, 10.4, y0, y1, 0.2, 2, 1);
    vent('der', 4.2, 6.0, y0, y1, 11.0, 2, 1);
    vent('der', 8.7, 10.3, y0, y1, 8.8, 2, 1);
    vent('fondo', 1.2, 3.4, y0, y1, 11.2, 3, 1);
    vent('fondo', 9.4, 10.5, y0, y1, 7.8, 2, 1);
  }
  vent('fondo', 4.8, 6.4, 8.3, 9.8, 11.2, 2, 2);

  // Rear wing
  for (const [y0, y1] of [[0.85, 2.25], [3.2, 4.5]]) {
    vent('izq', 12.4, 14.4, y0, y1, 4.6, 2, 1);
    vent('der', 12.4, 14.4, y0, y1, 8.8, 2, 1);
    vent('fondo', 5.4, 8.0, y0, y1, 15.65, 3, 1);
  }
}
