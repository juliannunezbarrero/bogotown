export const medidas = { ancho: 20.1, fondo: 38.8, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1, D = 38.8, H = 11.2;
  const BLANCO = 0xd9dcdc, PANEL = 0xa9adb1, JUNTA = 0x74797e, PERFIL = 0xbcc1c2;
  const AZUL = 0x174a9c, VIDRIO = 0x465052, ALERO = 8.3, FLECHA = 1.6;
  const zg = 0.2; // glazing plane

  // ---------- Main hall ----------
  caja(0.07, W - 0.07, 0, ALERO, zg, D - 0.07, 'liso', BLANCO);

  // Corrugated cladding on the exposed left side
  for (let z = 0.75; z < D - 0.3; z += 0.5) {
    caja(0, 0.08, 0.15, ALERO - 0.1, z, z + 0.16, 'metal', 0xe2e5e5);
  }
  caja(0.02, 0.1, 0, 0.2, zg, D - 0.07, 'concreto', 0x8d8d88);

  // Right side: plain party wall with panel joints
  for (let z = 5; z < D - 1; z += 5.5) {
    caja(W - 0.08, W - 0.03, 0, ALERO, z, z + 0.1, 'liso', 0xb9bcba);
  }

  // Back: ribs, service shutter and high windows
  for (let x = 0.4; x < W - 0.4; x += 0.75) {
    caja(x, x + 0.18, 5.9, ALERO - 0.1, D - 0.08, D, 'metal', 0xe0e3e3);
  }
  caja(7.8, 12.3, 0, 4.1, D - 0.08, D - 0.02, 'metal', 0x8f9698);
  for (let y = 0.4; y < 4; y += 0.4) {
    pano('fondo', 7.9, 12.2, y, y + 0.04, D - 0.01, 'metal', 0x6c7375);
  }
  for (const x of [1.5, 4.5, 13.6, 16.6]) {
    ventana('fondo', x, x + 2, 4.2, 5.4, D - 0.07, {vidrio: VIDRIO, marco: PERFIL, nx: 2});
  }

  // ---------- Vaulted roof with translucent strips ----------
  const N = 14, xa = 0.07, xb = W - 0.07;
  const arco = (i) => {
    const t = i / N;
    return [xa + (xb - xa) * t, ALERO + FLECHA * 4 * t * (1 - t)];
  };
  const z0r = 0.4, z1r = D - 0.07, tramos = 7;
  const paso = (z1r - z0r) / tramos;
  for (let k = 0; k < tramos; k++) {
    const a = z0r + k * paso, b = a + paso * 0.76, c = a + paso;
    for (let i = 0; i < N; i++) {
      const p = arco(i), q = arco(i + 1);
      cuad([p[0], p[1], a], [q[0], q[1], a], [q[0], q[1], b], [p[0], p[1], b], 'metal', 0xb4babc);
      cuad([p[0], p[1], b], [q[0], q[1], b], [q[0], q[1], c], [p[0], p[1], c], 'liso', 0xe6ebe9);
    }
  }
  // Gables closing the vault
  for (const z of [z0r, z1r]) {
    for (let i = 0; i < N; i++) {
      const p = arco(i), q = arco(i + 1);
      cuad([p[0], ALERO, z], [q[0], ALERO, z], [q[0], q[1], z], [p[0], p[1], z], 'liso', BLANCO);
    }
  }
  // Eave gutters
  caja(0, 0.24, ALERO - 0.12, ALERO + 0.08, 0.5, D, 'metal', 0xa5abad);
  caja(W - 0.24, W, ALERO - 0.12, ALERO + 0.08, 0.5, D, 'metal', 0xa5abad);
  caja(0, W, ALERO - 0.12, ALERO + 0.06, D - 0.1, D, 'metal', 0xa5abad);

  // ---------- Large panelled parapet ----------
  const zp = -0.35;
  caja(0, W, 7.6, H - 0.08, zp, 0.6, 'liso', PANEL);
  caja(0, W, H - 0.08, H, zp - 0.04, 0.64, 'metal', 0x858b8e);
  // Blue band
  caja(0, W, 7.28, 7.64, zp - 0.07, 0.6, 'liso', AZUL);
  // Horizontal panel joints, including the returns
  for (const y of [9.03, 10.2]) {
    pano('frente', 0, W, y, y + 0.035, zp - 0.01, 'liso', JUNTA);
    pano('izq', zp, 0.6, y, y + 0.035, 0, 'liso', JUNTA);
    pano('der', zp, 0.6, y, y + 0.035, W, 'liso', JUNTA);
  }
  // Faint vertical joints
  for (let i = 1; i < 7; i++) {
    const x = W * i / 7;
    pano('frente', x - 0.01, x + 0.01, 7.64, H - 0.08, zp - 0.012, 'liso', 0x92979b);
  }

  // ---------- Showroom front: three triple-height bays ----------
  for (const c of [[0, 0.38], [6.56, 6.94], [13.2, 13.58], [19.62, W]]) {
    caja(c[0], c[1], 0, 7.3, -0.06, 0.3, 'metal', 0xc9cdcd);
  }
  // Downpipe beside the right pillar
  caja(19.5, 19.6, 0, 7.3, 0.02, 0.22, 'metal', 0xd5d8d8);
  // Base kerb
  caja(0.1, W - 0.1, 0, 0.14, 0.02, 0.3, 'concreto', 0x85837d);

  const vanos = [[0.38, 6.56], [6.94, 13.2], [13.58, 19.5]];
  const filas = [[0.14, 2.6], [2.6, 5.1], [5.1, 7.28]];
  const cortes = [
    [[0, 0.5, 1], [0, 0.48, 1], [0, 0.2, 0.52, 1]],
    [[0, 0.42, 0.72, 1], [0, 0.24, 0.72, 1], [0, 0.26, 0.74, 1]],
    [[0, 0.5, 0.84, 1], [0, 0.5, 1], [0, 0.26, 0.5, 1]]
  ];
  for (let b = 0; b < 3; b++) {
    const xi = vanos[b][0], an = vanos[b][1] - vanos[b][0];
    for (let f = 0; f < 3; f++) {
      const cs = cortes[b][f];
      for (let i = 0; i < cs.length - 1; i++) {
        ventana('frente', xi + an * cs[i], xi + an * cs[i + 1], filas[f][0], filas[f][1], zg,
          {vidrio: f === 2 ? 0x59615f : VIDRIO, marco: PERFIL, grosor: 0.04, saliente: 0.05});
      }
    }
    // Continuous horizontal transoms
    for (const y of [2.6, 5.1]) {
      caja(xi, xi + an, y - 0.055, y + 0.055, 0.06, 0.22, 'metal', 0xcdd1d1);
    }
  }

  // Projecting framed opening in the right bay
  const fa = 14.3, fb = 16.54, fy = 3.3;
  caja(fa, fb, fy, fy + 0.08, 0.07, 0.22, 'metal', 0xdadddd);
  caja(fa, fa + 0.08, fy, 5.1, 0.07, 0.22, 'metal', 0xdadddd);
  caja(fb - 0.08, fb, fy, 5.1, 0.07, 0.22, 'metal', 0xdadddd);
  caja(16.05, 16.11, fy, 5.1, 0.09, 0.22, 'metal', 0xdadddd);
  caja(fb, 19.5, fy, fy + 0.05, 0.1, 0.22, 'metal', PERFIL);

  // Small yellow safety stickers under the lower transom
  for (const x of [4.0, 11.45, 19.2]) {
    caja(x - 0.11, x + 0.11, 2.3, 2.52, 0.13, 0.21, 'liso', 0xd9c52e);
  }

  // Hanging white banner with its slanted lower edge
  cuad([17.75, 5.13, 0.055], [18.65, 5.13, 0.055], [18.7, 2.85, 0.055], [17.45, 2.85, 0.055], 'liso', 0xe4e5ea);
  cuad([17.45, 2.85, 0.055], [18.7, 2.85, 0.055], [18.05, 2.15, 0.055], [17.8, 2.4, 0.055], 'liso', 0xd6d8df);
  aviso('frente', 17.7, 18.62, 2.9, 3.85, 0.04, '59', {fondo: 0xe4e5ea, tinta: 0x2b2632});
}
