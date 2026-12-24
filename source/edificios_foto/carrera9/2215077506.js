export const medidas = { ancho: 10.3, fondo: 41.8, alto: 8.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, D = 41.8, H = 8.2;
  const GRIS = 0x8b8d90, GRIS2 = 0x838589, OSC = 0x34363a, LAMINA = 0x9a9fa6;
  const NERV = 0x868b93, CONC = 0x9b968c, MURO = 0x918c84, TEJA = 0x8d877d;
  const eave = 5.7, ridge = 6.9, mid = W / 2;

  // ---------- Massing ----------
  caja(0, W, 0, H - 0.12, 0, 0.35, 'liso', GRIS);
  caja(0, W, 0, eave, 0.35, D, 'concreto', MURO);
  // Metal coping along the parapet
  caja(0, W, H - 0.12, H, -0.08, 0.42, 'metal', OSC);

  // ---------- Main facade: frame and dark bands ----------
  caja(0, 0.16, 0, H - 0.12, -0.07, 0, 'metal', OSC);
  caja(W - 0.16, W, 0, H - 0.12, -0.07, 0, 'metal', OSC);
  caja(4.98, 5.2, 0, H - 0.12, -0.09, 0, 'metal', OSC);
  const bays = [[0.16, 4.98], [5.2, W - 0.16]];
  for (const [a, b] of bays) {
    caja(a, b, 6.62, 6.94, -0.06, 0, 'metal', OSC);
    caja(a, b, 4.78, 5.04, -0.06, 0, 'metal', OSC);
    // Subtle joints between cladding sheets
    pano('frente', a, b, 7.46, 7.485, -0.012, 'liso', 0x77797d);
    pano('frente', a, b, 5.82, 5.845, -0.012, 'liso', 0x77797d);
  }

  // Right bay: lower panels and bands
  pano('frente', 5.2, W - 0.16, 2.88, 4.78, -0.01, 'liso', GRIS2);
  caja(5.2, W - 0.16, 2.5, 2.88, -0.05, 0, 'metal', OSC);
  ventana('frente', 5.28, W - 0.24, 2.54, 2.84, -0.05,
    {vidrio: 0x25292e, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 4, ny: 1});
  caja(5.2, W - 0.16, 0.78, 1.0, -0.05, 0, 'metal', OSC);
  pano('frente', 5.2, W - 0.16, 3.82, 3.845, -0.018, 'liso', 0x74767a);
  pano('frente', 5.2, W - 0.16, 1.74, 1.765, -0.012, 'liso', 0x77797d);
  caja(5.2, W - 0.16, 0, 0.22, -0.05, 0, 'concreto', 0x6f6d69);
  // Small yellow warning plate
  caja(5.38, 5.62, 2.08, 2.34, -0.03, 0, 'liso', 0xd9b52c);

  // ---------- Left bay: tall corrugated gate with wicket ----------
  const gx0 = 0.45, gx1 = 4.98, gt = 4.78;
  const dx0 = 3.72, dx1 = 4.72, dt = 2.15;
  caja(gx0, gx1, 0.06, gt, -0.04, 0, 'metal', LAMINA);
  const n = 30, paso = (gx1 - gx0) / n;
  for (let i = 0; i < n; i++) {
    const x = gx0 + (i + 0.3) * paso;
    const enPuerta = x + 0.06 > dx0 - 0.08 && x < dx1 + 0.08;
    caja(x, x + 0.06, enPuerta ? dt + 0.08 : 0.06, gt, -0.075, -0.04, 'metal', NERV);
  }
  // Gate leaf division and lower rail
  caja(2.66, 2.72, 0.06, gt, -0.09, -0.04, 'metal', 0x6d7279);
  caja(gx0, dx0 - 0.08, 0.06, 0.2, -0.09, -0.04, 'metal', 0x6d7279);
  // Dark wicket door
  ventana('frente', dx0, dx1, 0.05, dt, -0.045,
    {vidrio: 0x15181c, marco: 0x2a2c30, grosor: 0.08, saliente: 0.06, nx: 1, ny: 1});
  caja(dx1 - 0.2, dx1 - 0.14, 0.95, 1.15, -0.14, -0.04, 'metal', 0x8f9296);
  // Concrete post at the left end of the gate
  caja(0, 0.45, 0, 4.72, -0.16, 0, 'concreto', CONC);
  caja(0, 0.5, 4.72, 5.0, -0.2, 0, 'concreto', 0x87827a);

  // Cable conduit across the facade and downpipe on the right
  caja(0.5, W - 0.3, 5.08, 5.12, -0.05, 0, 'metal', 0x25272a);
  caja(W - 0.31, W - 0.2, 0, 5.9, -0.15, 0, 'metal', 0xc3c5c6);
  for (const y of [1.2, 3.4, 5.5]) {
    caja(W - 0.34, W - 0.17, y, y + 0.06, -0.165, 0, 'metal', 0x777a7d);
  }
  // Small floodlight
  caja(8.55, 8.63, 5.12, 5.3, -0.22, 0, 'metal', OSC);
  caja(8.44, 8.74, 5.24, 5.42, -0.36, -0.2, 'metal', 0x24262a);

  // ---------- Back face of the parapet ----------
  for (const x of [0.2, 2.6, 5.05, 7.5, 9.9]) {
    caja(x, x + 0.18, eave, H - 0.12, 0.35, 0.53, 'metal', 0x5b5d60);
  }

  // ---------- Gabled fibre-cement roof ----------
  const zr0 = 0.35, zr1 = D;
  cuad([0, eave, zr0], [mid, ridge, zr0], [mid, ridge, zr1], [0, eave, zr1], 'concreto', TEJA);
  cuad([mid, ridge, zr0], [W, eave, zr0], [W, eave, zr1], [mid, ridge, zr1], 'concreto', TEJA);
  // Rear gable
  const yb = eave - 0.4;
  cuad([0, yb, D], [mid, yb, D], [mid, ridge, D], [0, eave, D], 'concreto', MURO);
  cuad([mid, yb, D], [W, yb, D], [W, eave, D], [mid, ridge, D], 'concreto', MURO);
  // Ridge cap
  caja(mid - 0.16, mid + 0.16, ridge - 0.12, ridge + 0.05, zr0, zr1, 'concreto', 0x79746b);

  const yTejado = (x) => x <= mid
    ? eave + (ridge - eave) * x / mid
    : eave + (ridge - eave) * (W - x) / mid;
  const parche = (xa, xb, za, zb, e, mat, col) => cuad(
    [xa, yTejado(xa) + e, za], [xb, yTejado(xb) + e, za],
    [xb, yTejado(xb) + e, zb], [xa, yTejado(xa) + e, zb], mat, col);

  // Sheet joints down the slopes
  for (let z = 1.4; z < D - 0.3; z += 1.05) {
    parche(0.02, mid - 0.16, z, z + 0.05, 0.015, 'concreto', 0x706b62);
    parche(mid + 0.16, W - 0.02, z, z + 0.05, 0.015, 'concreto', 0x706b62);
  }
  // Horizontal overlaps
  for (const x of [1.7, 3.4, 6.85, 8.55]) {
    parche(x, x + 0.07, zr0, zr1, 0.02, 'concreto', 0x686359);
  }
  // Translucent skylight sheets, staggered
  for (let i = 0; i < 9; i++) {
    const z = 2.6 + i * 4.3;
    parche(0.6, 2.4, z, z + 0.95, 0.03, 'liso', 0xd9dad3);
    parche(2.8, 4.6, z + 1.6, z + 2.55, 0.03, 'liso', 0xd9dad3);
    parche(5.7, 7.5, z + 1.6, z + 2.55, 0.03, 'liso', 0xd9dad3);
    parche(7.9, 9.7, z, z + 0.95, 0.03, 'liso', 0xd9dad3);
  }
  // Roof ventilators on the ridge
  for (const z of [12, 27]) {
    caja(mid - 0.18, mid + 0.18, ridge, ridge + 0.4, z, z + 0.36, 'metal', 0xa5a7a8);
    caja(mid - 0.3, mid + 0.3, ridge + 0.4, ridge + 0.5, z - 0.12, z + 0.48, 'metal', 0xb8babb);
  }

  // ---------- Party walls: concrete frame with brick infill ----------
  const vanos = 8, paso2 = (D - 0.35) / vanos;
  for (let i = 0; i < vanos; i++) {
    const a = 0.35 + i * paso2 + 0.3, b = 0.35 + (i + 1) * paso2;
    for (const [c, p] of [['izq', -0.0], ['der', W]]) {
      const q = c === 'izq' ? p - 0.008 + 0.008 : p;
      // Slim raised panels are kept flush with the lot boundary
      pano(c, a, b, 0.4, 2.7, q, 'ladrillo', 0x94664f);
      pano(c, a, b, 2.95, 5.3, q, 'ladrillo', 0x94664f);
    }
  }

  // ---------- Rear facade ----------
  caja(0, W, 2.7, 2.95, D - 0.1, D, 'concreto', 0x85817a);
  pano('fondo', 4.0, 6.3, 0.05, 2.6, D, 'metal', 0x6b7076);
  for (const x of [1.0, 7.3]) {
    pano('fondo', x, x + 2.0, 3.6, 4.6, D, 'vidrio', 0x47545c);
  }
}
