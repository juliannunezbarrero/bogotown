export const medidas = { ancho: 28.6, fondo: 14.0, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x74302f, OSC = 0x5a2324, PUERTA = 0x63201f, NARANJA = 0x8c4c30;
  const GRIS = 0x8f8b80, SOMBRA = 0x4a4540, NEGRO = 0x1d1a1a;
  const TEJAS = [0x8b887d, 0x827f75, 0x949086, 0x7b786f, 0x8b887d, 0x87837a, 0xaaa79d, 0x7f7b71, 0x908c80, 0x86827a, 0x9a958a];
  const tono = (c, r) => TEJAS[(c * 7 + r * 5 + ((c * c) % 5)) % 11];
  const yF = z => 3.0 + 0.26 * z;      // front roof slope
  const RZ = 7.2, RY = yF(7.2);        // ridge
  const yB = z => RY - (z - RZ) * (RY - 3.0) / (14 - RZ);

  // ---------- MASSING ----------
  caja(0.2, 28.6, 0, 3.2, 1.1, 13, 'ladrillo', MURO);
  caja(0.2, 28.6, 0, 2.94, 13, 13.95, 'ladrillo', MURO);
  caja(3.4, 8.8, 0, 2.97, 0, 1.1, 'ladrillo', MURO);
  caja(13.4, 18.75, 0, 2.97, 0, 1.1, 'ladrillo', MURO);
  caja(18.75, 28.6, 0, 3.2, 1.0, 1.2, 'ladrillo', MURO);

  // wedges between the projecting bodies and the sloping roof
  for (const x of [3.4, 8.8, 13.4, 18.75]) {
    cuad([x, 2.95, 0], [x, 2.95, 1.1], [x, yF(1.1), 1.1], [x, 3.0, 0], 'ladrillo', MURO);
  }

  // left gable wall
  cuad([0.2, 3.15, 1.1], [0.2, 3.15, RZ], [0.2, RY, RZ], [0.2, yF(1.1), 1.1], 'ladrillo', MURO);
  cuad([0.2, 3.15, RZ], [0.2, 2.9, 13.95], [0.2, yB(13.95), 13.95], [0.2, RY, RZ], 'ladrillo', MURO);

  // raised volume at the right end, roof falling to the right
  const XR = 23.7, ZR = 3.5, YH = 5.0, YL = 3.97;
  caja(XR, 28.6, 2.9, 3.93, ZR, 13.95, 'ladrillo', MURO);
  cuad([XR, 3.7, ZR - 0.02], [28.6, 3.7, ZR - 0.02], [28.6, YL, ZR - 0.02], [XR, YH, ZR - 0.02], 'concreto', 0x9b978b);
  cuad([XR, 3.7, 13.96], [28.6, 3.7, 13.96], [28.6, YL, 13.96], [XR, YH, 13.96], 'ladrillo', MURO);
  cuad([XR, 2.94, ZR], [XR, 2.94, 13.95], [XR, YH, 13.95], [XR, YH, ZR], 'concreto', 0x8d897e);
  cuad([28.6, 3.15, 1.0], [28.6, 3.15, ZR], [28.6, yF(ZR), ZR], [28.6, yF(1.0), 1.0], 'ladrillo', MURO);

  // ---------- CORRUGATED ROOFS ----------
  const H = 0.06;
  function ondas(x0, x1, z0, z1, fy, filas, base) {
    const n = Math.round((x1 - x0) / 0.4), w = (x1 - x0) / n;
    for (let r = 0; r < filas; r++) {
      const za = z0 + (z1 - z0) * r / filas, zb = z0 + (z1 - z0) * (r + 1) / filas;
      const ya = fy(za), yb = fy(zb);
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = tono(Math.floor(i / 3) + base, r + base);
        cuad([a, ya, za], [m, ya + H, za], [m, yb + H, zb], [a, yb, zb], 'concreto', c);
        cuad([m, ya + H, za], [b, ya, za], [b, yb, zb], [m, yb + H, zb], 'concreto', c);
      }
    }
  }
  ondas(0.1, 18.8, -0.25, ZR, yF, 2, 0);
  ondas(18.8, 28.6, 0.7, ZR, yF, 2, 4);
  ondas(0.1, XR, ZR, RZ, yF, 2, 2);
  ondas(0.1, XR, RZ, 14, yB, 2, 1);
  caja(0.1, XR, RY - 0.05, RY + 0.09, RZ - 0.12, RZ + 0.12, 'concreto', 0x7d796f);

  // right-hand roof, corrugations running along x
  const nz = 26, dz = (14 - ZR) / nz;
  for (let i = 0; i < nz; i++) {
    const a = ZR + i * dz, m = a + dz / 2, b = a + dz;
    const c = tono(Math.floor(i / 3), 3);
    cuad([XR, YH, a], [28.6, YL, a], [28.6, YL + H, m], [XR, YH + H, m], 'concreto', c);
    cuad([XR, YH + H, m], [28.6, YL + H, m], [28.6, YL, b], [XR, YH, b], 'concreto', c);
  }

  // eaves and soffits
  caja(0.2, 18.75, 2.84, 2.93, -0.2, 0.02, 'liso', SOMBRA);
  caja(0.2, 3.4, 2.84, 2.95, 0, 1.12, 'liso', SOMBRA);
  caja(8.8, 13.4, 2.84, 2.95, 0, 1.12, 'liso', SOMBRA);
  caja(18.75, 28.6, 3.05, 3.15, 0.75, 1.02, 'liso', SOMBRA);

  // ---------- MAIN FACADE ----------
  // recessed gate at the left end
  caja(0.6, 3.0, 0, 2.4, 1.04, 1.12, 'metal', PUERTA);
  for (let i = 0; i <= 10; i++) {
    const x = 0.6 + i * 0.235;
    caja(x, x + 0.04, 0.03, 2.38, 1.01, 1.05, 'metal', 0x4c1818);
  }
  caja(0.5, 3.1, 2.4, 2.5, 1.0, 1.12, 'liso', OSC);

  // first projecting body: pairs of openwork vent blocks
  for (const x of [4.0, 6.2, 8.05]) {
    for (let k = 0; k < 2; k++) {
      const a = x + k * 0.29;
      pano('frente', a, a + 0.24, 2.2, 2.44, -0.012, 'liso', NEGRO);
      caja(a + 0.1, a + 0.14, 2.2, 2.44, -0.035, 0.0, 'liso', OSC);
      caja(a, a + 0.24, 2.3, 2.34, -0.035, 0.0, 'liso', OSC);
    }
  }

  // window with security bars in the central recess
  ventana('frente', 10.3, 12.6, 1.05, 2.45, 1.1, {vidrio: 0x3d4548, marco: 0x3a2a2a, nx: 4, ny: 1});
  for (let i = 0; i <= 14; i++) {
    const x = 10.33 + i * 0.158;
    caja(x, x + 0.025, 1.05, 2.45, 1.0, 1.03, 'metal', 0x2c2727);
  }
  for (const y of [1.05, 1.72, 2.41]) caja(10.3, 12.6, y, y + 0.04, 1.0, 1.1, 'metal', 0x2c2727);

  // second projecting body: window, door and small opening
  ventana('frente', 13.9, 15.15, 1.5, 2.35, 0, {vidrio: 0x7d8b92, marco: 0xb4b5b0, nx: 4, ny: 3, grosor: 0.05});
  caja(15.85, 17.0, 0, 1.8, -0.03, 0.02, 'metal', 0x6b2827);
  caja(15.78, 15.85, 0, 2.3, -0.05, 0.02, 'liso', OSC);
  caja(17.0, 17.07, 0, 2.3, -0.05, 0.02, 'liso', OSC);
  caja(15.78, 17.07, 2.3, 2.37, -0.05, 0.02, 'liso', OSC);
  caja(16.82, 16.88, 0.95, 1.07, -0.07, -0.02, 'metal', 0x8a8783);
  ventana('frente', 15.9, 16.95, 1.83, 2.27, 0, {vidrio: 0x1f2326, marco: 0x2a2020, nx: 2, ny: 1, grosor: 0.04});

  // right-hand section
  caja(23.4, 28.6, 2.72, 3.05, 0.97, 1.02, 'ladrillo', NARANJA);
  for (const x of [19.05, 21.15]) {
    ventana('frente', x, x + 1.55, 1.48, 2.36, 1.0, {vidrio: 0x7d8b92, marco: 0xb4b5b0, nx: 4, ny: 4, grosor: 0.05});
    caja(x - 0.05, x + 1.6, 1.4, 1.48, 0.92, 1.02, 'ladrillo', OSC);
  }
  ventana('frente', 24.95, 26.5, 1.55, 2.52, 1.0, {vidrio: 0x3b3a38, marco: 0x4b2c1e, nx: 4, ny: 2, grosor: 0.09});
  caja(24.9, 26.55, 1.47, 1.55, 0.92, 1.02, 'ladrillo', OSC);
  pano('frente', 27.6, 28.3, 2.8, 2.97, 0.955, 'liso', 0x35506a);

  // dark skirting along the ground
  caja(3.4, 8.8, 0, 0.18, -0.02, 0.02, 'concreto', 0x51302c);
  caja(13.4, 15.78, 0, 0.18, -0.02, 0.02, 'concreto', 0x51302c);
  caja(17.07, 18.75, 0, 0.18, -0.02, 0.02, 'concreto', 0x51302c);
  caja(8.8, 13.4, 0, 0.18, 1.08, 1.12, 'concreto', 0x51302c);
  caja(18.75, 28.6, 0, 0.18, 0.98, 1.02, 'concreto', 0x51302c);

  // floodlight on a post at the eave
  caja(17.3, 17.36, 2.6, 3.95, -0.32, -0.26, 'metal', 0x55565a);
  caja(17.3, 17.36, 2.6, 2.66, -0.32, 0.02, 'metal', 0x55565a);
  caja(17.17, 17.49, 3.92, 4.12, -0.4, -0.24, 'metal', 0x3c3d40);

  // satellite dishes above the raised gable
  function antena(x, base, cy, r, color) {
    const z = 3.62;
    caja(x - 0.03, x + 0.03, base, cy, z, z + 0.06, 'metal', 0x77787a);
    const k = r * 0.42, t = 0.12;
    const p = (dx, dy) => [x + dx, cy + dy, z - 0.01 + dy * t / r];
    cuad(p(-k, -r), p(k, -r), p(r, -k), p(-r, -k), 'metal', color);
    cuad(p(-r, -k), p(r, -k), p(r, k), p(-r, k), 'metal', color);
    cuad(p(-r, k), p(r, k), p(k, r), p(-k, r), 'metal', color);
  }
  antena(24.4, 4.6, 5.32, 0.3, 0xa9a9a6);
  antena(25.3, 4.4, 5.2, 0.36, 0x8f5a55);

  // ---------- REAR ----------
  for (const x of [3.2, 7.6, 12.0, 16.4, 20.8, 25.2]) {
    ventana('fondo', x, x + 1.5, 1.5, 2.35, 13.95, {vidrio: 0x6d7a80, marco: 0xa5a6a1, nx: 4, ny: 2, saliente: 0.04});
  }
  caja(10.2, 11.2, 0, 2.1, 13.93, 13.99, 'metal', PUERTA);
}
