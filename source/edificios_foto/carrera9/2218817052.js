export const medidas = { ancho: 17.0, fondo: 37.0, alto: 36.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9c5b45, L2 = 0x87503e, C = 0xa98a78, G = 0x4a5866, M = 0x34302e, S = 0xb9ada0;
  const PB = 3.2, H = 2.7, N = 11, T = PB + N * H, P = T + 0.9;
  const XD = 16.8, XI = 1.75, XR = 0.18, ZF = 0.9, ZM = 16.9, ZB = 36.7;

  // Main massing: narrower front body, wider rear body following the lot
  caja(XI, XD, 0, T, ZF, ZM, 'ladrillo', L);
  caja(XR, XD, 0, T, ZM, ZB, 'ladrillo', L);

  // Projecting brick bays on the main facade
  const bays = [[2.2, 7.5], [11.1, 16.4]];
  for (const [a, b] of bays) {
    caja(a, b, 0, P, 0.3, ZF, 'ladrillo', L);
    caja(a - 0.06, b + 0.06, P, P + 0.12, 0.22, ZF + 0.3, 'concreto', C);
    caja(a, b, PB - 0.3, PB - 0.05, 0.22, 0.3, 'concreto', C);
  }

  // Parapets and copings
  const w = 0.25;
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P, z0, z1, 'ladrillo', L);
    caja(x0 - 0.05, x1 + 0.05, P, P + 0.12, z0 - 0.05, z1 + 0.05, 'concreto', C);
  };
  muro(XI, XD, ZF, ZF + w);
  muro(XD - w, XD, ZF + w, ZB - w);
  muro(XR, XD, ZB - w, ZB);
  muro(XI, XI + w, ZF + w, ZM);
  muro(XR, XI + w, ZM, ZM + w);
  muro(XR, XR + w, ZM + w, ZB - w);
  techo(XI + w, XD - w, ZF + w, ZM, T + 0.03, 'concreto', 0x8b8782);
  techo(XR + w, XD - w, ZM + w, ZB - w, T + 0.03, 'concreto', 0x8b8782);

  // Lift and stair core, water tank on the roof
  caja(6.0, 12.0, T, 36.2, 14.5, 21.5, 'ladrillo', L2);
  caja(5.9, 12.1, 36.2, 36.4, 14.4, 21.6, 'concreto', C);
  ventana('frente', 7.0, 8.4, T + 1.4, T + 2.3, 14.5, { vidrio: G, marco: M });
  pano('frente', 10.0, 10.9, T + 0.05, T + 2.1, 14.46, 'metal', 0x5b5b5a);
  caja(7.0, 11.0, T, T + 1.7, 25.5, 28.5, 'concreto', 0x9a958e);

  // Upper storeys
  for (let i = 0; i < N; i++) {
    const y = PB + i * H, y0 = y + 0.85, y1 = y + 2.3;

    // Main facade: paired wide windows in each bay
    for (const [a, b] of bays) {
      const m = (a + b) / 2;
      ventana('frente', a + 0.35, m - 0.2, y0, y1, 0.3, { vidrio: G, marco: M, nx: 2 });
      ventana('frente', m + 0.2, b - 0.35, y0, y1, 0.3, { vidrio: G, marco: M, nx: 2 });
      caja(a + 0.25, b - 0.25, y0 - 0.16, y0, 0.18, 0.3, 'concreto', S);
    }
    // Recessed central strip
    ventana('frente', 8.2, 10.4, y0, y1, ZF, { vidrio: G, marco: M, nx: 2 });
    caja(8.1, 10.5, y0 - 0.14, y0, ZF - 0.1, ZF, 'concreto', S);

    // Right side: mostly solid brick, with a window column near the back corner
    for (const [a, b] of [[4.2, 6.0], [11.4, 13.2], [21.0, 22.8], [26.4, 27.6], [33.0, 35.0]]) {
      ventana('der', a, b, y0, y1, XD, { vidrio: G, marco: M, nx: 2 });
      caja(XD, XD + 0.1, y0 - 0.12, y0, a - 0.08, b + 0.08, 'concreto', C);
    }
    // Left side
    for (const [a, b] of [[4.2, 6.0], [11.4, 13.2]])
      ventana('izq', a, b, y0, y1, XI, { vidrio: G, marco: M, nx: 2 });
    for (const [a, b] of [[21.0, 22.8], [26.4, 27.6], [33.0, 35.0]])
      ventana('izq', a, b, y0, y1, XR, { vidrio: G, marco: M, nx: 2 });

    // Back facade
    for (const [a, b] of [[1.4, 3.8], [5.2, 7.2], [9.8, 11.8], [13.2, 15.6]])
      ventana('fondo', a, b, y0, y1, ZB, { vidrio: G, marco: M, nx: 2 });
  }

  // Ground floor: glazed lobby entrance and residential windows
  ventana('frente', 7.8, 8.6, 0.1, 2.5, ZF, { vidrio: G, marco: M });
  ventana('frente', 8.65, 9.95, 0.1, 2.5, ZF, { vidrio: 0x3b4954, marco: M, nx: 2 });
  ventana('frente', 10.0, 10.8, 0.1, 2.5, ZF, { vidrio: G, marco: M });
  caja(7.5, 11.1, 2.65, 2.9, 0.05, ZF, 'concreto', S);
  caja(7.5, 11.1, 0, 0.1, 0.3, ZF, 'concreto', 0x9b968f);
  for (const [a, b] of bays) {
    const m = (a + b) / 2;
    ventana('frente', a + 0.35, m - 0.2, 0.95, 2.4, 0.3, { vidrio: G, marco: M, nx: 2 });
    ventana('frente', m + 0.2, b - 0.35, 0.95, 2.4, 0.3, { vidrio: G, marco: M, nx: 2 });
    caja(a, b, 0, 0.45, 0.24, 0.3, 'concreto', 0x8d857d);
  }
  for (const [a, b] of [[4.2, 6.0], [11.4, 13.2], [21.0, 22.8], [33.0, 35.0]])
    ventana('der', a, b, 1.0, 2.4, XD, { vidrio: G, marco: M, nx: 2 });
  for (const [a, b] of [[21.0, 22.8], [33.0, 35.0]])
    ventana('izq', a, b, 1.0, 2.4, XR, { vidrio: G, marco: M, nx: 2 });
  for (const [a, b] of [[1.4, 3.8], [13.2, 15.6]])
    ventana('fondo', a, b, 1.0, 2.4, ZB, { vidrio: G, marco: M, nx: 2 });
  pano('fondo', 7.9, 9.1, 0, 2.2, ZB + 0.03, 'metal', 0x55524f);
}
