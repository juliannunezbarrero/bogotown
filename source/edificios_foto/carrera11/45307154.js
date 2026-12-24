export const medidas = { ancho: 33.6, fondo: 11.0, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e4, GRIS = 0x6f7375, GRISC = 0xa3a6a6, NEGRO = 0x1f2124;
  const VID = 0x2c363c, ALU = 0xaab0b2, AZUL = 0x1f46ae, AZULO = 0x17378f;
  const CELOSIA = 0x9a8b76, CELOSIA2 = 0xc9bda8, AMARILLO = 0xd9a520;

  // ===== 1. GLASS PAVILION (left) =====
  const X0 = 0.9, X1 = 19.3, YV = 5.7, YB = 7.1, YR = 7.85, V = 0.9;
  caja(X0, X1, 0, YR, 0, 11, 'liso', NEGRO);
  caja(0, X1, YR, 8.02, -V, 11, 'liso', BLANCO);
  techo(0.3, X1 - 0.1, -0.6, 10.7, 8.04, 'concreto', 0x8d8f8e);

  // Sloped lattice soffit under the overhang, mitred at the left corner
  cuad([0, YR, -V], [X1, YR, -V], [X1, YB, 0], [X0, YB, 0], 'liso', CELOSIA);
  cuad([0, YR, -V], [0, YR, 11], [X0, YB, 11], [X0, YB, 0], 'liso', CELOSIA);
  caja(0, X0, YB, YR, 10.9, 11, 'liso', NEGRO);
  const e = 0.02, g = 0.05;
  const nF = 38, dF = (X1 - X0) / nF;
  for (let i = 0; i < nF; i++) {
    const a = X0 + i * dF, b = a + dF;
    const s = i % 2 ? b - g : a, t = i % 2 ? a : b - g;
    cuad([s, YR - e, -V - e], [s + g, YR - e, -V - e], [t + g, YB - e, -e], [t, YB - e, -e], 'metal', CELOSIA2);
  }
  const nL = 22, dL = 10.8 / nL;
  for (let i = 0; i < nL; i++) {
    const a = i * dL, b = a + dL;
    const s = i % 2 ? b - g : a, t = i % 2 ? a : b - g;
    cuad([-e + 0.02, YR - e, s], [-e + 0.02, YR - e, s + g], [X0 - e, YB - e, t + g], [X0 - e, YB - e, t], 'metal', CELOSIA2);
  }

  // Black fascia: trims and panel joints
  caja(X0, X1, YV, YV + 0.12, -0.12, 0, 'metal', ALU);
  caja(X0, X1, YB - 0.06, YB, -0.08, 0, 'metal', 0x55585a);
  caja(X0 - 0.12, X0, YV, YV + 0.12, 0, 11, 'metal', ALU);
  caja(X0 - 0.08, X0, YB - 0.06, YB, 0, 11, 'metal', 0x55585a);

  // Front curtain wall: 8 bays with a high transom
  const n = 8, bay = (X1 - X0 - 0.3) / n, bx = X0 + 0.3, YT = 3.7;
  caja(X0, X1, 0, 0.12, -0.1, 0, 'concreto', GRIS);
  for (let i = 0; i < n; i++) {
    const a = bx + i * bay, b = a + bay;
    ventana('frente', a, b, YT, YV, 0, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    if (i === 2) {
      ventana('frente', a, b, 2.5, YT, 0, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
      ventana('frente', a, b, 0.12, 2.5, 0, { vidrio: 0x222a2f, marco: 0x3a3e41, grosor: 0.08, saliente: 0.08, nx: 2 });
      const m = (a + b) / 2;
      caja(m - 0.16, m - 0.11, 0.8, 1.7, -0.14, 0, 'metal', 0xd0d3d4);
      caja(m + 0.11, m + 0.16, 0.8, 1.7, -0.14, 0, 'metal', 0xd0d3d4);
    } else {
      ventana('frente', a, b, 0.12, YT, 0, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    }
    caja(a - 0.04, a + 0.04, 0.1, YV, -0.16, 0, 'metal', ALU);
    pano('frente', a - 0.012, a + 0.012, YV + 0.12, YB - 0.06, -0.015, 'liso', 0x45484b);
  }
  // Grey corner post
  caja(X0 - 0.1, bx, 0, YV, -0.14, 0.3, 'metal', 0x747a7d);

  // Left side: glazing returns around the corner, solid service bay at the back
  const lb = 2.15;
  caja(X0 - 0.1, X0, 0, 0.12, 0.3, 11, 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    const a = 0.3 + i * lb, b = a + lb;
    ventana('izq', a, b, 0.12, YT, X0, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    ventana('izq', a, b, YT, YV, X0, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    caja(X0 - 0.16, X0, 0.1, YV, b - 0.04, b + 0.04, 'metal', ALU);
  }
  pano('izq', 0.3 + 4 * lb + 0.04, 11, 0.12, YV, X0 - 0.02, 'liso', GRISC);

  // ===== 2. WHITE DIVIDING FIN =====
  caja(X1, 20, 0, 8.1, -V, 11, 'liso', BLANCO);
  caja(X1 - 0.03, 20.03, 0, 1.9, -V - 0.03, 5, 'liso', GRIS);

  // ===== 3. BLUE CANOPY OVER THE PASSAGE (right) =====
  const B0 = 20, B1 = 33.6, YS = 4.6, ZR = 5;
  caja(B0, B1, YS, 8.0, -0.2, 11, 'liso', AZUL);
  caja(B0, B1, 7.15, 8.12, -0.5, 0, 'liso', AZULO);
  caja(B0, B1, 8.12, 8.18, -0.55, 0.1, 'metal', 0x2d57c4);
  caja(B0, B1, YS - 0.08, YS, -0.24, ZR, 'liso', 0x55595c);
  for (let i = 1; i < 6; i++) {
    const x = B0 + i * (B1 - B0) / 6;
    pano('frente', x - 0.015, x + 0.015, YS, 7.15, -0.215, 'liso', 0x18388f);
  }
  techo(B0 + 0.1, B1 - 0.1, 0.2, 10.9, 8.02, 'concreto', 0x90928f);
  // Beams under the canopy
  for (let i = 0; i < 3; i++) {
    const z = 1.4 + i * 1.3;
    caja(B0, B1, YS - 0.3, YS - 0.08, z, z + 0.18, 'metal', 0x7d8183);
  }

  // Recessed block behind the passage
  caja(B0, B1, 0, YS, ZR, 11, 'liso', BLANCO);
  caja(B0, 24.6, 0, 1.5, ZR - 0.04, ZR, 'liso', GRIS);
  caja(28.8, B1, 0, 1.5, ZR - 0.04, ZR, 'liso', GRIS);
  // Dark vehicle entrance with frame
  pano('frente', 24.8, 28.6, 0, 3.7, ZR - 0.03, 'liso', 0x17191b);
  caja(24.6, 24.8, 0, 3.9, ZR - 0.12, ZR, 'liso', GRISC);
  caja(28.6, 28.8, 0, 3.9, ZR - 0.12, ZR, 'liso', GRISC);
  caja(24.6, 28.8, 3.7, 3.9, ZR - 0.12, ZR, 'liso', GRISC);
  // Service door, windows and small plaque
  ventana('frente', 20.5, 21.7, 0.05, 2.4, ZR - 0.04, { vidrio: VID, marco: 0x4a4e51, ny: 2 });
  pano('frente', 20.5, 22.0, 2.9, 3.4, ZR - 0.02, 'liso', 0x40576b);
  ventana('frente', 22.5, 24.1, 1.7, 3.2, ZR, { vidrio: VID, marco: 0x666b6e, nx: 2 });
  ventana('frente', 29.4, 32.6, 1.7, 3.5, ZR, { vidrio: VID, marco: 0x666b6e, nx: 4, ny: 2 });

  // Columns: white above, grey base, yellow kerb guard
  const columna = (x, z, w) => {
    caja(x, x + w, 0, YS, z, z + 0.7, 'liso', BLANCO);
    caja(x - 0.03, x + w + 0.03, 0, 1.9, z - 0.03, z + 0.73, 'liso', GRIS);
    caja(x - 0.08, x + w + 0.08, 0, 0.16, z - 0.12, z + 0.82, 'concreto', AMARILLO);
  };
  columna(28.9, 0, 0.55);
  columna(32.9, 0, 0.6);
  // Yellow kerb along the inner wall
  caja(28.9, 33.5, 0, 0.15, ZR - 0.3, ZR, 'concreto', AMARILLO);
  caja(20, 20.25, 0, 0.15, -0.6, 4.6, 'concreto', AMARILLO);

  // ===== 4. RIGHT SIDE (party wall) =====
  pano('der', ZR, 11, 0, 1.5, B1 - 0.0, 'liso', GRIS);

  // ===== 5. BACK =====
  pano('fondo', X0, X1, 0, YB, 11, 'concreto', GRISC);
  for (let i = 0; i < 6; i++) {
    const a = 2 + i * 2.85;
    ventana('fondo', a, a + 1.9, 3.7, 5.2, 11, { vidrio: VID, marco: 0x666b6e, nx: 2 });
  }
  ventana('fondo', 3.2, 4.4, 0.05, 2.4, 11, { vidrio: 0x3b4246, marco: 0x4a4e51 });
  for (let i = 0; i < 4; i++) {
    const a = 21 + i * 3.1;
    ventana('fondo', a, a + 2, 2, 3.5, 11, { vidrio: VID, marco: 0x666b6e, nx: 2 });
  }
}
