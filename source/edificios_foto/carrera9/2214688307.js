export const medidas = { ancho: 15.9, fondo: 34.1, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADRILLO = 0xb9694a, GRIS = 0x9d988c, GRIS2 = 0x8b877d, BLANCO = 0xe6e6e1;
  const TECHO = 0xc9cac6, VIDRIO = 0x3b4752, MARCO = 0xdedfdb, NEGRO = 0x2b2b2d;
  const W = 15.9, N = 5, P = 2.4;
  const Z0 = 0.1, Z1 = 33.95, XE = 0.25;
  const EAVE = 12.5, RIDGE = 14.1, HI = 13.94, CORE = 13.6;

  // central core, set back at the front and the back
  caja(6.35, 9.55, 0, CORE, 3.5, 30.6, 'concreto', GRIS2);
  techo(6.35, 9.55, 3.5, 30.6, CORE + 0.01, 'liso', TECHO);
  // low raised roof lights over the stairs
  caja(6.6, 9.3, CORE, 14.4, 6.5, 10.5, 'liso', BLANCO);
  caja(6.6, 9.3, CORE, 14.4, 23.6, 27.6, 'liso', BLANCO);

  // two wings, mirrored about the centre
  for (let s = 0; s < 2; s++) {
    const m = x => s === 0 ? x : W - x;
    const bx = (a, b, y0, y1, z0, z1, mat, c) =>
      caja(Math.min(m(a), m(b)), Math.max(m(a), m(b)), y0, y1, z0, z1, mat, c);
    const cara = s === 0 ? 'izq' : 'der';

    bx(XE, 6.4, 0, EAVE, Z0 + 0.05, Z1 - 0.05, 'ladrillo', LADRILLO);

    // grey gable walls, front and back
    for (const z of [Z0, Z1]) {
      const back = z === Z1;
      const zi = back ? 30.6 : 3.5;
      const zt = back ? z + 0.03 : z - 0.03;
      cuad([m(XE), 0, z], [m(7.1), 0, z], [m(7.1), RIDGE, z], [m(XE), EAVE, z], 'concreto', GRIS);
      // oblique wall of the central recess
      cuad([m(7.1), 0, z], [m(6.4), 0, zi], [m(6.4), HI, zi], [m(7.1), RIDGE, z], 'concreto', GRIS2);
      // white flashing along the slope
      cuad([m(XE), EAVE - 0.16, zt], [m(7.1), RIDGE - 0.16, zt], [m(7.1), RIDGE, zt], [m(XE), EAVE, zt], 'liso', BLANCO);
      cuad([m(XE), EAVE, zt], [m(7.1), RIDGE, zt], [m(7.1), RIDGE, z], [m(XE), EAVE, z], 'liso', BLANCO);
      // roof corner beside the recess
      cuad([m(6.4), HI, z], [m(7.1), RIDGE, z], [m(6.75), (HI + RIDGE) / 2, (z + zi) / 2], [m(6.4), HI, zi], 'liso', TECHO);
      // closes the small return at the brick side
      cuad([m(XE), 0, z], [m(XE), 0, back ? z - 0.06 : z + 0.06], [m(XE), EAVE, back ? z - 0.06 : z + 0.06], [m(XE), EAVE, z], 'concreto', GRIS);
    }

    // sloping roof and its inner upstand
    cuad([m(XE), EAVE, Z0], [m(6.4), HI, Z0], [m(6.4), HI, Z1], [m(XE), EAVE, Z1], 'liso', TECHO);
    cuad([m(6.4), EAVE, 3.5], [m(6.4), EAVE, 30.6], [m(6.4), HI, 30.6], [m(6.4), HI, 3.5], 'liso', BLANCO);

    // eaves gutter and white vertical strips
    bx(0.1, 0.35, EAVE - 0.14, EAVE + 0.06, Z0, Z1, 'liso', BLANCO);
    bx(0.16, 0.3, 0, EAVE - 0.1, Z0, 0.32, 'liso', BLANCO);
    bx(0.16, 0.3, 0, EAVE - 0.1, 16.87, 17.17, 'liso', BLANCO);
    bx(0.16, 0.3, 0, EAVE - 0.1, 33.73, Z1, 'liso', BLANCO);

    // gable windows: tall + small high one, then another tall one
    for (let i = 0; i < N; i++) {
      const y0 = 1.05 + i * P, y1 = 2.5 + i * P;
      for (const f of ['frente', 'fondo']) {
        const p = f === 'frente' ? Z0 : Z1;
        const v = (a, b, ya, yb) => ventana(f, Math.min(m(a), m(b)), Math.max(m(a), m(b)), ya, yb, p,
          { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05 });
        v(2.88, 3.36, y0, y1);
        v(3.38, 3.98, y1 - 0.5, y1);
        v(4.7, 5.2, y0, y1);
      }
    }

    // long brick facades: two mirrored halves
    const xp = m(XE);
    for (let h = 0; h < 2; h++) {
      const zz = (a, b) => h === 0 ? [a, b] : [34.04 - b, 34.04 - a];
      // rendered top storey of the balcony bay
      const g = zz(6.25, 10.75);
      bx(0.19, 0.3, 4 * P + 0.1, EAVE - 0.14, g[0], g[1], 'concreto', GRIS);

      for (let i = 0; i < N; i++) {
        const b = i * P;
        for (const w of [[1.5, 2.9], [3.9, 5.3], [11.7, 13.1], [14.1, 15.5]]) {
          const q = zz(w[0], w[1]);
          ventana(cara, q[0], q[1], b + 1.05, b + 2.5, xp,
            { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2 });
        }
        for (const w of [[6.5, 8.3], [8.7, 10.5]]) {
          const q = zz(w[0], w[1]);
          ventana(cara, q[0] + 0.1, q[1] - 0.1, b + 0.22, b + 2.3, i === 4 ? m(0.19) : xp,
            { vidrio: VIDRIO, marco: i === 4 ? MARCO : 0x55534f, grosor: 0.06, saliente: 0.05, nx: 2 });
          if (i > 0) {
            bx(0.1, 0.3, b + 0.06, b + 0.18, q[0], q[1], 'concreto', GRIS);
            baranda(cara, q[0], q[1], b + 0.18, m(0.15), { alto: 0.95, color: NEGRO, cada: 0.3 });
          }
        }
      }
    }
  }

  // recess: white top, stair windows on each floor and doors at ground level
  for (const f of ['frente', 'fondo']) {
    const front = f === 'frente';
    const p = front ? 3.5 : 30.6;
    const q = front ? 3.47 : 30.63;
    pano(f, 6.45, 9.45, 11.9, CORE, q, 'liso', BLANCO);
    for (let i = 1; i < N; i++) {
      ventana(f, 7.25, 8.65, i * P + 0.75, i * P + 2.0, p,
        { vidrio: 0x2f3942, marco: 0x6d6d6a, grosor: 0.05, saliente: 0.05, nx: 2 });
    }
    ventana(f, 7.15, 8.75, 0.02, 2.2, p,
      { vidrio: 0x2f3942, marco: 0x55534f, grosor: 0.08, saliente: 0.06, nx: 2 });
    caja(6.95, 8.95, 2.35, 2.47, front ? 2.7 : 30.55, front ? 3.55 : 31.4, 'concreto', GRIS);
  }
}
