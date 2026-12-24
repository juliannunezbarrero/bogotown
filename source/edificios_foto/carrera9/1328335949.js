export const medidas = { ancho: 12, fondo: 25.2, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, D = 25.2;
  const BLANCO = 0xe4dfd3, BLANCO2 = 0xd2ccbf, ZOCALO = 0x9a9184;
  const MADERA = 0x3d2a20, OSCURO = 0x2a2624, VID = 0x35414a;
  const TEJAS = [0xa5654a, 0x96583f, 0xb07355, 0x8a523d];
  const CUMB = 0x9c5f47;

  // Clay tile slope: corrugated columns running from (ya,za) up to (yb,zb)
  function tejado(x0, x1, ya, za, yb, zb, n) {
    const cols = Math.max(2, Math.round((x1 - x0) / 0.32));
    const w = (x1 - x0) / cols, h = 0.08;
    inclinado(x0, x1, ya - 0.03, za, yb - 0.03, zb, 'liso', 0x7a4634);
    for (let i = 0; i < cols; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const c = TEJAS[(i * 7 + k * 5 + ((i * k) % 3)) % 4];
        cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
      }
    }
  }
  // Half gable wall on plane x
  function hastial(x, zE, yE, zR, yR, base) {
    cuad([x, base, zE], [x, base, zR], [x, yR, zR], [x, yE, zE], 'liso', BLANCO);
  }

  // ---------- MAIN BODY ----------
  const zF = 3.5, zB = 16.5;
  caja(0, W, 0, 3.65, zF, zB, 'liso', BLANCO);
  caja(0, W, 0, 0.4, zF - 0.04, zF, 'concreto', ZOCALO);
  for (const x of [0.02, W - 0.02]) {
    hastial(x, zF, 3.72, 10, 6.97, 3.6);
    hastial(x, zB, 3.72, 10, 6.97, 3.6);
  }
  tejado(0, W, 3.4, 2.8, 7.0, 10, 4);
  tejado(0, W, 3.4, 17.2, 7.0, 10, 3);
  caja(0, W, 6.93, 7.13, 9.86, 10.14, 'liso', CUMB);
  // eaves: soffit, fascia and rafters
  caja(0, W, 3.24, 3.4, 2.8, 2.88, 'liso', MADERA);
  caja(0, W, 3.24, 3.4, 17.12, 17.2, 'liso', MADERA);
  for (let i = 0; i <= 15; i++) {
    const x = 0.1 + i * 0.78;
    caja(x, x + 0.1, 3.26, 3.4, 2.86, zF, 'liso', MADERA);
  }
  // stepped white party walls edging the roof
  for (const x of [0, W - 0.18]) {
    for (let k = 0; k < 6; k++) {
      const z0 = 3.5 + k * 1.08, y1 = 3.4 + 0.5 * (z0 + 1.08 - 2.8) + 0.12;
      caja(x, x + 0.18, 3.5, y1, z0, z0 + 1.08, 'liso', BLANCO2);
    }
  }
  // chimney
  caja(0.7, 1.4, 5.5, 7.8, 9.3, 10.1, 'liso', BLANCO);
  caja(0.6, 1.5, 7.8, 7.92, 9.2, 10.2, 'liso', CUMB);

  // ---------- UPPER STOREY ----------
  const ux0 = 5.4, ux1 = 11.2, uz0 = 7.4, uz1 = 14;
  caja(ux0, ux1, 3.6, 8.1, uz0, uz1, 'liso', BLANCO);
  for (const x of [ux0, ux1]) {
    hastial(x, uz0, 8.14, 10.7, 9.27, 8.05);
    hastial(x, uz1, 8.14, 10.7, 9.27, 8.05);
  }
  tejado(ux0 - 0.3, ux1 + 0.3, 8.0, 6.9, 9.3, 10.7, 3);
  tejado(ux0 - 0.3, ux1 + 0.3, 8.0, 14.5, 9.3, 10.7, 3);
  caja(ux0 - 0.3, ux1 + 0.3, 9.24, 9.45, 10.56, 10.84, 'liso', CUMB);
  caja(ux0 - 0.3, ux1 + 0.3, 7.86, 8.0, 6.9, 6.98, 'liso', MADERA);
  caja(ux0 - 0.3, ux1 + 0.3, 7.86, 8.0, 14.42, 14.5, 'liso', MADERA);
  for (let i = 0; i < 8; i++) {
    const x = ux0 + i * 0.814;
    caja(x, x + 0.1, 7.87, 8.02, 6.96, uz0, 'liso', MADERA);
  }
  // wide dark window band and white pier at the right
  caja(6.95, 10.25, 6.38, 6.5, uz0 - 0.16, uz0, 'concreto', BLANCO2);
  ventana('frente', 7.05, 10.15, 6.5, 7.65, uz0, { vidrio: VID, marco: MADERA, nx: 4, ny: 1, grosor: 0.09 });
  caja(10.4, 11.2, 5.2, 7.86, uz0 - 0.3, uz0, 'liso', BLANCO);
  ventana('izq', 8.6, 9.8, 7.1, 7.8, ux0, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('der', 11.2, 12.8, 6.75, 7.8, ux1, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 6.1, 7.9, 6.5, 7.7, uz1, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 8.7, 10.5, 6.5, 7.7, uz1, { vidrio: VID, marco: MADERA, nx: 2 });

  // ---------- GROUND FLOOR, FRONT ----------
  caja(1.3, 3.8, 0, 2.5, zF - 0.06, zF, 'liso', MADERA);
  for (let i = 0; i < 5; i++) {
    caja(1.38 + i * 0.48, 1.8 + i * 0.48, 0.1, 2.4, zF - 0.1, zF - 0.05, 'liso', 0x513626);
  }
  ventana('frente', 4.5, 6.8, 0.8, 2.75, zF, { vidrio: VID, marco: MADERA, nx: 3, ny: 2 });
  caja(7.3, 8.25, 0, 2.4, zF - 0.07, zF, 'liso', 0x4a3023);
  ventana('frente', 8.75, 11.3, 0.8, 2.75, zF, { vidrio: VID, marco: MADERA, nx: 3, ny: 2 });
  caja(4.4, 6.9, 0.68, 0.8, zF - 0.14, zF, 'concreto', BLANCO2);
  caja(8.65, 11.4, 0.68, 0.8, zF - 0.14, zF, 'concreto', BLANCO2);

  // ---------- FRONT YARD AND STREET WALL ----------
  caja(0, W, 0, 0.08, 0, zF, 'concreto', 0x8b857b);
  caja(0, 0.18, 0, 2.3, 0, zF, 'liso', BLANCO);
  caja(W - 0.18, W, 0, 2.3, 0, zF, 'liso', BLANCO);
  // gate portal with its own tiled canopy
  caja(0, 1.2, 0, 2.5, 0, 0.3, 'liso', BLANCO);
  caja(3.9, 4.3, 0, 2.6, 0, 0.3, 'liso', BLANCO);
  caja(0.9, 4.3, 2.35, 2.62, 0, 0.3, 'liso', BLANCO2);
  caja(1.2, 3.9, 0.05, 2.35, 0.12, 0.2, 'metal', OSCURO);
  for (let i = 0; i < 14; i++) {
    const x = 1.25 + i * 0.194;
    caja(x, x + 0.06, 0.08, 2.35, 0.07, 0.13, 'metal', 0x43342b);
  }
  caja(1.2, 3.9, 1.15, 1.25, 0.05, 0.13, 'metal', 0x43342b);
  tejado(0.75, 4.45, 2.6, -0.4, 3.0, 0.4, 1);
  tejado(0.75, 4.45, 2.6, 1.1, 3.0, 0.4, 1);
  caja(0.75, 4.45, 2.96, 3.12, 0.3, 0.5, 'liso', CUMB);
  for (const x of [1.0, 2.5, 4.05]) {
    caja(x, x + 0.12, 2.5, 2.62, -0.38, 1.05, 'liso', MADERA);
  }
  // white wall with pillars and dark bars
  caja(4.3, W, 0, 1.3, 0, 0.2, 'liso', BLANCO);
  caja(4.3, W, 0, 0.3, -0.03, 0, 'concreto', ZOCALO);
  const pil = [6.05, 7.95, 9.85, 11.7];
  let prev = 4.3;
  for (const x of pil) {
    baranda('frente', prev, x, 1.3, 0.1, { alto: 1.0, color: OSCURO, cada: 0.16 });
    caja(x, x + 0.3, 0, 2.4, -0.04, 0.26, 'liso', BLANCO);
    caja(x - 0.04, Math.min(W, x + 0.34), 2.4, 2.48, -0.08, 0.3, 'liso', CUMB);
    prev = x + 0.3;
  }

  // ---------- BACK ----------
  ventana('fondo', 0.9, 3.1, 0.9, 2.6, zB, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 4.2, 7.6, 0.15, 2.6, zB, { vidrio: VID, marco: MADERA, nx: 4 });
  ventana('fondo', 8.9, 11.1, 0.9, 2.6, zB, { vidrio: VID, marco: MADERA, nx: 2 });
  caja(0, W, 0, 0.08, zB, D, 'concreto', 0x858076);
  caja(0, 0.18, 0, 2.5, zB, D, 'ladrillo', 0xa0654c);
  caja(W - 0.18, W, 0, 2.5, zB, D, 'ladrillo', 0xa0654c);
  caja(0, W, 0, 2.5, D - 0.18, D, 'ladrillo', 0xa0654c);
}
