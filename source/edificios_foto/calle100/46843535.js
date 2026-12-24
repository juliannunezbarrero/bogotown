export const medidas = { ancho: 14.8, fondo: 29.3, alto: 34.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Torre Azul: ground floor + 8 glazed storeys + roof terrace
  const CON = 0xaaa79f, CON2 = 0x98958d, BAND = 0xbab5a9, LEDGE = 0x8d8a82;
  const WHITE = 0xdcd8cc, LINE = 0xd3dce0, JOINT = 0x2c4656, DARK = 0x14222c;
  const UP = [0x52799a, 0x5a83a2, 0x4a7090, 0x5f8aa8, 0x547d99];
  const LOW = [0x2b5068, 0x315a70, 0x26485f, 0x2e5569];
  const LOB = [0x1c3a52, 0x21425a, 0x193449];
  const G0 = 4.2, H = 3.4, TOP = G0 + 8 * H;
  const L = k => G0 + k * H;
  const L1 = L(1);
  const ROWS = [0, 1.1, 1.83, 2.3, 2.75, 3.4];
  const ROWS2 = [0, 0.85, 1.7, 2.55, 3.4];

  // horizontal metal profile lying on a glazed face
  function linea(cara, a0, a1, y, p) {
    if (cara === 'frente') caja(a0, a1, y - 0.03, y + 0.03, p - 0.06, p + 0.02, 'metal', LINE);
    else if (cara === 'der') caja(p - 0.02, p + 0.06, y - 0.03, y + 0.03, a0, a1, 'metal', LINE);
    else caja(p - 0.06, p + 0.02, y - 0.03, y + 0.03, a0, a1, 'metal', LINE);
  }
  // curtain wall for one storey
  function muro(cara, a0, a1, y, rows, n, p, pal, seed) {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < rows.length - 1; j++) {
        const c = pal[(i * 7 + j * 3 + seed * 5 + ((i * j + seed) % 3)) % pal.length];
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y + rows[j], y + rows[j + 1], p, 'vidrio', c);
      }
    }
    for (let j = 1; j < rows.length - 1; j++) linea(cara, a0, a1, y + rows[j], p);
    const q = cara === 'der' ? p + 0.015 : p - 0.015;
    for (let i = 1; i < n; i++) {
      const a = a0 + i * w;
      pano(cara, a - 0.018, a + 0.018, y, y + rows[rows.length - 1], q, 'liso', JOINT);
    }
  }

  // ---------- MASSING ----------
  caja(0.35, 13.95, L1, TOP, 0.65, 29.1, 'concreto', CON);
  caja(0.35, 9, G0, L1, 0.65, 29.1, 'concreto', CON);
  caja(9, 13.95, G0, L1, 13.5, 29.1, 'concreto', CON);
  caja(0.35, 9, 0, G0, 1.4, 29.1, 'liso', WHITE);
  caja(9, 13.4, 0, G0, 13.5, 29.1, 'liso', WHITE);
  caja(9, 12.3, 0, L1, 2.6, 13.5, 'liso', DARK);

  // stone plinth and the corner steps
  caja(0.35, 9, 0, 0.5, 0.65, 1.4, 'concreto', 0xa9aaa8);
  for (let s = 0; s < 3; s++) {
    caja(9, 14.3 - s * 0.32, s * 0.16, (s + 1) * 0.16, 0.2 + s * 0.32, 13.5, 'concreto', s === 2 ? 0xa5a5a1 : 0x85857f);
  }

  // projecting slabs under the second-floor volumes
  caja(0.1, 9.2, 3.92, 4.24, 0.1, 1.5, 'concreto', BAND);
  caja(13.3, 14.35, 3.92, 4.24, 13.3, 25, 'concreto', BAND);
  caja(13.3, 14.08, 3.92, 4.24, 25, 29.1, 'concreto', BAND);
  // soffit of the double-height corner recess
  caja(9, 14.35, L1 - 0.12, L1 + 0.12, 0.25, 13.5, 'concreto', 0xb3b0a7);

  // ---------- GROUND FLOOR: cladding joints ----------
  for (const y of [1.35, 2.2, 3.05]) {
    pano('frente', 0.35, 9, y, y + 0.025, 1.385, 'liso', 0xa9a598);
    pano('der', 13.5, 21.3, y, y + 0.025, 13.415, 'liso', 0xa9a598);
  }
  for (const x of [1.6, 5.3]) pano('frente', x, x + 0.025, 0.5, 3.92, 1.383, 'liso', 0xa9a598);
  for (const z of [16.1, 18.7]) pano('der', z, z + 0.025, 0, 3.92, 13.417, 'liso', 0xa9a598);

  // sign
  aviso('frente', 6.3, 8.7, 2.72, 2.98, 1.36, 'AV. CALLE 100', { fondo: WHITE, tinta: 0x8a8880 });
  aviso('frente', 6.6, 8.7, 2.4, 2.68, 1.36, 'TORRE AZUL', { fondo: WHITE, tinta: 0x7c7a74 });
  aviso('frente', 6.6, 8.7, 2.17, 2.35, 1.36, 'CENTRO EMPRESARIAL', { fondo: WHITE, tinta: 0x7c7a74 });

  // dark vehicle door on the right side
  caja(13.38, 13.46, 0, 3.2, 21.5, 25.7, 'metal', 0x25272b);
  for (const y of [0.95, 1.85, 2.7]) pano('der', 21.5, 25.7, y, y + 0.03, 13.47, 'liso', 0x101215);
  pano('der', 23.58, 23.62, 0, 3.2, 13.472, 'liso', 0x101215);
  pano('der', 23.0, 23.4, 1.5, 1.8, 13.475, 'liso', 0xe0a020);

  // ---------- DOUBLE-HEIGHT LOBBY ----------
  const lobRows = [0, 0.9, 1.8, 2.7, 3.6, 4.5, 5.4, 6.3, L1 - 0.48 - 0.12];
  muro('frente', 9, 12.35, 0.48, lobRows, 2, 2.55, LOB, 1);
  muro('der', 2.55, 13.5, 0.48, lobRows, 6, 12.35, LOB, 2);
  ventana('der', 6.3, 8.1, 0.48, 2.95, 12.38, { vidrio: 0x24465c, marco: 0x9fb0b8, grosor: 0.06, saliente: 0.08, nx: 2, ny: 1 });
  for (const z of [7.08, 7.28]) caja(12.4, 12.5, 1.1, 2.1, z, z + 0.04, 'metal', 0xd8dcde);

  // ---------- SECOND FLOOR ----------
  muro('frente', 0.3, 9.05, G0, ROWS2, 5, 0.6, LOW, 0);
  muro('izq', 0.6, 2.4, G0, ROWS2, 1, 0.3, LOW, 1);
  muro('der', 0.6, 2.55, G0, ROWS2, 1, 9.05, LOB, 1);
  muro('der', 13.5, 29.1, G0, ROWS2, 8, 14.0, LOW, 3);
  muro('frente', 12.35, 14.0, G0, ROWS2, 1, 13.45, LOB, 0);
  ventana('frente', 7.35, 8.95, G0 + 1.75, G0 + 2.5, 0.55, { vidrio: 0x6b93a6, marco: 0x33505e, grosor: 0.04, saliente: 0.12 });

  // ---------- CURTAIN WALL, FLOORS 3 TO 9 ----------
  for (let k = 1; k < 8; k++) {
    const y = L(k);
    muro('frente', 0.3, 14.0, y, ROWS, 8, 0.6, UP, k);
    muro('der', 0.6, 29.1, y, ROWS, 14, 14.0, UP, k + 2);
    muro('izq', 0.6, 2.4, y, ROWS, 1, 0.3, LOW, k);

    // heavy concrete band, front left, wrapping the corner
    caja(0.03, 5.4, y, y + 1.1, 0.1, 0.68, 'concreto', BAND);
    caja(0.03, 0.38, y, y + 1.1, 0.68, 2.4, 'concreto', CON);
    // thin ledge: continuous on odd levels, interrupted on even ones
    caja(k % 2 ? 5.4 : 7.1, 14.35, y, y + 0.22, 0.25, 0.68, 'concreto', LEDGE);

    // right side: thin ledge from the corner, then a heavy band
    const zb = 13.8;
    caja(13.93, 14.35, y, y + 0.22, 0.68, k % 2 ? 11.8 : zb, 'concreto', LEDGE);
    caja(13.93, 14.4, y, y + 1.1, zb, 25, 'concreto', BAND);
    caja(13.93, 14.1, y, y + 0.22, 26.6, 29.1, 'concreto', LEDGE);
  }

  // opened awning windows (dark strips)
  const abF = [[2, 3, 2], [3, 6, 1], [4, 3, 1], [4, 5, 1], [5, 5, 1], [6, 2, 2], [6, 4, 1], [7, 3, 1], [7, 5, 1]];
  for (const [k, i, n] of abF) {
    const w = 13.7 / 8, a = 0.3 + i * w;
    ventana('frente', a + 0.05, a + n * w - 0.05, L(k) + 1.86, L(k) + 2.28, 0.56,
      { vidrio: 0x1b2f3c, marco: 0x22303a, grosor: 0.05, saliente: 0.16, nx: n * 2, ny: 1 });
  }
  const abR = [[1, 6, 1], [1, 9, 1], [2, 5, 1], [2, 8, 2], [2, 11, 1], [3, 3, 1], [3, 7, 1], [3, 10, 1],
    [4, 5, 1], [4, 8, 2], [4, 12, 1], [5, 2, 2], [5, 7, 1], [5, 10, 1], [6, 4, 1], [6, 9, 2], [7, 6, 1], [7, 11, 1]];
  for (const [k, i, n] of abR) {
    const w = 28.5 / 14, a = 0.6 + i * w;
    ventana('der', a + 0.05, a + n * w - 0.05, L(k) + 1.86, L(k) + 2.28, 14.03,
      { vidrio: 0x1b2f3c, marco: 0x22303a, grosor: 0.05, saliente: 0.05, nx: n * 2, ny: 1 });
  }

  // ---------- LEFT SIDE: concrete frame ----------
  for (const [z0, z1] of [[2.4, 3.5], [9, 10], [19, 20], [28.2, 29.1]]) {
    caja(0.02, 0.4, 0, TOP, z0, z1, 'concreto', CON);
    for (let k = 0; k < 8; k++) pano('izq', z0, z1, L(k), L(k) + 0.03, 0.01, 'liso', 0x7f7c75);
  }
  for (let k = 0; k < 8; k++) {
    const y = L(k);
    caja(0.12, 0.4, y - 0.1, y + 0.95, 3.5, 9, 'concreto', CON2);
    ventana('izq', 3.5, 9, y + 0.95, y + 3.3, 0.33, { vidrio: 0x55748a, marco: 0xc4cbce, grosor: 0.06, saliente: 0.06, nx: 3, ny: 3 });
    // blank panelled stretch with small windows
    for (let j = 0; j < 3; j++) pano('izq', 10, 19, y + j * 1.133, y + j * 1.133 + 0.03, 0.335, 'liso', 0x7c7972);
    ventana('izq', 14, 14.75, y + 1.2, y + 2.6, 0.33, { vidrio: 0x2f4656, marco: 0x6d6b66, grosor: 0.06, saliente: 0.05 });
    // rear bay
    caja(0.12, 0.4, y - 0.1, y + 0.95, 20, 28.2, 'concreto', CON2);
    ventana('izq', 21, 27.2, y + 0.95, y + 3.1, 0.33, { vidrio: 0x4d6b80, marco: 0xb4bbbe, grosor: 0.06, saliente: 0.06, nx: 4, ny: 2 });
  }

  // ---------- BACK (inferred) ----------
  for (let k = 0; k < 8; k++) {
    const y = L(k);
    caja(0.35, 13.95, y - 0.1, y + 0.12, 29.05, 29.22, 'concreto', CON2);
    rejilla(0.9, 13.4, y + 1, y + 2.9, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 29.11, { vidrio: 0x4d6b80, marco: 0xb4bbbe, grosor: 0.06, saliente: 0.05, nx: 2, ny: 2 });
    }, { margenX: 0.3, margenY: 0 });
  }
  caja(6.2, 7.4, 0, 2.3, 29.05, 29.16, 'metal', 0x3a3d41);

  // ---------- ROOF ----------
  const RY = TOP + 0.45;
  caja(0.03, 14.35, TOP, RY, 0.1, 25, 'concreto', 0x77736b);
  caja(0.03, 14.08, TOP, RY, 25, 29.25, 'concreto', 0x77736b);
  techo(0.5, 13.8, 0.7, 28.8, RY + 0.02, 'concreto', 0x9b8f80);
  baranda('frente', 0.5, 13.8, RY, 0.7, { alto: 1, vidrio: 0x8fb0bf, color: 0xb8c0c4 });
  baranda('der', 0.7, 28.8, RY, 13.8, { alto: 1, vidrio: 0x8fb0bf, color: 0xb8c0c4 });
  baranda('izq', 0.7, 28.8, RY, 0.5, { alto: 1, color: 0x8a8d8e, cada: 0.8 });
  baranda('fondo', 0.5, 13.8, RY, 28.8, { alto: 1, color: 0x8a8d8e, cada: 0.8 });

  // lift and stair housing
  caja(1.8, 6, RY, RY + 2.4, 11, 18.5, 'concreto', CON);
  caja(1.65, 6.15, RY + 2.3, RY + 2.5, 10.85, 18.65, 'concreto', CON2);
  caja(5.95, 6.06, RY, RY + 2.1, 14, 15, 'metal', 0x4a4d50);
  caja(2, 4.8, RY, RY + 1.3, 21, 24, 'metal', 0x9a9d9e);

  // tensile sun canopies of the roof terrace
  const CZ = 8, CW = 4.4, HI = RY + 2.55, LO = RY + 1.85;
  for (let i = 0; i <= 4; i++) {
    const z = CZ + i * CW;
    for (const x of [7.6, 13.1]) caja(x - 0.05, x + 0.05, RY, HI + 0.04, z - 0.05, z + 0.05, 'metal', 0x6d6a62);
    if (i < 4) {
      const m = z + CW / 2, c = i % 2 ? 0x8f8a72 : 0x99937a;
      cuad([7.6, HI, z], [13.1, HI, z], [13.1, LO, m], [7.6, LO, m], 'liso', c);
      cuad([7.6, LO, m], [13.1, LO, m], [13.1, HI, z + CW], [7.6, HI, z + CW], 'liso', c);
    }
  }
  // planters behind the balustrade
  for (let i = 0; i < 7; i++) {
    const z = 3 + i * 3.4;
    caja(12.95, 13.55, RY, RY + 0.45, z, z + 2.2, 'concreto', 0x8c8a84);
    caja(12.98, 13.52, RY + 0.45, RY + 0.95 + (i % 3) * 0.18, z + 0.1, z + 2.1, 'liso', i % 2 ? 0x4b6238 : 0x587040);
  }
}
