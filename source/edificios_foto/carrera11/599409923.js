export const medidas = { ancho: 27.2, fondo: 45.8, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x4b4e55, JUNTA = 0x36393f, ACERO = 0x5c6675, ACERO2 = 0x6b7686;
  const MARCO = 0xc3c8cc, OSC = 0x2b2f35, VID = 0x8796a5, VIDB = 0x4a5662, NEGRO = 0x25272b;
  const Y0 = 3.0, YT = 27.7, YR = 27.1, N = 8, ALT = 2.95, HV = 1.4;
  const sill = i => 4.4 + ALT * i;
  const sgn = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // box placed relative to a facade plane: d0..d1 = distance outwards
  function bx(c, a0, a1, y0, y1, p, d0, d1, mat, col, bajo) {
    const s = sgn(c), q0 = Math.min(p + s * d0, p + s * d1), q1 = Math.max(p + s * d0, p + s * d1);
    let x0, x1, z0, z1;
    if (c === 'frente' || c === 'fondo') { x0 = a0; x1 = a1; z0 = q0; z1 = q1; }
    else { x0 = q0; x1 = q1; z0 = a0; z1 = a1; }
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    if (bajo) cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  }

  // upper volume, with its underside over the recessed ground floor
  function vol(x0, x1, z0, z1) {
    caja(x0, x1, Y0, YR, z0, z1, 'liso', MURO);
    cuad([x0, Y0, z0], [x1, Y0, z0], [x1, Y0, z1], [x0, Y0, z1], 'liso', 0x3a3d43);
    techo(x0, x1, z0, z1, YR + 0.02, 'concreto', 0x85857f);
  }
  vol(0.4, 2.5, 0.3, 9.6);
  vol(2.5, 5.5, 0.3, 1.2);
  vol(2.5, 25.8, 1.2, 11.1);
  vol(16.2, 26.7, 0.3, 1.2);
  vol(25.8, 26.7, 10.6, 11.1);
  vol(3.4, 21.2, 11.1, 23.8);
  vol(3.4, 19.0, 23.8, 27.4);
  vol(3.4, 14.7, 27.4, 45.6);
  vol(2.5, 3.4, 11.1, 16.5);
  vol(2.5, 3.4, 30.5, 45.6);

  // parapets
  const par = (c, a0, a1, p) => bx(c, a0, a1, YR, YT, p, -0.25, 0, 'liso', MURO);
  par('frente', 0.4, 5.5, 0.3);
  par('frente', 16.2, 26.7, 0.3);
  par('izq', 0.55, 9.35, 0.4);
  par('fondo', 0.4, 2.75, 9.6);
  par('izq', 9.6, 16.5, 2.5);
  par('izq', 30.5, 45.35, 2.5);
  par('fondo', 2.5, 14.7, 45.6);
  par('der', 27.4, 45.35, 14.7);
  par('fondo', 14.45, 19.0, 27.4);
  par('der', 23.8, 27.15, 19.0);
  par('fondo', 18.75, 21.2, 23.8);
  par('der', 11.1, 23.55, 21.2);
  par('fondo', 20.95, 26.7, 11.1);

  // horizontal window strips with panel joints on the spandrels
  function banda(c, a0, a1, p, n, abre) {
    const s = sgn(c), w = (a1 - a0) / n;
    for (let i = 0; i < N; i++) {
      const y = sill(i);
      ventana(c, a0 + 0.03, a1 - 0.03, y, y + HV, p, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 });
      for (let k = 1; k < n; k++) {
        const a = a0 + k * w;
        pano(c, a - 0.03, a + 0.03, y + 0.05, y + HV - 0.05, p + s * 0.055, 'metal', MARCO);
      }
      for (const k of abre) {
        ventana(c, a0 + k * w + 0.05, a0 + (k + 0.8) * w, y + 0.06, y + HV - 0.06, p,
          { vidrio: VID, marco: OSC, grosor: 0.06, saliente: 0.08 });
      }
    }
    for (let i = 0; i <= N; i++) {
      const b = i === 0 ? Y0 : sill(i - 1) + HV + 0.02;
      const t = i === N ? YT : sill(i) - 0.02;
      for (let k = 1; k < n; k++) {
        const a = a0 + k * w;
        pano(c, a - 0.015, a + 0.015, b, t, p + s * 0.012, 'liso', JUNTA);
      }
    }
  }
  banda('frente', 0.4, 5.05, 0.3, 4, [1]);
  banda('frente', 16.65, 26.7, 0.3, 8, [1, 5]);
  banda('izq', 0.3, 9.6, 0.4, 7, [1, 4]);
  banda('izq', 9.7, 16.05, 2.5, 5, [2]);
  banda('izq', 30.95, 45.6, 2.5, 11, [2]);
  banda('fondo', 2.5, 14.7, 45.6, 6, []);
  banda('der', 27.5, 45.6, 14.7, 8, []);
  banda('fondo', 14.8, 19.0, 27.4, 2, []);
  banda('der', 23.9, 27.4, 19.0, 2, []);
  banda('der', 11.2, 23.8, 21.2, 6, []);
  banda('fondo', 21.3, 26.7, 11.1, 3, []);

  // steel-framed bays: recessed windows, deep beams, projecting columns
  function porticos(c, ejes, p, k, n) {
    const s = sgn(c), R = 0.9;
    for (let b = 0; b < ejes.length - 1; b++) {
      const a0 = ejes[b] + 0.25, a1 = ejes[b + 1] - 0.25;
      for (let i = 0; i <= N; i++) {
        const y0 = i === 0 ? Y0 : (i === N ? 26.75 : sill(i) - 1.15);
        const y1 = i === N ? YT : sill(i);
        bx(c, a0, a1, y0, y1, p, -R, 0, 'liso', ACERO, true);
        bx(c, a0, a1, y1 - 0.1, y1, p, 0, 0.14 * k, 'metal', ACERO2, true);
        bx(c, a0, a1, y0, y0 + 0.1, p, 0, 0.14 * k, 'metal', ACERO2, true);
        if (i < N) {
          const q = p - s * R, w0 = a0 + 0.2, w1 = a1 - 0.2;
          ventana(c, w0, w1, y1 + 0.02, y1 + HV, q, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 });
          for (let m = 1; m < n; m++) {
            const a = w0 + (w1 - w0) * m / n;
            pano(c, a - 0.03, a + 0.03, y1 + 0.06, y1 + HV - 0.05, q + s * 0.055, 'metal', MARCO);
          }
        }
      }
    }
    for (const e of ejes) {
      bx(c, e - 0.45, e + 0.45, 0, YT + 0.1, p, -R, 0.12 * k, 'metal', 0x4f5866);
      bx(c, e - 0.24, e + 0.24, 0, YT + 0.2, p, 0, 0.36 * k, 'metal', ACERO2);
      for (const i of [1, 3, 5]) {
        const y = sill(i) - 0.45;
        bx(c, e - 0.52, e + 0.52, y, y + 0.2, p, 0, 0.44 * k, 'metal', ACERO, true);
      }
    }
  }
  porticos('frente', [5.5, 10.85, 16.2], 0.3, 1, 4);
  porticos('izq', [16.5, 23.5, 30.5], 2.5, 1, 5);
  porticos('der', [0.85, 5.7, 10.6], 26.7, 0.65, 4);

  // recessed ground floor
  const PB = 0x44474d;
  caja(1.4, 25.7, 0, Y0, 1.4, 8.6, 'liso', PB);
  caja(3.5, 25.7, 0, Y0, 8.6, 10.1, 'liso', PB);
  caja(3.5, 20.2, 0, Y0, 10.1, 22.8, 'liso', PB);
  caja(3.5, 18.0, 0, Y0, 22.8, 26.4, 'liso', PB);
  caja(3.5, 13.7, 0, Y0, 26.4, 44.6, 'liso', PB);
  const bajo = (c, a0, a1, p, n) =>
    ventana(c, a0, a1, 0.35, 2.75, p, { vidrio: VIDB, marco: OSC, grosor: 0.08, nx: n, ny: 1 });
  bajo('frente', 1.6, 5.0, 1.4, 3);
  bajo('frente', 6.0, 10.35, 1.4, 4);
  bajo('frente', 11.35, 15.7, 1.4, 4);
  bajo('frente', 16.7, 25.5, 1.4, 7);
  bajo('izq', 1.6, 8.4, 1.4, 5);
  bajo('izq', 25.2, 30.0, 3.5, 3);
  bajo('izq', 31.2, 44.2, 3.5, 8);
  bajo('der', 1.6, 9.9, 25.7, 5);
  bajo('der', 11.5, 22.0, 20.2, 5);
  bajo('der', 28.0, 44.0, 13.7, 6);
  bajo('fondo', 4.0, 13.2, 44.6, 4);

  // corner supports
  for (const [x, z] of [[0.4, 0.3], [0.4, 9.1], [26.2, 0.3], [20.7, 23.3], [18.5, 26.9], [2.5, 45.1], [14.2, 45.1], [14.2, 36], [2.5, 38]])
    caja(x, x + 0.5, 0, Y0, z, z + 0.5, 'metal', ACERO);

  // dark entrance portal on the left side
  caja(1.9, 3.5, 0, 7.6, 11.3, 12.1, 'liso', NEGRO);
  caja(1.9, 3.5, 0, 7.6, 23.9, 24.7, 'liso', NEGRO);
  caja(1.9, 3.5, 6.0, 7.6, 12.1, 23.9, 'liso', NEGRO);
  cuad([1.9, 6.0, 12.1], [3.5, 6.0, 12.1], [3.5, 6.0, 23.9], [1.9, 6.0, 23.9], 'liso', NEGRO);
  ventana('izq', 12.3, 15.9, 0.05, 2.8, 3.5, { vidrio: VIDB, marco: MARCO, nx: 3, ny: 1 });
  ventana('izq', 17.1, 22.9, 0.05, 2.8, 3.5, { vidrio: VIDB, marco: MARCO, nx: 4, ny: 1 });

  // roof: machine room, tank frame and antenna
  caja(9, 14, YR, 29.2, 14, 19.5, 'concreto', 0x6a6c70);
  techo(8.9, 14.1, 13.9, 19.6, 29.22, 'concreto', 0x85857f);
  pano('frente', 11, 11.9, YR + 0.05, 29.0, 13.98, 'metal', OSC);
  for (const x of [4.6, 6.4]) for (const z of [19, 20.8])
    caja(x, x + 0.12, YR, 30.1, z, z + 0.12, 'metal', OSC);
  caja(4.5, 6.62, 30.0, 30.2, 18.9, 21.02, 'metal', OSC);
  cuad([4.5, 30.0, 18.9], [6.62, 30.0, 18.9], [6.62, 30.0, 21.02], [4.5, 30.0, 21.02], 'metal', OSC);
  caja(4.6, 6.52, 28.2, 28.35, 19, 20.92, 'metal', OSC);
  caja(4.95, 6.15, 28.35, 29.6, 19.35, 20.55, 'liso', 0x33373d);
  caja(4.0, 4.08, YR, 31, 5, 5.08, 'metal', 0x777c82);
  caja(3.7, 4.38, 29.8, 29.86, 5, 5.06, 'metal', 0x777c82);
}
