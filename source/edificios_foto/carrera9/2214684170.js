export const medidas = { ancho: 33.0, fondo: 26.6, alto: 23.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbc1a2, LADR = 0xab6d50, OLIVA = 0x858054, VERDE = 0x5f7454, VERDEO = 0x28492f;
  const LOSA = 0xc8c2b0, JUNTA = 0x9c9478, MARCO = 0xdcdcd6, VID = 0x5f7486, RIEL = 0x8f9496, GRAVA = 0x85827a;
  const N = 8, H = 2.6, B = 0.5, YR = 21.3, YP = 21.9, R = 32.9, L = 0.1;
  const F = i => B + H * i;
  const V = (nx) => ({ vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });

  // ---------- main volumes ----------
  caja(1.4, 30.3, 0, YR, 0.7, 18.6, 'concreto', CREMA);
  caja(30.3, R, 0, YR, 1.9, 9.8, 'concreto', CREMA);
  caja(30.3, R, 0, YR, 12.8, 25.2, 'concreto', CREMA);
  caja(15, 30.3, 0, YR, 18.6, 22.5, 'concreto', CREMA);
  caja(15, 22.1, 0, YR, 22.5, 25.2, 'concreto', CREMA);
  caja(26, 30.3, 0, YR, 22.5, 25.2, 'concreto', CREMA);

  // oblique left end
  cuad([1.4, 0, 0], [L, 0, 4.1], [L, YP, 4.1], [1.4, YP, 0], 'concreto', CREMA);
  cuad([L, 0, 4.1], [L, 0, 14.6], [L, YP, 14.6], [L, YP, 4.1], 'concreto', CREMA);
  cuad([L, 0, 14.6], [1.4, 0, 18.6], [1.4, YP, 18.6], [L, YP, 14.6], 'concreto', CREMA);
  cuad([1.4, YR, 0], [L, YR, 4.1], [L, YR, 14.6], [1.4, YR, 18.6], 'concreto', GRAVA);

  // facade strips in front of the core; the two balcony bays stay recessed
  const tiras = [
    [1.4, 2.9, 'concreto', CREMA], [2.9, 6.0, 'liso', VERDE], [6.0, 7.7, 'ladrillo', LADR],
    [14.2, 16.2, 'ladrillo', LADR], [16.2, 19.3, 'liso', OLIVA], [19.3, 21.3, 'ladrillo', LADR],
    [25.6, 27.5, 'ladrillo', LADR], [27.5, 28.9, 'liso', OLIVA], [28.9, 30.3, 'concreto', CREMA]
  ];
  for (const t of tiras) caja(t[0], t[1], 0, YP, 0, 0.7, t[2], t[3]);

  // ---------- roof ----------
  techo(1.4, 30.3, 0.7, 18.6, YR + 0.02, 'concreto', GRAVA);
  techo(30.3, R, 1.9, 9.8, YR + 0.02, 'concreto', GRAVA);
  techo(30.3, R, 12.8, 25.2, YR + 0.02, 'concreto', GRAVA);
  techo(15, 30.3, 18.6, 22.5, YR + 0.02, 'concreto', GRAVA);
  techo(15, 22.1, 22.5, 25.2, YR + 0.02, 'concreto', GRAVA);
  techo(26, 30.3, 22.5, 25.2, YR + 0.02, 'concreto', GRAVA);
  const pret = (x0, x1, z0, z1) => caja(x0, x1, YR, YP, z0, z1, 'concreto', CREMA);
  pret(7.7, 14.2, 0.7, 0.9); pret(21.3, 25.6, 0.7, 0.9);
  pret(30.3, R, 1.9, 2.1); pret(R - 0.2, R, 2.1, 9.8); pret(30.3, R - 0.2, 9.6, 9.8);
  pret(30.1, 30.3, 9.8, 12.8); pret(30.3, R, 12.8, 13.0); pret(R - 0.2, R, 13.0, 25.2);
  pret(26, R - 0.2, 25.0, 25.2); pret(26, 26.2, 22.5, 25.0); pret(22.1, 26, 22.3, 22.5);
  pret(21.9, 22.1, 22.5, 25.2); pret(15, 21.9, 25.0, 25.2); pret(15, 15.2, 18.6, 25.0);
  pret(1.4, 15, 18.4, 18.6);
  caja(23.5, 28.5, YR, 23.7, 9.6, 13.4, 'liso', 0xdedbd0);
  caja(23.3, 28.7, 23.7, 23.9, 9.4, 13.6, 'concreto', LOSA);

  // canopies crowning the bays
  caja(7.5, 14.4, YP, 22.45, -1.0, 1.3, 'concreto', CREMA);
  caja(7.45, 14.45, 22.45, 22.55, -1.05, 1.35, 'metal', 0x6d6a62);
  caja(21.1, 25.8, YP, 22.45, -1.0, 1.3, 'concreto', CREMA);
  caja(21.05, 25.85, 22.45, 22.55, -1.05, 1.35, 'metal', 0x6d6a62);

  // ---------- bay columns and brick infill ----------
  caja(7.7, 8.0, 0, YP, -0.3, 0.7, 'concreto', CREMA);
  caja(10.9, 11.12, 0, YP, -0.05, 0.7, 'concreto', CREMA);
  caja(13.9, 14.2, 0, YP, -0.3, 0.7, 'concreto', CREMA);
  caja(21.3, 21.6, 0, YP, -0.3, 0.7, 'concreto', CREMA);
  pano('frente', 8.0, 8.7, 0, YR, 0.68, 'ladrillo', LADR);
  pano('frente', 13.3, 13.9, 0, YR, 0.68, 'ladrillo', LADR);

  // ---------- balcony helper ----------
  const balcon = (x0, x1, y, malla) => {
    caja(x0, x1, y - 0.27, y + 0.25, -0.95, 0.7, 'concreto', LOSA);
    const o = { alto: 0.8, color: RIEL, cada: 1.2 };
    baranda('frente', x0 + 0.05, x1 - 0.05, y + 0.25, -0.9, o);
    baranda('izq', -0.88, -0.02, y + 0.25, x0 + 0.05, o);
    baranda('der', -0.88, -0.02, y + 0.25, x1 - 0.05, o);
    if (malla) pano('frente', x0 + 0.08, x1 - 0.08, y + 0.25, y + 0.98, -0.88, 'liso', 0x34383a);
    else for (const h of [0.5, 0.76])
      caja(x0 + 0.05, x1 - 0.05, y + h, y + h + 0.035, -0.91, -0.88, 'metal', RIEL);
  };

  // corner balcony outline (oblique)
  const esq = [[30.3, -0.3], [32.0, 0.1], [R, 1.9]];
  const losaEsq = (y0, y1, col) => {
    for (const y of [y0, y1])
      cuad([30.3, y, -0.3], [32.0, y, 0.1], [R, y, 1.9], [30.3, y, 1.9], 'concreto', col);
    for (let k = 0; k < 2; k++) {
      const a = esq[k], b = esq[k + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', col);
    }
    cuad([30.3, y0, -0.3], [30.3, y0, 0], [30.3, y1, 0], [30.3, y1, -0.3], 'concreto', col);
  };
  const rielEsq = (y) => {
    for (let k = 0; k < 2; k++) {
      const a = esq[k], b = esq[k + 1];
      for (const h of [0.25, 0.5, 0.77])
        cuad([a[0], y + h, a[1]], [b[0], y + h, b[1]], [b[0], y + h + 0.05, b[1]], [a[0], y + h + 0.05, a[1]], 'metal', RIEL);
      for (const t of [0.02, 0.5, 0.96]) {
        const s = t + 0.025;
        const px = a[0] + (b[0] - a[0]) * t, pz = a[1] + (b[1] - a[1]) * t;
        const qx = a[0] + (b[0] - a[0]) * s, qz = a[1] + (b[1] - a[1]) * s;
        cuad([px, y, pz], [qx, y, qz], [qx, y + 0.82, qz], [px, y + 0.82, pz], 'metal', RIEL);
      }
    }
  };

  // ---------- right side: coloured strips ----------
  const PD = R + 0.015;
  pano('der', 4.1, 7.4, 0, YP - 0.1, PD, 'liso', OLIVA);
  pano('der', 15.3, 18.1, 0, YP - 0.1, PD, 'liso', OLIVA);
  pano('der', 18.1, 25.2, 0, YP - 0.1, PD, 'ladrillo', LADR);
  pano('der', 9.8, 12.8, 0, YR, 30.32, 'ladrillo', 0xb0663f);
  caja(30.3, R, 0, 1.3, 9.8, 12.8, 'ladrillo', LADR);

  // back: olive window strips and brick
  pano('fondo', 3.0, 6.2, 0, YR, 18.62, 'liso', OLIVA);
  pano('fondo', 6.2, 10.6, 0, YR, 18.62, 'ladrillo', LADR);
  pano('fondo', 10.6, 13.6, 0, YR, 18.62, 'liso', OLIVA);
  pano('fondo', 16.8, 20.2, 0, YR, 25.22, 'liso', OLIVA);
  pano('fondo', 27.6, 31.0, 0, YR, 25.22, 'liso', OLIVA);
  pano('izq', 20.4, 23.4, 0, YR, 14.98, 'liso', OLIVA);

  // dark green spandrels, lower left strip
  pano('frente', 2.9, 6.0, F(0) + 2.22, F(1) + 0.9, -0.012, 'liso', VERDEO);
  pano('frente', 2.9, 6.0, F(1) + 2.22, F(2) + 0.9, -0.012, 'liso', VERDEO);
  pano('frente', 2.9, 6.0, 0, F(0) + 0.9, -0.012, 'liso', 0x7f7e62);

  // ---------- storeys ----------
  for (let i = 0; i < N; i++) {
    const y = F(i), a = y + 0.95, b = y + 2.2;

    // front: paired windows with brick sills
    for (const x of [2.9, 16.2]) {
      ventana('frente', x + 0.06, x + 1.49, a, b, 0, V(2));
      ventana('frente', x + 1.61, x + 3.04, a, b, 0, V(2));
      caja(x, x + 3.1, a - 0.1, a, -0.07, 0, 'ladrillo', 0x9a5a42);
      pano('frente', x + 1.1, x + 1.38, y + 0.2, y + 0.32, -0.02, 'liso', 0xa39d78);
      pano('frente', x + 1.66, x + 1.94, y + 0.2, y + 0.32, -0.02, 'liso', 0xa39d78);
    }
    ventana('frente', 27.56, 28.84, a, b, 0, V(2));
    caja(27.5, 28.9, a - 0.1, a, -0.07, 0, 'ladrillo', 0x9a5a42);
    // kitchen vents on the brick
    pano('frente', 26.75, 27.2, y + 1.15, y + 1.65, -0.02, 'metal', 0x6a6d6c);
    pano('frente', 13.45, 13.75, y + 0.5, y + 0.78, 0.65, 'liso', 0xd9d5c6);

    // bay 1: door on the left, large window on the right
    const y0 = y + 0.28, ym = y + 0.9, y1 = y + 2.25;
    ventana('frente', 8.72, 10.88, ym, y1, 0.68, V(2));
    ventana('frente', 8.72, 10.88, y0, ym, 0.68, V(1));
    ventana('frente', 11.14, 13.28, ym, y1, 0.68, V(2));
    ventana('frente', 11.14, 13.28, y0, ym, 0.68, V(1));
    // bay 2: two large windows
    ventana('frente', 21.64, 23.55, ym, y1, 0.68, V(2));
    ventana('frente', 21.64, 23.55, y0, ym, 0.68, V(1));
    ventana('frente', 23.67, 25.56, ym, y1, 0.68, V(2));
    ventana('frente', 23.67, 25.56, y0, ym, 0.68, V(1));

    // balconies alternate: half width / full width
    if (i > 0) {
      if (i % 2 === 1) balcon(7.5, 11.05, y, i === 1);
      else {
        balcon(7.5, 14.4, y, false);
        balcon(21.1, 25.75, y, false);
      }
    }

    // corner balcony
    losaEsq(i === 0 ? 0 : y - 0.27, y + 0.25, LOSA);
    rielEsq(y + 0.25);
    ventana('frente', 30.5, 32.0, y + 0.28, y + 2.25, 1.9, V(2));

    // right side, front block
    ventana('der', 4.17, 5.69, a, b, PD, V(2));
    ventana('der', 5.81, 7.33, a, b, PD, V(2));
    caja(R, R + 0.08, a - 0.1, a, 4.1, 7.4, 'ladrillo', 0x9a5a42);
    // recess
    if (i > 0) ventana('der', 10.4, 12.2, a, b, 30.32, V(2));
    // right side, rear block
    ventana('der', 15.37, 16.64, a, b, PD, V(2));
    ventana('der', 16.76, 18.03, a, b, PD, V(2));
    caja(R, R + 0.08, a - 0.1, a, 15.3, 18.1, 'ladrillo', 0x9a5a42);
    ventana('der', 18.9, 21.5, y + 0.4, y + 2.25, PD, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
    ventana('der', 22.7, 23.7, a, b, PD, V(1));

    // left side
    ventana('izq', 6.0, 7.5, a, b, L, V(1));
    ventana('izq', 11.0, 12.5, a, b, L, V(1));

    // back
    ventana('fondo', 3.1, 6.1, a, b, 18.62, V(2));
    ventana('fondo', 7.2, 9.6, y + 0.4, y + 2.25, 18.62, V(2));
    ventana('fondo', 10.7, 13.5, a, b, 18.62, V(2));
    ventana('fondo', 16.9, 20.1, a, b, 25.22, V(2));
    ventana('fondo', 27.7, 30.9, a, b, 25.22, V(2));
    ventana('izq', 20.5, 23.3, a, b, 14.98, V(2));

    // concrete panel joints
    const j = y + 2.5, k = j + 0.035;
    pano('frente', 1.4, 2.9, j, k, -0.012, 'liso', JUNTA);
    pano('frente', 28.9, 30.3, j, k, -0.012, 'liso', JUNTA);
    pano('der', 1.9, 4.1, j, k, PD, 'liso', JUNTA);
    pano('der', 7.4, 9.8, j, k, PD, 'liso', JUNTA);
    pano('der', 12.8, 15.3, j, k, PD, 'liso', JUNTA);
    pano('frente', 30.35, R, j, k, 12.785, 'liso', JUNTA);
    pano('izq', 4.1, 14.6, j, k, L - 0.015, 'liso', JUNTA);
  }

  // corner roof slab
  losaEsq(YR + 0.1, YP + 0.05, CREMA);
}
