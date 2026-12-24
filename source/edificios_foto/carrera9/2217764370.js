export const medidas = { ancho: 21.2, fondo: 8.0, alto: 21.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9623f, BR2 = 0x87482f, BL = 0xd2cec2, CR = 0xb8b19b, SOF = 0xbdb9ad;
  const NEG = 0x1d1f21, MAR = 0xcfd1ce, GRIS = 0x85827b;
  const OSC = 0x56626c, CLA = 0xb4bab8, MED = 0x808c92;
  const N = 6, H = 2.5, F0 = 3.3, YB = 2.2, YT = 18.3, YP = 18.7;
  const X0 = 0.08, XR = 20.5, ZB = 7.92;
  const F = i => F0 + H * i;

  // ---------- Main volumes ----------
  caja(X0, 20.3, 0, YB, 1.0, ZB, 'ladrillo', BR);
  caja(X0, 5.45, YB, YT, 0.2, ZB, 'ladrillo', BR);
  caja(5.45, 7.8, YB, YT, 1.0, ZB, 'ladrillo', BR);
  caja(7.8, 13.5, YB, YT, 1.9, ZB, 'liso', BL);
  caja(13.5, 15.7, YB, YT, 1.0, ZB, 'ladrillo', BR);
  caja(15.7, XR, YB, YT, 0.2, 1.5, 'ladrillo', BR);
  caja(15.7, XR, 0, YT, 1.5, 3.9, 'concreto', CR);
  caja(15.7, 19.7, YB, 21.0, 3.9, 5.5, 'ladrillo', BR);
  caja(15.7, 20.7, YB, 21.0, 5.5, 6.7, 'ladrillo', BR);
  caja(15.7, 21.1, YB, 20.7, 6.7, ZB, 'ladrillo', BR);
  caja(14.0, 15.7, YT, 21.0, 3.9, ZB, 'ladrillo', BR);
  // rear wall skin over the central bay
  pano('fondo', 7.8, 13.5, YB, YT, 7.93, 'ladrillo', BR);
  // light walls of the side balcony recess
  pano('der', 3.9, 5.5, YB, 20.9, 19.71, 'liso', BL);
  pano('frente', 19.7, 20.7, YB, 20.9, 5.49, 'liso', BL);

  // ---------- Roof and parapets ----------
  techo(X0, 15.7, 2.1, ZB, YT + 0.02, 'concreto', GRIS);
  techo(X0, 5.45, 0.2, 2.1, YT + 0.02, 'concreto', GRIS);
  techo(5.45, 7.8, 1.0, 2.1, YT + 0.02, 'concreto', GRIS);
  techo(13.5, 15.7, 1.0, 2.1, YT + 0.02, 'concreto', GRIS);
  techo(15.7, XR, 0.2, 3.9, YT + 0.02, 'concreto', GRIS);
  const par = (x0, x1, z0, z1, c, m) => caja(x0, x1, YT, YP, z0, z1, m || 'ladrillo', c || BR);
  par(X0, 5.45, 0.2, 0.4);
  par(X0, X0 + 0.2, 0.4, ZB);
  par(5.25, 5.45, 0.4, 1.2);
  par(5.45, 7.8, 1.0, 1.2);
  par(7.6, 7.8, 1.2, 2.1);
  caja(7.8, 13.5, YT, 18.95, 1.9, 2.1, 'liso', BL);
  par(13.5, 13.7, 1.2, 2.1);
  par(13.5, 15.7, 1.0, 1.2);
  par(15.7, 15.9, 0.4, 1.2);
  par(15.7, XR, 0.2, 0.4);
  par(XR - 0.2, XR, 0.4, 1.5);
  par(XR - 0.2, XR, 1.5, 3.9, CR, 'concreto');
  par(X0 + 0.2, 14.0, ZB - 0.2, ZB);
  // copings
  caja(X0, 5.45, YP, YP + 0.05, 0.18, 0.4, 'ladrillo', BR2);
  caja(5.45, 7.8, YP, YP + 0.05, 0.98, 1.2, 'ladrillo', BR2);
  caja(13.5, 15.7, YP, YP + 0.05, 0.98, 1.2, 'ladrillo', BR2);
  caja(15.7, XR, YP, YP + 0.05, 0.18, 0.4, 'ladrillo', BR2);
  // tower roof
  techo(14.2, 19.5, 4.1, 6.7, 21.02, 'concreto', GRIS);
  caja(14.0, 19.7, 21.0, 21.12, 3.9, 4.1, 'ladrillo', BR2);
  caja(20.5, 20.7, 21.0, 21.12, 5.5, 6.7, 'ladrillo', BR2);
  techo(15.9, 20.9, 6.9, 7.72, 20.72, 'concreto', GRIS);
  // terrace railing at the left corner
  baranda('frente', 0.2, 3.3, YP + 0.05, 0.3, {alto: 0.5, color: NEG, cada: 0.2});
  baranda('izq', 0.3, 3.2, YP, 0.18, {alto: 0.55, color: NEG, cada: 0.2});

  // ---------- Windows ----------
  const tonos = [
    [OSC, OSC, OSC, CLA, OSC, MED],
    [CLA, OSC, CLA, CLA, CLA, CLA],
    [CLA, OSC, OSC, OSC, OSC, MED],
    [CLA, CLA, CLA, OSC, OSC, CLA],
    [CLA, CLA, CLA, CLA, OSC, CLA],
    [CLA, MED, CLA, MED, CLA, CLA]
  ];
  const vf = (a0, a1, y0, p, vidrio, reja) => {
    ventana('frente', a0, a1, y0, y0 + 1.3, p, {
      vidrio, marco: MAR, grosor: 0.05, saliente: 0.05,
      nx: reja ? 4 : 2, ny: reja ? 5 : 1
    });
    pano('frente', a0 - 0.05, a1 + 0.05, y0 + 1.31, y0 + 1.5, p - 0.012, 'ladrillo', BR2);
    caja(a0, a1, y0 - 0.06, y0, p - 0.06, p, 'ladrillo', BR2);
  };
  for (let i = 0; i < N; i++) {
    const y = F(i) + 0.9, t = tonos[i], r = i === 0;
    vf(0.1, 1.35, y, 0.2, t[0], r);
    vf(4.0, 5.0, y, 0.2, t[1], r);
    vf(6.05, 7.1, y, 1.0, t[2], r);
    vf(14.1, 15.2, y, 1.0, t[3], false);
    vf(16.2, 17.25, y, 0.2, t[4], false);
    vf(19.3, 20.48, y, 0.2, t[5], false);
    // corner window returns
    ventana('izq', 0.22, 1.15, y, y + 1.3, X0, {vidrio: t[0], marco: MAR, grosor: 0.05, saliente: 0.05, nx: r ? 3 : 1, ny: r ? 5 : 1});
    ventana('der', 0.22, 1.25, y, y + 1.3, XR, {vidrio: t[5], marco: MAR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    // right side, brick strip
    ventana('der', 5.68, 6.52, y, y + 1.3, 20.7, {vidrio: i % 2 ? MED : OSC, marco: MAR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    // left side, rear
    ventana('izq', 5.5, 6.5, y, y + 1.3, X0, {vidrio: MED, marco: MAR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    // back
    const xs = [1.2, 4.2, 7.3, 11.0, 14.3, 18.0];
    for (let k = 0; k < xs.length; k++) {
      ventana('fondo', xs[k], xs[k] + 1.3, y, y + 1.3, 7.935, {vidrio: (i + k) % 3 ? OSC : CLA, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    }
  }
  // wall plaques
  pano('frente', 2.75, 3.5, 4.35, 4.82, 0.185, 'ladrillo', 0xd3a587);
  caja(17.4, 17.85, 3.2, 3.46, 0.17, 0.2, 'liso', 0xe0d3ae);

  // ---------- Curved central balconies ----------
  const xa = 7.8, xb = 13.5, xc = 10.65, S = 12;
  const zc = x => { const t = (x - xc) / 2.85; return 0.55 - 0.75 * (1 - t * t); };
  const banda = (yb, yt, piso, zi) => {
    for (let s = 0; s < S; s++) {
      const u = xa + (xb - xa) * s / S, v = xa + (xb - xa) * (s + 1) / S;
      const zu = zc(u), zv = zc(v);
      cuad([u, yb, zu], [v, yb, zv], [v, yt, zv], [u, yt, zu], 'concreto', BL);
      cuad([u, yb, zu], [v, yb, zv], [v, yb, zi], [u, yb, zi], 'liso', SOF);
      if (piso === null) {
        cuad([u, yt, zu], [v, yt, zv], [v, yt, zi], [u, yt, zi], 'concreto', BL);
      } else {
        cuad([u, yt, zu], [v, yt, zv], [v, yt, zv + 0.13], [u, yt, zu + 0.13], 'concreto', BL);
        cuad([u, piso, zu + 0.13], [v, piso, zv + 0.13], [v, yt, zv + 0.13], [u, yt, zu + 0.13], 'concreto', BL);
        cuad([u, piso, zu], [v, piso, zv], [v, piso, zi], [u, piso, zi], 'concreto', 0x9c9588);
      }
    }
    pano('izq', 0.55, 1.0, yb, yt, xa, 'concreto', BL);
    pano('der', 0.55, 1.0, yb, yt, xb, 'concreto', BL);
  };
  // white side walls of the recess
  pano('der', 1.0, 1.9, YB, YT, xa + 0.01, 'liso', BL);
  pano('izq', 1.0, 1.9, YB, YT, xb - 0.01, 'liso', BL);

  for (let i = 0; i < N; i++) {
    const f = F(i), yt = f + 0.5, yr = yt + 0.5;
    banda(i === 0 ? YB : f - 0.2, yt, f, 1.9);
    // central dividing wall
    caja(xc - 0.09, xc + 0.09, f, f + H - 0.2, 0.4, 1.9, 'liso', BL);
    // sliding glass doors
    ventana('frente', 7.95, 10.48, f + 0.05, f + 2.1, 1.9, {vidrio: i % 2 ? OSC : MED, marco: MAR, grosor: 0.06, saliente: 0.05, nx: i === 0 ? 6 : 3, ny: i === 0 ? 5 : 1});
    ventana('frente', 10.82, 13.35, f + 0.05, f + 2.1, 1.9, {vidrio: OSC, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    // curved railing
    for (let s = 0; s < S; s++) {
      const u = xa + (xb - xa) * s / S, v = xa + (xb - xa) * (s + 1) / S;
      const zu = zc(u) + 0.04, zv = zc(v) + 0.04;
      cuad([u, yr - 0.05, zu], [v, yr - 0.05, zv], [v, yr, zv], [u, yr, zu], 'metal', NEG);
      cuad([u, yr, zu], [v, yr, zv], [v, yr, zv + 0.05], [u, yr, zu + 0.05], 'metal', NEG);
      cuad([u, yt + 0.06, zu], [v, yt + 0.06, zv], [v, yt + 0.1, zv], [u, yt + 0.1, zu], 'metal', NEG);
    }
    const nb = 34;
    for (let b = 0; b <= nb; b++) {
      const x = xa + 0.02 + (xb - xa - 0.04) * b / nb, z = zc(x) + 0.05;
      const g = b % 17 === 0 ? 0.02 : 0.011;
      caja(x - g, x + g, yt, yr - 0.01, z - g, z + g, 'metal', NEG);
    }
    baranda('izq', 0.6, 1.0, yt, xa + 0.03, {alto: 0.5, color: NEG, cada: 0.17});
    baranda('der', 0.6, 1.0, yt, xb - 0.03, {alto: 0.5, color: NEG, cada: 0.17});
    // small lamps on the parapet
    for (const x of [9.1, 12.1]) {
      const z = zc(x);
      caja(x - 0.05, x + 0.05, f - 0.03, f + 0.07, z - 0.12, z + 0.04, 'metal', 0x4a4844);
    }
  }
  // curved concrete crown
  banda(18.1, 18.95, null, 1.9);
  caja(9.05, 9.15, 18.95, 19.07, 0.1, 0.25, 'metal', 0x4a4844);
  caja(12.05, 12.15, 18.95, 19.07, 0.1, 0.25, 'metal', 0x4a4844);

  // ---------- Right side: concrete wall joints and balconies ----------
  for (let i = 0; i < N; i++) {
    pano('der', 1.5, 3.9, F(i) - 0.12, F(i) - 0.08, XR + 0.008, 'liso', 0x98917e);
  }
  for (let i = 0; i <= N; i++) {
    const f = F(i), yt = f + 0.45, yb = i === 0 ? YB : f - 0.2;
    caja(19.7, 21.12, yb, f, 3.9, 5.48, 'concreto', BL);
    caja(21.0, 21.12, f, yt, 3.9, 5.48, 'concreto', BL);
    caja(XR, 21.0, f, yt, 3.9, 4.02, 'concreto', BL);
    caja(20.7, 21.0, f, yt, 5.36, 5.48, 'concreto', BL);
    baranda('der', 3.95, 5.43, yt, 21.06, {alto: 0.5, color: NEG, cada: 0.14});
    baranda('frente', XR, 21.06, yt, 3.96, {alto: 0.5, color: NEG, cada: 0.14});
    baranda('fondo', 20.7, 21.06, yt, 5.42, {alto: 0.5, color: NEG, cada: 0.14});
    ventana('der', 4.1, 5.35, f + 0.05, f + 2.1, 19.72, {vidrio: i % 2 ? OSC : MED, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  }
  // service door under the side balconies
  caja(20.3, 20.34, 0, 2.05, 4.2, 5.1, 'liso', 0xd9d7cf);
}
