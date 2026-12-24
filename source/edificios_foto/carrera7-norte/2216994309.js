export const medidas = { ancho: 12.2, fondo: 24.7, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbb8e, LAD = 0x9a5e48, OLIVA = 0x6d694e, TEJA = 0x9a5844, TEJA2 = 0x7c4435;
  const VID = 0x8c9aa3, MARCO = 0xd9d8d0, BLANCO = 0xd8d2bf;
  const H = 2.6, B = 0.2, N = 5, TOP = 13.2;

  // ---------- Main volumes ----------
  caja(2.4, 11.0, 0, TOP, 0.12, 24.5, 'liso', CREMA);
  caja(0.1, 2.5, 0, 12.7, 22.0, 24.5, 'liso', CREMA);
  caja(0.0, 2.45, 12.7, 12.9, 21.92, 24.65, 'liso', TEJA);

  // ---------- Gable ends: cream wall with two recessed vertical strips ----------
  const tiras = [[4.0, 5.8], [7.6, 9.4]];
  const macizos = [[2.3, 4.0], [5.8, 7.6], [9.4, 11.1]];
  for (const [a, b] of macizos) {
    caja(a, b, 0, TOP, 0, 0.2, 'liso', CREMA);
    caja(a, b, 0, TOP, 24.4, 24.6, 'liso', CREMA);
  }
  for (const [cara, p, s] of [['frente', 0.12, -1], ['fondo', 24.5, 1]]) {
    for (const [a, b] of tiras) {
      pano(cara, a, b, 0, TOP - 0.1, p + s * 0.015, 'ladrillo', LAD);
      pano(cara, a + 0.3, b - 0.3, 0.5, TOP - 0.1, p + s * 0.03, 'liso', OLIVA);
      for (let i = 0; i < N; i++) {
        const y = B + i * H;
        ventana(cara, a + 0.32, b - 0.32, y + 0.8, y + 2.3, p + s * 0.035,
          {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2});
      }
    }
    // low brick plinth and vents
    for (const [a, b] of macizos) {
      pano(cara, a, b, 0, 0.45, (s < 0 ? 0 : 24.6) + s * 0.01, 'ladrillo', LAD);
      const m = (a + b) / 2;
      pano(cara, m - 0.25, m + 0.25, 0.55, 0.85, (s < 0 ? 0 : 24.6) + s * 0.012, 'metal', 0x77756c);
    }
  }

  // ---------- Long sides ----------
  function pilastra(lado, z0, z1) {
    if (lado === 'der') caja(10.9, 11.1, 0, TOP, z0, z1, 'liso', CREMA);
    else caja(2.3, 2.5, 0, TOP, z0, z1, 'liso', CREMA);
  }
  function crujia(lado, z0, z1, tipo) {
    const p = lado === 'der' ? 11.0 : 2.4, s = lado === 'der' ? 1 : -1;
    pano(lado, z0, z1, 0, TOP - 0.1, p + s * 0.015,
      tipo === 'oliva' ? 'liso' : 'ladrillo', tipo === 'oliva' ? OLIVA : LAD);
    const m = tipo === 'oliva' ? 0.3 : 0.12;
    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      if (tipo === 'oliva') {
        pano(lado, z0 + m, z1 - m, i === 0 ? 0 : y - 0.05, y + 0.85, p + s * 0.03, 'ladrillo', LAD);
      } else {
        pano(lado, z0, z1, y + 2.38, y + 2.56, p + s * 0.03, 'liso', CREMA);
      }
      ventana(lado, z0 + m, z1 - m, y + 0.88, y + 2.35, p + s * 0.035,
        {vidrio: i % 2 ? VID : 0xa3adb0, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3});
    }
  }
  function escalera(lado, z0, z1) {
    const p = lado === 'der' ? 11.0 : 2.4, s = lado === 'der' ? 1 : -1;
    pano(lado, z0, z1, 0, TOP - 0.1, p + s * 0.015, 'ladrillo', LAD);
    const c = (z0 + z1) / 2;
    pano(lado, c - 0.85, c + 0.85, 2.6, TOP - 0.1, p + s * 0.025, 'liso', OLIVA);
    for (let i = 1; i < N; i++) {
      const y = B + i * H;
      ventana(lado, c - 0.7, c + 0.7, y + 0.5, y + 1.9, p + s * 0.03,
        {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 2});
    }
    // entrance door
    ventana(lado, c - 0.8, c + 0.8, 0.05, 2.25, p + s * 0.03,
      {vidrio: 0x59656b, marco: 0x4a4640, grosor: 0.09, saliente: 0.06, nx: 2});
    // tiled canopy
    if (lado === 'der') {
      caja(10.95, 11.42, 2.42, 2.56, c - 1.2, c + 1.2, 'liso', TEJA);
    } else {
      caja(1.6, 2.45, 2.42, 2.56, c - 1.2, c + 1.2, 'liso', TEJA);
    }
  }
  const pil = [[0.15, 1.0], [3.9, 4.6], [7.7, 8.5], [10.0, 10.9], [13.8, 14.7], [16.2, 17.0], [20.1, 20.8], [23.7, 24.45]];
  for (const lado of ['der', 'izq']) {
    for (const [a, b] of pil) {
      if (lado === 'izq' && a > 23) continue;
      pilastra(lado, a, b);
    }
    crujia(lado, 1.0, 3.9, 'oliva');
    crujia(lado, 4.6, 7.7, 'ladrillo');
    crujia(lado, 17.0, 20.1, 'ladrillo');
    if (lado === 'der') crujia(lado, 20.8, 23.7, 'oliva');
    escalera(lado, 10.9, 13.8);
    // small service windows beside the stairs
    const p = lado === 'der' ? 11.0 : 2.4, s = lado === 'der' ? 1 : -1;
    for (const [a, b] of [[8.5, 10.0], [14.7, 16.2]]) {
      pano(lado, a, b, 0, 0.65, p + s * 0.015, 'ladrillo', LAD);
      for (let i = 0; i < N; i++) {
        const y = B + i * H;
        ventana(lado, a + 0.35, b - 0.35, y + 1.3, y + 2.3, p + s * 0.02,
          {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});
      }
    }
  }
  // rear left wing
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    pano('frente', 0.5, 1.9, i ? y - 0.05 : 0, y + 0.85, 21.985, 'ladrillo', LAD);
    ventana('frente', 0.5, 1.9, y + 0.88, y + 2.3, 21.98,
      {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2});
    ventana('fondo', 0.6, 1.8, y + 0.88, y + 2.3, 24.51,
      {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2});
  }

  // ---------- Eaves and hipped clay tile roof ----------
  const x0 = 2.2, x1 = 11.2, z0 = -0.25, z1 = 24.7, ye = 13.32, yr = 14.9;
  const xa = 6.6, xb = 6.8, za = 4.0, zb = 20.5;
  caja(x0, x1, 13.1, ye, z0, z1, 'liso', BLANCO);
  cuad([x0, ye, z0], [x1, ye, z0], [xb, yr, za], [xa, yr, za], 'liso', TEJA);
  cuad([x1, ye, z1], [x0, ye, z1], [xa, yr, zb], [xb, yr, zb], 'liso', TEJA);
  cuad([x1, ye, z0], [x1, ye, z1], [xb, yr, zb], [xb, yr, za], 'liso', TEJA);
  cuad([x0, ye, z1], [x0, ye, z0], [xa, yr, za], [xa, yr, zb], 'liso', TEJA);
  caja(6.55, 6.85, yr - 0.12, yr + 0.08, za - 0.05, zb + 0.05, 'liso', TEJA2);

  // tile courses drawn as thin darker lines following each slope
  const e = 0.025, w = 0.05;
  for (let z = 0.15; z < 24.5; z += 0.45) {
    let t = 1;
    if (z < za) t = (z - z0) / (za - z0);
    else if (z > zb) t = (z1 - z) / (z1 - zb);
    t *= 0.97;
    const y = ye + (yr - ye) * t + e;
    const xr = x1 + (xb - x1) * t, xl = x0 + (xa - x0) * t;
    cuad([x1, ye + e, z - w], [x1, ye + e, z + w], [xr, y, z + w], [xr, y, z - w], 'liso', TEJA2);
    cuad([x0, ye + e, z + w], [x0, ye + e, z - w], [xl, y, z - w], [xl, y, z + w], 'liso', TEJA2);
  }
  for (let x = 2.6; x < 11.0; x += 0.45) {
    const t = 0.97 * Math.min(1, x < 6.7 ? (x - x0) / (xa - x0) : (x1 - x) / (x1 - xb));
    const y = ye + (yr - ye) * t + e;
    const zf = z0 + (za - z0) * t, zt = z1 + (zb - z1) * t;
    cuad([x - w, ye + e, z0], [x + w, ye + e, z0], [x + w, y, zf], [x - w, y, zf], 'liso', TEJA2);
    cuad([x + w, ye + e, z1], [x - w, ye + e, z1], [x - w, y, zt], [x + w, y, zt], 'liso', TEJA2);
  }

  // satellite dish near the right eave
  caja(10.65, 10.73, 13.2, 14.1, 2.5, 2.58, 'metal', 0x55565a);
  cuad([10.4, 13.85, 2.48], [10.98, 13.85, 2.48], [10.98, 14.4, 2.6], [10.4, 14.4, 2.6], 'metal', 0x5d5f63);
}
