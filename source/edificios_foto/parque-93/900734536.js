export const medidas = { ancho: 20, fondo: 31.5, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9694c, L2 = 0xb5765a, LS = 0x9c5f45, C = 0xa39c90, CL = 0xc2bdb2;
  const M = 0xc9cac6, V = 0x344150, VB = 0x54443a, VW = 0xb4b8b8, OSC = 0x25211f, RAIL = 0xa9adae;
  const VERDE = 0x4d6b2f, VERDE2 = 0x7d8f4a;
  const F = [3.3, 6.05, 8.8, 11.55];
  const P = 14.3, T = 17.3;

  // ---------- Ground floor ----------
  caja(0, 8.6, 0, 3.0, 6, 16.7, 'ladrillo', LS);
  caja(8.6, 20, 0, 3.0, 1.9, 16.7, 'ladrillo', L);
  caja(0, 1.1, 0, 3.0, 0.75, 1.9, 'ladrillo', L);
  caja(8.6, 10.6, 0, 3.0, 0.9, 1.9, 'ladrillo', L);
  caja(13.6, 14.7, 0, 3.0, 0.9, 1.9, 'ladrillo', L);
  caja(19.4, 20, 0, 3.0, 0.9, 1.9, 'ladrillo', L);
  // garage / entrance void
  pano('frente', 3.4, 8.5, 0, 2.7, 5.97, 'liso', OSC);
  for (let i = 0; i < 9; i++) caja(3.5 + i * 0.36, 3.55 + i * 0.36, 0, 2.6, 5.9, 5.97, 'metal', 0x3b3633);
  ventana('frente', 7.0, 8.4, 0, 2.5, 5.95, { vidrio: 0x2b3036, marco: 0x55504a, nx: 2 });
  // side planter under the overhang
  caja(0.05, 0.35, 0, 0.9, 1.9, 6, 'ladrillo', L2);
  caja(0.35, 1.6, 0, 0.75, 1.9, 6, 'ladrillo', L2);
  for (let i = 0; i < 5; i++) caja(0.4, 1.5, 0.75, 1.4 + (i % 2) * 0.25, 2.0 + i * 0.78, 2.7 + i * 0.78, 'liso', 0x34482a);
  // ground floor glazing
  ventana('frente', 10.7, 13.5, 0.55, 2.85, 1.9, { vidrio: VB, marco: M, nx: 2 });
  ventana('frente', 14.8, 19.3, 0.55, 2.85, 1.9, { vidrio: V, marco: M, nx: 3 });
  baranda('frente', 10.7, 13.5, 0.5, 1.7, { alto: 0.6, color: RAIL, cada: 1.4 });
  baranda('frente', 14.8, 19.3, 0.5, 1.7, { alto: 0.6, color: RAIL, cada: 1.5 });

  // front garden planter with the name stone
  caja(5.5, 19.9, 0, 0.5, -1.4, 1.9, 'ladrillo', L2);
  techo(5.7, 19.7, -1.2, 0.85, 0.52, 'liso', 0x65603f);
  caja(7.0, 10.0, 0.5, 1.25, -0.6, -0.35, 'concreto', 0x8f897d);
  aviso('frente', 7.1, 9.9, 0.62, 1.18, -0.62, 'PALMAR', { fondo: 0x8f897d, tinta: 0x3f3a34 });
  caja(11.0, 12.1, 0, 0.8, -1.45, -0.9, 'ladrillo', L2);
  for (let i = 0; i < 6; i++) caja(11.15, 11.95, 0.12 + i * 0.1, 0.18 + i * 0.1, -1.49, -1.45, 'metal', 0xd0d0cc);
  caja(5.8, 6.9, 0.5, 0.85, -1.1, 0.3, 'liso', 0xa09a3a);
  caja(7.0, 10.0, 0.5, 1.0, -0.2, 0.6, 'liso', VERDE);
  caja(10.6, 13.6, 0.5, 0.95, -0.1, 0.8, 'liso', VERDE);
  caja(14.6, 18.8, 0.5, 0.9, -0.8, 0.6, 'liso', 0x587a35);

  // ---------- Main body ----------
  caja(0, 15, 3.0, P, 2.2, 16.7, 'ladrillo', L);
  caja(0, 10.4, 3.0, P, 1.1, 2.2, 'ladrillo', L);
  caja(14.5, 15, 3.0, P, 0.75, 2.2, 'ladrillo', L);
  caja(5, 15, 0, T, 16.7, 31.45, 'ladrillo', L);
  pano('frente', 0.1, 8.5, 3.0, 3.05, 0.69, 'concreto', CL);

  // brick bands with sloped sills
  const s = 0.28;
  caja(0, 10.4, 3.0, F[0] + 0.75 - s, 0.7, 1.1, 'ladrillo', L);
  for (let i = 0; i < 3; i++) caja(0, 10.4, F[i] + 2.25, F[i + 1] + 0.75 - s, 0.7, 1.1, 'ladrillo', L);
  caja(0, 15, F[3] + 2.25, P, 0.7, 2.2, 'ladrillo', L);
  caja(0, 15, P, 15.1, 0.7, 1.0, 'ladrillo', L);

  for (let i = 0; i < 4; i++) {
    const f = F[i], y0 = f + 0.75, y1 = f + 2.25;
    caja(4.2, 5.8, y0 - s, y1, 0.7, 1.1, 'ladrillo', L);
    const vl = i === 1 ? VW : V;
    const vm = i < 2 ? VB : V;
    const vanos = [[0.08, 4.2, vl, 3.72], [5.8, 10.4, vm, 6.25]];
    for (const [a, b, v, m] of vanos) {
      inclinado(a, b, y0 - s, 0.7, y0, 0.92, 'ladrillo', L2);
      caja(a, b, y0 - s, y1, 0.92, 1.1, 'vidrio', v);
      ventana('frente', a, b, y0, y1, 0.92, { vidrio: v, marco: M, grosor: 0.06, saliente: 0.05 });
      caja(m, m + 0.06, y0, y1, 0.86, 0.92, 'metal', M);
      caja(a, b, y0 + 0.2, y0 + 0.25, 0.84, 0.92, 'metal', M);
    }
    // blinds
    if (i < 2) {
      for (let k = 1; k < 9; k++) {
        caja(6.35, 10.3, y0 + 0.22 + k * 0.14, y0 + 0.24 + k * 0.14, 0.895, 0.92, 'liso', 0x75604f);
        if (i === 1) caja(0.2, 3.7, y0 + 0.22 + k * 0.14, y0 + 0.24 + k * 0.14, 0.895, 0.92, 'liso', 0x8d9191);
      }
    }
    // glazed return towards the balcony
    ventana('der', 0.95, 1.9, y0, y1, 10.4, { vidrio: vm, marco: M, grosor: 0.05, saliente: 0.03 });

    // balcony
    caja(10.4, 14.85, f - 0.3, f + 0.28, -0.35, 0.75, 'concreto', C);
    caja(10.4, 14.5, f - 0.3, f + 0.1, 0.75, 2.2, 'concreto', CL);
    baranda('frente', 10.45, 14.8, f + 0.28, -0.28, { alto: 0.75, color: RAIL, cada: 0.36 });
    baranda('izq', -0.28, 0.7, f + 0.28, 10.46, { alto: 0.75, color: RAIL, cada: 0.32 });
    baranda('der', -0.28, 0.7, f + 0.28, 14.8, { alto: 0.75, color: RAIL, cada: 0.32 });
    ventana('frente', 11.4, 14.42, f + 0.1, f + 2.35, 2.2, { vidrio: i === 1 ? 0x74858c : V, marco: M, nx: 2 });
  }
  // tall plants in the first balcony
  for (let k = 0; k < 24; k++) {
    const x = 10.6 + k * 0.172, h = 0.8 + ((k * 7) % 5) * 0.16, d = (((k * 3) % 5) - 2) * 0.06;
    cuad([x, F[0] + 0.28, 0.1], [x + 0.08, F[0] + 0.28, 0.1], [x + 0.05 + d, F[0] + 0.28 + h, 0.02], [x + 0.02 + d, F[0] + 0.28 + h, 0.02], 'liso', k % 2 ? VERDE : VERDE2);
  }

  // ---------- Penthouse with recessed terrace ----------
  caja(0, 15, P, T, 2.9, 16.7, 'ladrillo', L);
  caja(0, 15, 16.5, T, 1.6, 2.9, 'ladrillo', L);
  for (const [a, b] of [[0, 0.6], [4.2, 5.5], [10.0, 10.9], [14.5, 15]]) caja(a, b, P, 16.5, 1.6, 2.9, 'ladrillo', L);
  for (const [a, b] of [[0.7, 4.1], [5.6, 9.9], [11.0, 14.4]])
    ventana('frente', a, b, P + 0.05, 16.4, 2.9, { vidrio: V, marco: M, nx: 3 });
  baranda('frente', 0.1, 14.9, 15.1, 0.82, { alto: 0.35, color: RAIL, cada: 1.2 });
  caja(0.1, 0.9, P, 15.6, 1.0, 1.55, 'liso', 0x3e5530);
  caja(5.7, 7.2, P, 15.35, 1.0, 1.4, 'liso', 0x4b6433);
  // chimney
  caja(4.4, 5.3, P, 18.4, 1.0, 1.75, 'ladrillo', L2);
  caja(4.35, 5.35, 18.4, 18.6, 0.95, 1.8, 'ladrillo', LS);

  // ---------- Roof ----------
  techo(0.2, 14.8, 1.8, 16.7, T + 0.02, 'concreto', 0x8c8780);
  techo(5.2, 14.8, 16.7, 31.25, T + 0.02, 'concreto', 0x8c8780);
  const q = T + 0.2;
  caja(0, 15, T, q, 1.6, 1.8, 'ladrillo', LS);
  caja(0, 0.2, T, q, 1.8, 16.7, 'ladrillo', LS);
  caja(14.8, 15, T, q, 1.8, 31.45, 'ladrillo', LS);
  caja(0, 5.2, T, q, 16.5, 16.7, 'ladrillo', LS);
  caja(5, 5.2, T, q, 16.7, 31.45, 'ladrillo', LS);
  caja(5.2, 14.8, T, q, 31.25, 31.45, 'ladrillo', LS);
  caja(9.5, 15, T, 18.3, 12.6, 18.4, 'ladrillo', L);
  caja(9.4, 15, 18.3, 18.5, 12.4, 18.6, 'concreto', C);
  ventana('frente', 10.5, 14, 17.5, 18.2, 12.6, { vidrio: V, marco: M, nx: 3 });
  caja(6.2, 7.2, T, 18.4, 22, 23, 'ladrillo', L2);

  // ---------- Right terrace on the ground-floor wing ----------
  caja(15, 20, 3.0, 3.3, 0.75, 16.7, 'ladrillo', L);
  caja(15, 20, 3.3, 4.1, 0.75, 1.0, 'ladrillo', L);
  caja(19.75, 20, 3.3, 4.1, 1.0, 16.7, 'ladrillo', L);
  caja(15, 19.75, 3.3, 4.1, 16.45, 16.7, 'ladrillo', L);
  techo(15, 19.75, 1.0, 16.45, 3.32, 'concreto', 0x9a8776);
  baranda('frente', 15.05, 19.95, 4.1, 0.85, { alto: 0.35, color: RAIL, cada: 0.8 });
  baranda('der', 0.9, 16.6, 4.1, 19.88, { alto: 0.35, color: RAIL, cada: 1.2 });
  caja(15.1, 19.7, 3.3, 4.35, 1.0, 1.5, 'liso', VERDE);
  for (let k = 0; k < 7; k++) caja(15.3 + k * 0.62, 15.55 + k * 0.62, 4.3, 4.55 + (k % 3) * 0.13, 1.1, 1.35, 'liso', k % 2 ? 0x8a4a9c : VERDE2);
  // dark awning
  const N = 0x2c2a2b;
  cuad([15, 6.1, 1.7], [19.5, 5.3, 1.7], [19.5, 5.3, 8.5], [15, 6.1, 8.5], 'liso', N);
  cuad([15, 6.1, 1.7], [19.5, 5.3, 1.7], [19.5, 5.05, 1.7], [15, 5.7, 1.7], 'liso', N);
  cuad([15, 6.1, 8.5], [19.5, 5.3, 8.5], [19.5, 5.05, 8.5], [15, 5.7, 8.5], 'liso', N);
  cuad([19.5, 5.3, 1.7], [19.5, 5.3, 8.5], [19.5, 5.05, 8.5], [19.5, 5.05, 1.7], 'liso', N);
  for (const z of [1.7, 5.0, 8.42]) caja(19.42, 19.5, 3.3, 5.3, z, z + 0.08, 'metal', 0x3a3838);

  // ---------- Right side windows ----------
  const wd = (a, b, y0, y1, nx) => ventana('der', a, b, y0, y1, 15, { vidrio: V, marco: M, grosor: 0.06, nx: nx || 1 });
  const resto = [[8.6, 9.9, 0.9], [11.3, 12.0, 1.1], [14.0, 15.3, 0.9], [17.0, 17.7, 1.1], [19.5, 20.8, 0.9], [22.6, 23.3, 1.1], [25.2, 26.5, 0.9], [28.6, 29.9, 0.9]];
  for (let i = 0; i < 4; i++) {
    const f = F[i];
    if (i === 0) wd(2.7, 7.6, f + 0.05, f + 2.2, 4);
    else {
      ventana('der', 2.9, 4.8, f + 0.6, f + 2.25, 15, { vidrio: i === 1 ? 0x6b4a3c : V, marco: M, nx: 2 });
      wd(5.9, 6.6, f + 1.0, f + 2.2);
    }
    for (const [a, b, o] of resto) wd(a, b, f + o, f + 2.2, b - a > 1 ? 2 : 1);
  }
  wd(4.6, 6.4, P + 0.8, P + 2.3, 2);
  wd(8.8, 10.8, P + 0.8, P + 2.3, 2);
  for (const [a, b, o] of resto.slice(2)) wd(a, b, P + o, P + 2.2, b - a > 1 ? 2 : 1);
  for (const z of [18.5, 22.5, 26.5]) wd(z, z + 1.4, 1.1, 2.3, 2);

  // ---------- Left side windows ----------
  for (let i = 0; i < 5; i++) {
    const f = i < 4 ? F[i] : P;
    const chico = i === 0;
    ventana('izq', 5.6, chico ? 6.3 : 6.9, f + (chico ? 1.2 : 0.8), f + 2.15, 0, { vidrio: V, marco: M, nx: chico ? 1 : 2 });
    ventana('izq', 9.6, 10.3, f + 1.1, f + 2.15, 0, { vidrio: V, marco: M });
    ventana('izq', 13.2, 14.5, f + 0.8, f + 2.15, 0, { vidrio: V, marco: M, nx: 2 });
    for (const z of [18.6, 22.8, 27.4])
      ventana('izq', z, z + 1.5, f + 0.8, f + 2.2, 5, { vidrio: V, marco: M, nx: 2 });
    // ---------- Back ----------
    ventana('fondo', 1.5, 3.5, f + 0.8, f + 2.2, 16.7, { vidrio: V, marco: M, nx: 2 });
    for (const [a, b] of [[5.9, 7.9], [9.3, 10.7], [12.1, 14.1]])
      ventana('fondo', a, b, f + 0.8, f + 2.2, 31.45, { vidrio: V, marco: M, nx: 2 });
  }
  ventana('fondo', 6, 8, 0.9, 2.3, 31.45, { vidrio: V, marco: M, nx: 2 });
  ventana('fondo', 12, 14, 0.9, 2.3, 31.45, { vidrio: V, marco: M, nx: 2 });
  pano('fondo', 9.5, 10.6, 0, 2.2, 31.47, 'metal', 0x4a4541);
}
