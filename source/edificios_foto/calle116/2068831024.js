export const medidas = { ancho: 20.2, fondo: 30.4, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xaeb3bb, GRIS2 = 0xa3a8b0, LAD = 0xa0694c, LADO = 0x8a5a42;
  const VID = 0x6f8088, VID2 = 0x55646b, MARCO = 0x3a3634, TAN = 0xb98f66;
  const X0 = 0.3, X1 = 16.7, Z0 = 0, Z1 = 30.2;      // outer skin of the upper block
  const CX0 = 0.5, CX1 = 16.5, CZ0 = 0.2, CZ1 = 30;  // recessed window plane
  const YB = 3.2, H = 2.7, SP = 1.15, N = 6;
  const YT = YB + N * H, TOP = 20.3;

  // ---------- Ground floor, set back under the upper block ----------
  caja(1.5, 15.7, 0, YB, 1.2, 29.2, 'ladrillo', LADO);
  caja(1.4, 15.8, 0, 0.45, 1.1, 29.3, 'concreto', 0x858a90);

  // ---------- Upper block: core plus projecting spandrel bands ----------
  caja(CX0, CX1, YB, YT, CZ0, CZ1, 'liso', GRIS2);
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    caja(X0, X1, y, y + SP, Z0, Z1, 'liso', GRIS);
  }
  caja(X0, X1, YT, 19.85, Z0, Z1, 'liso', GRIS);

  // Parapet, coping and roof deck
  caja(X0, X1, 19.85, TOP, Z0, 0.25, 'liso', GRIS);
  caja(X0, X1, 19.85, TOP, Z1 - 0.25, Z1, 'liso', GRIS);
  caja(X0, X0 + 0.25, 19.85, TOP, 0.25, Z1 - 0.25, 'liso', GRIS);
  caja(X1 - 0.25, X1, 19.85, TOP, 0.25, Z1 - 0.25, 'liso', GRIS);
  techo(X0 + 0.25, X1 - 0.25, 0.25, Z1 - 0.25, 19.87, 'concreto', 0x85837e);
  caja(X0 - 0.03, X1 + 0.03, TOP, TOP + 0.06, Z0 - 0.03, 0.28, 'metal', 0x6e737b);
  caja(X0 - 0.03, X0 + 0.28, TOP, TOP + 0.06, 0.28, Z1, 'metal', 0x6e737b);
  caja(X1 - 0.28, X1 + 0.03, TOP, TOP + 0.06, 0.28, Z1, 'metal', 0x6e737b);

  // Stair and lift housing
  caja(10.4, 14.4, 19.85, 22.25, 13.5, 18.5, 'ladrillo', TAN);
  caja(10.3, 14.5, 22.25, 22.4, 13.4, 18.6, 'concreto', 0x9b8b78);
  ventana('frente', 11.6, 13.2, 20.8, 21.7, 13.5, { vidrio: VID2, marco: MARCO, nx: 2 });

  // ---------- Brick piers ----------
  // Front
  caja(3.6, 6.3, YB - 0.05, 20.5, -0.08, 0.7, 'ladrillo', LAD);
  caja(11.5, 14.1, YB - 0.05, 20.65, -0.08, 0.9, 'ladrillo', LAD);
  caja(3.55, 6.35, 20.5, 20.6, -0.12, 0.75, 'concreto', 0x6a5a50);
  caja(11.42, 14.18, 20.65, 20.8, -0.14, 0.98, 'concreto', 0x57483f);
  // Left side
  caja(0.22, 0.9, YB - 0.05, 20.4, 4.4, 7.7, 'ladrillo', LAD);
  caja(0.22, 0.9, YB - 0.05, 20.4, 11.1, 14.5, 'ladrillo', LAD);
  caja(0.22, 1.6, 0, 20.4, 24, 26.7, 'ladrillo', LAD);
  // Right side
  caja(16.1, 16.78, YB - 0.05, 20.4, 11.4, 12.7, 'ladrillo', LAD);
  caja(16.1, 16.78, YB - 0.05, 20.4, 14.8, 16.8, 'ladrillo', LAD);
  caja(16.1, 16.78, YB - 0.05, 20.4, 22.6, 24.6, 'ladrillo', LAD);
  // Back
  caja(4, 6.4, YB - 0.05, 20.4, 29.7, 30.28, 'ladrillo', LAD);
  caja(10.8, 13.2, YB - 0.05, 20.4, 29.7, 30.28, 'ladrillo', LAD);

  // ---------- Flush grey wall portions ----------
  caja(X0, 0.8, YB, YT, 7.7, 8.15, 'liso', GRIS);
  caja(X0, 0.8, YB, YT, 10.45, 11.1, 'liso', GRIS);
  caja(16.2, X1, YB, YT, 2.7, 11.4, 'liso', GRIS);
  caja(16.2, X1, YB, YT, 12.7, 14.8, 'liso', GRIS2);
  // White vertical duct beside the entrance
  caja(0.1, 0.32, 0, 20.75, 10.6, 11.0, 'liso', 0xc9ced8);

  // ---------- Windows of the six upper floors ----------
  for (let i = 0; i < N; i++) {
    const a = YB + i * H + SP, b = YB + (i + 1) * H;
    const o = (nx, claro) => ({ vidrio: claro ? 0x93a09f : VID, marco: MARCO, nx: nx, ny: 1, grosor: 0.06 });

    // Main facade: corner / brick / two windows / brick / corner
    ventana('frente', CX0, 3.55, a, b, CZ0, o(2, i % 2 === 1));
    ventana('frente', 6.4, 8.75, a, b, CZ0, o(2, i % 3 === 0));
    ventana('frente', 9.05, 11.4, a, b, CZ0, o(2, i % 3 === 2));
    caja(8.75, 9.05, a, b, 0.02, 0.3, 'liso', GRIS);
    ventana('frente', 14.2, CX1, a, b, CZ0, o(2, i % 2 === 0));

    // Left facade
    ventana('izq', CZ0, 4.35, a, b, CX0, o(3, i % 2 === 1));
    ventana('izq', 5.6, 6.5, a + 0.1, b - 0.35, 0.22, o(1, false));
    ventana('izq', 8.15, 10.45, a, b, CX0, o(2, i % 2 === 0));
    ventana('izq', 11.8, 13.9, a + 0.1, b - 0.35, 0.22, o(2, false));
    ventana('izq', 14.6, 20.6, a, b, CX0, o(4, i % 3 === 1));
    caja(X0, 0.7, a, b, 20.6, 21.0, 'liso', GRIS);
    ventana('izq', 21.0, 23.9, a, b, CX0, o(2, i % 2 === 1));
    ventana('izq', 24.95, 25.75, a + 0.1, b - 0.35, 0.22, o(1, false));
    ventana('izq', 26.8, CZ1, a, b, CX0, o(2, i % 2 === 0));

    // Right facade
    ventana('der', CZ0, 2.7, a, b, CX1, o(2, i % 2 === 0));
    ventana('der', 4.0, 6.3, a, b - 0.1, X1, o(2, i % 3 === 1));
    ventana('der', 7.8, 10.1, a, b - 0.1, X1, o(2, i % 3 === 0));
    ventana('der', 13.3, 14.2, a + 0.1, b - 0.35, X1, o(1, false));
    ventana('der', 16.9, 22.5, a, b, CX1, o(4, i % 2 === 1));
    ventana('der', 24.7, CZ1, a, b, CX1, o(3, i % 2 === 0));

    // Back facade
    ventana('fondo', CX0, 3.9, a, b, CZ1, o(2, i % 2 === 0));
    ventana('fondo', 6.5, 10.7, a, b, CZ1, o(3, i % 2 === 1));
    ventana('fondo', 13.3, CX1, a, b, CZ1, o(2, i % 2 === 0));
  }

  // ---------- Ground-floor openings ----------
  const g = (nx) => ({ vidrio: VID2, marco: MARCO, nx: nx, ny: 1 });
  ventana('frente', 1.8, 4.2, 0.9, 2.9, 1.2, g(2));
  ventana('frente', 6.2, 8.6, 0.9, 2.9, 1.2, g(2));
  ventana('frente', 9.0, 11.4, 0.9, 2.9, 1.2, g(2));
  ventana('frente', 13.0, 15.4, 0.9, 2.9, 1.2, g(2));
  ventana('izq', 1.5, 3.9, 0.9, 2.9, 1.5, g(2));
  ventana('izq', 7.6, 9.9, 0.9, 2.9, 1.5, g(2));
  ventana('izq', 15.2, 19.0, 0.9, 2.9, 1.5, g(3));
  ventana('izq', 19.5, 23.3, 0.9, 2.9, 1.5, g(3));
  ventana('der', 13.5, 16.5, 0.9, 2.9, 15.7, g(2));
  ventana('der', 18.0, 22.0, 0.9, 2.9, 15.7, g(3));
  ventana('der', 24.5, 27.5, 0.9, 2.9, 15.7, g(2));
  ventana('fondo', 3.0, 6.0, 0.9, 2.9, 29.2, g(2));
  ventana('fondo', 10.5, 13.5, 0.9, 2.9, 29.2, g(2));

  // Entrance on the left side, with brick steps
  caja(0.3, 1.55, 0, 0.2, 11.1, 14.7, 'ladrillo', 0x8c5b47);
  caja(0.6, 1.55, 0.2, 0.4, 11.1, 14.7, 'ladrillo', 0x8c5b47);
  caja(0.9, 1.55, 0.4, 0.6, 11.1, 14.7, 'ladrillo', 0x8c5b47);
  ventana('izq', 11.4, 14.4, 0.6, 3.05, 1.5, { vidrio: 0x2f393d, marco: 0x24211f, nx: 3, ny: 1, grosor: 0.09 });

  // ---------- Low right wing with terrace ----------
  caja(15.6, 20.1, 0, 3.5, 2.5, 12, 'liso', GRIS);
  techo(16.7, 20.1, 2.5, 12, 3.52, 'concreto', 0x8f8c86);
  ventana('frente', 16.6, 19.7, 0.8, 2.6, 2.5, { vidrio: 0x89918f, marco: MARCO, nx: 4, ny: 1 });
  baranda('frente', 16.7, 20.05, 3.5, 2.6, { alto: 1.3, color: 0x3b3230, cada: 0.2 });
  baranda('der', 2.6, 11.9, 3.5, 20.0, { alto: 1.3, color: 0x3b3230, cada: 0.25 });
  baranda('fondo', 16.8, 20.05, 3.5, 11.9, { alto: 1.3, color: 0x3b3230, cada: 0.25 });
}
