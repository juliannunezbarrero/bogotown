export const medidas = { ancho: 15.8, fondo: 6.9, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1f1f23, GRIS = 0xa3a5a4, GRIS2 = 0x8b8d8b, CLARO = 0xc3c3bc;
  const AMAR = 0xc9bd4e, AMAR2 = 0xdad06c, LILA = 0x9a8fa3, BLANCO = 0xd6d6da;
  const VERDE = 0x2f8a58, OSC = 0x34363a, AZUL = 0x4a6fa8, VID = 0x5b6b78;
  const ZI = 1.5, ZD = 0.1, H = 3.6;

  // ---------- Street wall, following the stepped outline of the lot ----------
  caja(0, 11.6, 0, H, ZI, ZI + 0.2, 'ladrillo', NEGRO);
  caja(11.6, 15.8, 0, H, ZD, ZD + 0.2, 'ladrillo', NEGRO);
  caja(11.6, 11.8, 0, H, ZD + 0.2, ZI + 0.2, 'ladrillo', NEGRO);
  caja(15.6, 15.8, 0, H, ZD + 0.2, ZI, 'ladrillo', NEGRO);
  caja(0, 0.2, 0, H, ZI + 0.2, 3.2, 'ladrillo', NEGRO);
  caja(0, 11.6, H, H + 0.06, ZI - 0.03, ZI + 0.23, 'concreto', 0x3b3b3f);
  caja(11.6, 15.8, H, H + 0.06, ZD - 0.03, ZD + 0.23, 'concreto', 0x3b3b3f);
  caja(0.2, 11.6, 0, 0.1, ZI + 0.2, 3.6, 'concreto', 0x77756f);
  caja(11.8, 15.6, 0, 3.2, ZD + 0.2, ZI, 'concreto', GRIS2);

  // ---------- Volumes behind the wall ----------
  // low rear volume, hidden from the street by the wall (inferred)
  caja(3.6, 11.6, 0, 3.2, 3.6, 6.6, 'concreto', 0xb4b1a8);
  caja(3.6, 11.6, 3.2, 3.35, 3.45, 6.6, 'metal', 0x6f7376);
  rejilla(4.0, 11.2, 0.9, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.6, {vidrio: VID, marco: 0xd8d8d4, nx: 3, ny: 1});
  }, {margenX: 0.15, margenY: 0});

  // white and blue volume at the left, with its ribbon of windows
  caja(0, 3.6, 0, 5.4, 3.2, 6.6, 'liso', 0xcfcfca);
  caja(0, 3.6, 5.4, 5.6, 3.05, 6.6, 'concreto', 0x9a9c9c);
  pano('der', 3.2, 6.6, 3.35, 5.4, 3.62, 'liso', AZUL);
  pano('frente', 0, 3.6, 3.65, 3.95, 3.17, 'liso', 0x7d4a42);
  ventana('frente', 0.15, 1.75, 4.1, 5.15, 3.2, {vidrio: VID, marco: 0xe4e4e0, nx: 3, ny: 2});
  ventana('frente', 1.9, 3.45, 4.1, 5.15, 3.2, {vidrio: VID, marco: 0xe4e4e0, nx: 3, ny: 2});

  // tall blank grey block
  caja(11.6, 15.8, 0, 7.5, 1.5, 6.6, 'concreto', GRIS);
  pano('frente', 11.6, 15.8, 5.45, 5.55, 1.48, 'concreto', GRIS2);
  pano('izq', 1.5, 6.6, 5.45, 5.55, 11.58, 'concreto', GRIS2);
  pano('izq', 1.5, 2.1, 6.0, 7.5, 11.57, 'ladrillo', 0x95715f);
  pano('frente', 11.6, 12.0, 6.5, 7.5, 1.47, 'concreto', 0x777a79);
  // weathered box on top, slightly overhanging
  caja(11.45, 14.5, 7.5, 7.7, 1.3, 4.1, 'concreto', 0x6e706d);
  caja(11.5, 14.45, 7.7, 8.8, 1.35, 4.05, 'concreto', CLARO);
  caja(11.45, 14.5, 8.8, 8.92, 1.3, 4.1, 'concreto', 0x7c7d78);
  for (let i = 0; i < 9; i++) {
    const a = 11.6 + i * 0.31, h = 0.2 + ((i * 7) % 5) * 0.12;
    pano('frente', a, a + 0.17, 8.8 - h, 8.8, 1.33, 'concreto', 0x969890);
  }
  for (let i = 0; i < 8; i++) {
    const a = 1.45 + i * 0.31, h = 0.2 + ((i * 3) % 5) * 0.12;
    pano('izq', a, a + 0.17, 8.8 - h, 8.8, 11.48, 'concreto', 0x969890);
  }
  // antenna
  caja(11.6, 11.65, 8.9, 9.7, 1.5, 1.55, 'metal', 0x55585a);
  caja(11.46, 11.8, 9.4, 9.43, 1.51, 1.54, 'metal', 0x55585a);

  // green corrugated gable with dark sloping roof
  const gz0 = 2.0, gz1 = 6.6, ga = 14.5, gb = 15.7;
  cuad([ga, 7.5, gz0], [gb, 7.5, gz0], [gb, 8.0, gz0], [ga, 8.55, gz0], 'metal', VERDE);
  cuad([ga, 7.5, gz1], [gb, 7.5, gz1], [gb, 7.6, gz1], [ga, 8.0, gz1], 'metal', VERDE);
  cuad([gb, 7.5, gz0], [gb, 7.5, gz1], [gb, 7.6, gz1], [gb, 8.0, gz0], 'metal', VERDE);
  cuad([ga, 7.5, gz0], [ga, 7.5, gz1], [ga, 8.0, gz1], [ga, 8.55, gz0], 'metal', VERDE);
  cuad([ga, 8.56, gz0 - 0.1], [gb + 0.08, 8.0, gz0 - 0.1], [gb + 0.08, 7.6, gz1], [ga, 8.02, gz1], 'metal', OSC);
  cuad([ga, 8.4, gz0 - 0.02], [gb, 7.86, gz0 - 0.02], [gb, 8.02, gz0 - 0.02], [ga, 8.57, gz0 - 0.02], 'metal', OSC);
  for (let i = 1; i < 6; i++) {
    const x = ga + i * 0.2;
    pano('frente', x, x + 0.03, 7.5, 7.84, gz0 - 0.03, 'metal', 0x236b44);
  }
  for (let i = 1; i < 14; i++) {
    const z = gz0 + i * 0.32;
    pano('der', z, z + 0.03, 7.5, 7.93 - i * 0.027, gb + 0.02, 'metal', 0x236b44);
  }
  // rear roof of the block
  techo(11.6, 14.5, 4.1, 6.6, 7.52, 'concreto', 0x77797a);
  caja(11.6, 14.5, 7.5, 7.75, 6.45, 6.6, 'concreto', GRIS2);
  caja(11.6, 11.75, 7.5, 7.75, 4.1, 6.45, 'concreto', GRIS2);

  // rear openings (inferred)
  ventana('fondo', 12.8, 14.4, 4.6, 5.8, 6.6, {vidrio: VID, marco: 0x8a8d8e, nx: 2});
  ventana('fondo', 5, 6.6, 1.2, 2.3, 6.6, {vidrio: VID, marco: 0x8a8d8e, nx: 2});
  ventana('fondo', 8.4, 10, 1.2, 2.3, 6.6, {vidrio: VID, marco: 0x8a8d8e, nx: 2});

  // ---------- Razor wire ----------
  function alambre(a0, a1, z) {
    const n = Math.floor((a1 - a0 - 0.6) / 0.36), r = 0.25, cy = H + 0.28;
    for (let i = 0; i <= n; i++) {
      const cx = a0 + 0.3 + i * 0.36;
      for (let k = 0; k < 8; k++) {
        const t = k * Math.PI / 4, u = (k + 1) * Math.PI / 4, q = r - 0.025;
        cuad([cx + r * Math.cos(t), cy + r * Math.sin(t), z],
             [cx + r * Math.cos(u), cy + r * Math.sin(u), z],
             [cx + q * Math.cos(u), cy + q * Math.sin(u), z],
             [cx + q * Math.cos(t), cy + q * Math.sin(t), z], 'metal', 0xa9adb0);
      }
    }
    const m = Math.max(2, Math.round((a1 - a0) / 2));
    for (let i = 0; i <= m; i++) {
      const x = a0 + 0.05 + i * (a1 - a0 - 0.14) / m;
      caja(x, x + 0.04, H, H + 0.6, z - 0.02, z + 0.02, 'metal', 0x6d7073);
    }
    caja(a0 + 0.05, a1 - 0.05, H + 0.27, H + 0.29, z - 0.01, z + 0.01, 'metal', 0x8b8f92);
  }
  alambre(0, 11.6, ZI + 0.1);
  alambre(11.6, 15.8, ZD + 0.1);

  // ---------- Mural: lilac cloud, white cracks, yellow letters ----------
  function trazo(x0, y0, x1, y1, w, z, color) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', color);
  }
  function nube(a0, a1, p) {
    const n = Math.round((a1 - a0) / 0.4), d = (a1 - a0) / n;
    const alto = i => 2.88 + ((i * 5) % 7) * 0.045;
    const bajo = i => 0.5 - ((i * 3) % 5) * 0.045;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * d, e = x + d;
      cuad([x, bajo(i), p - 0.01], [e, bajo(i + 1), p - 0.01], [e, alto(i + 1), p - 0.01], [x, alto(i), p - 0.01], 'liso', i % 3 === 1 ? 0x857b90 : LILA);
      trazo(x, alto(i), e, alto(i + 1), 0.05, p - 0.016, BLANCO);
      trazo(x, bajo(i), e, bajo(i + 1), 0.05, p - 0.016, BLANCO);
      if (i % 3 === 1) {
        trazo(x, alto(i), x + 0.12, alto(i) + 0.25, 0.03, p - 0.016, BLANCO);
        trazo(x, bajo(i), x + 0.14, bajo(i) - 0.2, 0.03, p - 0.016, BLANCO);
      }
    }
    pano('frente', a0 + 0.15, a1 - 0.15, 0.68, 2.72, p - 0.02, 'liso', 0xaaa646);
  }
  nube(0.05, 11.55, ZI);
  nube(11.65, 15.75, ZD);

  // letter strokes in a 0..1 cell
  const letras = [
    [[0.1, 0, 0.3, 1], [0.3, 1, 0.55, 0.35], [0.55, 0.35, 0.8, 1], [0.8, 1, 0.92, 0]],
    [[0.08, 0.05, 0.5, 1], [0.5, 1, 0.9, 0], [0.2, 0.4, 0.95, 0.5]],
    [[0.1, 1, 0.9, 0], [0.1, 0, 0.9, 1], [0.3, 0.95, 0.75, 0.9]],
    [[0.12, 1, 0.2, 0.1], [0.2, 0.1, 0.8, 0.05], [0.8, 0.05, 0.9, 1]],
    [[0.95, 0.9, 0.2, 1], [0.2, 1, 0.12, 0.6], [0.12, 0.6, 0.88, 0.45], [0.88, 0.45, 0.8, 0.05], [0.8, 0.05, 0.05, 0]],
    [[0.95, 1, 0.15, 0.9], [0.15, 0.9, 0.12, 0.08], [0.12, 0.5, 0.8, 0.58], [0.12, 0.08, 0.95, 0]]
  ];
  function letra(k, a0, w, p) {
    const T = letras[k], y0 = 0.86, h = 1.7;
    T.forEach((s, i) => {
      const A = a0 + s[0] * w, B = y0 + s[1] * h, C = a0 + s[2] * w, D = y0 + s[3] * h;
      const z = p - 0.026 - i * 0.008;
      trazo(A, B, C, D, 0.42, z, NEGRO);
      trazo(A, B, C, D, 0.31, z - 0.004, i % 2 ? AMAR2 : AMAR);
    });
    // loose arrows and inner cuts
    trazo(a0 + 0.35 * w, 1.15, a0 + 0.6 * w, 1.45, 0.05, p - 0.064, NEGRO);
    trazo(a0 + 0.4 * w, 2.2, a0 + 0.65 * w, 2.35, 0.05, p - 0.064, NEGRO);
    trazo(a0 + 0.1 * w, 1.75, a0 + 0.3 * w, 1.95, 0.04, p - 0.064, 0xeeeac0);
  }
  [0, 1, 2, 3, 4, 5].forEach((k, i) => letra(k, 0.3 + i * 1.84, 1.8, ZI));
  letra(4, 11.95, 1.75, ZD);
  letra(1, 13.75, 1.75, ZD);
}
