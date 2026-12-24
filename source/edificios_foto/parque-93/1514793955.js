export const medidas = { ancho: 20, fondo: 31, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a45, BR2 = 0x84493a, COP = 0x5b3a33, BAND = 0xc9beb0;
  const GL = 0x2b333a, GL2 = 0x3a444c, FR = 0x1c1d1f, STONE = 0xa39678, STEEL = 0xb4b7ba, ROOF = 0x77736d;
  const op = {vidrio: GL, marco: FR};

  // ---------- Main volumes ----------
  caja(0.1, 15.75, 0, 10.9, 2.2, 10.1, 'ladrillo', BR);
  caja(0.1, 15.5, 0, 4.0, 1.7, 2.2, 'ladrillo', BR);
  caja(0.1, 15.5, 4.0, 10.9, 1.0, 2.2, 'ladrillo', BR);
  caja(0.1, 15.9, 0, 10.4, 10.1, 30.75, 'ladrillo', BR);
  caja(15.9, 19.9, 0, 4.9, 10.1, 30.75, 'ladrillo', BR);

  // ---------- Overhanging front skin: sill, lintel and piers ----------
  caja(0.1, 15.5, 4.0, 5.1, 0.65, 1.0, 'ladrillo', BR);
  caja(0.1, 15.5, 10.0, 10.9, 0.65, 1.0, 'ladrillo', BR);
  const bw = 2.95, pitch = 3.75, b0 = 0.8;
  caja(0.1, b0, 5.1, 10.0, 0.65, 1.0, 'ladrillo', BR);
  for (let i = 0; i < 3; i++) {
    const x = b0 + i * pitch + bw;
    caja(x, x + 0.8, 5.1, 10.0, 0.65, 1.0, 'ladrillo', BR);
  }
  caja(b0 + 3 * pitch + bw, 15.5, 5.1, 10.0, 0.65, 1.0, 'ladrillo', BR);
  // soffit and brick courses
  cuad([0.1, 3.99, 0.65], [15.5, 3.99, 0.65], [15.5, 3.99, 1.7], [0.1, 3.99, 1.7], 'liso', 0x6e4a3e);
  caja(0.1, 15.5, 4.0, 4.14, 0.61, 0.65, 'ladrillo', BR2);
  caja(0.1, 15.5, 4.95, 5.1, 0.61, 0.65, 'ladrillo', BR2);
  caja(0.1, 15.5, 10.0, 10.14, 0.62, 0.65, 'ladrillo', BR2);

  // ---------- Double-height glazed bays ----------
  for (let i = 0; i < 4; i++) {
    const a = b0 + i * pitch, b = a + bw;
    const s = i === 3 ? a + 0.5 : b - 0.5;
    ventana('frente', a, b, 5.1, 5.65, 1.0, {vidrio: 0x77736a, marco: FR});
    ventana('frente', a, b, 5.65, 7.1, 1.0, op);
    pano('frente', a, b, 7.1, 8.2, 0.98, 'liso', 0x3b332d);
    ventana('frente', a, s, 8.2, 10.0, 1.0, {vidrio: GL2, marco: FR});
    ventana('frente', s, b, 8.2, 10.0, 1.0, {vidrio: GL2, marco: FR});
    caja(a, b, 8.98, 9.04, 0.93, 1.0, 'metal', FR);
    caja(a, b, 7.07, 7.15, 0.92, 1.0, 'metal', FR);
    caja(a, b, 8.15, 8.23, 0.92, 1.0, 'metal', FR);
  }
  aviso('frente', 9.0, 10.5, 6.25, 6.65, 0.95, 'ARRIENDO', {fondo: 0xa8322c, tinta: 0xf2eee6});
  aviso('frente', 13.5, 14.7, 6.0, 6.35, 0.95, 'ARRIENDO', {fondo: 0x26211f, tinta: 0xf2eee6});

  // ---------- Ground floor ----------
  ventana('frente', 1.0, 3.9, 1.5, 3.7, 1.7, {vidrio: GL, marco: FR, nx: 2});
  ventana('frente', 4.8, 7.5, 1.5, 3.7, 1.7, {vidrio: GL, marco: FR, nx: 2});
  ventana('frente', 9.4, 12.5, 1.36, 3.75, 1.7, {vidrio: 0x1d2226, marco: 0x2a2a2b, nx: 3, grosor: 0.08});
  caja(9.3, 12.6, 3.75, 3.9, 1.5, 1.7, 'metal', 0x8b8987);
  caja(10.85, 10.89, 2.0, 2.9, 1.6, 1.7, 'metal', STEEL);
  caja(11.02, 11.06, 2.0, 2.9, 1.6, 1.7, 'metal', STEEL);
  aviso('frente', 13.2, 14.6, 2.75, 3.25, 1.67, '9367', {fondo: BR, tinta: 0x151313});
  caja(8.2, 8.7, 2.7, 3.05, 1.65, 1.7, 'metal', 0xbfc0bd);
  // basement vent
  pano('frente', 4.7, 5.9, 0.85, 1.25, 1.68, 'metal', 0x4a4643);
  for (let i = 0; i < 5; i++) caja(4.75 + i * 0.26, 4.81 + i * 0.26, 0.85, 1.25, 1.64, 1.7, 'concreto', 0xa59a8a);
  // security camera under the overhang edge
  caja(10.6, 10.85, 4.3, 4.45, 0.4, 0.65, 'metal', 0x222222);
  // planters below the left windows
  for (let i = 0; i < 3; i++) caja(0.2 + i * 1.85, 2.0 + i * 1.85, 0, 0.75, 0.75, 1.7, 'liso', 0x62382f);

  // ---------- Curved entrance steps ----------
  const cx = 10.9, N = 16, zw = 1.7;
  for (let k = 0; k < 8; k++) {
    const y1 = 1.36 - k * 0.17, y0 = y1 - 0.17;
    const a = 1.9 + 0.42 * k, d = 0.4 + 0.385 * k;
    for (let j = 0; j < N; j++) {
      const t0 = Math.PI * j / N, t1 = Math.PI * (j + 1) / N;
      const xa = cx - a * Math.cos(t0), xb = cx - a * Math.cos(t1);
      const za = zw - 0.04 - (d - 0.04) * Math.sin(t0), zb = zw - 0.04 - (d - 0.04) * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', 0x7d7159);
      cuad([xa, y1, zw], [xb, y1, zw], [xb, y1, zb], [xa, y1, za], 'concreto', STONE);
    }
  }
  // steel handrails
  const riel = (T, B) => {
    for (let i = 0; i <= 4; i++) {
      const f = i / 4;
      const x = T[0] + (B[0] - T[0]) * f, y = T[1] + (B[1] - T[1]) * f, z = T[2] + (B[2] - T[2]) * f;
      caja(x - 0.025, x + 0.025, 0, y + 0.95, z - 0.025, z + 0.025, 'metal', STEEL);
    }
    for (let r = 0; r < 4; r++) {
      const h = 0.3 + r * 0.21, g = r === 3 ? 0.06 : 0.03;
      cuad([T[0], T[1] + h, T[2]], [B[0], B[1] + h, B[2]], [B[0], B[1] + h + g, B[2]], [T[0], T[1] + h + g, T[2]], 'metal', STEEL);
    }
  };
  riel([9.25, 1.36, 1.45], [6.6, 0.17, 0.35]);
  riel([12.6, 1.36, 1.45], [14.5, 0.17, -0.25]);

  // ---------- Pale bands near the top ----------
  caja(0.1, 15.2, 10.5, 10.68, 0.61, 0.65, 'concreto', BAND);
  caja(15.75, 15.79, 10.5, 10.68, 2.4, 10.1, 'concreto', BAND);
  caja(0.05, 0.1, 10.5, 10.68, 0.65, 10.1, 'concreto', BAND);
  caja(0.05, 0.1, 10.0, 10.18, 10.1, 30.75, 'concreto', BAND);
  caja(15.9, 15.94, 10.0, 10.18, 10.1, 30.75, 'concreto', BAND);
  caja(0.1, 15.9, 10.0, 10.18, 30.75, 30.79, 'concreto', BAND);

  // ---------- Parapets, copings and roofs ----------
  const muro = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1 - 0.08, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.03, x1 + 0.03, y1 - 0.08, y1, z0 - 0.03, z1 + 0.03, 'liso', COP);
  };
  muro(0.1, 15.5, 0.65, 0.9, 10.9, 11.3);
  muro(0.1, 0.35, 0.9, 9.85, 10.9, 11.3);
  muro(15.25, 15.5, 0.9, 2.2, 10.9, 11.3);
  muro(15.5, 15.75, 2.2, 9.85, 10.9, 11.3);
  muro(0.1, 15.75, 9.85, 10.1, 10.9, 11.3);
  techo(0.35, 15.25, 0.9, 9.85, 10.92, 'concreto', ROOF);
  muro(0.1, 0.35, 10.1, 30.5, 10.4, 10.8);
  muro(15.65, 15.9, 10.1, 30.5, 10.4, 10.8);
  muro(0.1, 15.9, 30.5, 30.75, 10.4, 10.8);
  techo(0.35, 15.65, 10.1, 30.5, 10.42, 'concreto', ROOF);
  muro(15.9, 19.9, 10.1, 10.35, 4.9, 5.3);
  muro(19.65, 19.9, 10.35, 30.5, 4.9, 5.3);
  muro(15.9, 19.9, 30.5, 30.75, 4.9, 5.3);
  techo(15.9, 19.65, 10.35, 30.5, 4.92, 'concreto', ROOF);
  // roof access and skylight, set well back
  caja(6.0, 9.5, 10.4, 12.4, 17.0, 20.5, 'ladrillo', BR2);
  techo(5.9, 9.6, 16.9, 20.6, 12.42, 'concreto', ROOF);
  caja(6.5, 9.0, 10.4, 10.8, 23.0, 26.0, 'vidrio', 0x596a72);
  // antenna
  caja(14.38, 14.42, 10.9, 13.6, 3.0, 3.04, 'metal', 0x6d6f72);
  caja(13.7, 15.1, 13.4, 13.43, 3.0, 3.04, 'metal', 0x6d6f72);
  for (let i = 0; i < 6; i++) caja(13.75 + i * 0.25, 13.77 + i * 0.25, 13.4, 13.43, 2.75, 3.3, 'metal', 0x6d6f72);

  // ---------- Right side, front body: staggered windows ----------
  const vd = (z0, z1, y0, y1, n) => {
    ventana('der', z0, z1, y0, y1, 15.75, {vidrio: GL2, marco: FR, nx: n});
    caja(15.75, 15.81, y0 - 0.1, y0, z0 - 0.05, z1 + 0.05, 'ladrillo', BR2);
  };
  vd(4.0, 5.1, 8.2, 9.8, 2);
  vd(7.2, 8.3, 8.4, 9.8, 2);
  vd(6.0, 6.5, 5.5, 6.1, 1);
  vd(7.2, 8.3, 5.9, 7.2, 2);
  vd(3.2, 4.4, 2.5, 4.1, 2);
  vd(5.3, 5.9, 3.2, 3.7, 1);
  vd(7.2, 8.3, 3.1, 4.4, 2);
  vd(6.6, 7.6, 0.6, 1.8, 2);
  caja(15.75, 15.83, 0, 10.9, 9.5, 9.6, 'metal', 0x2c2b2b);

  // ---------- Right side, rear body above the low annex ----------
  for (let i = 0; i < 6; i++) {
    const z = 11.2 + i * 3.25;
    for (let f = 0; f < 2; f++) {
      const y = f ? 8.0 : 5.6;
      for (let q = 0; q < 2; q++)
        ventana('der', z + q * 1.25, z + q * 1.25 + 0.95, y, y + 1.55, 15.9, op);
    }
  }

  // ---------- Low annex: window over timber garage door ----------
  ventana('frente', 16.6, 19.3, 2.65, 4.4, 10.1, {vidrio: GL, marco: FR, nx: 2});
  caja(16.1, 19.7, 2.3, 2.45, 10.02, 10.1, 'ladrillo', BR2);
  pano('frente', 16.3, 19.5, 0, 2.3, 10.07, 'liso', 0x8a4f2c);
  for (let i = 0; i <= 8; i++) caja(16.28 + i * 0.4, 16.32 + i * 0.4, 0, 2.3, 10.03, 10.1, 'liso', 0x64371f);

  // ---------- Left side: regular square windows ----------
  for (let i = 0; i < 8; i++) {
    const z = 2.6 + i * 3.55 + (i > 1 ? 0.6 : 0);
    for (let f = 0; f < 2; f++) {
      const y = f ? 8.0 : 5.0;
      ventana('izq', z, z + 1.75, y, y + 1.6, 0.1, {vidrio: GL2, marco: FR, nx: 2});
      caja(0.04, 0.1, y - 0.1, y, z - 0.05, z + 1.8, 'ladrillo', BR2);
    }
    if (i > 2) ventana('izq', z, z + 1.75, 2.2, 3.4, 0.1, {vidrio: GL, marco: FR, nx: 2});
  }

  // ---------- Back facade ----------
  rejilla(0.6, 15.4, 1.6, 10.0, 5, 3, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.5, y0 + 2.1, 30.75, {vidrio: GL2, marco: FR, nx: 2});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 16.8, 19.0, 2.6, 4.1, 30.75, {vidrio: GL, marco: FR, nx: 2});
  pano('fondo', 17.3, 18.5, 0, 2.15, 30.78, 'metal', 0x4a3a33);
}
