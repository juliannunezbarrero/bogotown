export const medidas = { ancho: 7.1, fondo: 19.3, alto: 8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.1, D = 19.3, H = 8, YF = 5.3, ZG = 0.9;
  const GRIS = 0xa9adb3, JUNTA = 0x7b8087, ALU = 0xb4b9bd, MURO = 0x9b9d9e;
  const VID = 0x2f3b40, ROJO = 0xc01d22, CROMO = 0xc3c6c8, OSC = 0x55595d;

  // ---------- main volumes ----------
  caja(0.05, W - 0.05, 0, YF, ZG, D - 0.05, 'concreto', MURO);
  caja(0, W, YF, 7.5, 0.3, D, 'liso', GRIS);
  // parapets
  caja(0, W, 7.5, H, 0.3, 0.5, 'liso', GRIS);
  caja(0, W, 7.5, H, D - 0.2, D, 'liso', GRIS);
  caja(0, 0.2, 7.5, H, 0.5, D - 0.2, 'liso', GRIS);
  caja(W - 0.2, W, 7.5, H, 0.5, D - 0.2, 'liso', GRIS);
  techo(0.2, W - 0.2, 0.5, D - 0.2, 7.52, 'concreto', 0x8d8f90);

  // ---------- gently curved metal fascia ----------
  const zf = x => 0.25 * Math.pow((x - W / 2) / (W / 2), 2);
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, za = zf(a), zb = zf(b);
    cuad([a, YF, za], [b, YF, zb], [b, H, zb], [a, H, za], 'liso', GRIS);
    cuad([a, YF, za], [b, YF, zb], [b, YF, 0.32], [a, YF, 0.32], 'liso', 0x8f9499);
    cuad([a, H, za], [b, H, zb], [b, H, 0.32], [a, H, 0.32], 'metal', ALU);
    for (const y of [6.2, 7.1]) {
      cuad([a, y - 0.012, za - 0.008], [b, y - 0.012, zb - 0.008],
           [b, y + 0.012, zb - 0.008], [a, y + 0.012, za - 0.008], 'liso', JUNTA);
    }
    cuad([a, H - 0.05, za - 0.012], [b, H - 0.05, zb - 0.012],
         [b, H, zb - 0.012], [a, H, za - 0.012], 'metal', 0xc2c6ca);
  }
  for (const x of [0, W]) {
    cuad([x, YF, 0.25], [x, YF, 0.3], [x, H, 0.3], [x, H, 0.25], 'liso', GRIS);
  }
  for (const x of [1.95, 6.45]) {
    const z = zf(x) - 0.012;
    cuad([x - 0.012, YF, z], [x + 0.012, YF, z], [x + 0.012, H, z], [x - 0.012, H, z], 'liso', JUNTA);
  }

  // ---------- four chrome rings ----------
  const R = 0.62, r = 0.5, SEG = 28, CY = 6.36;
  for (let k = 0; k < 4; k++) {
    const cx = 0.8 + k * 0.8;
    const f = -0.11 - (k % 2) * 0.025;
    for (let s = 0; s < SEG; s++) {
      const t0 = 2 * Math.PI * s / SEG, t1 = 2 * Math.PI * (s + 1) / SEG;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      const ox0 = cx + R * c0, oy0 = CY + R * s0, ox1 = cx + R * c1, oy1 = CY + R * s1;
      const ix0 = cx + r * c0, iy0 = CY + r * s0, ix1 = cx + r * c1, iy1 = CY + r * s1;
      cuad([ix0, iy0, f], [ox0, oy0, f], [ox1, oy1, f], [ix1, iy1, f], 'metal', CROMO);
      cuad([ox0, oy0, f], [ox1, oy1, f], [ox1, oy1, zf(ox1) + 0.02], [ox0, oy0, zf(ox0) + 0.02], 'metal', 0x8e9296);
      cuad([ix0, iy0, f], [ix1, iy1, f], [ix1, iy1, zf(ix1) + 0.02], [ix0, iy0, zf(ix0) + 0.02], 'metal', 0x9da1a5);
    }
  }

  // ---------- red 3D "Audi" lettering ----------
  const LX = 4.4, LY = 5.76, LF = -0.09, LB = 0.2;
  const trazo = pts => {
    const p = pts.map(q => [LX + q[0], LY + q[1]]);
    cuad([p[0][0], p[0][1], LF], [p[1][0], p[1][1], LF], [p[2][0], p[2][1], LF], [p[3][0], p[3][1], LF], 'liso', ROJO);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], LF], [b[0], b[1], LF], [b[0], b[1], LB], [a[0], a[1], LB], 'liso', 0x8f1519);
    }
  };
  const barra = (x0, x1, y0, y1) => trazo([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  // A
  trazo([[0, 0], [0.15, 0], [0.37, 0.6], [0.23, 0.6]]);
  trazo([[0.45, 0], [0.6, 0], [0.37, 0.6], [0.23, 0.6]]);
  barra(0.15, 0.45, 0.13, 0.23);
  // u
  barra(0.67, 0.79, 0.06, 0.44);
  barra(0.95, 1.07, 0, 0.44);
  trazo([[0.73, 0], [0.95, 0], [0.95, 0.1], [0.67, 0.1]]);
  // d
  barra(1.14, 1.26, 0.06, 0.38);
  barra(1.41, 1.53, 0, 0.6);
  trazo([[1.2, 0], [1.41, 0], [1.41, 0.1], [1.14, 0.1]]);
  trazo([[1.14, 0.34], [1.41, 0.34], [1.41, 0.44], [1.2, 0.44]]);
  // i
  barra(1.6, 1.72, 0, 0.44);
  barra(1.6, 1.72, 0.5, 0.6);

  // ---------- recessed full-height showroom glazing ----------
  const ejes = [0.05, 1.85, 3.4, 4.95, 6.5, 7.05];
  for (let i = 0; i < ejes.length - 1; i++) {
    ventana('frente', ejes[i], ejes[i + 1], 0.12, YF, ZG,
      { vidrio: VID, marco: ALU, grosor: 0.04, saliente: 0.07, nx: 1, ny: 4 });
  }
  caja(0.05, W - 0.05, 0, 0.12, 0.78, ZG, 'concreto', 0x858583);
  // horizontal transoms
  for (let j = 1; j < 4; j++) {
    const y = 0.12 + (YF - 0.12) * j / 4;
    caja(0.05, W - 0.05, y - 0.035, y + 0.035, 0.81, ZG, 'metal', ALU);
  }
  // round steel columns
  const columna = (cx, cz, rad) => {
    const n = 14;
    for (let s = 0; s < n; s++) {
      const a = 2 * Math.PI * s / n, b = 2 * Math.PI * (s + 1) / n;
      const xa = cx + rad * Math.cos(a), za = cz + rad * Math.sin(a);
      const xb = cx + rad * Math.cos(b), zb = cz + rad * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, YF, zb], [xa, YF, za], 'metal', 0x9ca3a8);
    }
  };
  columna(4.95, 0.68, 0.13);

  // ---------- side party walls: panel joints ----------
  for (let z = 3.4; z < D - 1; z += 3.1) {
    for (const lado of ['izq', 'der']) {
      const p = lado === 'izq' ? 0.04 : W - 0.04;
      pano(lado, z - 0.02, z + 0.02, 0, YF, p, 'liso', 0x7f8182);
    }
  }

  // ---------- back ----------
  const zb = D - 0.05;
  rejilla(0.5, W - 0.5, 3.1, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb,
      { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  }, { margenX: 0.2, margenY: 0.1 });
  caja(0.8, 3.8, 0, 2.7, zb, D - 0.01, 'metal', 0x83888c);
  for (let y = 0.3; y < 2.6; y += 0.3) {
    pano('fondo', 0.8, 3.8, y, y + 0.025, D - 0.003, 'liso', OSC);
  }
  caja(5, 6, 0, 2.2, zb, D - 0.01, 'metal', OSC);

  // ---------- roof: skylights and low equipment ----------
  for (const z of [4, 7.5, 11]) {
    caja(2, 5.1, 7.5, 7.7, z, z + 1.5, 'metal', ALU);
    techo(2.1, 5, z + 0.1, z + 1.4, 7.715, 'vidrio', 0x5d7078);
  }
  for (const x of [1.4, 4.3]) {
    caja(x, x + 1.2, 7.5, 7.96, 15, 16, 'metal', 0xb9bab8);
    techo(x + 0.2, x + 1, 15.15, 15.85, 7.97, 'liso', OSC);
  }
}
