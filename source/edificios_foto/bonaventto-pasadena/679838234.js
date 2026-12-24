export const medidas = { ancho: 9.0, fondo: 23.5, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e0, JUNTA = 0x9a9080, PARDO = 0x9c8161, OCRE = 0xd9ab55;
  const FASCIA = 0x9b8468, GRIS = 0xa9adb0, VID = 0x2b343c, MARCO = 0xe4ddcf;
  const REJA = 0xf2f0ea, LOSA = 0x99968e, SOMBRA = 0xcfcdc6;

  // thin strips on street-facing walls
  const H = (a0, a1, y, p) => caja(a0, a1, y - 0.025, y + 0.025, p - 0.015, p + 0.01, 'liso', JUNTA);
  const V = (x, y0, y1, p) => caja(x - 0.025, x + 0.025, y0, y1, p - 0.015, p + 0.01, 'liso', JUNTA);

  // ---------- ground floor volumes ----------
  caja(0, 4.9, 0, 2.7, 2.4, 14, 'liso', BLANCO);
  caja(4.9, 9, 0, 2.75, 0.6, 14, 'liso', BLANCO);

  // ---------- upper floor volumes (three steps) ----------
  caja(0, 3, 2.65, 5.22, 1.9, 14, 'liso', BLANCO);
  caja(3, 4.9, 2.65, 5.22, 0.9, 14, 'liso', BLANCO);
  caja(4.9, 9, 2.7, 5.22, 0.45, 14, 'liso', BLANCO);
  // right bay: front skin around the deep window recess
  const rx0 = 5.4, rx1 = 8.3, ry0 = 3.2, ry1 = 4.92;
  caja(4.9, rx0, 2.7, 5.22, 0, 0.45, 'liso', BLANCO);
  caja(rx1, 9, 2.7, 5.22, 0, 0.45, 'liso', BLANCO);
  caja(rx0, rx1, 2.7, ry0, 0, 0.45, 'liso', BLANCO);
  caja(rx0, rx1, ry1, 5.22, 0, 0.45, 'liso', BLANCO);

  // recess surround moulding
  caja(rx0 - 0.1, rx0, ry0 - 0.1, ry1 + 0.1, -0.06, 0.05, 'liso', MARCO);
  caja(rx1, rx1 + 0.1, ry0 - 0.1, ry1 + 0.1, -0.06, 0.05, 'liso', MARCO);
  caja(rx0, rx1, ry1, ry1 + 0.1, -0.06, 0.05, 'liso', MARCO);
  caja(rx0 - 0.15, rx1 + 0.15, ry0 - 0.12, ry0, -0.1, 0.05, 'liso', MARCO);
  // recessed window: narrow - wide - narrow
  const wy0 = ry0 + 0.06, wy1 = ry1 - 0.14;
  ventana('frente', 5.45, 5.9, wy0, wy1, 0.45, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 5.9, 7.7, wy0, wy1, 0.45, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 7.7, 8.25, wy0, wy1, 0.45, {vidrio: VID, marco: MARCO, grosor: 0.06});
  for (let i = 1; i < 5; i++) {
    const y = wy0 + (wy1 - wy0) * i / 5;
    caja(5.5, 5.85, y - 0.01, y + 0.01, 0.38, 0.45, 'metal', REJA);
  }
  caja(5.665, 5.685, wy0, wy1, 0.38, 0.45, 'metal', REJA);

  // panel joints, right bay
  H(4.9, rx0 - 0.1, 3.85, 0);
  H(rx1 + 0.1, 9, 3.85, 0);
  H(4.9, 9, 2.94, 0);
  V(5.08, 2.94, 5.2, 0);
  V(8.97, 2.7, 5.2, 0);
  for (const x of [6.35, 7.4]) {
    V(x, 2.72, 3.08, 0);
    V(x, 5.02, 5.2, 0);
  }
  // left return of the right bay
  caja(4.885, 4.91, 3.83, 3.88, 0, 0.9, 'liso', JUNTA);
  caja(4.885, 4.91, 2.7, 5.2, 0, 0.04, 'liso', JUNTA);

  // panel joints, middle section
  H(3, 4.9, 4.32, 0.9);
  H(3, 4.9, 3.62, 0.9);
  V(3.03, 3.1, 5.2, 0.9);
  V(3.95, 3.1, 5.2, 0.9);
  caja(2.985, 3.01, 4.295, 4.345, 0.9, 1.9, 'liso', JUNTA);
  caja(2.985, 3.01, 3.595, 3.645, 0.9, 1.9, 'liso', JUNTA);

  // panel joints, left section
  H(0, 0.4, 4.15, 1.9);
  H(2.55, 3, 4.15, 1.9);
  V(0.75, 3.1, 3.46, 1.9);
  V(1.75, 3.1, 3.46, 1.9);
  V(2.72, 3.1, 5.2, 1.9);
  V(0.75, 4.92, 5.2, 1.9);
  V(1.75, 4.92, 5.2, 1.9);

  // granular brown bands at the foot of the overhangs
  caja(0, 2.96, 2.66, 3.1, 1.86, 1.95, 'concreto', PARDO);
  caja(2.96, 4.9, 2.66, 3.1, 0.86, 0.95, 'concreto', PARDO);
  caja(2.96, 3.02, 2.66, 3.1, 0.95, 1.9, 'concreto', PARDO);
  caja(0, 2.95, 2.61, 2.67, 1.84, 2.0, 'liso', BLANCO);
  caja(2.94, 4.9, 2.61, 2.67, 0.84, 1.0, 'liso', BLANCO);
  caja(4.9, 9, 2.32, 2.7, 0.56, 0.65, 'concreto', 0x8f7253);

  // upper left window: large pane + gridded sash
  caja(0.4, 2.55, 3.46, 3.56, 1.76, 1.95, 'liso', MARCO);
  caja(0.42, 0.52, 3.56, 4.9, 1.82, 1.95, 'liso', MARCO);
  caja(2.43, 2.53, 3.56, 4.9, 1.82, 1.95, 'liso', MARCO);
  caja(0.52, 2.43, 4.8, 4.9, 1.82, 1.95, 'liso', MARCO);
  ventana('frente', 0.52, 1.75, 3.56, 4.8, 1.9, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 1.75, 2.43, 3.56, 4.8, 1.9, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 5});

  // ---------- ground floor openings ----------
  // white security grille: bars, rails and a fan motif
  const reja = (a0, a1, y0, y1, p, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.1, p - 0.04, 'metal', REJA);
    }
    for (const t of [0.02, 0.5, 0.82, 0.98]) {
      const y = y0 + (y1 - y0) * t;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.11, p - 0.04, 'metal', REJA);
    }
  };
  const abanico = (cx, cy, r, p) => {
    const n = 10, z = p - 0.115;
    for (const q of [r, r * 0.55]) {
      for (let i = 0; i < n; i++) {
        const a = Math.PI * i / n, b = Math.PI * (i + 1) / n, s = q - 0.03;
        cuad([cx + q * Math.cos(a), cy + q * Math.sin(a), z],
             [cx + q * Math.cos(b), cy + q * Math.sin(b), z],
             [cx + s * Math.cos(b), cy + s * Math.sin(b), z],
             [cx + s * Math.cos(a), cy + s * Math.sin(a), z], 'metal', REJA);
      }
    }
  };

  // left: wide grilled window over a panelled base
  ventana('frente', 0.15, 2.8, 0.95, 2.35, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 3});
  reja(0.22, 2.73, 1.02, 2.28, 2.4, 20);
  abanico(0.85, 1.05, 0.42, 2.4);
  abanico(2.1, 1.05, 0.42, 2.4);
  caja(0.1, 2.85, 0.86, 0.95, 2.28, 2.45, 'liso', MARCO);
  V(1.05, 0.05, 0.86, 2.4);
  V(1.95, 0.05, 0.86, 2.4);
  caja(1.3, 1.75, 2.42, 2.56, 2.36, 2.42, 'metal', 0x24282a);

  // entrance: steps, white door with glass and grille
  caja(3.05, 4.75, 0, 0.17, 1.65, 2.42, 'concreto', 0xc4beb2);
  caja(3.15, 4.65, 0.17, 0.34, 1.98, 2.42, 'concreto', 0xcdc7bb);
  caja(3.33, 3.43, 0.34, 2.45, 2.3, 2.42, 'liso', MARCO);
  caja(4.35, 4.45, 0.34, 2.45, 2.3, 2.42, 'liso', MARCO);
  caja(3.33, 4.45, 2.4, 2.5, 2.3, 2.42, 'liso', MARCO);
  caja(3.43, 4.35, 0.34, 0.6, 2.35, 2.42, 'liso', 0xdedbd2);
  ventana('frente', 3.43, 4.35, 0.6, 2.4, 2.4, {vidrio: VID, marco: REJA, grosor: 0.08});
  reja(3.52, 4.26, 0.68, 2.32, 2.4, 7);
  abanico(3.89, 0.72, 0.34, 2.4);
  caja(4.2, 4.26, 1.3, 1.45, 2.26, 2.35, 'metal', 0x8b8778);
  // porch ceiling lamp
  caja(3.78, 4.0, 2.54, 2.66, 1.5, 1.72, 'metal', 0x33312e);

  // right: large grilled window
  ventana('frente', 5.4, 8.4, 0.85, 2.22, 0.6, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 4});
  reja(5.48, 8.32, 0.94, 2.14, 0.6, 24);
  abanico(6.15, 0.97, 0.42, 0.6);
  abanico(7.65, 0.97, 0.42, 0.6);
  caja(5.33, 8.47, 0.75, 0.85, 0.48, 0.65, 'liso', MARCO);
  V(8.75, 0.05, 2.32, 0.6);
  H(4.9, 9, 0.5, 0.6);

  // globe wall lamp
  caja(5.07, 5.13, 2.05, 2.1, 0.35, 0.62, 'metal', 0x444444);
  caja(5.0, 5.2, 2.1, 2.3, 0.28, 0.48, 'liso', 0xf3f2ec);
  caja(5.03, 5.17, 2.07, 2.33, 0.31, 0.45, 'liso', 0xf3f2ec);
  // security camera under the bay
  caja(5.12, 5.2, 2.6, 2.71, 0.12, 0.3, 'metal', 0x2a2a2a);

  // white downpipe in the corner between middle section and right bay
  caja(4.76, 4.87, 2.6, 5.05, 0.78, 0.9, 'liso', 0xeeeeea);
  caja(4.76, 4.87, 4.95, 5.24, 0.5, 0.9, 'liso', 0xeeeeea);
  caja(4.76, 4.92, 2.5, 2.62, 0.6, 0.9, 'liso', 0xeeeeea);
  caja(4.8, 4.91, 0, 2.6, 0.6, 0.71, 'liso', 0xeeeeea);

  // ---------- projecting eaves / stepped fascia ----------
  const tramos = [
    [0, 2.75, 1.5],
    [2.75, 4.6, 0.5],
    [4.6, 9, -0.4]
  ];
  for (const [a, b, z] of tramos) {
    caja(a, b, 5.2, 5.32, z, 14, 'liso', 0xdcdcd8);        // white soffit slab
    caja(a, b, 5.32, 5.62, z + 0.15, 13.85, 'liso', BLANCO); // roof body
    techo(a, b, z + 0.15, 13.85, 5.63, 'concreto', LOSA);
  }
  // front fascias
  caja(0, 2.75, 5.32, 5.88, 1.5, 1.65, 'liso', OCRE);
  caja(2.75, 4.6, 5.32, 5.88, 0.5, 0.65, 'liso', OCRE);
  caja(4.6, 5.85, 5.32, 5.88, -0.4, -0.25, 'liso', OCRE);
  caja(5.85, 9, 5.32, 5.88, -0.4, -0.25, 'concreto', FASCIA);
  // returns of each step
  caja(2.75, 2.9, 5.32, 5.88, 0.65, 1.65, 'liso', OCRE);
  caja(4.6, 4.75, 5.32, 5.88, -0.25, 0.65, 'liso', OCRE);
  // pale corner strips
  caja(2.73, 2.79, 5.3, 5.89, 0.48, 0.54, 'liso', SOMBRA);
  caja(4.58, 4.64, 5.3, 5.89, -0.42, -0.36, 'liso', SOMBRA);
  // metal copings
  caja(0, 2.75, 5.88, 5.95, 1.46, 1.7, 'metal', GRIS);
  caja(2.71, 4.6, 5.88, 5.95, 0.46, 0.7, 'metal', GRIS);
  caja(4.56, 9, 5.88, 5.95, -0.44, -0.2, 'metal', GRIS);
  caja(2.71, 2.93, 5.88, 5.95, 0.7, 1.7, 'metal', GRIS);
  caja(4.56, 4.78, 5.88, 5.95, -0.2, 0.7, 'metal', GRIS);
  // side and rear parapets
  caja(0, 0.15, 5.32, 5.88, 1.65, 14, 'liso', BLANCO);
  caja(8.85, 9, 5.32, 5.88, -0.25, 14, 'liso', BLANCO);
  caja(0.15, 8.85, 5.32, 5.88, 13.85, 14, 'liso', BLANCO);

  // rooftop skylight over the stairwell
  caja(3.4, 5.0, 5.6, 5.78, 7, 9, 'concreto', 0xb9b6ae);
  techo(3.5, 4.9, 7.1, 8.9, 5.8, 'vidrio', 0x6f8790);

  // ---------- rear of main block ----------
  ventana('fondo', 5.0, 6.5, 3.6, 4.8, 14, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.0, 8.5, 3.6, 4.8, 14, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.2, 3.0, 3.6, 4.8, 14, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.2, 8.2, 0.1, 2.3, 14, {vidrio: VID, marco: MARCO, nx: 4});

  // ---------- single-storey rear wing around the patio ----------
  caja(0, 4.3, 0, 2.8, 14, 20.4, 'liso', BLANCO);
  caja(0, 9, 0, 2.8, 20.4, 23.4, 'liso', BLANCO);
  techo(0.12, 4.18, 14, 20.5, 2.82, 'concreto', LOSA);
  techo(0.12, 8.88, 20.52, 23.28, 2.82, 'concreto', LOSA);
  caja(0, 0.12, 2.8, 3.0, 14, 23.4, 'liso', BLANCO);
  caja(4.18, 4.3, 2.8, 3.0, 14, 20.52, 'liso', BLANCO);
  caja(4.3, 9, 2.8, 3.0, 20.4, 20.52, 'liso', BLANCO);
  caja(8.88, 9, 2.8, 3.0, 20.52, 23.4, 'liso', BLANCO);
  caja(0.12, 8.88, 2.8, 3.0, 23.28, 23.4, 'liso', BLANCO);
  ventana('der', 14.8, 16.6, 0.95, 2.25, 4.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 17.6, 19.4, 0.95, 2.25, 4.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 5.0, 6.0, 0.05, 2.25, 20.4, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.6, 8.4, 0.95, 2.25, 20.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.5, 2.7, 1.5, 2.2, 23.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.2, 7.4, 1.5, 2.2, 23.4, {vidrio: VID, marco: MARCO, nx: 2});
}
