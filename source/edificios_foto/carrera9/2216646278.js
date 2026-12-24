export const medidas = { ancho: 20.4, fondo: 19.2, alto: 16.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9d5c5, LAD = 0xa8674c, LAD2 = 0x8e5039, MARCO = 0x4d443a;
  const OSC = 0x24221f, LINEA = 0xb8b4a5, TAPA = 0x666a74, ROOF = 0x77746d;
  const F = 2.6, N = 5, X0 = 0.1, X1 = 20.2, TOP = 15.9;
  const vidrios = [0x59626a, 0x78848c, 0x4b5258, 0x8d979b, 0x66717a];
  const vBahia = [
    [0x4a4238, 0x5e4c36, 0xa3aaaa, 0xadb0c0, 0x98a4a6],
    [0x8f9694, 0x98a4ab, 0x857a6e, 0x7f8b92, 0x8a9096]
  ];

  // Vertical brick strip with one window per storey
  function franja(cara, a0, a1, p, s, yb, yt, k, nx) {
    pano(cara, a0, a1, yb, yt, p + s * 0.02, 'ladrillo', LAD);
    for (let i = 0; i < N; i++) {
      const y = 2.1 + F * i;
      pano(cara, a0, a1, y - 0.16, y, p + s * 0.03, 'ladrillo', LAD2);
      ventana(cara, a0 + 0.03, a1 - 0.03, y, y + 1.38, p + s * 0.03,
        {vidrio: vidrios[(i * 2 + k) % 5], marco: MARCO, nx: nx, ny: 1, grosor: 0.06});
    }
  }
  function lineas(cara, a0, a1, p, s) {
    for (let i = 0; i < N; i++) {
      const y = 3.6 + F * i;
      pano(cara, a0, a1, y, y + 0.03, p + s * 0.01, 'liso', LINEA);
      pano(cara, a0, a1, y + 0.32, y + 0.345, p + s * 0.01, 'liso', LINEA);
    }
  }

  // A complete wing; the rear one mirrors the front one in depth
  function ala(tras) {
    const Z = z => tras ? 19.05 - z : z;
    const cara = tras ? 'fondo' : 'frente';
    const patio = tras ? 'frente' : 'fondo';
    const s = tras ? 1 : -1;
    const box = (x0, x1, y0, y1, z0, z1, m, c) =>
      caja(x0, x1, y0, y1, Math.min(Z(z0), Z(z1)), Math.max(Z(z0), Z(z1)), m, c);
    const lat = (c, z0, z1, fn) => fn(c, Math.min(Z(z0), Z(z1)), Math.max(Z(z0), Z(z1)));

    // main body, roof and parapets
    box(X0, X1, 0, 15.5, 1.7, 7.4, 'concreto', BL);
    techo(X0 + 0.2, X1 - 0.2, Math.min(Z(1.7), Z(7.2)), Math.max(Z(1.7), Z(7.2)), 15.52, 'concreto', ROOF);
    box(X0, X0 + 0.2, 15.5, TOP, 1.7, 7.4, 'concreto', BL);
    box(X1 - 0.2, X1, 15.5, TOP, 1.7, 7.4, 'concreto', BL);
    box(X0 + 0.2, X1 - 0.2, 15.5, TOP, 7.2, 7.4, 'concreto', BL);
    box(X0, X0 + 0.22, TOP, TOP + 0.04, 1.4, 7.4, 'metal', TAPA);
    box(X1 - 0.22, X1, TOP, TOP + 0.04, 1.4, 7.4, 'metal', TAPA);
    box(X0 + 0.22, X1 - 0.22, TOP, TOP + 0.04, 7.18, 7.4, 'metal', TAPA);

    // set-back outer panels with recessed window strips
    box(X0, 1.2, 0, TOP, 1.4, 1.75, 'concreto', BL);
    box(18.3, X1, 0, TOP, 1.4, 1.75, 'concreto', BL);
    [[1.2, 2.1, 1], [16.66, 18.3, 2]].forEach((q, k) => {
      box(q[0], q[1], 0, 2.08, 1.4, 1.75, 'concreto', BL);
      box(q[0], q[1], 13.92, TOP, 1.4, 1.75, 'concreto', BL);
      franja(cara, q[0], q[1], Z(1.7), s, 2.08, 13.92, k + 1, q[2]);
    });
    box(X0 + 0.22, 2.1, TOP, TOP + 0.04, 1.4, 1.75, 'metal', TAPA);
    box(16.66, X1 - 0.22, TOP, TOP + 0.04, 1.4, 1.75, 'metal', TAPA);
    lineas(cara, X0, 1.2, Z(1.4), s);
    lineas(cara, 18.3, X1, Z(1.4), s);

    // projecting white piers
    [[2.1, 4.07, 16.2], [7.1, 7.7, TOP], [9.8, 10.25, TOP], [13.7, 16.66, 16.2]].forEach(q => {
      box(q[0], q[1], 0, q[2], 0.75, 1.9, 'concreto', BL);
      box(q[0], q[1], q[2], q[2] + 0.04, 0.73, 1.92, 'metal', TAPA);
      if (q[2] > 16) lineas(cara, q[0], q[1], Z(0.75), s);
    });
    // basement vents
    pano(cara, 2.3, 3.95, 0.3, 0.62, Z(0.74), 'liso', OSC);
    pano(cara, 13.85, 16.4, 0.3, 0.62, Z(0.74), 'liso', OSC);
    // small windows on the pier returns
    lat('izq', 1.05, 1.6, (c, a, b) => franja(c, a, b, 2.1, -1, 2.08, 13.92, 3, 1));
    lat('der', 1.05, 1.6, (c, a, b) => franja(c, a, b, 16.66, 1, 2.08, 13.92, 0, 1));

    // recessed centre: brick with sliding windows
    box(7.7, 9.8, 0, 13.55, 1.15, 1.75, 'ladrillo', LAD);
    box(7.7, 9.8, 13.55, 15.8, 1.15, 1.75, 'concreto', BL);
    box(7.7, 9.8, 15.8, 15.84, 1.13, 1.75, 'metal', TAPA);
    pano(cara, 7.8, 9.7, 0.2, 0.62, Z(1.14), 'liso', OSC);
    for (let i = 0; i < N; i++) {
      const y = 1.95 + F * i;
      pano(cara, 7.7, 9.8, y - 0.18, y, Z(1.14), 'ladrillo', LAD2);
      ventana(cara, 7.73, 9.77, y, y + 1.15, Z(1.14),
        {vidrio: vidrios[(i + 2) % 5], marco: MARCO, nx: 4, ny: 1, grosor: 0.06});
    }

    // the two glazed bays with brick bands
    [[4.07, 7.1], [10.25, 13.7]].forEach((q, k) => {
      const a = q[0], b = q[1], ga = a + 0.08, gb = b - 0.08;
      pano(cara, a, b, 0, 0.75, Z(1.68), 'liso', OSC);
      for (let i = 0; i < N; i++) {
        const y = 0.75 + F * i, g0 = y + 0.7, g1 = y + F;
        const col = vBahia[tras ? 1 - k : k][i];
        box(a, b, y, g0, 0.15, 1.75, 'ladrillo', LAD);
        pano(cara, a, b, y, y + 0.2, Z(0.14), 'ladrillo', LAD2);
        pano(cara, a, b, g0 - 0.2, g0 - 0.04, Z(0.14), 'ladrillo', LAD2);
        box(a, b, g0 - 0.04, g0, 0.11, 0.2, 'metal', MARCO);
        box(ga, gb, g0, g1, 0.3, 1.75, 'liso', MARCO);
        ventana(cara, ga, gb, g0, g1, Z(0.29), {vidrio: col, marco: MARCO, nx: 4, ny: 1, grosor: 0.06});
        box(ga, gb, g0 + 0.6, g0 + 0.65, 0.22, 0.32, 'metal', MARCO);
        lat('izq', 0.31, 0.74, (c, z0, z1) =>
          ventana(c, z0, z1, g0, g1, ga - 0.01, {vidrio: col, marco: MARCO, nx: 1, ny: 1, grosor: 0.05}));
        lat('der', 0.31, 0.74, (c, z0, z1) =>
          ventana(c, z0, z1, g0, g1, gb + 0.01, {vidrio: col, marco: MARCO, nx: 1, ny: 1, grosor: 0.05}));
      }
      box(a, b, 13.75, TOP, 0.15, 1.75, 'ladrillo', LAD);
      pano(cara, a, b, 13.75, 13.96, Z(0.14), 'ladrillo', LAD2);
      box(a, b, TOP, TOP + 0.04, 0.13, 1.75, 'metal', TAPA);
    });

    // side facades: full-height brick strip
    lat('der', 5.0, 6.15, (c, a, b) => franja(c, a, b, X1, 1, 0, TOP, 1, 2));
    lat('izq', 5.0, 6.15, (c, a, b) => franja(c, a, b, X0, -1, 0, TOP, 4, 2));
    [[1.4, 5.0], [6.15, 7.4]].forEach(q => {
      lat('der', q[0], q[1], (c, a, b) => lineas(c, a, b, X1, 1));
      lat('izq', q[0], q[1], (c, a, b) => lineas(c, a, b, X0, -1));
    });

    // faces towards the side courts
    franja(patio, 16.7, 17.6, Z(7.4), -s, 0, 13.92, 2, 1);
    franja(patio, 3.6, 4.5, Z(7.4), -s, 0, 13.92, 0, 1);
  }

  ala(false);
  ala(true);

  // central link between the wings
  caja(4.85, 15.4, 0, 15.5, 7.35, 11.7, 'concreto', BL);
  techo(5.05, 15.2, 7.4, 11.65, 15.53, 'concreto', ROOF);
  caja(4.85, 5.05, 15.5, TOP, 7.4, 11.65, 'concreto', BL);
  caja(15.2, 15.4, 15.5, TOP, 7.4, 11.65, 'concreto', BL);
  caja(8.2, 12, 15.5, 16.2, 8.4, 10.7, 'concreto', 0xc9c5b6);
  techo(8.2, 12, 8.4, 10.7, 16.22, 'concreto', ROOF);
  franja('der', 8.8, 10.3, 15.4, 1, 0, 13.92, 3, 2);
  // left court: stair windows above the entrance
  pano('izq', 8.8, 10.3, 2.9, 13.92, 4.83, 'ladrillo', LAD);
  for (let i = 1; i < N; i++) {
    const y = 2.1 + F * i;
    ventana('izq', 8.83, 10.27, y, y + 1.38, 4.82, {vidrio: vidrios[i], marco: MARCO, nx: 2, ny: 1});
  }
  ventana('izq', 8.7, 10.4, 0.05, 2.45, 4.84, {vidrio: 0x3c4448, marco: 0x2b2a28, nx: 2, ny: 1});
  // entrance canopy
  caja(2.6, 4.87, 2.6, 2.72, 8.4, 10.7, 'metal', 0x3a3b3d);
  caja(2.65, 2.73, 0, 2.6, 8.45, 8.53, 'metal', 0x3a3b3d);
  caja(2.65, 2.73, 0, 2.6, 10.57, 10.65, 'metal', 0x3a3b3d);
}
