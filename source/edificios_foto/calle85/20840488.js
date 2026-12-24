export const medidas = { ancho: 17.8, fondo: 32.9, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa8644a, L2 = 0x8a4e3a, L3 = 0x9c5c44;
  const CON = 0x9a968c, GRIS = 0x77736c, MARCO = 0x2e2a27, BRONCE = 0x7d6c50;
  const OSC = 0x39454a, MED = 0x5c686b, CLARO = 0x9aa2a2;
  const pretil = (x0, x1, z0, z1, y, h) => {
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', L2);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', L2);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', L2);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', L2);
  };
  const sills = [5.2, 7.9, 10.6, 13.3];
  const H = 1.8;

  // ---------- Main tower ----------
  caja(3.05, 10.9, 0, 15.9, 2.5, 9.1, 'ladrillo', L);
  caja(2.8, 3.06, 0, 15.9, 3.7, 9.1, 'ladrillo', L);
  caja(2.8, 10.9, 0, 5.2, 2.2, 3.71, 'ladrillo', L);
  // projecting brick bands
  for (let i = 0; i < 4; i++) {
    const y0 = sills[i] + H, y1 = i < 3 ? sills[i + 1] : 16.1;
    caja(2.8, 10.9, y0, y1, 2.2, 3.71, 'ladrillo', L);
    cuad([2.8, y0, 2.2], [10.9, y0, 2.2], [10.9, y0, 2.5], [2.8, y0, 2.5], 'ladrillo', L2);
    cuad([2.8, y0, 2.5], [3.05, y0, 2.5], [3.05, y0, 3.7], [2.8, y0, 3.7], 'ladrillo', L2);
    // soldier courses
    pano('frente', 2.8, 10.9, y1 - 0.2, y1, 2.185, 'ladrillo', L2);
    pano('frente', 2.8, 10.9, y0, y0 + 0.2, 2.185, 'ladrillo', L2);
  }
  pano('frente', 2.8, 10.9, 5.0, 5.2, 2.185, 'ladrillo', L2);
  // piers
  caja(5.35, 6.4, 5.2, 15.1, 2.2, 2.6, 'ladrillo', L);
  caja(10.65, 10.9, 5.2, 15.1, 2.25, 2.6, 'ladrillo', L);
  // main windows
  const izqC = [MED, OSC, OSC, OSC];
  const derA = [MED, CLARO, OSC, CLARO];
  const derB = [CLARO, CLARO, OSC, MED];
  for (let i = 0; i < 4; i++) {
    const a = sills[i] + 0.02, b = sills[i] + H - 0.02;
    ventana('frente', 3.07, 4.8, a, b, 2.5, { vidrio: izqC[i], marco: MARCO });
    ventana('frente', 4.8, 5.34, a, b, 2.5, { vidrio: izqC[i], marco: MARCO });
    ventana('izq', 2.52, 3.68, a, b, 3.05, { vidrio: izqC[i], marco: MARCO });
    ventana('frente', 6.42, 6.86, a, b, 2.5, { vidrio: derA[i], marco: MARCO });
    ventana('frente', 6.86, 8.75, a, b, 2.5, { vidrio: derA[i], marco: MARCO });
    ventana('frente', 8.75, 10.64, a, b, 2.5, { vidrio: derB[i], marco: MARCO });
    // left side, two smaller windows per floor
    ventana('izq', 5.2, 6.4, a + 0.1, b - 0.3, 2.8, { vidrio: MED, marco: MARCO, nx: 2 });
    ventana('izq', 7.2, 8.4, a + 0.1, b - 0.3, 2.8, { vidrio: OSC, marco: MARCO, nx: 2 });
  }
  // windows behind the drum fence
  ventana('frente', 3.5, 5.6, 3.0, 4.5, 2.2, { vidrio: CLARO, marco: MARCO, nx: 2 });
  ventana('frente', 6.2, 10.2, 3.0, 4.5, 2.2, { vidrio: CLARO, marco: MARCO, nx: 4 });

  // ---------- Curved concrete drum with slatted fence ----------
  const N = 24, cx = 6.72, rx = 3.88, zb = 2.4, rz = 2.05, yD = 2.9;
  const P = (t) => {
    const c = -Math.cos(t), s = Math.sin(t);
    return [cx + rx * c, zb - rz * Math.pow(Math.max(s, 0), 0.8)];
  };
  for (let i = 0; i < N; i++) {
    const p = P(Math.PI * i / N), q = P(Math.PI * (i + 1) / N);
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], yD, q[1]], [p[0], yD, p[1]], 'concreto', CON);
    cuad([p[0], yD, p[1]], [q[0], yD, q[1]], [q[0], yD, zb], [p[0], yD, zb], 'concreto', GRIS);
    // weathered dark top edge
    const e = 0.015;
    cuad([p[0], yD - 0.3, p[1] - e], [q[0], yD - 0.3, q[1] - e], [q[0], yD, q[1] - e], [p[0], yD, p[1] - e], 'concreto', 0x5e5c50);
    // fence rails
    for (const y of [3.0, 4.75]) {
      cuad([p[0], y, p[1] + 0.1], [q[0], y, q[1] + 0.1], [q[0], y + 0.08, q[1] + 0.1], [p[0], y + 0.08, p[1] + 0.1], 'metal', BRONCE);
    }
  }
  caja(3.7, 9.7, 0, 2.85, 1.5, 2.4, 'concreto', CON);
  const S = 64;
  for (let i = 1; i < S; i++) {
    const p = P(Math.PI * i / S), q = P(Math.PI * Math.min(i + 1.6, S) / S);
    const z = p[1] + 0.06;
    caja(p[0] - 0.035, p[0] + 0.035, yD - 0.02, 5.0, z, z + 0.07, 'metal', BRONCE);
    const w = 0.05;
    cuad([p[0], yD, p[1] + 0.14], [p[0] + w, yD, p[1] + 0.14], [q[0] + w * 0.5, 4.95, q[1] + 0.14], [q[0] - w * 0.5, 4.95, q[1] + 0.14], 'metal', 0x65563f);
  }

  // ---------- Penthouse floors ----------
  baranda('frente', 2.9, 10.8, 16.1, 2.3, { alto: 0.5, color: 0x8d877b, cada: 0.16 });
  baranda('izq', 2.3, 8.9, 15.9, 2.88, { alto: 0.7, color: 0x8d877b, cada: 0.2 });
  techo(2.85, 10.85, 2.4, 3.9, 16.12, 'concreto', GRIS);
  caja(3.3, 10.9, 15.9, 18.7, 3.9, 18, 'ladrillo', L);
  ventana('frente', 3.6, 5.5, 16.2, 18.1, 3.9, { vidrio: MED, marco: MARCO, nx: 2 });
  ventana('frente', 6.4, 10.4, 16.2, 18.1, 3.9, { vidrio: MED, marco: MARCO, nx: 4 });
  baranda('frente', 3.4, 10.8, 18.7, 4.0, { alto: 0.8, color: 0x8d877b, cada: 0.16 });
  techo(3.35, 10.85, 3.95, 5.6, 18.72, 'concreto', GRIS);
  caja(3.8, 10.9, 18.7, 21.2, 5.6, 16, 'ladrillo', L);
  ventana('frente', 4.1, 6.0, 19.0, 20.8, 5.6, { vidrio: MED, marco: MARCO, nx: 2 });
  ventana('frente', 6.6, 9.4, 19.0, 20.8, 5.6, { vidrio: MED, marco: MARCO, nx: 3 });
  techo(3.85, 10.85, 5.65, 15.95, 21.22, 'concreto', GRIS);
  pretil(3.8, 10.9, 5.6, 16, 21.2, 0.35);
  techo(3.35, 10.85, 16, 17.95, 18.72, 'concreto', GRIS);
  caja(9.7, 10.9, 18.7, 22.6, 5.1, 6.4, 'ladrillo', L3);
  caja(6.0, 6.6, 18.7, 22.1, 5.3, 6.2, 'ladrillo', L3);
  caja(5.5, 8.0, 21.2, 22.5, 10.5, 13.5, 'ladrillo', L3);
  for (let k = 0; k < 3; k++) {
    ventana('izq', 6.6 + k * 3, 8.0 + k * 3, 16.7, 18.0, 3.3, { vidrio: OSC, marco: MARCO, nx: 2 });
    ventana('izq', 6.8 + k * 3, 8.2 + k * 3, 19.3, 20.6, 3.8, { vidrio: OSC, marco: MARCO, nx: 2 });
    ventana('der', 9.8 + k * 2, 11.2 + k * 2, 16.7, 18.0, 10.9, { vidrio: OSC, marco: MARCO, nx: 2 });
    ventana('der', 9.8 + k * 2, 11.2 + k * 2, 19.3, 20.6, 10.9, { vidrio: OSC, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 4.2, 6.4, 16.6, 18.1, 18, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('fondo', 7.6, 9.8, 16.6, 18.1, 18, { vidrio: OSC, marco: MARCO, nx: 2 });

  // ---------- Right wing with alternate balconies ----------
  caja(10.9, 13.5, 0, 18.2, 6.0, 9.1, 'ladrillo', L);
  for (let i = 0; i < 5; i++) {
    const f = 4.6 + 2.7 * i;
    ventana('frente', 11.0, 12.8, f + 0.55, f + 2.3, 6.0, { vidrio: i % 2 ? OSC : MED, marco: MARCO, nx: 2 });
    ventana('der', 6.9, 8.1, f + 0.8, f + 2.1, 13.5, { vidrio: OSC, marco: MARCO });
    if (i % 2 === 0) {
      const y0 = f - 0.25, y1 = f + 0.5, yb = f - 0.75;
      caja(10.9, 14.0, y0, y1, 4.45, 6.02, 'ladrillo', L);
      pano('frente', 10.9, 14.0, y1 - 0.18, y1, 4.435, 'ladrillo', L2);
      // sloped concrete soffit
      cuad([10.9, y0, 4.45], [14.0, y0, 4.45], [13.5, yb, 6.0], [10.9, yb, 6.0], 'concreto', 0xa39c90);
      cuad([14.0, y0, 4.45], [14.0, y0, 6.0], [13.5, y0, 6.0], [13.5, yb, 6.0], 'concreto', 0x8f887d);
      baranda('frente', 10.95, 13.95, y1, 4.52, { alto: 0.55, color: 0x9a9280, cada: 0.15 });
      baranda('der', 4.52, 5.95, y1, 13.93, { alto: 0.55, color: 0x9a9280, cada: 0.15 });
    }
  }
  // slanted glazing on top of the right wing
  caja(11.0, 13.4, 18.2, 19.4, 7.5, 9.1, 'ladrillo', L);
  inclinado(11.0, 13.4, 18.2, 6.1, 19.4, 7.5, 'vidrio', 0x8fa3ab);
  for (const x of [11.0, 12.2, 13.34]) {
    inclinado(x, x + 0.06, 18.23, 6.1, 19.43, 7.5, 'metal', MARCO);
  }
  // ground floor of the right wing: shutter and sale sign
  pano('frente', 11.1, 13.2, 1.3, 3.6, 5.98, 'metal', 0x8b8a84);
  for (let k = 0; k < 11; k++) {
    pano('frente', 11.1, 13.2, 1.45 + k * 0.2, 1.48 + k * 0.2, 5.97, 'metal', 0x5f5e59);
  }
  aviso('frente', 11.4, 12.5, 2.5, 3.2, 5.95, 'VENDO', { fondo: 0xe3c21c, tinta: 0x1c1a16 });
  // brick planter
  caja(10.9, 13.9, 0, 1.25, 4.5, 6.02, 'ladrillo', L3);
  techo(11.0, 13.8, 4.65, 6.0, 1.27, 'liso', 0x4c5a35);

  // ---------- Left garage block with terrace and pergola ----------
  caja(0.15, 2.82, 2.2, 4.9, 4.75, 9.05, 'ladrillo', L);
  caja(0.15, 0.35, 0, 2.2, 4.75, 9.05, 'ladrillo', L3);
  cuad([0.15, 2.2, 4.75], [2.8, 2.2, 4.75], [2.8, 2.2, 9.0], [0.15, 2.2, 9.0], 'concreto', 0x4a4540);
  pano('frente', 0.35, 2.8, 0, 2.2, 8.97, 'liso', 0x2b2421);
  pano('frente', 0.15, 2.8, 2.2, 2.4, 4.735, 'ladrillo', L2);
  ventana('frente', 0.45, 0.95, 3.5, 4.15, 4.75, { vidrio: MED, marco: MARCO });
  ventana('frente', 2.15, 2.65, 3.5, 4.15, 4.75, { vidrio: MED, marco: MARCO });
  techo(0.2, 2.8, 4.8, 9, 4.92, 'concreto', GRIS);
  caja(0.15, 2.8, 4.9, 5.1, 4.75, 4.95, 'ladrillo', L2);
  baranda('frente', 0.2, 2.8, 5.1, 4.85, { alto: 0.6, color: BRONCE, cada: 0.14 });
  baranda('izq', 4.85, 9.0, 4.9, 0.22, { alto: 0.8, color: BRONCE, cada: 0.14 });
  caja(0.25, 0.35, 4.9, 7.1, 5.2, 5.3, 'metal', 0x55504a);
  caja(2.65, 2.75, 4.9, 7.1, 5.2, 5.3, 'metal', 0x55504a);
  caja(0.2, 2.8, 7.1, 7.22, 5.15, 5.3, 'metal', 0x55504a);
  caja(0.2, 0.3, 7.1, 7.22, 5.3, 9.0, 'metal', 0x55504a);
  caja(2.7, 2.8, 7.1, 7.22, 5.3, 9.0, 'metal', 0x55504a);
  for (let k = 0; k < 12; k++) {
    caja(0.2, 2.8, 7.2, 7.27, 5.2 + k * 0.32, 5.28 + k * 0.32, 'metal', 0x6d675e);
  }

  // ---------- Rear body and left wing ----------
  caja(0.6, 13.5, 0, 15.9, 9.0, 24.0, 'ladrillo', L);
  techo(0.65, 13.45, 9.1, 23.95, 15.92, 'concreto', GRIS);
  caja(0.6, 2.8, 15.9, 16.2, 9.0, 9.2, 'ladrillo', L2);
  caja(0.6, 0.8, 15.9, 16.2, 9.2, 24, 'ladrillo', L2);
  caja(0.8, 13.5, 15.9, 16.2, 23.8, 24, 'ladrillo', L2);
  caja(13.3, 13.5, 15.9, 16.2, 9.1, 23.8, 'ladrillo', L2);
  for (let i = 0; i < 4; i++) {
    const a = sills[i] + 0.15, b = a + 1.15;
    ventana('frente', 0.72, 1.62, a, b, 9.0, { vidrio: CLARO, marco: MARCO, nx: 2 });
    ventana('frente', 1.88, 2.62, a, b, 9.0, { vidrio: MED, marco: MARCO, nx: 2 });
    for (let k = 0; k < 4; k++) {
      ventana('izq', 10.2 + k * 3.5, 11.8 + k * 3.5, a, b, 0.6, { vidrio: OSC, marco: MARCO, nx: 2 });
      ventana('der', 10.2 + k * 3.5, 11.8 + k * 3.5, a, b, 13.5, { vidrio: OSC, marco: MARCO, nx: 2 });
      ventana('fondo', 1.4 + k * 3.1, 3.4 + k * 3.1, a, b + 0.2, 24.0, { vidrio: MED, marco: MARCO, nx: 2 });
    }
  }

  // ---------- Low rear platform and entrance lobby ----------
  caja(0.85, 17.7, 0, 4.4, 24.0, 32.5, 'ladrillo', L3);
  techo(0.9, 17.65, 24.05, 32.45, 4.42, 'concreto', GRIS);
  pretil(0.85, 17.7, 24.0, 32.5, 4.4, 0.4);
  rejilla(1.5, 17.1, 1.6, 3.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.5, { vidrio: OSC, marco: MARCO, nx: 2 });
  }, { margenX: 0.6, margenY: 0.1 });
  caja(13.5, 17.7, 0, 4.2, 9.0, 24.0, 'ladrillo', L3);
  techo(13.5, 17.65, 7.55, 24.0, 4.22, 'concreto', GRIS);
  caja(13.5, 17.7, 3.3, 4.2, 7.5, 9.02, 'ladrillo', L);
  cuad([13.5, 3.3, 7.5], [17.7, 3.3, 7.5], [17.7, 3.3, 9.0], [13.5, 3.3, 9.0], 'liso', 0xb9b0a2);
  caja(17.2, 17.7, 0, 3.3, 7.5, 9.02, 'ladrillo', L);
  ventana('frente', 13.8, 15.2, 0.05, 3.0, 9.0, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('frente', 15.3, 17.0, 0.05, 3.0, 9.0, { vidrio: OSC, marco: MARCO, nx: 2 });
  aviso('frente', 14.8, 16.8, 3.55, 3.95, 7.47, 'EDIFICIO', { fondo: 0xa8644a, tinta: 0x2a211c });
}
