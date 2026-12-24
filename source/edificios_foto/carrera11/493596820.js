export const medidas = { ancho: 11.6, fondo: 55.6, alto: 21 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb9785a, LADC = 0xc4917a, CON = 0xb4b1a8, CLARO = 0xcfc8bd;
  const VID = 0x39454c, MAR = 0x2c2b2a, PERS = 0xb5aa98, OSC = 0x4a3a33;
  const X0 = 0.2, X1 = 11.4, Z1 = 55.4, H = 18.7, REC = 1.2;
  const pisos = [4.2, 7.1, 10.0, 12.9, 15.8];
  const bx0 = 1.3, bx1 = 4.5;

  // ---------- massing ----------
  caja(X0, X1, 0, H, REC, Z1, 'ladrillo', LAD);
  caja(X0, bx0, 0, H, 0, REC, 'ladrillo', LAD);
  caja(bx1, X1, 0, H, 0, REC, 'ladrillo', LAD);
  caja(bx0, bx1, 0, pisos[0] - 0.3, 0, REC, 'ladrillo', LAD);
  caja(bx0, bx1, 18.3, H, 0, REC, 'ladrillo', LAD);

  // ---------- front: recessed balconies with concrete parapets ----------
  for (let i = 0; i < pisos.length; i++) {
    const f = pisos[i];
    const top = i < 4 ? pisos[i + 1] - 0.3 : 18.3;
    caja(bx0, bx1, f - 0.3, f, 0, REC, 'concreto', CON);
    caja(bx0, bx1 + 0.2, f - 0.3, f - 0.08, -0.95, 0, 'concreto', CON);
    caja(bx0, bx1 + 0.2, f - 0.08, f + 0.85, -0.95, -0.8, 'concreto', CON);
    caja(bx0, bx0 + 0.15, f - 0.08, f + 0.85, -0.8, 0, 'concreto', CON);
    caja(bx1 + 0.05, bx1 + 0.2, f - 0.08, f + 0.85, -0.8, 0, 'concreto', CON);
    ventana('frente', bx0 + 0.05, bx1 - 0.05, f + 0.03, top - 0.05, REC, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  }

  // ---------- front: punched windows ----------
  const persiana = (y0, y1, frac) => {
    const a0 = 7.6, a1 = 9.0;
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: 0x6b5a4c, nx: 2});
    caja(a0 + 0.07, a1 - 0.07, y1 - (y1 - y0) * frac, y1 - 0.07, -0.05, 0, 'liso', PERS);
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, -0.1, 0, 'concreto', CON);
  };
  persiana(5.3, 6.6, 0.8);
  persiana(8.2, 9.5, 0.65);
  persiana(16.6, 17.9, 0.4);
  const chicas = [[6.0, 3.1], [7.2, 3.1], [6.2, 11.6], [7.4, 11.6], [6.2, 14.4], [7.4, 14.4]];
  for (const [a, y] of chicas) {
    ventana('frente', a, a + 0.5, y, y + 0.55, 0, {vidrio: 0x23282b, marco: 0x57443a, grosor: 0.05});
  }

  // ---------- front: ground floor ----------
  ventana('frente', 1.7, 2.8, 0.05, 2.35, 0, {vidrio: VID, marco: MAR, ny: 2});
  ventana('frente', 2.95, 4.2, 1.0, 2.35, 0, {vidrio: VID, marco: MAR, nx: 2});
  for (let i = 0; i < 3; i++) {
    const a = 5.4 + i * 2.0;
    caja(a, a + 1.85, 0, 0.75, -0.5, 0, 'concreto', OSC);
    pano('frente', a + 0.72, a + 1.12, 0.18, 0.58, -0.515, 'liso', 0xc9ced0);
  }

  // ---------- left side: long facade ----------
  const N = 10, zA = 1.6, paso = (Z1 - 0.4 - zA) / N;
  // pale upper floor and slab bands
  caja(0.12, X0, 15.55, 15.75, 0.02, Z1, 'concreto', CLARO);
  caja(0.12, X0, 18.3, 18.7, 0.02, Z1, 'concreto', CLARO);
  caja(0.13, X0, 3.95, 4.1, REC, Z1, 'concreto', CON);
  caja(0.13, X0, 6.85, 7.0, REC, Z1, 'concreto', CON);
  pano('izq', 0.05, Z1 - 0.02, 10.0, 15.55, X0 - 0.015, 'ladrillo', LADC);
  for (let i = 0; i < N; i++) {
    const a = zA + i * paso, b = a + paso;
    // glazed top storey
    ventana('izq', a + 0.3, b - 0.3, 16.0, 18.2, X0, {vidrio: 0x55646c, marco: 0xd2cec5, nx: 4});
    // two storeys of square windows
    for (let k = 0; k < 2; k++) {
      const y = 11.0 + k * 2.9;
      for (let j = 0; j < 2; j++) {
        const c = a + paso * (0.27 + 0.46 * j);
        ventana('izq', c - 0.65, c + 0.65, y, y + 1.4, X0 - 0.015, {vidrio: VID, marco: 0x4b3c34, nx: 2});
      }
    }
    // two storeys of ribbon windows
    for (let k = 0; k < 2; k++) {
      const y = 5.0 + k * 2.9;
      ventana('izq', a + 0.12, b - 0.12, y, y + 1.55, X0, {vidrio: VID, marco: MAR, nx: 5});
    }
    // ground floor
    if (i === 4) {
      ventana('izq', a + 1.4, b - 1.4, 0.05, 2.6, X0, {vidrio: VID, marco: MAR, nx: 2});
      caja(0.02, X0, 2.7, 2.95, a + 1.1, b - 1.1, 'concreto', CON);
    } else {
      const c = a + paso * 0.5;
      ventana('izq', c - 1.1, c + 1.1, 1.5, 2.9, X0, {vidrio: VID, marco: 0x4b3c34, nx: 2});
    }
  }

  // ---------- right side: mostly blank brick near the street ----------
  for (let i = 0; i < 8; i++) {
    const c = 7 + i * 6.4;
    for (let k = 0; k < 6; k++) {
      const y = 2.3 + k * 2.9;
      if (i % 2 === 0) {
        ventana('der', c - 0.7, c + 0.7, y, y + 1.3, X1, {vidrio: VID, marco: 0x57443a, nx: 2});
      } else {
        ventana('der', c - 0.3, c + 0.3, y + 0.6, y + 1.2, X1, {vidrio: 0x23282b, marco: 0x57443a, grosor: 0.05});
      }
    }
  }

  // ---------- back ----------
  rejilla(X0 + 0.5, X1 - 0.5, 4.2, 18.7, 3, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.9, y0 + 2.3, Z1, {vidrio: VID, marco: MAR, nx: 2});
  });
  ventana('fondo', 5.0, 6.4, 0.05, 2.4, Z1, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- roof ----------
  techo(X0, X1, 0, Z1, H + 0.02, 'concreto', 0x8d8a84);
  const HP = 19.2;
  caja(X0, X1, H, HP, 0, 0.25, 'ladrillo', LAD);
  caja(X0, X1, H, HP, Z1 - 0.25, Z1, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, H, HP, 0.25, Z1 - 0.25, 'ladrillo', LADC);
  caja(X1 - 0.25, X1, H, HP, 0.25, Z1 - 0.25, 'ladrillo', LAD);
  caja(X0 - 0.05, X1 + 0.05, HP, HP + 0.08, -0.05, 0.3, 'concreto', CON);
  caja(X0 - 0.05, X0 + 0.3, HP, HP + 0.08, 0.3, Z1, 'concreto', CON);
  caja(X1 - 0.3, X1 + 0.05, HP, HP + 0.08, 0.3, Z1, 'concreto', CON);

  // row of brick chimneys along the left edge
  for (let i = 0; i < 7; i++) {
    const z = 4.2 + i * 7.6;
    caja(0.7, 2.0, H, 20.75, z, z + 1.1, 'ladrillo', LAD);
    caja(0.62, 2.08, 20.75, 20.95, z - 0.08, z + 1.18, 'concreto', CON);
    pano('izq', z + 0.25, z + 0.85, 20.25, 20.6, 0.685, 'liso', 0x3a302b);
  }

  // stair / lift core
  caja(6.0, 9.6, H, 20.8, 24, 29.5, 'ladrillo', LAD);
  caja(5.9, 9.7, 20.8, 20.95, 23.9, 29.6, 'concreto', CON);
}
