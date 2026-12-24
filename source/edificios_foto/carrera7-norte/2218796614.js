export const medidas = { ancho: 21.1, fondo: 29.0, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694b, BR2 = 0x8f543b, OC = 0xb8692f, TEJA = 0xa65a3d;
  const NEG = 0x1e1d1d, VID = 0x39444a, VCL = 0x8c9294, CONC = 0x9b948a;
  const op = { vidrio: VID, marco: NEG };
  const H = 8.75, HA = 10.0, HR = 11.8;

  // ---------- FRONT BODY (two mirrored houses) ----------
  caja(4.2, 16.9, 0, H, 0.25, 9.1, 'ladrillo', BR);
  caja(4.2, 16.9, H, HA, 0, 9.1, 'ladrillo', BR);
  // front brick skin, leaving the large windows recessed
  caja(4.2, 4.45, 0, H, 0, 0.25, 'ladrillo', BR);
  caja(6.15, 14.5, 0, H, 0, 0.25, 'ladrillo', BR);
  caja(16.65, 16.9, 0, H, 0, 0.25, 'ladrillo', BR);
  const grandes = [[4.45, 6.15], [14.5, 16.65]];
  for (let k = 0; k < 2; k++) {
    const a = grandes[k][0], b = grandes[k][1];
    caja(a, b, 7.05, H, 0, 0.25, 'ladrillo', BR);
    caja(a, b, 0, 0.9, 0, 0.25, 'ladrillo', BR);
    caja(a, b, 3.7, 4.65, 0.06, 0.25, 'liso', OC);
    // upper french window: narrow leaf plus wide pane
    const m = k === 0 ? a + (b - a) * 0.68 : a + (b - a) * 0.25;
    const v = k === 0 ? VID : 0xb4babb;
    ventana('frente', a, m, 4.65, 7.05, 0.25, { vidrio: v, marco: NEG });
    ventana('frente', m, b, 4.65, 7.05, 0.25, { vidrio: v, marco: NEG });
    // projecting sill and railing
    caja(a - 0.12, b + 0.12, 4.65, 4.75, -0.12, 0.25, 'metal', NEG);
    baranda('frente', a - 0.08, b + 0.08, 4.75, -0.06, { alto: 0.95, color: NEG, cada: 0.17 });
    caja(a - 0.18, b + 0.18, 5.66, 5.74, -0.12, 0.02, 'metal', NEG);
    // lower window
    ventana('frente', a, b, 0.9, 3.7, 0.25, { vidrio: VID, marco: NEG, nx: 2 });
    // soldier course
    caja(a - 0.1, b + 0.1, 7.05, 7.27, -0.025, 0.02, 'ladrillo', BR2);
  }
  // small vertical windows
  const chicas = [[7.35, 7.98], [12.45, 13.1]];
  for (let k = 0; k < 2; k++) {
    const a = chicas[k][0], b = chicas[k][1];
    ventana('frente', a, b, 5.7, 7.1, 0, { vidrio: k ? 0x777d80 : VID, marco: NEG, saliente: 0.05 });
    ventana('frente', a, b, 2.45, 3.75, 0, { vidrio: VCL, marco: NEG, saliente: 0.05 });
    caja(a - 0.05, b + 0.05, 7.1, 7.28, -0.025, 0.02, 'ladrillo', BR2);
    caja(a - 0.05, b + 0.05, 3.75, 3.93, -0.025, 0.02, 'ladrillo', BR2);
  }

  // glazed attic band, uneven panes
  const izqB = [4.28, 5.3, 5.7, 6.8, 7.27, 8.4, 8.86, 10.08];
  for (let i = 0; i < izqB.length - 1; i++)
    ventana('frente', izqB[i], izqB[i + 1], H, HA, 0, { vidrio: i < 4 ? VCL : 0x2c3238, marco: NEG, grosor: 0.05 });
  const derB = [10.72, 12.0, 13.2, 13.65, 14.95, 16.35];
  for (let i = 0; i < derB.length - 1; i++)
    ventana('frente', derB[i], derB[i + 1], H, HA, 0, { vidrio: i < 3 ? VCL : 0x4a5256, marco: NEG, grosor: 0.05 });
  caja(4.25, 10.08, H - 0.06, H, -0.06, 0.02, 'metal', NEG);
  caja(10.72, 16.35, H - 0.06, H, -0.06, 0.02, 'metal', NEG);
  // party pier, downpipe and right corner pier
  caja(10.1, 10.56, H, 10.42, -0.05, 0.5, 'ladrillo', BR);
  caja(10.3, 10.34, 0, H, -0.015, 0.02, 'ladrillo', BR2);
  caja(10.58, 10.7, H - 0.1, 10.1, -0.1, 0.02, 'metal', 0xd4d5d2);
  caja(16.4, 16.9, H, 10.45, -0.02, 0.7, 'ladrillo', BR);
  // dark eaves
  caja(4.2, 10.1, HA, 10.14, -0.18, 0.1, 'metal', NEG);
  caja(10.56, 16.4, HA, 10.14, -0.18, 0.1, 'metal', NEG);

  // ---------- OBLIQUE SIDE WALLS ----------
  cuad([4.2, 0, 0], [2.8, 0, 9.1], [2.8, HR, 9.1], [4.2, 10.12, 0], 'ladrillo', BR);
  cuad([16.9, 0, 0], [18.3, 0, 8.9], [18.3, HR, 9.1], [16.9, 10.12, 0], 'ladrillo', BR);

  // panels lying on an oblique wall; s = distance along the wall
  function muro(ax, az, bx, bz, lado) {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    const nx = dz * lado, nz = -dx * lado;
    const panel = function (s0, s1, y0, y1, o, mat, col) {
      const xa = ax + dx * s0 + nx * o, za = az + dz * s0 + nz * o;
      const xb = ax + dx * s1 + nx * o, zb = az + dz * s1 + nz * o;
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
    };
    const vent = function (s0, s1, y0, y1, n, col) {
      panel(s0, s1, y0, y1, 0.02, 'metal', NEG);
      const w = (s1 - s0) / n;
      for (let i = 0; i < n; i++)
        panel(s0 + i * w + 0.05, s0 + (i + 1) * w - 0.05, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', col);
    };
    return { panel: panel, vent: vent };
  }
  const mi = muro(4.2, 0, 2.8, 9.1, -1);
  mi.vent(0.3, 5.6, H, HA, 5, VCL);
  mi.vent(1.0, 2.8, 4.65, 7.05, 2, VID);
  mi.panel(1.0, 2.8, 3.7, 4.65, 0.03, 'liso', OC);
  mi.vent(1.0, 2.8, 0.9, 3.7, 2, VID);
  mi.vent(4.6, 5.2, 5.7, 7.1, 1, VID);
  mi.panel(6.6, 7.7, 0, 2.4, 0.03, 'liso', 0x4b3022);
  mi.vent(6.6, 7.7, 5.6, 7.05, 1, VID);
  const md = muro(16.9, 0, 18.3, 8.9, 1);
  md.vent(3.2, 3.85, 5.7, 7.1, 1, VID);
  md.vent(3.2, 3.85, 2.45, 3.75, 1, VID);
  md.panel(6.3, 7.4, 0, 2.4, 0.03, 'liso', 0x4b3022);
  md.vent(6.2, 7.5, 5.4, 7.05, 2, VID);

  // ---------- CENTRAL BODY AND MAIN TILE ROOF ----------
  const HB = 9.6;
  caja(2.8, 18.0, 0, HB, 9.1, 19.0, 'ladrillo', BR);
  cuad([4.2, 10.14, -0.18], [16.9, 10.14, -0.18], [18.3, HR, 9.1], [2.8, HR, 9.1], 'liso', TEJA);
  cuad([2.8, HR, 9.1], [18.3, HR, 9.1], [18.0, HB, 19.0], [2.8, HB, 19.0], 'liso', TEJA);
  cuad([2.8, HB, 9.1], [2.8, HR, 9.1], [2.8, 10.7, 14.05], [2.8, HB, 19.0], 'ladrillo', BR);
  cuad([18.3, HB, 9.1], [18.3, HR, 9.1], [18.15, 10.7, 14.05], [18.0, HB, 19.0], 'ladrillo', BR);
  caja(2.8, 18.3, HR - 0.08, HR + 0.08, 9.0, 9.22, 'liso', BR2);
  // tile courses on the front slope
  for (let i = 1; i < 9; i++) {
    const z = i, t = (z + 0.18) / 9.28, y = 10.14 + t * (HR - 10.14);
    caja(4.2 - 1.4 * t + 0.1, 16.9 + 1.4 * t - 0.1, y - 0.05, y + 0.03, z, z + 0.07, 'liso', 0x914a32);
  }
  // brick chimneys
  caja(11.0, 12.3, 11.0, 12.15, 6.4, 7.3, 'ladrillo', BR);
  caja(10.92, 12.38, 12.15, 12.27, 6.32, 7.38, 'ladrillo', BR2);
  caja(11.1, 11.5, 12.27, 12.6, 6.55, 7.15, 'ladrillo', BR);
  caja(11.8, 12.2, 12.27, 12.6, 6.55, 7.15, 'ladrillo', BR);

  // ---------- LEFT WING ----------
  caja(0.35, 2.8, 0, 8.9, 9.1, 24.0, 'ladrillo', BR);
  cuad([0.2, 8.9, 9.1], [2.8, 10.3, 9.1], [2.8, 10.3, 24.0], [0.2, 8.9, 24.0], 'liso', TEJA);
  cuad([0.35, 8.9, 9.1], [2.8, 8.9, 9.1], [2.8, 10.3, 9.1], [0.35, 8.98, 9.1], 'ladrillo', BR);
  cuad([0.35, 8.9, 24.0], [2.8, 8.9, 24.0], [2.8, 10.3, 24.0], [0.35, 8.98, 24.0], 'ladrillo', BR);
  caja(0.2, 0.36, 8.76, 8.9, 9.1, 24.0, 'metal', NEG);
  ventana('frente', 0.6, 2.55, 7.1, 8.7, 9.1, { vidrio: VCL, marco: NEG, nx: 3 });
  ventana('frente', 0.8, 2.3, 4.2, 6.1, 9.1, { vidrio: VID, marco: NEG, nx: 2 });
  ventana('frente', 0.8, 2.3, 1.0, 3.1, 9.1, { vidrio: VID, marco: NEG, nx: 2 });
  // glazed balcony on the left side
  ventana('izq', 9.9, 15.4, 6.9, 8.7, 0.35, { vidrio: VID, marco: NEG, nx: 5 });
  caja(0.12, 0.35, 6.78, 6.9, 9.8, 15.5, 'concreto', CONC);
  baranda('izq', 9.9, 15.4, 6.9, 0.17, { alto: 0.85, color: NEG, cada: 0.2 });
  const zi = [10.4, 13.3, 16.8, 21.7];
  for (let i = 0; i < 4; i++) {
    ventana('izq', zi[i], zi[i] + 1.6, 4.0, 5.9, 0.35, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('izq', zi[i], zi[i] + 1.6, 1.0, 3.0, 0.35, { vidrio: VID, marco: NEG, nx: 2 });
    if (i > 1) ventana('izq', zi[i], zi[i] + 1.6, 6.9, 8.4, 0.35, op);
  }
  // tall dark flues
  for (let i = 0; i < 3; i++) {
    const z = 19.3 + i * 0.42;
    caja(0.08, 0.36, 0, 10.5 + i * 0.25, z, z + 0.28, 'metal', 0x2b2422);
  }

  // ---------- RIGHT WING ----------
  caja(18.0, 20.3, 0, 9.7, 8.9, 16.9, 'ladrillo', BR);
  caja(20.3, 21.1, 0, 8.4, 8.9, 16.9, 'ladrillo', BR);
  techo(18.0, 20.3, 8.9, 16.9, 9.72, 'concreto', CONC);
  techo(20.3, 21.1, 8.9, 16.9, 8.42, 'concreto', CONC);
  caja(18.3, 20.3, 9.7, 9.82, 8.9, 9.15, 'ladrillo', BR2);
  cuad([18.0, 0, 19.0], [21.1, 0, 16.9], [21.1, 8.4, 16.9], [18.0, 8.4, 19.0], 'ladrillo', BR);
  cuad([18.0, 8.4, 16.9], [21.1, 8.4, 16.9], [19.55, 8.4, 17.95], [18.0, 8.4, 19.0], 'concreto', CONC);
  ventana('frente', 18.65, 20.1, 8.2, 9.55, 8.9, { vidrio: 0x2c3238, marco: NEG, nx: 2 });
  ventana('frente', 19.4, 20.7, 4.7, 6.8, 8.9, { vidrio: VID, marco: NEG, nx: 2 });
  ventana('frente', 19.4, 20.7, 1.0, 3.6, 8.9, { vidrio: VID, marco: NEG, nx: 2 });
  for (let i = 0; i < 3; i++) {
    const z = 9.8 + i * 2.4;
    ventana('der', z, z + 1.3, 4.7, 6.7, 21.1, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('der', z, z + 1.3, 1.1, 3.3, 21.1, { vidrio: VID, marco: NEG, nx: 2 });
  }

  // ---------- REAR VOLUMES ----------
  const HF = 8.6;
  caja(2.8, 12.1, 0, HF, 19.0, 24.0, 'ladrillo', BR);
  caja(6.0, 14.1, 0, HF, 22.9, 29.0, 'ladrillo', BR);
  cuad([12.1, 0, 19.0], [14.1, 0, 22.9], [14.1, HF, 22.9], [12.1, HF, 19.0], 'ladrillo', BR);
  cuad([12.1, HF, 19.0], [13.1, HF, 20.95], [14.1, HF, 22.9], [12.1, HF, 22.9], 'concreto', CONC);
  techo(2.8, 12.1, 19.0, 22.9, HF + 0.02, 'concreto', CONC);
  techo(6.0, 14.1, 22.9, 29.0, HF + 0.02, 'concreto', CONC);
  // parapets
  caja(6.0, 14.1, HF, 9.1, 28.8, 29.0, 'ladrillo', BR2);
  caja(6.0, 6.2, HF, 9.1, 24.0, 28.8, 'ladrillo', BR2);
  caja(13.9, 14.1, HF, 9.1, 22.9, 28.8, 'ladrillo', BR2);
  caja(2.8, 6.0, HF, 9.1, 23.8, 24.0, 'ladrillo', BR2);
  // back windows
  rejilla(6.4, 13.7, 0.6, 8.4, 3, 3, function (a0, a1, y0, y1) {
    ventana('fondo', a0, a1, y0, y1, 29.0, { vidrio: VID, marco: NEG, nx: 2 });
  }, { margenX: 0.4, margenY: 0.4 });
  for (let j = 0; j < 3; j++) {
    const y = 1.0 + j * 2.7;
    ventana('fondo', 3.4, 5.2, y, y + 1.7, 24.0, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('fondo', 14.8, 16.8, y, y + 1.7, 19.0, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('der', 24.6, 26.0, y, y + 1.7, 14.1, { vidrio: VID, marco: NEG, nx: 2 });
    ventana('izq', 25.6, 27.0, y, y + 1.7, 6.0, { vidrio: VID, marco: NEG, nx: 2 });
  }
}
