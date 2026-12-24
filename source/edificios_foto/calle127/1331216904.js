export const medidas = { ancho: 16.4, fondo: 25.9, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd9d9d4, NEG = 0x24262a, TEJA = 0xa5633f, MAD = 0x43352c;
  const VID = 0x4a565c, BASE = 0x3a3b3d, GRIS = 0xc4c3bd, ESC = 0x8f4a35, TUBO = 0xf2f2ef;
  const tonos = [0xb87048, 0x98583a, 0xc08058, 0x8a5238, 0xad6843];

  // Clay tile slope: a-b is the eave, d-c the upper edge (d above a, c above b)
  function tejado(a, b, c, d, n){
    const low = p => [p[0], p[1] - 0.12, p[2]];
    const mix = (p, q, t, h) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + h, p[2] + (q[2] - p[2]) * t];
    cuad(a, b, c, d, 'liso', TEJA);
    cuad(low(a), low(b), low(c), low(d), 'liso', 0xcfc8bd);
    cuad(low(a), low(b), b, a, 'liso', 0x7d4a33);
    cuad(low(b), low(c), c, b, 'liso', 0x8f573c);
    cuad(low(a), low(d), d, a, 'liso', 0x8f573c);
    for (let i = 0; i < n; i++){
      const t0 = (i + 0.12) / n, tm = (i + 0.5) / n, t1 = (i + 0.88) / n;
      const col = tonos[(i * 7 + (i % 3)) % 5];
      cuad(mix(a, b, t0, 0), mix(a, b, tm, 0.08), mix(d, c, tm, 0.08), mix(d, c, t0, 0), 'liso', col);
      cuad(mix(a, b, tm, 0.08), mix(a, b, t1, 0), mix(d, c, t1, 0), mix(d, c, tm, 0.08), 'liso', col);
    }
  }
  function tanque(cx, cz, y0, y1, r){
    const n = 12;
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const p = (t, k, y) => [cx + Math.cos(t) * r * k, y, cz + Math.sin(t) * r * k];
      const ym = y1 - 0.18;
      cuad(p(a, 0.9, y0), p(b, 0.9, y0), p(b, 1, ym), p(a, 1, ym), 'liso', i % 2 ? 0x25272a : 0x2d2f33);
      cuad(p(a, 1, ym), p(b, 1, ym), p(b, 0.45, y1), p(a, 0.45, y1), 'liso', 0x34363a);
      cuad(p(a, 0.45, y1), p(b, 0.45, y1), [cx, y1, cz], [cx, y1, cz], 'liso', 0x2a2c30);
    }
  }

  // ---------- Yard floor ----------
  caja(1.45, 13.7, 0, 0.06, 0.2, 5, 'concreto', 0x9a9890);
  caja(13.7, 16.3, 0, 0.06, 1.3, 25.7, 'concreto', 0x9a9890);
  caja(0.15, 5, 0, 0.06, 3.1, 11.4, 'concreto', 0x9a9890);

  // ---------- Main volume, with asymmetric front gable ----------
  caja(5, 14, 0, 5.85, 5, 23, 'liso', W);
  for (const z of [5, 23]){
    cuad([5, 5.85, z], [9.5, 5.85, z], [9.5, 8.1, z], [5, 6.6, z], 'liso', W);
    cuad([9.5, 5.85, z], [14, 5.85, z], [11.75, 6.975, z], [9.5, 8.1, z], 'liso', W);
  }
  pano('izq', 5, 23, 5.85, 6.6, 5, 'liso', W);
  tejado([4.6, 6.52, 4.7], [4.6, 6.52, 23.3], [9.5, 8.15, 23.3], [9.5, 8.15, 4.7], 44);
  tejado([14.4, 5.7, 4.7], [14.4, 5.7, 23.3], [9.5, 8.15, 23.3], [9.5, 8.15, 4.7], 44);
  caja(9.38, 9.62, 8.08, 8.26, 4.7, 23.3, 'liso', 0x9a5b3d);

  // ---------- Front wing ----------
  caja(8, 12.6, 0, 5.6, 2.4, 5, 'liso', W);
  caja(12.6, 14, 0, 5.85, 2.4, 5, 'liso', W);
  cuad([12.6, 5.85, 2.4], [14, 5.85, 2.4], [13.3, 6.2, 2.4], [12.6, 6.55, 2.4], 'liso', W);
  cuad([12.6, 5.6, 2.4], [12.6, 5.6, 5], [12.6, 6.55, 5], [12.6, 6.55, 2.4], 'liso', W);
  cuad([8, 5.6, 2.4], [8, 5.6, 5], [8, 6.45, 5], [8, 5.62, 2.4], 'liso', W);
  tejado([7.7, 5.55, 2.05], [12.6, 5.55, 2.05], [12.6, 6.55, 5], [7.7, 6.55, 5], 13);
  tejado([14.4, 5.7, 2.05], [14.4, 5.7, 4.7], [12.6, 6.6, 4.7], [12.6, 6.6, 2.05], 7);

  // Corner bay window with its own little tile roof
  caja(7.45, 9.1, 3.3, 5.0, 1.95, 3.75, 'liso', MAD);
  caja(7.4, 9.15, 3.2, 3.42, 1.9, 3.8, 'liso', W);
  ventana('frente', 7.52, 9.03, 3.5, 4.92, 1.95, {vidrio: VID, marco: MAD, nx: 3});
  ventana('izq', 2.02, 3.68, 3.5, 4.92, 7.45, {vidrio: VID, marco: MAD, nx: 3});
  tejado([7.2, 4.98, 1.65], [9.35, 4.98, 1.65], [9.35, 5.4, 2.45], [7.2, 5.4, 2.45], 6);
  tejado([7.15, 4.98, 1.65], [7.15, 4.98, 3.95], [8.05, 5.4, 3.95], [8.05, 5.4, 1.65], 6);
  ventana('izq', 4.0, 4.85, 3.6, 4.95, 8, {vidrio: VID, marco: MAD, nx: 2});

  // Front windows
  ventana('frente', 9.85, 10.5, 3.65, 4.95, 2.4, {vidrio: VID, marco: MAD, ny: 2});
  ventana('frente', 11.2, 12.85, 3.65, 4.95, 2.4, {vidrio: VID, marco: MAD, nx: 2});
  caja(9.75, 10.6, 4.95, 5.03, 2.3, 2.42, 'liso', MAD);
  caja(11.1, 12.95, 4.95, 5.03, 2.3, 2.42, 'liso', MAD);
  caja(11.15, 12.9, 3.55, 3.64, 2.3, 2.42, 'liso', W2);
  ventana('frente', 10.7, 13.1, 0.95, 2.6, 2.4, {vidrio: VID, marco: MAD, nx: 4});
  ventana('frente', 8.5, 9.7, 0.95, 2.6, 2.4, {vidrio: VID, marco: MAD, nx: 2});
  // Gutters and downpipes
  caja(7.7, 12.6, 5.36, 5.47, 1.98, 2.12, 'liso', TUBO);
  caja(10.8, 10.9, 0.06, 5.42, 2.3, 2.41, 'liso', TUBO);
  caja(10.8, 10.9, 5.32, 5.42, 2.02, 2.41, 'liso', TUBO);
  caja(14.32, 14.46, 5.5, 5.62, 2.05, 23.3, 'liso', TUBO);
  for (const z of [2.6, 7.2, 13.4, 20]){
    caja(13.99, 14.1, 0.06, 5.5, z, z + 0.1, 'liso', TUBO);
    caja(13.99, 14.42, 5.42, 5.54, z, z + 0.1, 'liso', TUBO);
  }
  caja(4.56, 4.7, 6.28, 6.42, 4.7, 23.3, 'liso', TUBO);
  caja(4.9, 5.01, 0.06, 6.35, 5.3, 5.4, 'liso', TUBO);
  caja(4.6, 5.01, 6.25, 6.36, 5.3, 5.4, 'liso', TUBO);

  // ---------- Entrance: steps, gate, tile canopy ----------
  caja(3.9, 8, 0, 0.45, 2.0, 5, 'liso', ESC);
  caja(3.9, 8, 0, 0.3, 1.35, 2.0, 'liso', 0x9a5038);
  caja(3.9, 8, 0, 0.15, 0.7, 1.35, 'liso', 0xa8553a);
  caja(3.85, 4.1, 0, 2.85, 2.05, 2.35, 'liso', W);
  caja(7.75, 8, 0, 2.85, 2.05, 2.41, 'liso', W);
  caja(3.85, 8, 2.68, 2.86, 2.05, 2.35, 'liso', NEG);
  baranda('frente', 4.1, 7.75, 0.45, 2.2, {alto: 2.25, color: NEG, cada: 0.14});
  caja(5.75, 5.87, 0.45, 2.7, 2.14, 2.26, 'metal', NEG);
  caja(4.1, 7.75, 1.4, 1.48, 2.16, 2.24, 'metal', NEG);
  tejado([3.75, 2.9, 1.65], [8.0, 2.9, 1.65], [8.0, 3.45, 3.2], [3.75, 3.45, 3.2], 12);
  caja(3.85, 4.1, 0.06, 2.95, 2.35, 5.05, 'liso', W);
  caja(3.85, 8, 2.98, 3.1, 2.35, 5, 'liso', W2);
  caja(3.75, 8, 2.72, 2.84, 1.6, 1.74, 'metal', 0xb9bab8);
  caja(3.85, 3.95, 2.72, 2.84, 1.7, 2.1, 'metal', 0xb9bab8);
  // Front door
  caja(5.7, 6.8, 0.45, 2.6, 4.93, 5.01, 'liso', 0x5a3b28);
  ventana('frente', 6.95, 7.6, 0.6, 2.6, 5, {vidrio: VID, marco: MAD, ny: 3});

  // ---------- Left side: lower volumes with lean-to roofs ----------
  caja(3.2, 5.05, 0, 4.45, 7, 13, 'liso', W);
  cuad([3.2, 4.45, 7], [5, 4.45, 7], [5, 5.0, 7], [3.2, 4.5, 7], 'liso', W);
  tejado([2.85, 4.42, 6.7], [2.85, 4.42, 13.2], [5.02, 5.05, 13.2], [5.02, 5.05, 6.7], 16);
  caja(2.15, 5.05, 0, 3.95, 13, 23.2, 'liso', W);
  cuad([2.15, 3.95, 23.2], [5, 3.95, 23.2], [5, 4.85, 23.2], [2.15, 4.0, 23.2], 'liso', W);
  cuad([2.15, 3.95, 13], [5, 3.95, 13], [5, 4.85, 13], [2.15, 4.0, 13], 'liso', W);
  tejado([2.0, 3.98, 12.95], [2.0, 3.98, 23.35], [5.02, 4.9, 23.35], [5.02, 4.9, 12.95], 25);
  ventana('izq', 7.6, 9.4, 5.2, 6.25, 5, {vidrio: VID, marco: MAD, nx: 2});
  ventana('izq', 11, 12.6, 5.2, 6.25, 5, {vidrio: VID, marco: MAD, nx: 2});
  ventana('izq', 15, 16.6, 5.2, 6.25, 5, {vidrio: VID, marco: MAD, nx: 2});
  ventana('izq', 19, 20.6, 5.2, 6.25, 5, {vidrio: VID, marco: MAD, nx: 2});
  ventana('izq', 8, 9.6, 1.0, 2.4, 3.2, {vidrio: VID, marco: MAD, nx: 2});
  ventana('frente', 3.6, 4.6, 2.9, 4.0, 7, {vidrio: VID, marco: MAD, nx: 2});
  for (const z of [15.6, 18.4, 21.2])
    ventana('izq', z, z + 1.3, 1.1, 2.4, 2.15, {vidrio: VID, marco: MAD, nx: 2});

  // ---------- Right side ----------
  ventana('der', 3.0, 5.1, 3.75, 5.15, 14, {vidrio: VID, marco: MAD, nx: 3});
  ventana('der', 8.4, 9.9, 3.75, 5.0, 14, {vidrio: VID, marco: MAD, nx: 2});
  ventana('der', 11.4, 12.7, 3.75, 5.0, 14, {vidrio: VID, marco: MAD, nx: 2});
  ventana('der', 15, 16.5, 3.75, 5.0, 14, {vidrio: VID, marco: MAD, nx: 2});
  ventana('der', 18, 19.5, 3.75, 5.0, 14, {vidrio: VID, marco: MAD, nx: 2});
  ventana('der', 3.2, 4.9, 1.0, 2.4, 14, {vidrio: VID, marco: MAD, nx: 2});
  // Low roof over the side patio
  caja(13.95, 16.2, 0, 2.95, 6.1, 10.5, 'liso', W);
  tejado([13.95, 2.98, 5.7], [16.25, 2.98, 5.7], [16.25, 3.5, 8.1], [13.95, 3.5, 8.1], 7);
  tejado([13.95, 2.98, 10.7], [16.25, 2.98, 10.7], [16.25, 3.5, 8.1], [13.95, 3.5, 8.1], 7);
  ventana('frente', 14.5, 15.7, 0.9, 2.4, 6.1, {vidrio: VID, marco: MAD, nx: 2});

  // Tall boundary wall along the empty lot, with its murals
  caja(16.1, 16.3, 0, 4.7, 6, 14, 'concreto', 0xd0cfca);
  caja(16.1, 16.3, 0, 4.2, 14, 20, 'concreto', 0xc9c8c2);
  caja(16.1, 16.3, 0, 3.5, 20, 25.7, 'concreto', 0xd3d2cd);
  pano('der', 6, 20, 0, 0.35, 16.31, 'liso', 0x8d8b84);
  for (let i = 0; i < 11; i++){
    const z = 6.6 + i * 0.62, h = 1.1 + ((i * 5) % 4) * 0.3, s = (i % 2) ? 0.5 : -0.25;
    const y = 0.5 + ((i * 3) % 4) * 0.15;
    cuad([16.32, y, z], [16.32, y + 0.1, z + 0.28], [16.32, y + h, z + 0.4 + s], [16.32, y + h - 0.2, z + 0.1 + s], 'liso', i % 3 ? 0x6d7178 : 0x3f4247);
  }
  pano('der', 15, 19.6, 0.3, 2.7, 16.32, 'liso', 0x26383c);
  for (let i = 0; i < 7; i++){
    const z = 15.3 + i * 0.58;
    cuad([16.33, 0.8, z], [16.33, 0.7, z + 0.4], [16.33, 2.0, z + 0.5], [16.33, 1.8, z + 0.1], 'liso', i % 2 ? 0xc9743c : 0x8d7fa0);
  }

  // ---------- Back ----------
  for (const x of [6, 8.6, 11.4]){
    ventana('fondo', x, x + 1.5, 3.75, 5.0, 23, {vidrio: VID, marco: MAD, nx: 2});
    ventana('fondo', x, x + 1.5, 0.9, 2.4, 23, {vidrio: VID, marco: MAD, nx: 2});
  }
  caja(5.75, 16.3, 0, 2.6, 25.5, 25.7, 'liso', W2);
  caja(5.75, 5.95, 0, 2.6, 22.95, 25.7, 'liso', W2);

  // ---------- Front and left garden walls ----------
  caja(1.45, 3.9, 0, 1.9, 0.2, 0.42, 'liso', W);
  pano('frente', 1.45, 3.9, 0, 0.35, 0.18, 'liso', BASE);
  caja(3.7, 3.9, 0, 1.9, 0.2, 2.35, 'liso', W);
  caja(1.45, 1.65, 0, 1.9, 0.2, 3.3, 'liso', W);
  caja(0.15, 1.65, 0, 1.9, 3.1, 3.3, 'liso', W);
  caja(0.15, 0.35, 0, 1.9, 3.1, 11.4, 'liso', W);
  pano('izq', 3.1, 11.4, 0, 0.35, 0.13, 'liso', BASE);
  caja(0.15, 3.25, 0, 1.9, 11.2, 11.4, 'liso', W);

  // Railing fence on a low white wall
  caja(8, 13.7, 0, 0.95, 0.2, 0.42, 'liso', W);
  pano('frente', 8, 13.4, 0, 0.35, 0.18, 'liso', BASE);
  caja(8, 8.2, 0, 2.3, 0.2, 2.42, 'liso', W);
  baranda('frente', 8.2, 13.4, 0.95, 0.31, {alto: 1.35, color: NEG, cada: 0.15});
  caja(8.2, 13.4, 1.55, 1.62, 0.28, 0.34, 'metal', NEG);
  caja(13.4, 13.75, 0, 2.35, 0.2, 1.5, 'liso', W);
  caja(13.7, 16.3, 0, 0.95, 1.3, 1.5, 'liso', W);
  baranda('frente', 13.75, 16.05, 0.95, 1.4, {alto: 1.35, color: NEG, cada: 0.15});
  caja(16.05, 16.3, 0, 2.4, 1.3, 1.55, 'concreto', GRIS);
  caja(16.1, 16.3, 0, 0.95, 1.5, 6, 'concreto', GRIS);
  baranda('der', 1.55, 6, 0.95, 16.2, {alto: 1.4, color: NEG, cada: 0.15});

  // Coiled security wire on top of the fence
  function aro(along, x, z, yb){
    const n = 8, r = 0.21, g = 0.018;
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const p = (t, k) => {
        const u = Math.cos(t) * k, y = yb + r + Math.sin(t) * k;
        return along ? [x + u, y, z] : [x, y, z + u];
      };
      cuad(p(a, r), p(b, r), p(b, r - g), p(a, r - g), 'metal', 0xb4b6b8);
    }
  }
  for (let i = 0; i < 17; i++) aro(true, 8.5 + i * 0.29, 0.31, 2.26);
  for (let i = 0; i < 8; i++) aro(true, 14.0 + i * 0.26, 1.4, 2.26);
  for (let i = 0; i < 14; i++) aro(false, 16.2, 1.9 + i * 0.28, 2.3);

  // ---------- Roof equipment ----------
  caja(10.3, 12.0, 6.7, 8.0, 7.6, 9.9, 'liso', W2);
  tanque(11.1, 8.2, 8.0, 9.05, 0.6);
  tanque(11.1, 9.35, 8.0, 9.0, 0.55);
  caja(10.6, 11.9, 6.6, 7.7, 16.4, 18.8, 'liso', W2);
  tanque(11.2, 17.0, 7.7, 8.7, 0.55);
  tanque(11.2, 18.2, 7.7, 8.7, 0.55);
  // TV antenna
  caja(9.97, 10.02, 7.7, 9.9, 7.2, 7.25, 'metal', 0x6a6c6e);
  caja(9.5, 10.5, 9.65, 9.69, 7.2, 7.24, 'metal', 0x6a6c6e);
  for (let i = 0; i < 5; i++)
    caja(9.52 + i * 0.22, 9.55 + i * 0.22, 9.65, 9.69, 7.0, 7.45, 'metal', 0x6a6c6e);
  // Satellite dish
  caja(10.42, 10.48, 7.4, 8.4, 7.52, 7.62, 'metal', 0x6a6c6e);
  for (let i = 0; i < 10; i++){
    const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, m = (a + b) / 2;
    const q = t => [10.45 + Math.cos(t) * 0.36, 8.4 + Math.sin(t) * 0.36, 7.4];
    cuad([10.45, 8.4, 7.53], q(a), q(m), q(b), 'metal', 0x85888b);
  }
}
