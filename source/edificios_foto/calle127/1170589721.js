export const medidas = { ancho: 32, fondo: 36.7, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 2.8, L = 0.15, R = 31.8, B = 33, M = F + 8.5, RL = 1.6, RR = 30.4;
  const SOF = 3.4, TOP = 19, PAR = 19.7, REC = F + 1.5;
  const BR = 0xb37f5c, BR2 = 0x9c6243, GRIS = 0x8b9298, LOSA = 0xa8adae, SOFC = 0xb9b8b0;
  const VID = 0x8ea2b0, VOSC = 0x34424c, MARCO = 0xd9dcdc, HIERRO = 0x3b302c, OXIDO = 0x8b7060;
  const PIEDRA = [0x555a5b, 0x656863, 0x4a5053, 0x5e6263];
  const piso = i => 4 + 3 * i;
  const off = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // horizontal, double-sided surface (soffits)
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // window column with dark slate spandrels
  const colPiedra = (cara, a0, a1, p, frac, rejas) => {
    for (let i = 0; i < 5; i++) {
      const f = piso(i);
      for (let k = 0; k < 4; k++) {
        pano(cara, a0, a1, f - 0.1 + k * 0.2625, f - 0.1 + (k + 1) * 0.2625, off(cara, p, 0.03), 'concreto', PIEDRA[(k + i) % 4]);
      }
      ventana(cara, a0, a1, f + 0.95, f + 2.72, p, { vidrio: VID, marco: MARCO });
      const m = a0 + (a1 - a0) * frac;
      pano(cara, m - 0.035, m + 0.035, f + 1, f + 2.67, off(cara, p, 0.06), 'metal', MARCO);
      pano(cara, a0, a1, f + 2.74, f + 2.89, off(cara, p, 0.03), 'ladrillo', BR2);
      if (rejas) pano(cara, a1 - 0.6, a1 - 0.3, f + 0.35, f + 0.6, off(cara, p, 0.05), 'liso', 0x2a2622);
    }
  };

  // continuous strip with grey spandrels
  const colGris = (cara, a0, a1, p, nx, reja) => {
    pano(cara, a0, a1, piso(0) + 0.7, TOP - 0.25, off(cara, p, 0.03), 'liso', GRIS);
    for (let i = 0; i < 5; i++) {
      const f = piso(i);
      ventana(cara, a0 + 0.03, a1 - 0.03, f + 0.75, f + 2.6, off(cara, p, 0.03), { vidrio: VID, marco: MARCO, nx: nx, grosor: 0.06, saliente: 0.05 });
      if (i > 0) {
        pano(cara, a0, a1, f + 0.17, f + 0.2, off(cara, p, 0.045), 'liso', 0x6c7378);
        if (reja) pano(cara, a0 + 0.8, a0 + 1.08, f + 0.3, f + 0.55, off(cara, p, 0.05), 'liso', 0x2a2622);
      }
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(1, 11, 0, SOF, F + 7, B, 'ladrillo', BR);
  caja(11, 20.6, 0, SOF, F + 4, B, 'ladrillo', BR);
  caja(20.6, 29.3, 0, SOF, F + 2.6, B, 'ladrillo', BR);
  // rubble stone wall beside the garage
  pano('frente', 1, 5.7, 0, SOF, F + 6.96, 'concreto', 0x99998a);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    const a = 1.1 + c * 0.76 + (r % 2) * 0.12;
    pano('frente', a, a + 0.5, 0.12 + r * 0.66, 0.6 + r * 0.66, F + 6.93, 'concreto', [0xaaa997, 0x85877c, 0xb3ae9b][(r * 2 + c) % 3]);
  }
  // white garage gate
  pano('frente', 5.9, 10.3, 0, 3, F + 6.95, 'liso', 0x292d30);
  for (let k = 0; k < 13; k++) pano('frente', 5.9, 10.3, 0.08 + k * 0.225, 0.19 + k * 0.225, F + 6.91, 'metal', 0xe4e5e2);
  for (const x of [5.9, 7.35, 8.8, 9.25, 10.2]) pano('frente', x, x + 0.1, 0, 3, F + 6.88, 'metal', 0xe4e5e2);
  // lobby
  pano('frente', 12.2, 20.5, 0, 3.3, F + 3.97, 'liso', 0x24282a);
  ventana('frente', 12.4, 14.9, 0.4, 2.4, F + 3.95, { vidrio: VOSC, marco: 0x4b4f50, nx: 2 });
  ventana('frente', 15.1, 16.6, 0.05, 2.6, F + 3.95, { vidrio: VOSC, marco: 0x2c2a28, nx: 2 });
  ventana('frente', 16.8, 20.3, 0.4, 2.9, F + 3.95, { vidrio: VOSC, marco: 0x4b4f50, nx: 3 });
  aviso('frente', 12.4, 14.9, 2.5, 3.2, F + 3.92, 'www.divas127.com Calle127#17A-80', { fondo: 0x202425, tinta: 0xf0f0ec });
  // right-hand glazed hall
  ventana('frente', 22.2, 29.1, 0.35, 3, F + 2.6, { vidrio: VOSC, marco: 0x3a3d3e, nx: 6 });
  ventana('der', F + 2.9, F + 7.8, 0.35, 3, 29.3, { vidrio: VOSC, marco: 0x3a3d3e, nx: 4 });
  ventana('der', F + 11, F + 15, 0.5, 2.8, 29.3, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('der', F + 18, F + 22, 0.5, 2.8, 29.3, { vidrio: VID, marco: MARCO, nx: 3 });
  // brick piers
  for (const q of [[0.6, 2.2], [10.6, 12.2], [20.4, 22], [30.1, 31.65]]) caja(q[0], q[1], 0, SOF, F + 0.15, F + 1.9, 'ladrillo', BR);
  caja(30.3, 31.65, 0, SOF, M - 1.5, M - 0.1, 'ladrillo', BR);
  caja(0.3, 1.3, 0, SOF, M - 1.5, M - 0.1, 'ladrillo', BR);
  // round concrete column
  for (let k = 0; k < 10; k++) {
    const a = k * Math.PI / 5, b = (k + 1) * Math.PI / 5, r = 0.36, cx = 16.9, cz = F + 0.9;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 0, za], [xb, 0, zb], [xb, SOF, zb], [xa, SOF, za], 'concreto', 0xa9a894);
  }

  // ---------- UPPER VOLUMES ----------
  caja(L, R, SOF, TOP, REC, M, 'ladrillo', BR);
  caja(RL, RR, SOF, TOP, M, B, 'ladrillo', BR);
  const huecos = [[6.6, 10.6, F], [12.9, 16.6, F - 0.4], [21, 25.3, F]];
  for (const s of [[L, 6.6], [10.6, 12.9], [16.6, 21], [25.3, R]]) caja(s[0], s[1], SOF, TOP, F, REC, 'ladrillo', BR);
  // slightly projecting centre bay
  caja(12.3, 12.9, SOF, TOP, F - 0.4, F, 'ladrillo', BR);
  caja(16.6, 20.9, SOF, TOP, F - 0.4, F, 'ladrillo', BR);
  for (const h of huecos) {
    caja(h[0], h[1], SOF, 3.65, h[2], REC, 'ladrillo', BR);
    caja(h[0], h[1], 18.65, TOP, h[2], REC, 'ladrillo', BR);
    sofito(h[0], h[1], h[2], REC, 18.64, SOFC);
  }
  // soffits over the ground floor
  sofito(L, R, F, M, SOF - 0.01, SOFC);
  sofito(12.3, 20.9, F - 0.4, F, SOF - 0.01, SOFC);
  sofito(RL, RR, M, B, SOF - 0.01, SOFC);
  // soldier course along the lower edge
  pano('frente', L, 12.3, SOF, 3.62, F - 0.03, 'ladrillo', BR2);
  pano('frente', 12.3, 20.9, SOF, 3.62, F - 0.43, 'ladrillo', BR2);
  pano('frente', 20.9, R, SOF, 3.62, F - 0.03, 'ladrillo', BR2);
  pano('der', F, M, SOF, 3.62, R + 0.03, 'ladrillo', BR2);
  pano('izq', F, M, SOF, 3.62, L - 0.03, 'ladrillo', BR2);

  // ---------- MAIN FACADE ----------
  colGris('frente', L, 1.95, F, 2, false);
  colPiedra('frente', 3.95, 6.2, F, 0.8, false);
  colPiedra('frente', 10.85, 12.25, F, 0.68, true);
  colGris('frente', 17.35, 17.95, F - 0.4, 1, false);
  colGris('frente', 18.7, 20.4, F - 0.4, 2, true);
  colPiedra('frente', 25.55, 28, F, 0.2, false);
  colGris('frente', 30, R, F, 2, false);
  pano('frente', 2.2, 3.05, 4.4, 4.85, F - 0.03, 'liso', 0xc9a78c);

  // front balconies, recessed and projecting
  const placas = [[0.62, 0.45, 0.6, 0.42, 0.55], [0.72, 0.5, 0.3, 0.68, 0.3], [0.7, 0.3, 0.25, 0.4, 0.68]];
  huecos.forEach((h, n) => {
    const x0 = h[0] - 0.3, x1 = h[1] + 0.2, zf = h[2] - 0.85;
    for (let i = 0; i < 5; i++) {
      const f = piso(i), y = f + 0.15;
      caja(h[0], h[1], f - 0.35, y, h[2], REC, 'liso', LOSA);
      caja(x0, x1, f - 0.35, y, zf, h[2], 'liso', LOSA);
      sofito(x0, x1, zf, h[2], f - 0.36, SOFC);
      sofito(h[0], h[1], h[2], REC, f - 0.36, SOFC);
      ventana('frente', h[0] + 0.12, h[1] - 0.12, y, f + 2.6, REC, { vidrio: VID, marco: MARCO, nx: 3 });
      baranda('frente', x0 + 0.05, x1 - 0.05, y, zf + 0.07, { alto: 0.95, color: HIERRO, vidrio: 0xa9bcc4 });
      for (const x of [x0 + 0.05, x1 - 0.09]) {
        caja(x, x + 0.04, y + 0.9, y + 0.95, zf + 0.07, h[2], 'metal', HIERRO);
        caja(x, x + 0.04, y + 0.45, y + 0.48, zf + 0.07, h[2], 'metal', HIERRO);
        caja(x, x + 0.04, y, y + 0.9, zf + 0.05, zf + 0.09, 'metal', HIERRO);
      }
      // rusted plates hanging over the railings
      const c = x0 + (x1 - x0) * placas[n][i];
      caja(c - 0.42, c + 0.42, f - 0.12, y + 0.98, zf - 0.04, zf + 0.02, 'metal', i % 2 ? OXIDO : 0x94806f);
    }
  });

  // ---------- SIDES ----------
  const balcLado = (der, z0, z1) => {
    const cara = der ? 'der' : 'izq', p = der ? RR : RL, q = der ? 31.6 : 0.4;
    const xa = Math.min(p, q), xb = Math.max(p, q), rq = der ? q - 0.07 : q + 0.07;
    for (let i = 0; i < 5; i++) {
      const f = piso(i), y = f + 0.15;
      caja(xa, xb, f - 0.35, y, z0, z1, 'liso', LOSA);
      sofito(xa, xb, z0, z1, f - 0.36, SOFC);
      ventana(cara, z0 + 0.3, z1 - 0.3, y, f + 2.55, p, { vidrio: VID, marco: MARCO, nx: 3 });
      baranda(cara, z0 + 0.05, z1 - 0.05, y, rq, { alto: 0.95, color: HIERRO, vidrio: 0xa9bcc4 });
      for (const z of [z0 + 0.06, z1 - 0.06]) {
        cuad([xa, y, z], [xb - 0.05, y, z], [xb - 0.05, y + 0.9, z], [xa, y + 0.9, z], 'vidrio', 0xa9bcc4);
        caja(xa, xb - 0.05, y + 0.9, y + 0.95, z - 0.02, z + 0.02, 'metal', HIERRO);
      }
    }
  };
  for (const der of [true, false]) {
    const cara = der ? 'der' : 'izq', p = der ? R : L, pr = der ? RR : RL;
    colGris(cara, F, F + 0.95, p, 1, false);
    colPiedra(cara, F + 3.4, F + 5.4, p, 0.25, false);
    balcLado(der, M + 0.02, M + 2.8);
    balcLado(der, M + 4, M + 8.2);
    colPiedra(cara, M + 9.4, M + 11.3, pr, 0.25, false);
    balcLado(der, M + 12.6, M + 16.6);
    colGris(cara, M + 18.2, M + 19.8, pr, 2, false);
  }

  // ---------- BACK ----------
  colPiedra('fondo', 3, 5.2, B, 0.75, false);
  colPiedra('fondo', 7.6, 9.8, B, 0.75, false);
  colGris('fondo', 12.6, 14.2, B, 2, false);
  colGris('fondo', 17.8, 19.4, B, 2, false);
  colPiedra('fondo', 22.2, 24.4, B, 0.25, false);
  colPiedra('fondo', 26.8, 29, B, 0.25, false);
  pano('fondo', 14.8, 17.2, 0, 2.5, B + 0.03, 'metal', 0x4a4e50);

  // ---------- ROOF ----------
  techo(L, R, F, M, TOP + 0.03, 'concreto', 0x8f8d86);
  techo(RL, RR, M, B, TOP + 0.03, 'concreto', 0x8f8d86);
  const t = 0.25;
  caja(L, 12.3, TOP, PAR, F, F + t, 'ladrillo', BR);
  caja(20.9, R, TOP, PAR, F, F + t, 'ladrillo', BR);
  caja(12.3, 20.9, TOP, PAR + 0.3, F - 0.4, F + t, 'ladrillo', BR);
  caja(L, L + t, TOP, PAR, F + t, M, 'ladrillo', BR);
  caja(R - t, R, TOP, PAR, F + t, M, 'ladrillo', BR);
  caja(L + t, RL + t, TOP, PAR, M - t, M, 'ladrillo', BR);
  caja(RR - t, R - t, TOP, PAR, M - t, M, 'ladrillo', BR);
  caja(RL, RL + t, TOP, PAR, M, B, 'ladrillo', BR);
  caja(RR - t, RR, TOP, PAR, M, B, 'ladrillo', BR);
  caja(RL + t, RR - t, TOP, PAR, B - t, B, 'ladrillo', BR);
  // soldier-course coping
  pano('frente', L, 12.3, PAR - 0.2, PAR, F - 0.03, 'ladrillo', BR2);
  pano('frente', 12.3, 20.9, PAR + 0.1, PAR + 0.3, F - 0.43, 'ladrillo', BR2);
  pano('frente', 20.9, R, PAR - 0.2, PAR, F - 0.03, 'ladrillo', BR2);
  pano('der', F, M, PAR - 0.2, PAR, R + 0.03, 'ladrillo', BR2);
  pano('izq', F, M, PAR - 0.2, PAR, L - 0.03, 'ladrillo', BR2);
  // glass guards on the roof terraces
  baranda('frente', 26, R - 0.1, PAR, F + 0.12, { alto: 0.45, color: 0xc9cfd1, vidrio: 0xc3d3da });
  baranda('der', F + 0.15, M - 0.2, PAR, R - 0.12, { alto: 0.45, color: 0xc9cfd1, vidrio: 0xc3d3da });
  baranda('izq', F + 0.15, M - 0.2, PAR, L + 0.12, { alto: 0.45, color: 0xc9cfd1, vidrio: 0xc3d3da });
  // brick chimneys
  for (const x of [6.7, 24.3]) {
    caja(x, x + 0.95, TOP, 20.65, F + 0.6, F + 1.5, 'ladrillo', BR);
    caja(x - 0.06, x + 1.01, 20.65, 20.77, F + 0.54, F + 1.56, 'concreto', 0x9a8f84);
  }
  // stair and lift head
  caja(13.5, 18.5, TOP, 21.3, 15, 20.5, 'ladrillo', BR);
  techo(13.5, 18.5, 15, 20.5, 21.33, 'concreto', 0x8f8d86);
  pano('frente', 15.4, 16.4, TOP + 0.03, 21, 14.97, 'metal', 0x5a5f61);
  caja(21, 23, TOP, 20.1, 21, 23, 'metal', 0x9da2a4);
  caja(7, 9, TOP, 20.1, 21, 23, 'metal', 0x9da2a4);
}
