export const medidas = { ancho: 16.6, fondo: 29.7, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbab4a5, BASE = 0xc4bca7, BLANCO = 0xdad8d1, LOSA = 0xa9a59a;
  const MARCO = 0x7b7062, VID = 0x39424a, CORT = 0x9da3a3, NEGRO = 0x1b1c1e, REJA = 0xd3ccb6;

  // ---------- Volumes ----------
  // ground level, set back under the upper floors
  caja(0.75, 12.2, 0, 4.7, 1.5, 10.8, 'liso', BASE);
  caja(2.1, 12.2, 0, 13.6, 10.8, 15.0, 'concreto', MURO);
  caja(0.75, 12.2, 0, 4.7, 15.0, 25.1, 'liso', BASE);
  // upper floors
  caja(0.4, 12.2, 4.7, 10.55, 1.2, 10.8, 'concreto', MURO);
  caja(0.4, 6.8, 10.55, 13.6, 1.2, 10.8, 'concreto', MURO);
  caja(6.8, 12.2, 10.55, 13.6, 2.8, 10.8, 'concreto', MURO);
  caja(11.9, 12.2, 10.55, 13.6, 1.2, 2.8, 'concreto', MURO);
  caja(0.4, 12.2, 4.7, 13.6, 15.0, 25.1, 'concreto', MURO);
  // shadow line / ledge between base and upper floors
  caja(0.36, 6.8, 4.66, 4.8, 1.15, 10.8, 'liso', 0x77726a);

  // lower annex on the right with terrace
  caja(12.2, 16.5, 0, 5.0, 1.5, 29.4, 'liso', BASE);
  caja(12.2, 16.5, 5.0, 5.12, 1.45, 1.7, 'liso', BLANCO);

  // ---------- Projecting central bay ----------
  caja(6.8, 11.9, 4.9, 10.55, 0.78, 1.2, 'liso', BLANCO);
  caja(6.8, 11.9, 4.9, 5.6, 0.5, 0.78, 'liso', BLANCO);
  caja(6.8, 11.9, 7.75, 8.45, 0.5, 0.78, 'liso', BLANCO);
  caja(6.8, 11.9, 10.5, 12.05, 0.5, 0.78, 'liso', BLANCO);
  caja(6.8, 6.98, 10.55, 12.05, 0.78, 1.2, 'liso', BLANCO);
  caja(11.72, 11.9, 10.55, 12.05, 0.78, 1.2, 'liso', BLANCO);
  // third floor: full-width glazing
  ventana('frente', 6.88, 11.82, 8.47, 10.48, 0.78, {vidrio: 0x2f363a, marco: 0x4a4540, nx: 2, ny: 1, grosor: 0.08});
  ventana('izq', 0.8, 1.18, 8.47, 10.48, 6.8, {vidrio: 0x2f363a, marco: 0x4a4540});
  ventana('der', 0.8, 1.18, 8.47, 10.48, 11.9, {vidrio: 0x2f363a, marco: 0x4a4540});
  baranda('frente', 6.85, 11.85, 8.45, 0.56, {alto: 0.6, color: 0x55524d, cada: 1.2});
  // second floor: white panels with central window
  ventana('frente', 8.15, 10.6, 5.65, 7.65, 0.78, {vidrio: VID, marco: 0x4a4540, nx: 2, ny: 1});
  for (let k = 1; k < 7; k++) {
    const y = 5.6 + k * 0.3;
    caja(6.85, 8.1, y, y + 0.03, 0.75, 0.78, 'liso', 0xb9b8b3);
    caja(10.65, 11.85, y, y + 0.03, 0.75, 0.78, 'liso', 0xb9b8b3);
  }
  baranda('frente', 6.85, 11.85, 5.6, 0.56, {alto: 0.65, color: 0x55524d, cada: 1.2});
  // fourth floor: recessed terrace behind the solid parapet
  ventana('frente', 6.95, 11.8, 10.65, 13.3, 2.8, {vidrio: 0x2f363a, marco: 0x5b544b, nx: 4, ny: 1});
  caja(9.3, 9.42, 12.05, 13.6, 0.58, 0.7, 'metal', 0x5b544b);

  // first level: large living-room window
  ventana('frente', 7.15, 11.5, 2.4, 4.45, 1.5, {vidrio: 0x343b3d, marco: MARCO, grosor: 0.12, saliente: 0.12, nx: 3, ny: 1});
  baranda('frente', 7.25, 11.4, 2.5, 1.4, {alto: 0.75, vidrio: 0x8c9a98, color: 0x8a867c});
  caja(7.05, 11.6, 2.28, 2.42, 1.34, 1.5, 'liso', BLANCO);

  // ---------- Left front windows ----------
  const niveles = [6.05, 8.95, 11.85];
  for (const y of niveles) {
    ventana('frente', 0.85, 4.95, y, y + 1.38, 1.2, {vidrio: VID, marco: MARCO, grosor: 0.12, saliente: 0.09, nx: 3, ny: 1});
  }
  // light curtains on the second floor
  pano('frente', 1.02, 2.2, 6.2, 7.28, 1.165, 'vidrio', CORT);
  ventana('frente', 0.95, 4.95, 3.05, 4.42, 1.5, {vidrio: 0x3c3a37, marco: MARCO, grosor: 0.14, saliente: 0.09, nx: 3, ny: 1});
  ventana('frente', 5.15, 6.6, 4.02, 4.42, 1.5, {vidrio: 0x25282a, marco: 0x4a4540});

  // annex window
  ventana('frente', 12.8, 15.5, 2.95, 4.4, 1.5, {vidrio: CORT, marco: 0xb5afa0, grosor: 0.09, nx: 2, ny: 1});

  // ---------- Semi-basement garage grilles ----------
  const garaje = (a0, a1, n) => {
    pano('frente', a0, a1, 0.12, 1.48, 1.48, 'liso', 0x25231f);
    for (let i = 0; i < 8; i++) {
      const y = 0.2 + i * 0.165;
      caja(a0, a1, y, y + 0.06, 1.41, 1.5, 'metal', REJA);
    }
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      const l = Math.max(a0, x - 0.04), r = Math.min(a1, x + 0.04);
      caja(l, r, 0.05, 1.5, 1.38, 1.5, 'metal', REJA);
    }
    caja(a0, a1, 1.46, 1.56, 1.38, 1.5, 'metal', REJA);
  };
  garaje(0.95, 6.5, 4);
  garaje(6.95, 12.0, 4);
  garaje(12.5, 16.25, 3);

  // ---------- Annex terrace ----------
  baranda('frente', 12.25, 16.45, 5.1, 1.58, {alto: 2.1, color: NEGRO, cada: 0.14});
  baranda('der', 1.6, 9.0, 5.0, 16.42, {alto: 2.2, color: NEGRO, cada: 0.25});
  caja(12.2, 16.5, 5.0, 7.2, 9.0, 9.2, 'liso', BASE);
  // light hipped skylight on the terrace
  const a = [13.0, 5.0, 5.2], b = [15.8, 5.0, 5.2], c = [15.8, 5.0, 8.4], d = [13.0, 5.0, 8.4], t = [14.4, 6.5, 6.8];
  cuad(a, b, t, t, 'liso', 0xc9cbca);
  cuad(b, c, t, t, 'liso', 0xc9cbca);
  cuad(c, d, t, t, 'liso', 0xc9cbca);
  cuad(d, a, t, t, 'liso', 0xc9cbca);

  // ---------- Left side ----------
  for (const y of niveles) {
    ventana('izq', 6.2, 8.2, y, y + 1.38, 0.4, {vidrio: 0x66717a, marco: MARCO, grosor: 0.1, nx: 2, ny: 1});
    ventana('izq', 12.0, 13.8, y, y + 1.38, 2.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 16.4, 18.6, y, y + 1.38, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 2, ny: 1});
    ventana('izq', 21.0, 23.2, y, y + 1.38, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 2, ny: 1});
  }
  ventana('izq', 6.2, 8.2, 3.05, 4.42, 0.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 16.4, 18.6, 3.05, 4.42, 0.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 21.0, 23.2, 3.05, 4.42, 0.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // entrance in the side recess
  ventana('izq', 11.9, 13.9, 0.05, 2.5, 2.1, {vidrio: 0x2b3032, marco: 0x4a4540, grosor: 0.1, nx: 2, ny: 1});
  caja(1.1, 2.1, 2.65, 2.85, 11.5, 14.3, 'liso', BLANCO);

  // ---------- Right side, above the annex ----------
  for (const y of niveles) {
    for (const z of [11.8, 17.0, 21.4]) {
      ventana('der', z, z + 2.0, y, y + 1.38, 12.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  ventana('der', 4.0, 6.4, 5.1, 7.3, 12.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Back ----------
  for (const y of [3.05, 6.05, 8.95, 11.85]) {
    for (const x of [1.4, 5.0, 8.6]) {
      ventana('fondo', x, x + 2.4, y, y + 1.38, 25.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  ventana('fondo', 13.1, 15.6, 2.4, 4.2, 29.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Roof: thin projecting slab ----------
  caja(0.05, 12.5, 13.6, 13.92, 0.5, 11.0, 'liso', LOSA);
  caja(1.95, 12.5, 13.6, 13.92, 11.0, 14.8, 'liso', LOSA);
  caja(0.2, 12.5, 13.6, 13.92, 14.8, 25.15, 'liso', LOSA);
  caja(0.05, 12.5, 13.8, 13.98, 0.45, 0.6, 'liso', 0xc9c6bd);
  techo(0.3, 12.2, 0.8, 10.8, 13.94, 'concreto', 0x85827b);
  techo(0.5, 12.2, 15.0, 24.9, 13.94, 'concreto', 0x85827b);
  // low rooftop elements
  caja(2.6, 7.2, 13.92, 14.3, 3.0, 6.0, 'liso', 0xbfc2c0);
  techo(2.8, 7.0, 3.2, 5.8, 14.32, 'vidrio', 0x7f8c92);
  caja(7.5, 11.2, 13.92, 14.5, 11.3, 14.5, 'concreto', MURO);
}
