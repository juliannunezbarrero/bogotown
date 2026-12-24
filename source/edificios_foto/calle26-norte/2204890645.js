export const medidas = { ancho: 4.5, fondo: 56.9, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Long, narrow single-storey parking office: green front part, brick rear part
  const VERDE = 0x7cc142, AZUL = 0x2f6fa8, LADR = 0xa8583c, TEJA = 0xb5573a, TEJA2 = 0xa24a31;
  const BLANCO = 0xe4e6e0, OSC = 0x2b3a40, VID = 0x3c4a50, MAD = 0x5a3d2c, GRIS = 0x9a9a94;
  const X0 = 0.15, X1 = 4.05, ZM = 32, ZF = 56.6, H = 2.85;
  const yr = x => 3.65 - 0.189 * x; // single-pitch roof, falling to the right

  // Volumes
  caja(X0, X1, 0, H, 0, ZM, 'liso', VERDE);
  caja(X0, X1, 0, H, ZM, ZF, 'ladrillo', LADR);

  // Walls between the box and the sloping roof
  const a = yr(X0), b = yr(X1);
  cuad([X0, H, 0], [X1, H, 0], [X1, b, 0], [X0, a, 0], 'liso', VERDE);
  cuad([X0, H, ZF], [X1, H, ZF], [X1, b, ZF], [X0, a, ZF], 'ladrillo', LADR);
  cuad([X0, H, 0], [X0, H, ZM], [X0, a, ZM], [X0, a, 0], 'liso', VERDE);
  cuad([X0, H, ZM], [X0, H, ZF], [X0, a, ZF], [X0, a, ZM], 'ladrillo', LADR);
  cuad([X1, H, 0], [X1, H, ZM], [X1, b, ZM], [X1, b, 0], 'liso', VERDE);
  cuad([X1, H, ZM], [X1, H, ZF], [X1, b, ZF], [X1, b, ZM], 'ladrillo', LADR);

  // Corrugated red roof with overhangs
  const RZ0 = -0.6, RZ1 = 56.9, N = 140, paso = (RZ1 - RZ0) / N;
  const yi = yr(0), yd = yr(4.5), am = 0.07;
  for (let i = 0; i < N; i++) {
    const z0 = RZ0 + i * paso, zm = z0 + paso / 2, z1 = z0 + paso;
    cuad([0, yi, z0], [4.5, yd, z0], [4.5, yd + am, zm], [0, yi + am, zm], 'liso', TEJA);
    cuad([0, yi + am, zm], [4.5, yd + am, zm], [4.5, yd, z1], [0, yi, z1], 'liso', TEJA2);
  }
  // Fascias
  for (const z of [RZ0, RZ1]) {
    cuad([0, yi - 0.14, z], [4.5, yd - 0.14, z], [4.5, yd + 0.02, z], [0, yi + 0.02, z], 'liso', TEJA2);
  }
  cuad([4.5, yd - 0.12, RZ0], [4.5, yd - 0.12, RZ1], [4.5, yd + 0.02, RZ1], [4.5, yd + 0.02, RZ0], 'liso', TEJA2);
  cuad([0, yi - 0.12, RZ0], [0, yi - 0.12, RZ1], [0, yi + 0.02, RZ1], [0, yi + 0.02, RZ0], 'liso', TEJA2);
  // Rafters under the right-hand eave
  for (let z = 0.4; z < 56; z += 2.4) caja(X1 - 0.02, 4.42, 2.68, 2.81, z, z + 0.08, 'liso', MAD);

  // Blue dado and concrete kerb along the entrance side
  caja(X0, X1, 0, 0.85, -0.03, 0.02, 'liso', AZUL);
  caja(X0, X1, 0.85, 0.91, -0.04, 0.02, 'liso', BLANCO);
  caja(X1 - 0.02, X1 + 0.03, 0, 0.85, 0, ZM, 'liso', AZUL);
  caja(X1 - 0.02, X1 + 0.04, 0.85, 0.91, 0, ZM, 'liso', BLANCO);
  caja(X1 - 0.02, 4.5, 0, 0.1, 0, ZF, 'concreto', GRIS);

  // Front: two barred windows
  const vf = (x0, x1, nx) => {
    ventana('frente', x0, x1, 1.08, 2.08, 0, {vidrio: VID, marco: BLANCO, nx: nx, ny: 2, saliente: 0.07});
    const n = nx * 2;
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.012, x + 0.012, 1.08, 2.08, -0.09, 0.01, 'metal', BLANCO);
    }
    caja(x0 - 0.06, x1 + 0.06, 1.0, 1.08, -0.1, 0.01, 'concreto', BLANCO);
  };
  vf(0.45, 2.15, 4);
  vf(2.55, 3.8, 3);

  // Blue information sign above the right window
  caja(2.65, 3.95, 2.2, 2.72, -0.1, 0.01, 'liso', 0x246a8c);
  aviso('frente', 2.68, 3.92, 2.23, 2.69, -0.11, 'PARQUEADERO', {fondo: 0x246a8c, tinta: 0xffffff});

  // Openings on the entrance side
  const vd = (z0, z1, nx, marco) => {
    ventana('der', z0, z1, 1.08, 2.15, X1, {vidrio: VID, marco: marco, nx: nx, ny: 2});
    caja(X1 - 0.01, X1 + 0.1, 1.0, 1.08, z0 - 0.06, z1 + 0.06, 'concreto', BLANCO);
  };
  const puerta = (z0, z1, col, marco) => {
    caja(X1 - 0.01, X1 + 0.07, 0.1, 2.25, z0 - 0.08, z1 + 0.08, 'liso', marco);
    caja(X1 - 0.01, X1 + 0.09, 0.1, 2.15, z0, z1, 'metal', col);
    caja(X1, X1 + 0.13, 1.05, 1.12, z1 - 0.2, z1 - 0.08, 'metal', 0xc8c8c4);
  };
  vd(1.0, 4.2, 4, BLANCO);
  puerta(5.6, 6.6, OSC, BLANCO);
  vd(8.2, 10.6, 3, BLANCO);
  vd(12.4, 14.8, 3, BLANCO);
  puerta(16.4, 17.4, AZUL, BLANCO);
  vd(19.2, 21.6, 3, BLANCO);
  puerta(23.4, 24.4, OSC, BLANCO);
  vd(26.4, 29.4, 4, BLANCO);

  // Brick rear part: alternating doors and windows, concrete posts
  for (let i = 0; i < 4; i++) {
    const z = ZM + 0.8 + i * 6;
    puerta(z + 0.4, z + 1.4, MAD, GRIS);
    vd(z + 2.6, z + 4.6, 2, 0x6b4a38);
  }
  for (let i = 0; i <= 4; i++) {
    const z = Math.min(ZM + i * 6.1, ZF - 0.25);
    caja(X1 - 0.02, X1 + 0.05, 0, H, z, z + 0.22, 'concreto', GRIS);
  }

  // Left side: mostly blank wall with small high windows
  caja(X0 - 0.03, X0 + 0.02, 0, 0.85, 0, ZM, 'liso', AZUL);
  for (let i = 0; i < 9; i++) {
    const z = 2.2 + i * 6;
    ventana('izq', z, z + 1.4, 1.65, 2.35, X0, {vidrio: VID, marco: i < 5 ? BLANCO : 0x6b4a38, nx: 2});
  }

  // Back
  ventana('fondo', 0.7, 1.9, 1.1, 2.1, ZF, {vidrio: VID, marco: 0x6b4a38, nx: 2, ny: 2});
  caja(2.6, 3.5, 0, 2.15, ZF - 0.01, ZF + 0.06, 'metal', MAD);

  // Black water tank on the roof
  const cx = 1.6, cz = 13, L = 8;
  caja(cx - 0.6, cx + 0.6, 3.05, 3.55, cz - 0.6, cz + 0.6, 'concreto', GRIS);
  for (let i = 0; i < L; i++) {
    const t0 = i * 2 * Math.PI / L, t1 = (i + 1) * 2 * Math.PI / L;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const r = 0.55, q = 0.22;
    cuad([cx + r * c0, 3.5, cz + r * s0], [cx + r * c1, 3.5, cz + r * s1],
         [cx + r * c1, 4.42, cz + r * s1], [cx + r * c0, 4.42, cz + r * s0], 'liso', 0x1d1f21);
    cuad([cx + r * c0, 4.42, cz + r * s0], [cx + r * c1, 4.42, cz + r * s1],
         [cx + q * c1, 4.55, cz + q * s1], [cx + q * c0, 4.55, cz + q * s0], 'liso', 0x26292b);
  }
  caja(cx - 0.22, cx + 0.22, 4.48, 4.6, cz - 0.22, cz + 0.22, 'liso', 0x1d1f21);
}
