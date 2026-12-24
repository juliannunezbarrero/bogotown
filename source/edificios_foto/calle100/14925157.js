export const medidas = { ancho: 12.9, fondo: 34, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c20, GRIS = 0x8b8c8c, OSCURO = 0x3a3c40, AZUL = 0x1f5fae, MARINO = 0x25287c;
  const ROJO = 0xc0272d, CLARO = 0xb9bcbc, BLANCO = 0xf1f2f2, REJA = 0xc9c8c2;

  // ---------- FRONT VOLUME ----------
  caja(0, 7.7, 0, 2.95, 1.0, 11.5, 'concreto', GRIS);
  caja(0, 7.7, 2.65, 3.05, 0, 1.0, 'liso', NEGRO);
  caja(0, 0.15, 0, 2.65, 0, 1.0, 'liso', NEGRO);
  caja(3.2, 6.75, 0, 2.65, 0, 1.0, 'liso', NEGRO);
  techo(0, 7.7, 1.0, 11.5, 2.97, 'concreto', 0x77787a);

  // recessed blue shop
  pano('frente', 0.15, 3.2, 0, 2.65, 0.98, 'liso', 0x15264d);
  caja(0.15, 1.15, 0, 2.6, 0.55, 1.0, 'liso', 0x1c3f86);
  aviso('frente', 0.2, 1.12, 1.75, 2.3, 0.53, 'SERVITECA', {fondo: 0x1c3f86, tinta: 0xffffff});
  aviso('frente', 0.2, 1.12, 1.1, 1.6, 0.53, 'LUBRICACIÓN', {fondo: 0x1c3f86, tinta: 0xffffff});
  aviso('frente', 0.2, 1.12, 0.45, 0.95, 0.53, 'LLANTAS', {fondo: 0x1c3f86, tinta: 0x58b4f0});
  ventana('frente', 1.25, 3.1, 0.15, 2.5, 0.96, {vidrio: 0x24385c, marco: 0x1c3f86, nx: 3, ny: 5});

  // black "ceramic coating" mural
  aviso('frente', 3.35, 4.95, 1.95, 2.4, -0.02, 'CERAMIC', {fondo: NEGRO, tinta: 0xe4e4e4});
  aviso('frente', 3.6, 4.8, 1.62, 1.92, -0.02, 'COATING', {fondo: NEGRO, tinta: 0xe4e4e4});
  aviso('frente', 3.4, 4.2, 0.95, 1.35, -0.02, "Meguiar's", {fondo: 0xe3c02a, tinta: 0xb01f24});
  aviso('frente', 4.35, 4.9, 0.95, 1.35, -0.02, '3M', {fondo: 0xd8232a, tinta: 0xffffff});
  // stylised red car front
  const car = (pts, c, z) => cuad(...pts.map(q => [q[0], q[1], z]), 'liso', c);
  car([[5.05,0.95],[6.6,0.8],[6.65,1.75],[5.2,1.55]], 0xb3202a, -0.02);
  car([[5.2,1.55],[6.65,1.75],[6.4,2.35],[5.6,2.25]], 0x7e8790, -0.02);
  car([[5.35,1.62],[6.5,1.78],[6.3,2.25],[5.68,2.17]], 0x23262c, -0.03);
  car([[5.15,1.2],[5.6,1.15],[5.65,1.42],[5.2,1.42]], 0xe8edf0, -0.03);
  car([[6.15,1.15],[6.58,1.2],[6.58,1.52],[6.2,1.42]], 0xe8edf0, -0.03);
  car([[5.2,0.75],[6.55,0.62],[6.55,0.9],[5.2,1.0]], 0x4a4d52, -0.03);

  // grey booth at the right corner
  caja(6.75, 7.7, 0, 2.65, 0, 1.0, 'metal', 0x73797e);
  ventana('frente', 6.85, 7.6, 1.15, 2.4, 0, {vidrio: 0x9db4bf, marco: 0xd5d8d8, ny: 2});
  ventana('der', 0.12, 0.9, 1.15, 2.4, 7.7, {vidrio: 0x9db4bf, marco: 0xd5d8d8});

  // yard side of the front volume: service bays
  for (let i = 0; i < 3; i++) {
    const a = 1.5 + i * 3.25;
    ventana('der', a, a + 2.7, 0.1, 2.5, 7.7, {vidrio: 0x20262d, marco: 0x35383c, nx: 3, ny: 2});
  }
  pano('der', 1.0, 11.5, 2.6, 3.0, 7.72, 'liso', NEGRO);

  // terrace fence
  baranda('frente', 0, 7.7, 3.0, 0.06, {alto: 1.35, color: REJA, cada: 0.17});
  baranda('der', 0.06, 11.4, 3.0, 7.64, {alto: 1.35, color: REJA, cada: 0.22});
  baranda('izq', 0.06, 11.4, 3.0, 0.06, {alto: 1.35, color: REJA, cada: 0.4});
  for (const x of [0.3, 1.9, 3.5, 5.1]) caja(x, x + 0.08, 2.95, 5.0, 0, 0.1, 'metal', 0x55585c);
  for (const x of [6.4, 7.6]) caja(x, x + 0.08, 2.95, 4.4, 0, 0.1, 'metal', REJA);

  // long blue sign
  caja(0.2, 5.3, 4.3, 5.08, -0.12, 0.02, 'metal', AZUL);
  aviso('frente', 0.25, 1.95, 4.38, 5.0, -0.14, 'SERVITECA', {fondo: 0x2468b8, tinta: 0xffffff});
  aviso('frente', 1.98, 3.35, 4.34, 5.04, -0.15, 'PINCARX', {fondo: 0x173a78, tinta: 0xf4f4f4});
  aviso('frente', 3.38, 5.25, 4.38, 5.0, -0.14, 'LUBRICACIÓN', {fondo: 0x2468b8, tinta: 0xffffff});
  pano('frente', 2.0, 3.33, 4.34, 4.4, -0.16, 'liso', ROJO);

  // black / red sign
  caja(3.2, 6.65, 3.05, 4.25, -0.12, 0.02, 'metal', NEGRO);
  aviso('frente', 4.5, 6.6, 3.68, 4.2, -0.14, 'BALANCEO', {fondo: NEGRO, tinta: 0xffffff});
  pano('frente', 3.22, 6.63, 3.08, 3.62, -0.13, 'liso', ROJO);
  aviso('frente', 3.3, 5.3, 3.1, 3.6, -0.14, 'ALINEACIÓN', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 5.5, 6.55, 3.14, 3.56, -0.14, 'PINCARX', {fondo: ROJO, tinta: 0xffffff});
  cuad([3.22,3.6,-0.13],[4.4,3.6,-0.13],[3.9,4.22,-0.13],[3.22,4.22,-0.13], 'liso', ROJO);

  // oval signs, built as an elliptical fan plus lettering
  const oval = (cx, cy, rx, ry, z, c, borde) => {
    const n = 16;
    for (const [k, col, dz] of [[1, borde, 0], [0.9, c, -0.015]]) {
      for (let i = 0; i < n / 2; i++) {
        const a = -Math.PI / 2 + i * Math.PI / (n / 2), b = a + Math.PI / (n / 2);
        const xa = Math.cos(a) * rx * k, xb = Math.cos(b) * rx * k;
        const ya = cy + Math.sin(a) * ry * k, yb = cy + Math.sin(b) * ry * k;
        cuad([cx - xa, ya, z + dz], [cx + xa, ya, z + dz], [cx + xb, yb, z + dz], [cx - xb, yb, z + dz], 'liso', col);
      }
    }
  };
  caja(0.85, 2.15, 3.5, 3.75, -0.07, 0.08, 'metal', NEGRO);
  oval(1.5, 3.65, 0.8, 0.5, -0.08, 0x141416, 0x8d8f92);
  aviso('frente', 0.92, 2.08, 3.5, 3.86, -0.11, 'PINCARX', {fondo: 0x141416, tinta: 0xffffff});
  caja(7.6, 9.2, 3.5, 3.62, 0, 0.1, 'metal', 0x55585c);
  oval(8.65, 3.55, 0.8, 0.48, -0.03, 0x2468b8, 0xbfd3ea);
  aviso('frente', 8.08, 9.22, 3.4, 3.75, -0.06, 'PINCARX', {fondo: 0x2468b8, tinta: 0xffffff});

  // small roof shed
  caja(0.6, 4.6, 2.95, 4.5, 7.0, 11.2, 'liso', 0x55585b);
  inclinado(0.4, 4.8, 4.5, 6.8, 4.75, 11.4, 'metal', 0x8e9497);
  ventana('frente', 1.1, 3.9, 3.4, 4.25, 7.0, {vidrio: 0x5a6a74, marco: 0x2c2e31, nx: 3});

  // ---------- NARROW MIDDLE VOLUME ----------
  caja(0, 5.1, 0, 3.4, 11.5, 24.5, 'concreto', 0x7d7f81);
  cuad([5.5,0,11.5],[5.1,0,24.4],[5.1,3.4,24.4],[5.5,3.4,11.5], 'liso', 0x6d7073);
  cuad([5.1,3.4,11.5],[5.5,3.4,11.5],[5.1,3.4,24.4],[5.1,3.4,24.4], 'concreto', 0x77787a);
  techo(0.1, 5.0, 11.6, 24.4, 3.42, 'metal', 0x858b8e);
  for (let i = 0; i < 4; i++) {
    const z = 12.4 + i * 3, xw = 5.52 - (z - 11.5) * 0.031;
    ventana('der', z, z + 2.1, 0.9, 2.6, xw, {vidrio: 0x3b4a55, marco: 0x2b2d31, nx: 3});
  }

  // ---------- REAR VOLUME ----------
  caja(0, 12.9, 0, 4.3, 24.5, 33.5, 'concreto', 0x737679);
  cuad([0,0,33.5],[12.9,0,34],[12.9,4.3,34],[0,4.3,33.5], 'concreto', 0x737679);
  cuad([12.9,0,33.5],[12.9,0,34],[12.9,4.3,34],[12.9,4.3,33.5], 'concreto', 0x737679);
  cuad([0,4.3,33.5],[12.9,4.3,33.5],[12.9,4.3,34],[0,4.3,33.5], 'concreto', 0x737679);
  techo(0.15, 12.75, 24.65, 33.4, 4.33, 'metal', 0x8a8f91);
  for (let i = 0; i < 8; i++) caja(0.8 + i * 1.6, 0.88 + i * 1.6, 4.3, 4.39, 24.7, 33.3, 'metal', 0x767b7e);
  baranda('frente', 5.2, 12.85, 4.3, 24.6, {alto: 1.1, color: REJA, cada: 0.25});
  caja(5.2, 12.9, 3.0, 3.4, 24.3, 24.5, 'liso', NEGRO);
  ventana('frente', 5.4, 8.1, 0.05, 2.9, 24.5, {vidrio: 0x232a31, marco: 0x303338, nx: 3, ny: 3});
  ventana('frente', 8.4, 10.1, 0.05, 2.9, 24.5, {vidrio: 0x232a31, marco: 0x303338, nx: 2, ny: 3});
  caja(10.3, 12.8, 0, 2.9, 24.38, 24.5, 'liso', 0x1c3f86);
  aviso('frente', 10.4, 12.7, 1.75, 2.5, 24.35, 'PINCARX', {fondo: 0x1c3f86, tinta: 0xffffff});
  aviso('frente', 10.4, 12.7, 0.9, 1.55, 24.35, 'AUTOLAVADO', {fondo: 0x1c3f86, tinta: 0xffffff});
  rejilla(0.8, 12.1, 2.3, 3.7, 4, 1, (a0, a1, y0, y1) => {
    const z = 33.5 + 0.5 * a1 / 12.9;
    caja(a0, a1, y0, y1, 33.4, Math.min(z, 33.9), 'liso', 0x5d6063);
  }, {margenX: 0.7, margenY: 0.1});

  // ---------- BILLBOARD: tubular mast ----------
  const PX = 8.2, PZ = 9.5;
  const cil = (r, y0, y1, c) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = PX + r * Math.cos(a), za = PZ + r * Math.sin(a), xb = PX + r * Math.cos(b), zb = PZ + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', c);
      cuad([PX, y1, PZ], [xa, y1, za], [xb, y1, zb], [PX, y1, PZ], 'liso', c);
    }
  };
  cil(0.43, 0, 1.6, 0xa52a35);
  cil(0.42, 1.6, 10.6, MARINO);
  cil(0.48, 10.5, 10.85, 0x1d2066);
  cil(0.37, 10.85, 14.5, MARINO);
  aviso('frente', 7.8, 8.6, 1.0, 2.1, 9.04, 'SERVICIOS', {fondo: 0x15161a, tinta: 0xf0d020});
  caja(7.8, 8.6, 1.0, 2.1, 9.05, 9.15, 'liso', 0x15161a);

  const barra = (p, q, w, c) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], h = Math.sqrt(dx * dx + dz * dz);
    const rib = (ox, oy, oz) => cuad(
      [p[0] - ox, p[1] - oy, p[2] - oz], [q[0] - ox, q[1] - oy, q[2] - oz],
      [q[0] + ox, q[1] + oy, q[2] + oz], [p[0] + ox, p[1] + oy, p[2] + oz], 'liso', c);
    const k = w / 2;
    if (Math.abs(dy) > h) { rib(k, 0, 0); rib(0, 0, k); }
    else { rib(0, k, 0); rib(-dz / h * k, 0, dx / h * k); }
  };

  const F = {
    '0':'111101101101111','1':'010110010010111','3':'111001111001111','4':'101101111001001',
    '5':'111100111001111','6':'111100111101111','7':'111001001010010','9':'111101111001111',
    '.':'000000000000010','$':'111110111011111','M':'101111111101101','B':'110101110101110',
    'I':'111010010010111','L':'100100100100111','G':'111100101101111','A':'010101111101101',
    'S':'111100111001111','E':'111100110100111','T':'111010010010010','U':'101101101101111',
    'P':'111101111100100','R':'110101110101101','V':'101101101101010','C':'111100100100111',
    'N':'110101101101101','O':'111101101101111','D':'110101101101110'
  };

  const Y0 = 15.1, H = 3.9;
  const valla = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (u, v, o) => [A[0] + ux * u + nx * o, Y0 + v, A[1] + uz * u + nz * o];
    const rect = (u0, u1, v0, v1, o, c) => cuad(P(u0, v0, o), P(u1, v0, o), P(u1, v1, o), P(u0, v1, o), 'liso', c);
    const txt = (s, u0, u1, v0, v1, c) => {
      const px = (u1 - u0) / (4 * s.length - 1), py = (v1 - v0) / 5;
      for (let i = 0; i < s.length; i++) {
        const g = F[s[i]];
        if (!g) continue;
        for (let r = 0; r < 5; r++) {
          let k = 0;
          while (k < 3) {
            if (g[r * 3 + k] !== '1') { k++; continue; }
            let e = k;
            while (e < 3 && g[r * 3 + e] === '1') e++;
            rect(u0 + (4 * i + k) * px, u0 + (4 * i + e) * px, v1 - (r + 1) * py, v1 - r * py, 0.05, c);
            k = e;
          }
        }
      }
    };
    // panel skin, back and edges
    rect(0, L, 0, H, 0, BLANCO);
    rect(0, L, 0, H, -0.12, 0x3b3e4a);
    cuad(P(0, H, 0), P(L, H, 0), P(L, H, -0.12), P(0, H, -0.12), 'liso', OSCURO);
    cuad(P(0, 0, 0), P(L, 0, 0), P(L, 0, -0.12), P(0, 0, -0.12), 'liso', OSCURO);
    cuad(P(0, 0, 0), P(0, H, 0), P(0, H, -0.12), P(0, 0, -0.12), 'liso', OSCURO);
    cuad(P(L, 0, 0), P(L, H, 0), P(L, H, -0.12), P(L, 0, -0.12), 'liso', OSCURO);
    // rear structure and catwalk
    const n = 7;
    for (let i = 0; i <= n; i++) {
      const u = 0.05 + (L - 0.1) * i / n;
      barra(P(u, -0.9, -0.15), P(u, H - 0.1, -0.15), 0.12, MARINO);
      barra(P(u, -0.5, -0.15), P(u, -0.5, 0.9), 0.08, MARINO);
      barra(P(u, -0.5, 0.9), P(u, 0.25, 0.9), 0.05, MARINO);
      if (i < n) {
        const w = 0.05 + (L - 0.1) * (i + 1) / n;
        barra(P(u, -0.9, -0.15), P(w, 0, -0.15), 0.07, MARINO);
        barra(P(u, 0, -0.18), P(w, H / 2, -0.18), 0.07, MARINO);
        barra(P(w, H / 2, -0.18), P(u, H - 0.1, -0.18), 0.07, MARINO);
      }
    }
    for (const [v, o, w] of [[-0.9, -0.15, 0.2], [-0.05, -0.15, 0.12], [H / 2, -0.17, 0.1], [-0.5, 0.45, 0.07], [-0.5, 0.9, 0.09], [-0.12, 0.9, 0.05], [0.25, 0.9, 0.05]])
      barra(P(0, v, o), P(L, v, o), w, MARINO);
    // floodlight arms
    for (let i = 0; i < 4; i++) {
      const u = L * (i + 0.5) / 4;
      barra(P(u, -0.5, 0.8), P(u, 0.1, 1.08), 0.05, OSCURO);
      cuad(P(u - 0.16, 0.02, 1.1), P(u + 0.16, 0.02, 1.1), P(u + 0.16, 0.2, 0.9), P(u - 0.16, 0.2, 0.9), 'metal', 0x2b2d31);
    }
    return {L, P, rect, txt};
  };

  // right-hand face: ETB
  const e = valla([6.0, 3.0], [11.8, 12.0]);
  e.rect(8.75, e.L, 0, H, 0.03, 0x2585cf);
  e.txt('ETB', 9.05, 10.4, 1.5, 2.35, 0xffffff);
  e.rect(0.75, 2.4, 3.38, 3.5, 0.04, 0x5b6470);
  e.txt('500', 0.75, 2.05, 2.45, 3.2, 0x2585cf);
  e.txt('MB', 2.4, 3.25, 2.45, 3.2, 0x2585cf);
  e.rect(0.3, 0.6, 2.13, 2.2, 0.04, 0x2585cf);
  e.rect(0.415, 0.485, 2.0, 2.33, 0.04, 0x2585cf);
  e.rect(0.75, 2.8, 2.1, 2.22, 0.04, 0x5b6470);
  e.txt('ILIMIGIGAS', 0.75, 4.2, 1.25, 1.85, 0x2585cf);
  e.txt('601', 1.7, 2.45, 0.6, 0.95, 0x30405c);
  e.txt('371', 2.7, 3.45, 0.6, 0.95, 0x30405c);
  e.txt('4000', 3.7, 4.75, 0.6, 0.95, 0x30405c);
  e.rect(5.0, 5.8, 2.95, 3.06, 0.04, 0x5b6470);
  e.txt('$99.900', 4.75, 8.35, 1.75, 2.75, 0xe0573f);
  e.rect(5.6, 8.3, 1.3, 1.45, 0.04, 0x30405c);
  e.txt('ETB.C0M', 6.3, 8.1, 0.5, 0.85, 0x2585cf);

  // left-hand face: Super Vecino
  const s = valla([1.2, 12.5], [6.0, 3.0]);
  s.rect(0.5, 1.9, 3.2, 3.5, 0.03, 0x33363b);
  s.rect(0.55, 1.45, 1.75, 2.65, 0.03, 0xe8553a);
  s.rect(0.75, 1.25, 2.3, 2.42, 0.05, BLANCO);
  s.rect(0.75, 1.25, 1.98, 2.1, 0.05, BLANCO);
  s.txt('SUPER', 1.75, 3.9, 2.3, 2.95, 0x3b3d42);
  s.txt('VECINO', 1.75, 4.1, 1.5, 2.15, 0x3b3d42);
  s.rect(1.3, 3.7, 0.85, 1.25, 0.03, 0xe8553a);
  s.rect(0.9, 3.7, 0.35, 0.75, 0.03, 0x2f9fae);
  s.rect(4.45, 5.75, 0.25, 3.6, 0.03, 0x33363b);
  s.rect(4.53, 5.67, 0.33, 3.52, 0.045, 0xf4f4f4);
  s.rect(4.85, 5.35, 1.8, 2.2, 0.055, 0xe8553a);
  s.rect(5.95, 7.25, 0.2, 3.75, 0.03, 0xe8633c);
  s.rect(6.25, 6.95, 1.9, 2.05, 0.045, BLANCO);
  s.rect(6.25, 6.95, 1.65, 1.8, 0.045, BLANCO);
  s.txt('DESCARGALA', 7.7, 9.9, 2.4, 2.7, 0x55585c);
  s.rect(7.7, 8.7, 1.75, 2.1, 0.03, NEGRO);
  s.rect(8.85, 9.85, 1.75, 2.1, 0.03, NEGRO);

  // main beams tying both faces to the mast
  const yb = 14.2, M = [PX, yb, PZ];
  barra(M, [6.0, yb, 3.1], 0.42, MARINO);
  barra(M, [11.7, yb, 12.0], 0.36, MARINO);
  barra(M, [1.35, yb, 12.4], 0.36, MARINO);
  barra([11.7, yb, 12.0], [1.35, yb, 12.4], 0.2, MARINO);
  barra([PX, 12.9, PZ], [6.6, yb, 4.9], 0.2, MARINO);
  barra([PX, 12.9, PZ], [4.7, yb, 11.0], 0.2, MARINO);
  // cross bracing between the two faces
  for (const t of [0.25, 0.5, 0.75, 1]) {
    const a = [6 + 5.65 * t, 0, 3.1 + 8.9 * t], b = [6 - 4.65 * t, 0, 3.1 + 9.3 * t];
    for (const y of [14.25, 16.9, 18.8]) barra([a[0], y, a[2]], [b[0], y, b[2]], 0.09, MARINO);
    barra([a[0], 14.25, a[2]], [b[0], 16.9, b[2]], 0.07, MARINO);
  }
  // access ladder on the back of the mast
  for (const x of [7.98, 8.42]) barra([x, 3, 10.02], [x, 14.2, 10.02], 0.05, MARINO);
  for (let y = 3.2; y < 14.2; y += 0.5) barra([7.98, y, 10.02], [8.42, y, 10.02], 0.04, MARINO);
  for (const y of [3.4, 7, 10.7, 13.9]) barra([PX, y, PZ + 0.3], [PX, y, 10.04], 0.08, MARINO);
}
