export const medidas = { ancho: 18, fondo: 10.9, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e6, MURO = 0xc9c8c2, GRIS = 0x8f8d86, REJA = 0xd0cec6;
  const AZUL = 0x1f5fd0, AZUL_OSC = 0x173f96, VIDRIO = 0x53656f, MARCO = 0xb9bcbc;
  const W = 18, D = 10.9, ZF = 4.3, X0 = 0.35, X1 = 17.65, H = 3.9;

  // Yard slab
  caja(0, W, 0, 0.05, 0, D, 'concreto', 0x85847f);

  // Low showroom at the back of the yard
  caja(X0, X1, 0, 3.6, ZF, D, 'liso', MURO);
  caja(X0, X1, 0.05, 0.35, ZF - 0.05, ZF, 'concreto', GRIS);
  // Deep white fascia and parapets
  caja(X0, X1, 2.75, H, ZF - 0.35, ZF + 0.12, 'liso', BLANCO);
  caja(X0, X1, H - 0.08, H, ZF - 0.4, ZF - 0.35, 'metal', 0xb4b7b8);
  caja(X0, X1, 2.75, 2.83, ZF - 0.4, ZF - 0.35, 'metal', 0xa2a5a6);
  caja(X0, X0 + 0.15, 3.6, H, ZF + 0.12, D, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 3.6, H, ZF + 0.12, D, 'liso', BLANCO);
  caja(X0 + 0.15, X1 - 0.15, 3.6, H, D - 0.15, D, 'liso', BLANCO);
  // Fascia panel joints
  for (let i = 1; i < 12; i++) {
    const x = X0 + (X1 - X0) * i / 12;
    pano('frente', x - 0.012, x + 0.012, 2.83, H - 0.08, ZF - 0.356, 'liso', 0xbfc1c0);
  }
  // Sheet roof with ribs and skylights
  inclinado(X0 + 0.15, X1 - 0.15, 3.82, ZF + 0.12, 3.63, D - 0.15, 'metal', 0xa9adae);
  for (let i = 1; i < 18; i++) {
    const x = X0 + (X1 - X0) * i / 18;
    caja(x - 0.025, x + 0.025, 3.6, 3.86, ZF + 0.12, D - 0.15, 'metal', 0x989c9d);
  }

  // Glazed front, six bays with a central entrance
  const paso = (X1 - X0) / 6;
  for (let i = 0; i < 6; i++) {
    const a = X0 + i * paso;
    if (i === 3) {
      ventana('frente', a + 0.2, a + paso - 0.2, 0.05, 2.65, ZF - 0.05, {vidrio: 0x43535c, marco: 0x6f7577, nx: 2, ny: 1});
    } else {
      ventana('frente', a + 0.2, a + paso - 0.2, 0.45, 2.65, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
    }
  }
  for (let i = 0; i <= 6; i++) {
    const c = Math.min(X1 - 0.12, Math.max(X0 + 0.12, X0 + i * paso));
    caja(c - 0.12, c + 0.12, 0, 2.75, ZF - 0.2, ZF, 'liso', 0xdad9d4);
  }

  // Sides and back
  ventana('der', 5.4, 7.0, 1.3, 2.5, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('der', 8.1, 9.7, 1.3, 2.5, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  for (let i = 0; i < 4; i++) {
    const a = 1.8 + i * 4.1;
    pano('fondo', a, a + 1.8, 2.1, 2.8, D - 0.02 + 0.02, 'vidrio', VIDRIO);
  }

  // Concrete plinth of the perimeter fence
  caja(0, W, 0, 0.6, 0, 0.22, 'concreto', GRIS);
  caja(0, 0.22, 0, 0.6, 0.22, D, 'concreto', GRIS);
  caja(W - 0.22, W, 0, 0.6, 0.22, D, 'concreto', GRIS);
  // Rails
  for (const y of [0.82, 2.2]) {
    caja(0.06, W - 0.06, y, y + 0.05, 0.12, 0.16, 'metal', 0xb5b3ac);
    caja(0.12, 0.16, y, y + 0.05, 0.12, D, 'metal', 0xb5b3ac);
    caja(W - 0.16, W - 0.12, y, y + 0.05, 0.12, D, 'metal', 0xb5b3ac);
  }
  // Vertical pickets
  const nf = 72;
  for (let i = 0; i <= nf; i++) {
    const x = 0.1 + (W - 0.2) * i / nf;
    caja(x - 0.04, x + 0.04, 0.55, 2.5, 0.06, 0.12, 'metal', REJA);
  }
  const nl = 43;
  for (let i = 1; i <= nl; i++) {
    const z = 0.1 + (D - 0.2) * i / nl;
    caja(0.06, 0.12, 0.55, 2.5, z - 0.04, z + 0.04, 'metal', REJA);
    caja(W - 0.12, W - 0.06, 0.55, 2.5, z - 0.04, z + 0.04, 'metal', REJA);
  }

  // Blue banner on the left fence
  caja(0.02, 0.06, 0.62, 2.35, 0.3, 10.6, 'liso', 0x3f83b5);
  aviso('izq', 4.75, 10.4, 1.08, 1.88, 0.012, 'FERIA DE USADOS', {fondo: 0xd9d3c4, tinta: 0x3a78a5});
  aviso('izq', 0.5, 4.65, 1.08, 1.88, 0.012, 'CONTINAUTOS', {fondo: 0x3f83b5, tinta: 0xf0ece0});

  // Blue inflatable arch in the yard
  const ext = [[6.8, 0], [6.8, 2.5], [7.9, 3.6], [12.8, 3.6], [13.9, 2.5], [13.9, 0]];
  const inn = [[7.7, 0], [7.7, 2.15], [8.3, 2.75], [12.4, 2.75], [13.0, 2.15], [13.0, 0]];
  const za = 2.2, zb = 3.1;
  for (let i = 0; i < 5; i++) {
    const a = ext[i], b = ext[i + 1], c = inn[i + 1], d = inn[i];
    for (const z of [za, zb]) {
      cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', AZUL);
    }
    cuad([a[0], a[1], za], [b[0], b[1], za], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0x2b70e2);
    cuad([d[0], d[1], za], [c[0], c[1], za], [c[0], c[1], zb], [d[0], d[1], zb], 'liso', AZUL_OSC);
  }
  aviso('frente', 8.35, 12.35, 2.87, 3.48, za - 0.012, 'Continautos', {fondo: AZUL, tinta: 0xffffff});

  // Flagpole with tall feather banner
  const px = 9.5, pz = 0.6;
  caja(px - 0.15, px + 0.15, 0, 0.2, pz - 0.15, pz + 0.15, 'concreto', GRIS);
  caja(px - 0.035, px + 0.035, 0.05, 6.75, pz - 0.035, pz + 0.035, 'metal', 0x85898b);
  const bandera = [[6.78, 0.08], [6.3, 0.36], [5.6, 0.38], [4.9, 0.36], [4.4, 0.3], [4.05, 0.06]];
  for (let i = 0; i < bandera.length - 1; i++) {
    const a = bandera[i], b = bandera[i + 1];
    cuad([px, a[0], pz], [px + a[1], a[0], pz + a[1] * 0.3],
         [px + b[1], b[0], pz + b[1] * 0.3], [px, b[0], pz],
         'liso', i % 2 ? 0x8d9b9c : 0x9aa7a6);
  }

  // Blue and white pennant strings from the pole to the fascia
  const finales = [[1.0, 3.8, ZF - 0.3], [6.2, 3.8, ZF - 0.3], [12.6, 3.8, ZF - 0.3], [17.0, 3.8, ZF - 0.3]];
  for (const f of finales) {
    const n = 18;
    const punto = t => [
      px + (f[0] - px) * t,
      5.1 + (f[1] - 5.1) * t - 1.6 * t * (1 - t),
      pz + (f[2] - pz) * t
    ];
    for (let i = 0; i < n; i++) {
      const a = punto(i / n), b = punto((i + 1) / n);
      cuad(a, b, [b[0], b[1] - 0.025, b[2]], [a[0], a[1] - 0.025, a[2]], 'liso', 0xdfe3e8);
      const mez = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      const p = mez(0.2), q = mez(0.8), r = mez(0.55), s = mez(0.45);
      cuad(p, q, [r[0], r[1] - 0.26, r[2]], [s[0], s[1] - 0.26, s[2]], 'liso', i % 2 ? 0xf2f4f6 : 0x2450b0);
    }
  }
}
