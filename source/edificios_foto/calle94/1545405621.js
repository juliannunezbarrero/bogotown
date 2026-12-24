export const medidas = { ancho: 19, fondo: 29.1, alto: 24.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4664e, LAD2 = 0xb67d65, CON = 0x9b9a92, CON2 = 0x85857e;
  const MAR = 0x1d272e, VID = 0x8fa6b5, VOS = 0x35424a, NEG = 0x17191b;
  const N = 6, PISO = 3.1, S0 = 4.1, HV = 2.45;
  const TECHO = 22.4, PAR = 22.9, ZT = 24, ZF = 28.85;
  const sill = k => S0 + k * PISO;

  // ---------- Massing ----------
  caja(0, 19, 0, 3.3, 2.4, ZF, 'ladrillo', LAD);
  caja(9.35, 15.3, 3.3, TECHO, 0.3, ZT, 'ladrillo', LAD);
  caja(4.3, 9.35, 3.3, TECHO, 0.6, ZT, 'ladrillo', LAD);
  caja(0.1, 4.3, 3.3, TECHO, 1.8, ZT, 'ladrillo', LAD2);
  // One-storey wing on the right and at the back
  caja(15.3, 19, 3.1, 4.2, 1.55, ZF, 'ladrillo', LAD);
  caja(0, 15.3, 3.3, 4.2, ZT, ZF, 'ladrillo', LAD);
  techo(15.35, 18.85, 1.75, ZF - 0.15, 4.22, 'concreto', CON);
  techo(0.15, 15.3, ZT + 0.05, ZF - 0.15, 4.22, 'concreto', CON);

  // ---------- Front window treatment ----------
  function vent(a0, a1, y0, y1, p, lado) {
    const t = y0 + 0.82;
    ventana('frente', a0, a1, t, y1, p, {vidrio: VID, marco: MAR, grosor: 0.07});
    ventana('frente', a0, a1, y0, t, p, {vidrio: VID, marco: MAR, grosor: 0.07});
    caja(a0, a1, t - 0.06, t + 0.06, p - 0.1, p, 'metal', MAR);
    caja(a0, a1, t - 0.36, t - 0.29, p - 0.09, p, 'metal', MAR);
    const m = lado ? a0 + (a1 - a0) * 0.45 : a0 + (a1 - a0) * 0.55;
    caja(m - 0.03, m + 0.03, y0, t, p - 0.08, p, 'metal', MAR);
  }

  // ---------- Projecting brick volume ----------
  const yUnion = sill(4);
  caja(9.35, 9.8, 3.3, PAR, 0, 0.3, 'ladrillo', LAD);
  caja(14.65, 15.3, 3.3, PAR, 0, 0.3, 'ladrillo', LAD);
  caja(12.0, 12.3, S0, yUnion, 0, 0.3, 'ladrillo', LAD);
  caja(9.8, 14.65, 3.3, S0, 0, 0.3, 'ladrillo', LAD);
  for (let k = 0; k < N; k++) {
    const y0 = sill(k), y1 = y0 + HV;
    const arriba = k === N - 1 ? PAR : sill(k + 1);
    if (k < 4) {
      caja(9.8, 12.0, y1, arriba, 0, 0.3, 'ladrillo', LAD);
      caja(12.3, 14.65, y1, arriba, 0, 0.3, 'ladrillo', LAD);
      vent(9.8, 12.0, y0, y1, 0.3, 0);
      vent(12.3, 14.65, y0, y1, 0.3, 1);
    } else {
      // Upper two storeys: paired windows with a slim concrete mullion
      const esCon = k === 4;
      caja(9.8, 14.65, y1, arriba, esCon ? 0.06 : 0, 0.3, esCon ? 'concreto' : 'ladrillo', esCon ? CON : LAD);
      caja(12.09, 12.21, y0, y1, 0.08, 0.3, 'concreto', CON);
      vent(9.8, 12.09, y0, y1, 0.3, 0);
      vent(12.21, 14.65, y0, y1, 0.3, 1);
    }
  }

  // ---------- Middle bay, slightly set back ----------
  caja(4.3, 9.35, 3.3, S0, 0.2, 0.6, 'concreto', CON);
  for (let k = 0; k < N; k++) {
    const y0 = sill(k), y1 = y0 + HV;
    const arriba = k === N - 1 ? PAR : sill(k + 1);
    const con = k === 0 || k === 4;
    const mat = k === 0 ? 'concreto' : 'ladrillo', col = k === 0 ? CON : LAD;
    caja(4.3, 4.7, y0, y1, 0.35, 0.6, mat, col);
    const c0 = k === 0 ? 6.88 : 6.75, c1 = k === 0 ? 7.02 : 7.15;
    caja(c0, c1, y0, y1, 0.35, 0.6, mat, col);
    caja(9.2, 9.35, y0, y1, 0.35, 0.6, mat, col);
    caja(4.3, 9.35, y1, arriba, 0.35, 0.6, con ? 'concreto' : 'ladrillo', con ? CON : LAD);
    vent(4.7, c0, y0, y1, 0.6, 0);
    vent(c1, 9.2, y0, y1, 0.6, 1);
  }

  // ---------- Recessed left bay ----------
  for (let k = 0; k < N - 1; k++) {
    const y0 = sill(k);
    vent(1.1, 3.7, y0, y0 + 2.3, 1.8, 0);
    caja(1.0, 3.8, y0 - 0.1, y0, 1.68, 1.8, 'concreto', CON);
  }
  // Glazed corner box on the top floor
  const g0 = 19.1, g1 = 22.3, gz0 = 1.5, gz1 = 4.4;
  caja(0.05, 4.3, g0, g1, gz0, gz1, 'vidrio', VID);
  caja(0, 4.3, g0 - 0.22, g0, 1.42, gz1 + 0.1, 'concreto', CON2);
  caja(0, 4.3, g1, PAR, 1.42, gz1 + 0.1, 'concreto', CON2);
  for (let i = 0; i <= 3; i++) {
    const x = 0.02 + i * 1.4;
    caja(x, x + 0.07, g0, g1, 1.44, gz0, 'metal', MAR);
  }
  for (let i = 0; i <= 2; i++) {
    const z = gz0 + i * 1.41;
    caja(0.01, 0.05, g0, g1, z, z + 0.07, 'metal', MAR);
  }
  for (const y of [g0 + 0.85, g0 + 1.9]) {
    caja(0.02, 4.3, y, y + 0.07, 1.44, gz0, 'metal', MAR);
    caja(0.01, 0.05, y, y + 0.07, gz0, gz1, 'metal', MAR);
  }

  // ---------- Ground floor: soffit and columns ----------
  caja(4.3, 15.3, 3.1, 3.3, 0, 2.4, 'concreto', CON);
  caja(14.3, 14.95, 0, 3.1, 0.3, 1.1, 'concreto', CON);
  caja(4.3, 4.75, 0, 3.1, 0.4, 2.4, 'concreto', CON);

  // Garage
  caja(0, 1.4, 0, 3.3, 1.8, 2.4, 'ladrillo', LAD);
  caja(1.4, 4.3, 2.85, 3.3, 1.8, 2.4, 'metal', NEG);
  caja(1.4, 4.3, 0, 2.85, 2.2, 2.4, 'metal', 0x202327);
  for (let i = 0; i < 18; i++) {
    const y = 0.06 + i * 0.155;
    caja(1.4, 4.3, y, y + 0.07, 2.15, 2.2, 'metal', 0x2d3136);
  }
  aviso('frente', 1.6, 4.1, 2.93, 3.2, 1.78, 'SALIDA   ENTRADA', {fondo: NEG, tinta: 0xe8e8e8});
  aviso('frente', 2.75, 3.25, 1.75, 2.0, 2.13, 'GARAJE', {fondo: 0xe6e6e2, tinta: 0xa03028});

  // Brick panel with the ORUGA 94 sign
  const zl = 2.37;
  function trazo(x0, y0, x1, y1, w) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, zl], [x1 + nx, y1 + ny, zl], [x1 - nx, y1 - ny, zl], [x0 - nx, y0 - ny, zl], 'liso', NEG);
  }
  function ala(cx, cy, rx, ry, ang) {
    const n = 14, c = Math.cos(ang), s = Math.sin(ang);
    const pt = i => {
      const t = i / n * Math.PI * 2, u = rx * Math.cos(t), v = ry * Math.sin(t);
      return [cx + u * c - v * s, cy + u * s + v * c];
    };
    for (let i = 0; i < n; i++) {
      const a = pt(i), b = pt(i + 1);
      trazo(a[0], a[1], b[0], b[1], 0.045);
    }
  }
  const lx = 6.35, ly = 2.42;
  ala(lx - 0.27, ly + 0.13, 0.28, 0.14, -0.4);
  ala(lx + 0.27, ly + 0.13, 0.28, 0.14, 0.4);
  ala(lx - 0.17, ly - 0.15, 0.2, 0.11, 0.9);
  ala(lx + 0.17, ly - 0.15, 0.2, 0.11, -0.9);
  trazo(lx, ly - 0.22, lx, ly + 0.15, 0.05);
  trazo(lx, ly + 0.13, lx - 0.12, ly + 0.35, 0.03);
  trazo(lx, ly + 0.13, lx + 0.12, ly + 0.35, 0.03);
  aviso('frente', 5.75, 6.95, 1.7, 2.04, zl, 'ORUGA', {fondo: LAD, tinta: NEG});
  aviso('frente', 6.0, 6.7, 1.3, 1.67, zl, '94', {fondo: LAD, tinta: NEG});
  aviso('frente', 5.45, 7.25, 1.03, 1.22, zl, 'Cl. 94 No. 16-57', {fondo: LAD, tinta: NEG});
  caja(6.25, 6.45, 0.7, 0.86, 2.3, 2.4, 'metal', 0x4c4a35);

  // Dark glazed lobby / shopfront
  const n = 10, xa = 7.6, paso = (18.85 - xa) / n;
  for (let i = 0; i < n; i++) {
    const a = xa + i * paso;
    ventana('frente', a, a + paso, 0.05, 3.08, 2.4, {vidrio: VOS, marco: NEG, grosor: 0.05});
  }
  caja(xa, 18.85, 2.52, 2.58, 2.32, 2.4, 'metal', NEG);
  caja(xa, 18.85, 0, 0.1, 2.3, 2.4, 'metal', NEG);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 90; i++) {
    const a = xa + 0.08 + i * 0.124 + r * 0.03;
    pano('frente', a, a + 0.06, 1.05 + r * 0.1, 1.09 + r * 0.1, 2.375, 'liso', 0xc9cdca);
  }
  // Entrance door pull and threshold
  caja(xa + 2 * paso - 0.12, xa + 2 * paso - 0.07, 0.35, 1.65, 2.24, 2.4, 'metal', 0x0f1011);
  caja(xa + paso, xa + 3 * paso, 0, 0.04, 1.9, 2.4, 'concreto', 0x55565a);

  // Terrace over the right wing
  baranda('frente', 15.35, 18.9, 4.2, 1.65, {alto: 0.95, color: 0x8a9094, vidrio: 0xb9c6c8});
  baranda('der', 1.7, 12, 4.2, 18.88, {alto: 0.95, color: 0x8a9094, vidrio: 0xb9c6c8});

  // ---------- Right side (inferred) ----------
  for (let k = 0; k < N; k++) {
    const y0 = sill(k);
    for (const z of [6, 11, 16, 20.5]) {
      ventana('der', z, z + 2, y0 + (k === 0 ? 0.2 : 0), y0 + 2.3, 15.3, {vidrio: VID, marco: MAR, nx: 2});
    }
  }

  // ---------- Back (inferred) ----------
  for (let k = 0; k < N; k++) {
    const y0 = sill(k) + (k === 0 ? 0.25 : 0);
    rejilla(0.7, 14.7, y0, sill(k) + 2.35, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZT, {vidrio: VID, marco: MAR, nx: 2});
    }, {margenX: 0.3, margenY: 0});
  }
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 2 + i * 4, 4.4 + i * 4, 0.9, 2.7, ZF, {vidrio: VOS, marco: MAR, nx: 2});
  }

  // ---------- Roof ----------
  techo(0.35, 15.05, 4.5, ZT - 0.25, TECHO + 0.02, 'concreto', 0x8d8c86);
  caja(0.1, 0.35, TECHO, PAR, 4.5, ZT, 'ladrillo', LAD2);
  caja(15.05, 15.3, TECHO, PAR, 0.3, ZT, 'ladrillo', LAD);
  caja(0.35, 15.05, TECHO, PAR, ZT - 0.25, ZT, 'ladrillo', LAD);
  caja(9.35, 15.3, PAR, PAR + 0.07, 0, 0.35, 'concreto', CON);
  caja(4.3, 9.35, PAR, PAR + 0.07, 0.35, 0.65, 'concreto', CON);
  caja(0.1, 0.4, PAR, PAR + 0.07, 4.5, ZT, 'concreto', CON);
  caja(15.0, 15.3, PAR, PAR + 0.07, 0.35, ZT, 'concreto', CON);
  // Stair and lift housing, set back along the left party wall
  caja(0.1, 4.6, TECHO, 24.2, 8, 14, 'ladrillo', LAD2);
  caja(0.05, 4.7, 24.2, 24.3, 7.95, 14.05, 'concreto', CON);
  ventana('der', 9, 10, TECHO + 0.05, 24.1, 4.6, {vidrio: VOS, marco: MAR});
  caja(6.5, 8.3, TECHO, 23.5, 12, 13.6, 'metal', 0x9a9e9f);
  // Roof access ladder
  for (const x of [1.2, 1.7]) caja(x, x + 0.05, TECHO, 24.8, 7.9, 7.96, 'metal', 0x6d7274);
  for (let i = 0; i < 8; i++) {
    const y = TECHO + 0.2 + i * 0.3;
    caja(1.2, 1.75, y, y + 0.04, 7.9, 7.96, 'metal', 0x6d7274);
  }
}
