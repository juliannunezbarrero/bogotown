export const medidas = { ancho: 18, fondo: 31.4, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6d0ba, CREMA2 = 0xc9c3ae, LOSA = 0xc4c0b2, BLANCO = 0xcfccc0;
  const MARCO = 0x3a2723, PUERTA = 0x42211c, LISTON = 0x351915, OSC = 0x1c1412;
  const JARD = 0x77685a, VID = 0x8d979d, REJA = 0x35221e, CUB = 0x8b8880;

  // ---------- Podium (garages + terraces) ----------
  caja(0, 18, 0, 3.05, 1.35, 16, 'concreto', CREMA);
  caja(0, 10, 0, 3.05, 16, 19.4, 'concreto', CREMA2);
  caja(0, 14.2, 0, 3.05, 19.4, 31.1, 'concreto', CREMA2);
  techo(0.05, 17.95, 1.4, 15.95, 3.07, 'concreto', 0x99806e);
  techo(0.05, 9.95, 16, 19.4, 3.07, 'concreto', CUB);
  techo(0.05, 14.15, 19.4, 31.05, 3.07, 'concreto', CUB);
  // terrace edge bands over the side garages
  caja(0, 3.7, 2.45, 3.1, 1, 1.4, 'concreto', CREMA);
  caja(14.0, 18, 2.45, 3.1, 1, 1.4, 'concreto', CREMA);
  // central garage body, under the projecting upper floors
  caja(3.6, 14.1, 0, 2.5, 0.8, 1.4, 'concreto', CREMA2);

  // piers
  caja(0, 0.75, 0, 2.45, 1, 1.4, 'concreto', CREMA);
  caja(3.5, 4.05, 0, 2.45, 0.4, 1.4, 'concreto', CREMA);
  caja(8.45, 8.85, 0, 2.45, 0.4, 0.85, 'concreto', CREMA);
  caja(13.8, 14.2, 0, 2.45, 0.4, 1.4, 'concreto', CREMA);
  caja(17.5, 18, 0, 2.45, 1, 1.4, 'concreto', CREMA);

  // slatted garage doors
  const porton = (a0, a1, p, juntas) => {
    caja(a0, a1, 0, 2.45, p - 0.06, p + 0.02, 'metal', PUERTA);
    const n = Math.round((a1 - a0) / 0.17), s = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.5) * s;
      caja(x - 0.04, x + 0.04, 0.06, 2.38, p - 0.09, p - 0.05, 'metal', LISTON);
    }
    caja(a0, a1, 2.36, 2.45, p - 0.11, p - 0.05, 'metal', LISTON);
    caja(a0, a1, 0, 0.08, p - 0.11, p - 0.05, 'metal', LISTON);
    for (const x of juntas) caja(x - 0.025, x + 0.025, 0, 2.45, p - 0.12, p - 0.05, 'metal', OSC);
  };
  porton(0.75, 2.75, 1.35, []);
  porton(4.05, 8.45, 0.8, [6.25]);
  porton(8.85, 13.8, 0.8, [11.3]);
  porton(14.2, 17.5, 1.35, [14.95, 15.8]);
  caja(15.68, 15.74, 1.0, 1.15, 1.18, 1.3, 'metal', 0xb09a62);

  // pedestrian entrance beside the left garage
  pano('frente', 2.75, 3.5, 0, 2.45, 1.33, 'liso', OSC);
  caja(2.75, 2.83, 0, 2.45, 1.2, 1.36, 'metal', MARCO);
  caja(3.42, 3.5, 0, 2.45, 1.2, 1.36, 'metal', MARCO);
  caja(2.83, 3.42, 2.05, 2.13, 1.22, 1.36, 'metal', MARCO);
  pano('frente', 2.85, 3.4, 2.13, 2.43, 1.3, 'vidrio', VID);
  // intercom and number plates on the piers
  caja(3.7, 3.87, 1.4, 1.85, 0.36, 0.42, 'metal', 0x24282b);
  caja(3.62, 3.9, 2.15, 2.32, 0.37, 0.42, 'liso', 0x2f4a48);
  caja(13.88, 14.12, 2.15, 2.32, 0.37, 0.42, 'liso', 0x2f4a48);

  // ---------- Front block ----------
  caja(3.7, 14.0, 2.45, 10.9, 0, 16, 'concreto', CREMA);
  caja(3.5, 14.2, 10.88, 11.4, -0.35, 16.2, 'concreto', LOSA);
  techo(3.6, 14.1, -0.25, 16.1, 11.4, 'concreto', CUB);

  // window with irregular mullions and top transoms (front-facing)
  const ventanal = (a0, a1, y0, y1, p, cortes, altos) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.07});
    const xs = [a0].concat(cortes.map(f => a0 + f * (a1 - a0)), [a1]);
    for (let i = 1; i < xs.length - 1; i++)
      caja(xs[i] - 0.05, xs[i] + 0.05, y0 + 0.04, y1 - 0.04, p - 0.075, p + 0.01, 'metal', MARCO);
    for (const k of altos) {
      const y = y1 - 0.46;
      caja(xs[k], xs[k + 1], y - 0.035, y + 0.035, p - 0.07, p + 0.01, 'metal', MARCO);
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.09, y0, p - 0.12, p + 0.01, 'concreto', LOSA);
  };

  const sills = [3.45, 6.2, 8.95];
  for (const s of sills) {
    const h = s + 1.88;
    ventanal(3.85, 7.2, s, h, 0, [0.14, 0.48, 0.83], [0, 3]);
    ventanal(8.5, 13.85, s, h, 0, [0.1, 0.4, 0.52, 0.83], [0, 2, 4]);
    // projecting exposed-aggregate planter
    const b = s - 0.88, t = s - 0.24;
    caja(3.72, 7.5, b, t, -0.38, 0.02, 'concreto', JARD);
    caja(3.7, 7.52, t - 0.05, t, -0.41, 0.02, 'concreto', 0x8c7d6d);
    for (const x of [4.25, 6.95])
      caja(x - 0.03, x + 0.03, b + 0.1, b + 0.16, -0.46, -0.37, 'metal', OSC);
  }
  // plant on the top planter
  caja(5.5, 6.25, 8.7, 8.87, -0.34, -0.13, 'liso', 0x4c6b35);
  caja(5.7, 6.05, 8.86, 8.98, -0.3, -0.16, 'liso', 0x5c7d3e);
  // open sash in the middle floor
  pano('frente', 10.7, 11.2, 6.32, 7.55, -0.02, 'vidrio', 0x30363a);

  const vent = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: nx, ny: 1});
  };

  // right side: rough blank wall with windows toward the back
  vent('der', 6.1, 7.3, 9.75, 10.6, 14.0, 1);
  vent('der', 7.9, 11.7, 9.35, 10.6, 14.0, 3);
  vent('der', 9.1, 13.4, 6.55, 7.9, 14.0, 3);
  vent('der', 9.1, 13.4, 3.8, 5.15, 14.0, 3);
  // left side
  for (const s of sills) {
    vent('izq', 7.0, 8.2, s + 0.7, s + 1.65, 3.7, 1);
    vent('izq', 9.4, 13.0, s + 0.35, s + 1.65, 3.7, 3);
  }
  // rear of the front block
  for (const s of sills) vent('fondo', 10.6, 13.4, s + 0.2, s + 1.7, 16, 3);

  // ---------- Stair core linking both blocks ----------
  caja(3.7, 10, 3.0, 10.7, 15.9, 19.6, 'concreto', CREMA2);
  techo(3.7, 10, 16.2, 19.2, 10.72, 'concreto', CUB);
  for (const s of sills) {
    vent('der', 17.0, 18.6, s + 0.5, s + 1.6, 10, 2);
    vent('izq', 17.0, 18.6, s + 0.5, s + 1.6, 3.7, 2);
  }

  // ---------- Rear block ----------
  caja(2.8, 13.9, 3.0, 10.9, 19.5, 31.1, 'concreto', BLANCO);
  caja(2.5, 14.2, 10.88, 11.35, 19.4, 31.4, 'concreto', LOSA);
  techo(2.6, 14.1, 19.5, 31.3, 11.36, 'concreto', CUB);
  for (const s of sills) {
    ventanal(10.35, 13.6, s + 0.25, s + 1.8, 19.5, [0.2, 0.5, 0.8], [0, 3]);
    vent('der', 21.6, 23.0, s + 0.55, s + 1.65, 13.9, 1);
    vent('der', 25.2, 28.6, s + 0.35, s + 1.65, 13.9, 3);
    vent('izq', 21.6, 23.0, s + 0.55, s + 1.65, 2.8, 1);
    vent('izq', 25.2, 28.6, s + 0.35, s + 1.65, 2.8, 3);
    vent('fondo', 3.4, 7.0, s + 0.1, s + 1.75, 31.1, 4);
    vent('fondo', 8.3, 13.3, s + 0.1, s + 1.75, 31.1, 5);
  }
  // rear ground floor
  vent('fondo', 3.4, 7.0, 0.9, 2.3, 31.1, 4);
  vent('fondo', 9.6, 13.3, 0.9, 2.3, 31.1, 4);
  caja(7.8, 8.8, 0, 2.2, 31.05, 31.16, 'metal', PUERTA);

  // ---------- Terrace railings ----------
  const R = {alto: 1.2, color: REJA, cada: 0.17};
  const R2 = {alto: 1.2, color: REJA, cada: 0.25};
  baranda('frente', 0.1, 3.65, 3.08, 1.12, R);
  baranda('frente', 14.05, 17.9, 3.08, 1.12, R);
  baranda('izq', 1.12, 15.9, 3.04, 0.12, R2);
  baranda('der', 1.12, 15.9, 3.04, 17.88, R2);
  baranda('fondo', 14.05, 17.9, 3.04, 15.88, R2);
  // sturdier posts
  for (const x of [0.12, 1.85, 3.6, 14.12, 16.0, 17.86])
    caja(x - 0.04, x + 0.04, 3.05, 4.36, 1.08, 1.16, 'metal', REJA);
  for (const z of [4.8, 8.5, 12.2, 15.85]) {
    caja(0.08, 0.16, 3.0, 4.32, z - 0.04, z + 0.04, 'metal', REJA);
    caja(17.84, 17.92, 3.0, 4.32, z - 0.04, z + 0.04, 'metal', REJA);
  }
}
