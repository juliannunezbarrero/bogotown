export const medidas = { ancho: 17.8, fondo: 33.6, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c7f66, BR2 = 0x8a6a54, CO = 0xb3a78e, NEG = 0x1b1b1d, MARCO = 0x3a302b;
  const RO = 0x7d7a74, TOP = 15.0, PAR = 15.6, F = 0.3;
  const X0 = 4.1, X1 = 14.3;
  const vid = [0x8d979c, 0x59646b, 0xb4b8b6, 0x4a555c, 0x9da5a6, 0x6b767c];

  // ---------- Front block ----------
  caja(X0, X1, 0, 3.9, 1.5, 14.9, 'ladrillo', BR2);
  caja(X0, X1, 3.9, TOP - 0.04, F, 14.9, 'ladrillo', BR);
  cuad([X0, 3.9, F], [X1, 3.9, F], [X1, 3.9, 1.5], [X0, 3.9, 1.5], 'liso', 0x4a4540);
  // slightly splayed party walls, following the lot
  cuad([X0, 0, F], [2.27, 0, 14.9], [2.27, PAR, 14.9], [X0, PAR, F], 'ladrillo', BR2);
  cuad([X1, 0, F], [15.8, 0, 14.9], [15.8, PAR, 14.9], [X1, PAR, F], 'ladrillo', BR2);
  cuad([2.27, 0, 14.9], [15.8, 0, 14.9], [15.8, PAR, 14.9], [2.27, PAR, 14.9], 'ladrillo', BR2);
  cuad([X0, TOP, F], [X1, TOP, F], [15.8, TOP, 14.9], [2.27, TOP, 14.9], 'concreto', RO);

  // ---------- Middle neck between the two courts ----------
  caja(6.2, 13.1, 0, TOP, 14.9, 22.95, 'ladrillo', BR2);
  techo(6.2, 13.1, 14.9, 22.95, TOP + 0.02, 'concreto', RO);
  caja(6.2, 6.35, TOP, PAR, 14.9, 22.95, 'ladrillo', BR2);
  caja(12.95, 13.1, TOP, PAR, 14.9, 22.95, 'ladrillo', BR2);

  // ---------- Rear block ----------
  caja(1.3, 16.4, 0, TOP - 0.04, 22.95, 33.55, 'ladrillo', BR2);
  cuad([1.3, 0, 22.95], [0, 0, 33.6], [0, PAR, 33.6], [1.3, PAR, 22.95], 'ladrillo', BR2);
  cuad([16.4, 0, 22.95], [17.8, 0, 33.6], [17.8, PAR, 33.6], [16.4, PAR, 22.95], 'ladrillo', BR2);
  cuad([0, 0, 33.6], [17.8, 0, 33.6], [17.8, PAR, 33.6], [0, PAR, 33.6], 'ladrillo', BR);
  cuad([1.3, TOP, 22.95], [16.4, TOP, 22.95], [17.8, TOP, 33.6], [0, TOP, 33.6], 'concreto', RO);
  caja(1.3, 6.2, TOP - 0.1, PAR, 22.95, 23.1, 'ladrillo', BR2);
  caja(13.1, 16.4, TOP - 0.1, PAR, 22.95, 23.1, 'ladrillo', BR2);

  // ---------- Main facade: four floors, two pairs of windows ----------
  const xs = [5.1, 6.9, 9.9, 11.7];
  for (let j = 0; j < 4; j++) {
    const y = 4.95 + j * 2.6;
    for (let i = 0; i < 4; i++) {
      const a = xs[i];
      ventana('frente', a, a + 1.5, y, y + 1.5, F, {
        vidrio: vid[(i * 2 + j * 3 + (i > 1 ? 1 : 0)) % 6], marco: MARCO,
        grosor: 0.07, saliente: 0.05, nx: 2, ny: 1
      });
      // projecting brick sill
      caja(a - 0.08, a + 1.58, y - 0.12, y, F - 0.09, F + 0.05, 'ladrillo', 0x7d614e);
    }
  }

  // projecting brick pier on the right, narrow edge on the left
  caja(13.75, X1, 0, 15.9, -0.15, 1.5, 'ladrillo', BR2);
  caja(X0, 4.4, 3.9, 14.5, F - 0.1, F + 0.1, 'ladrillo', BR2);

  // beige concrete crown
  caja(X0, 13.75, 14.6, 15.7, 0.02, 0.5, 'concreto', CO);
  caja(X0, 13.75, 15.62, 15.74, -0.06, 0.55, 'concreto', 0x91887a);

  // ---------- Ground floor ----------
  caja(X0, X1, 0, 0.45, -0.7, 1.5, 'ladrillo', 0x85503f);
  caja(X0, X1, 0, 0.22, -1.05, -0.7, 'ladrillo', 0x85503f);
  caja(X0, 4.6, 0.45, 3.9, F, 1.5, 'ladrillo', BR);
  caja(8.75, 9.25, 0.45, 3.9, F, 1.5, 'ladrillo', BR);
  caja(X0, 13.75, 3.5, 3.95, F, 0.55, 'ladrillo', BR2);

  // recessed dark shopfronts
  pano('frente', 4.6, 8.75, 0.45, 3.9, 1.47, 'liso', 0x242223);
  pano('frente', 9.25, 13.75, 0.45, 3.9, 1.47, 'liso', 0x242223);
  const V = { vidrio: 0x2b3236, marco: NEG, nx: 2, ny: 1 };
  ventana('frente', 4.75, 6.9, 0.9, 3.3, 1.45, V);
  ventana('frente', 7.1, 8.6, 0.47, 3.1, 1.45, V);
  ventana('frente', 9.4, 10.9, 0.47, 3.1, 1.45, V);
  ventana('frente', 11.1, 13.6, 0.9, 3.3, 1.45, { vidrio: 0x2b3236, marco: NEG, nx: 3, ny: 1 });

  // black awnings
  const toldos = [[4.25, 8.85], [9.1, 13.7]];
  for (const [a, b] of toldos) {
    inclinado(a, b, 3.1, -1.2, 3.8, F, 'liso', NEG);
    cuad([a, 2.8, -1.2], [b, 2.8, -1.2], [b, 3.1, -1.2], [a, 3.1, -1.2], 'liso', 0x141416);
    for (const x of [a, b])
      cuad([x, 2.8, -1.2], [x, 3.1, -1.2], [x, 3.8, F], [x, 3.5, F], 'liso', NEG);
  }

  // signs
  caja(9.9, 12.4, 3.84, 4.26, 0.18, F, 'liso', NEG);
  aviso('frente', 9.95, 12.35, 3.87, 4.23, 0.16, 'BURGER MUSIC', { fondo: 0x1b1b1d, tinta: 0xe2432c });
  aviso('frente', 8.0, 9.7, 4.38, 4.66, F - 0.02, 'INTERIOR 4', { fondo: 0x9c7f66, tinta: 0x2e2824 });

  // ---------- Roof terrace ----------
  baranda('frente', 4.2, 13.7, 15.74, 0.3, { alto: 0.9, color: 0x9aa0a2, vidrio: 0xa9bcc0 });
  // glazed terrace room with sloping metal roof
  caja(8.0, 12.6, TOP, 17.3, 2.6, 6.6, 'metal', 0x6d7276);
  rejilla(8.1, 12.5, 15.2, 17.2, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 2.6, { vidrio: 0x7f9198, marco: 0x55595c });
  }, { margenX: 0.05, margenY: 0.05 });
  inclinado(7.8, 12.8, 17.3, 2.3, 17.8, 6.6, 'metal', 0x5b6064);
  cuad([8.0, 17.3, 2.6], [8.0, 17.3, 6.6], [8.0, 17.8, 6.6], [8.0, 17.34, 2.6], 'metal', 0x6d7276);
  cuad([12.6, 17.3, 2.6], [12.6, 17.3, 6.6], [12.6, 17.8, 6.6], [12.6, 17.34, 2.6], 'metal', 0x6d7276);
  // stair and lift housing
  caja(7.6, 11.4, TOP, 17.8, 6.6, 11.2, 'ladrillo', BR2);
  caja(7.5, 11.5, 17.75, 17.9, 6.6, 11.3, 'concreto', CO);
  // rear services
  caja(7.4, 10.4, TOP, 17.2, 25.5, 29, 'ladrillo', BR2);
  caja(7.3, 10.5, 17.15, 17.3, 25.4, 29.1, 'concreto', CO);

  // ---------- Rear facade and courts (inferred) ----------
  const W = (n) => ({ vidrio: vid[n % 6], marco: MARCO, nx: 2 });
  for (let j = 0; j < 5; j++) {
    const y = j === 0 ? 1.5 : 4.95 + (j - 1) * 2.6;
    const back = [1.3, 3.1, 5.9, 7.7, 10.4, 12.2, 14.9];
    back.forEach((a, i) => ventana('fondo', a, a + 1.5, y, y + 1.5, 33.6, W(i + j * 2)));
    ventana('izq', 16.4, 18.1, y, y + 1.5, 6.2, W(j));
    ventana('izq', 19.6, 21.3, y, y + 1.5, 6.2, W(j + 2));
    ventana('der', 16.4, 18.1, y, y + 1.5, 13.1, W(j + 1));
    ventana('der', 19.6, 21.3, y, y + 1.5, 13.1, W(j + 3));
    ventana('fondo', 3.3, 5.0, y, y + 1.5, 14.9, W(j + 4));
    ventana('fondo', 13.7, 15.2, y, y + 1.5, 14.9, W(j + 5));
    ventana('frente', 2.6, 4.3, y, y + 1.5, 22.95, W(j + 1));
    ventana('frente', 14.0, 15.5, y, y + 1.5, 22.95, W(j + 2));
  }
}
