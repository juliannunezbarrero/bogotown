export const medidas = { ancho: 8.0, fondo: 30.4, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x4f9a35, VERDE_OSC = 0x2f6b2c, LIMA = 0x9dbb35, NEGRO = 0x1d221f;
  const AZUL = 0x27395f, AMAR = 0xc79a2c, KERB = 0xd6a21e, BLANCO = 0xe8ebe8, GRIS = 0xa9adad;
  const X0 = 0.15, X1 = 7.85, Z0 = 0.2, Z1 = 30.4, Y0 = 4.7, Y1 = 5.8, ZG = 14.6, T = 0.2;

  // ---------- canopy: perimeter fascia ----------
  caja(X0, X1, Y0, Y1, Z0, Z0 + T, 'liso', VERDE);
  caja(X0, X0 + T, Y0, Y1, Z0 + T, ZG, 'liso', VERDE);
  caja(X1 - T, X1, Y0, Y1, Z0 + T, ZG, 'liso', VERDE);
  caja(X0, X0 + T, Y0, Y1, ZG, Z1, 'liso', AZUL);
  caja(X1 - T, X1, Y0, Y1, ZG, Z1, 'liso', AZUL);
  caja(X0 + T, X1 - T, Y0, Y1, Z1 - T, Z1, 'liso', AZUL);

  // roof deck, slightly sunk behind the fascia, with ribs
  techo(X0 + T, X1 - T, Z0 + T, Z1 - T, 5.5, 'metal', 0xb4b8b6);
  for (let i = 1; i < 30; i++) {
    caja(X0 + T, X1 - T, 5.5, 5.55, i + 0.17, i + 0.25, 'metal', 0x9da2a0);
  }

  // soffit with slats and lights
  cuad([X0, Y0, Z0], [X1, Y0, Z0], [X1, Y0, Z1], [X0, Y0, Z1], 'liso', 0xc3c6c2);
  for (let i = 0; i < 59; i++) {
    const z = 0.75 + i * 0.5;
    cuad([X0 + 0.1, Y0 - 0.012, z], [X1 - 0.1, Y0 - 0.012, z], [X1 - 0.1, Y0 - 0.012, z + 0.07], [X0 + 0.1, Y0 - 0.012, z + 0.07], 'liso', 0x8d918e);
  }
  for (let i = 0; i < 6; i++) {
    for (const x of [1.7, 5.7]) {
      const z = 2 + i * 4.9;
      cuad([x, Y0 - 0.025, z], [x + 0.6, Y0 - 0.025, z], [x + 0.6, Y0 - 0.025, z + 0.6], [x, Y0 - 0.025, z + 0.6], 'liso', 0xf6f6ee);
    }
  }

  // darker green lower edge of the fascia
  pano('frente', X0, X1, Y0, Y0 + 0.1, Z0 - 0.01, 'liso', VERDE_OSC);
  pano('izq', Z0, ZG, Y0, Y0 + 0.1, X0 - 0.01, 'liso', VERDE_OSC);
  pano('der', Z0, ZG, Y0, Y0 + 0.1, X1 + 0.01, 'liso', VERDE_OSC);

  // projecting light bars
  caja(4.85, 7.6, 5.3, 5.48, 0.02, Z0, 'liso', LIMA);
  caja(0, X0, 5.32, 5.5, 0.7, 14.3, 'liso', LIMA);
  caja(X1, 8, 5.32, 5.5, 0.7, 14.3, 'liso', LIMA);

  // ---------- BIOMAX sign ----------
  const zs = Z0 - 0.07;
  caja(1.12, 4.0, 4.93, 5.6, zs, Z0, 'liso', 0x46534b);
  aviso('frente', 1.18, 4.0, 4.98, 5.55, zs - 0.012, 'BIOMAX', {fondo: 0xe6eae6, tinta: 0x2b4437});
  // swallow-tail end of the plate
  cuad([4.0, 5.6, zs], [4.62, 5.6, zs], [4.27, 5.265, zs], [4.0, 5.265, zs], 'liso', 0x46534b);
  cuad([4.0, 5.265, zs], [4.27, 5.265, zs], [4.62, 4.93, zs], [4.0, 4.93, zs], 'liso', 0x46534b);
  cuad([4.0, 5.55, zs - 0.012], [4.5, 5.55, zs - 0.012], [4.2, 5.265, zs - 0.012], [4.0, 5.265, zs - 0.012], 'liso', 0xe6eae6);
  cuad([4.0, 5.265, zs - 0.012], [4.2, 5.265, zs - 0.012], [4.5, 4.98, zs - 0.012], [4.0, 4.98, zs - 0.012], 'liso', 0xe6eae6);
  // four-leaf logo
  const hoja = (x, y, s, p, c) => {
    const k = s * 0.28;
    cuad([x + k, y, p], [x + s - k, y, p], [x + s - k, y + s, p], [x + k, y + s, p], 'liso', c);
    cuad([x, y + k, p], [x + k, y, p], [x + k, y + s, p], [x, y + s - k, p], 'liso', c);
    cuad([x + s - k, y, p], [x + s, y + k, p], [x + s, y + s - k, p], [x + s - k, y + s, p], 'liso', c);
  };
  const logo = (x, y, s, p, c1, c2) => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const hx = x + i * s * 0.52, hy = y + j * s * 0.52;
      hoja(hx, hy, s * 0.48, p, c1);
      hoja(hx + s * 0.09, hy + s * 0.09, s * 0.3, p - 0.008, c2);
    }
  };
  logo(0.33, 4.94, 0.68, Z0 - 0.02, 0xe6eae6, VERDE);

  // ---------- vanti section of the fascia ----------
  // right side: narrow yellow start, blue, yellow end
  pano('der', ZG, 15.2, Y0, Y1, X1 + 0.01, 'liso', AMAR);
  aviso('der', 15.7, 18.3, 4.9, 5.65, X1 + 0.02, 'vanti', {fondo: AZUL, tinta: 0xffffff});
  const xd = X1 + 0.025;
  cuad([xd, 5.3, 18.4], [xd, 5.38, 18.52], [xd, 5.12, 18.75], [xd, 4.95, 18.7], 'liso', 0xf0b92c);
  cuad([xd, 4.95, 18.7], [xd, 5.12, 18.62], [xd, 5.65, 19.12], [xd, 5.65, 19.3], 'liso', 0xf0b92c);
  cuad([xd, Y0, 26.6], [xd, Y0, Z1], [xd, Y1, Z1], [xd, Y1, 27.4], 'liso', AMAR);
  aviso('der', 27.6, 30.1, 5.0, 5.5, X1 + 0.035, 'gas natural', {fondo: AMAR, tinta: AZUL});
  // left side: wide yellow wedge, then blue
  const xi = X0 - 0.01;
  cuad([xi, Y0, ZG], [xi, Y0, 20.6], [xi, Y1, 19.2], [xi, Y1, ZG], 'liso', AMAR);
  aviso('izq', 22.5, 25.1, 4.9, 5.65, X0 - 0.02, 'vanti', {fondo: AZUL, tinta: 0xffffff});
  aviso('fondo', 2.7, 5.3, 4.9, 5.65, Z1 - 0.0, 'vanti', {fondo: AZUL, tinta: 0xffffff});

  // ---------- shared pieces ----------
  const aro = (x, zc) => { // yellow protective hoop
    caja(x - 0.06, x + 0.06, 0, 1.05, zc - 0.6, zc - 0.48, 'metal', KERB);
    caja(x - 0.06, x + 0.06, 0, 1.05, zc + 0.48, zc + 0.6, 'metal', KERB);
    caja(x - 0.06, x + 0.06, 0.95, 1.07, zc - 0.6, zc + 0.6, 'metal', KERB);
  };
  const isla = (zc) => {
    caja(1.1, 6.3, 0, 0.18, zc - 0.7, zc + 0.7, 'concreto', KERB);
    techo(1.22, 6.18, zc - 0.58, zc + 0.58, 0.19, 'concreto', 0x9a9b96);
    aro(1.2, zc); aro(6.2, zc);
  };
  const estante = (x, zc) => { // blue oil display cabinet
    caja(x, x + 1.0, 0.18, 1.95, zc - 0.35, zc + 0.35, 'metal', 0x223a63);
    ventana('frente', x + 0.06, x + 0.94, 0.4, 1.78, zc - 0.35, {vidrio: 0x31496b, marco: 0x1c2f52, nx: 3, ny: 4, grosor: 0.05, saliente: 0.04});
    ventana('fondo', x + 0.06, x + 0.94, 0.4, 1.78, zc + 0.35, {vidrio: 0x31496b, marco: 0x1c2f52, nx: 3, ny: 4, grosor: 0.05, saliente: 0.04});
  };
  const surtidor = (x, zc, base, acento) => {
    const w = 1.2, zf = zc - 0.4, zb = zc + 0.4;
    caja(x + 0.1, x + w - 0.1, 0.18, 2.3, zf + 0.04, zb - 0.04, 'liso', NEGRO);
    caja(x, x + 0.12, 0.18, 2.45, zf, zb, 'metal', GRIS);
    caja(x + w - 0.12, x + w, 0.18, 2.45, zf, zb, 'metal', GRIS);
    caja(x - 0.04, x + w + 0.04, 2.3, 2.5, zf - 0.05, zb + 0.05, 'liso', BLANCO);
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1, p = c === 'frente' ? zf + 0.04 : zb - 0.04;
      pano(c, x + 0.12, x + w - 0.12, 0.2, 0.95, p + s * 0.02, 'liso', base);
      ventana(c, x + 0.2, x + w - 0.2, 1.6, 2.2, p, {vidrio: 0x3c4a50, marco: 0x5a605f, nx: 2, grosor: 0.05, saliente: 0.03});
      pano(c, x + 0.3, x + 0.55, 1.3, 1.5, p + s * 0.02, 'liso', 0xd9dcd8);
      pano(c, x + 0.68, x + 0.9, 1.3, 1.5, p + s * 0.02, 'liso', acento);
      // nozzles and hoses
      for (let k = 0; k < 3; k++) {
        const nx = x + 0.24 + k * 0.29;
        const za = p, zb2 = p + s * 0.1;
        caja(nx, nx + 0.1, 0.98, 1.24, Math.min(za, zb2), Math.max(za, zb2), 'metal', k === 1 ? acento : 0x33383a);
      }
    }
    for (const hx of [x - 0.05, x + w]) {
      caja(hx, hx + 0.05, 0.5, 2.3, zf + 0.1, zf + 0.15, 'liso', 0x101212);
      caja(hx, hx + 0.05, 0.5, 2.3, zf + 0.35, zf + 0.4, 'liso', 0x101212);
      caja(hx, hx + 0.05, 0.45, 0.5, zf + 0.1, zf + 0.4, 'liso', 0x101212);
    }
  };

  // ---------- two big Biomax columns with roof totems ----------
  const cols = [3.6, 10.8];
  for (let n = 0; n < 2; n++) {
    const zc = cols[n], a = 3.2, b = 4.1, zf = zc - 0.45, zb = zc + 0.45;
    isla(zc);
    caja(a, b, 0, 7.7, zf, zb, 'liso', VERDE_OSC);
    // dark printed faces, front and back
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1, p = (c === 'frente' ? zf : zb) + s * 0.012, q = p + s * 0.012;
      pano(c, a, b, 0.18, Y0, p, 'liso', NEGRO);
      pano(c, a, b, 5.5, 7.7, p, 'liso', 0x20382a);
      // vine artwork
      for (let k = 0; k < 11; k++) {
        const y = 0.35 + k * 0.38;
        const u = a + 0.45 + 0.24 * Math.sin(k * 1.3 + n);
        const v = a + 0.45 + 0.24 * Math.sin((k + 1) * 1.3 + n);
        cuad([u - 0.05, y, q], [u + 0.05, y, q], [v + 0.05, y + 0.38, q], [v - 0.05, y + 0.38, q], 'liso', 0x9a8f55);
        const d = k % 2 ? 0.26 : -0.26;
        const t = Math.max(a + 0.06, Math.min(b - 0.06, u + d));
        cuad([u, y, q], [(u + t) / 2, y + 0.04, q], [t, y + 0.26, q], [(u + t) / 2, y + 0.2, q], 'liso', 0x6f8a3c);
      }
      // leaves on the totem
      for (let k = 0; k < 8; k++) {
        const x = a + 0.24 + (k % 2) * 0.4 + 0.06 * Math.sin(k * 2.1);
        const y = 5.98 + k * 0.2;
        cuad([x - 0.13, y - 0.05, q], [x + 0.02, y - 0.08, q], [x + 0.13, y + 0.06, q], [x - 0.03, y + 0.08, q], 'liso', 0x79ab55);
      }
    }
    // brighter green side faces
    pano('der', zf, zb, 0.18, Y0, b + 0.012, 'liso', 0x3f7d30);
    pano('izq', zf, zb, 0.18, Y0, a - 0.012, 'liso', 0x3f7d30);
    pano('der', zf, zb, 5.5, 7.7, b + 0.012, 'liso', VERDE);
    pano('izq', zf, zb, 5.5, 7.7, a - 0.012, 'liso', VERDE);

    // small pump-number sign bracketed to the column
    caja(b, b + 1.15, 2.85, 3.25, zc - 0.12, zc + 0.12, 'liso', 0x222825);
    pano('frente', b + 0.12, b + 1.05, 2.9, 2.97, zc - 0.135, 'liso', 0x6fae3f);
    aviso('frente', b + 0.15, b + 1.0, 3.0, 3.2, zc - 0.135, n ? 'ISLA 2' : 'ISLA 1', {fondo: 0x222825, tinta: 0xe8ebe8});

    estante(1.6, zc);
    surtidor(4.55, zc, BLANCO, 0x55a336);
    logo(4.95, 0.36, 0.42, zc - 0.4, 0x4f9a35, BLANCO);
  }

  // green information board beside the first island
  caja(6.42, 7.3, 0, 2.35, 3.75, 3.87, 'liso', 0x2c7a3c);
  aviso('frente', 6.48, 7.24, 1.75, 2.15, 3.735, 'BIOMAX', {fondo: 0x2c7a3c, tinta: 0xffffff});
  pano('frente', 6.48, 7.24, 0.2, 1.5, 3.735, 'liso', BLANCO);
  pano('frente', 6.66, 7.06, 0.4, 0.8, 3.725, 'liso', 0x4a504c);
  pano('frente', 6.56, 6.82, 1.05, 1.35, 3.725, 'liso', 0x8a4a78);
  pano('frente', 6.9, 7.16, 1.05, 1.35, 3.725, 'liso', 0x6fae3f);

  // ---------- two slim columns of the natural gas section ----------
  for (const zc of [18.0, 25.4]) {
    isla(zc);
    caja(3.47, 3.83, 0, Y0 + 0.02, zc - 0.18, zc + 0.18, 'metal', 0xa8842f);
    pano('frente', 3.47, 3.83, 0.18, 2.6, zc - 0.192, 'liso', AZUL);
    pano('fondo', 3.47, 3.83, 0.18, 2.6, zc + 0.192, 'liso', AZUL);
    estante(1.6, zc);
    surtidor(4.55, zc, AZUL, 0xe0ac2b);
  }
}
