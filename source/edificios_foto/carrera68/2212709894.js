export const medidas = { ancho: 11.5, fondo: 23.3, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4df, CREMA = 0xcfc8b4, NARANJA = 0xd9683f, NARANJA2 = 0xb9512f;
  const GRIS = 0x9b9d9c, MARCO = 0xe9ebea, VID = 0x5d6b73, REJA = 0xf0efe9, SUCIO = 0xa9a292;
  const ZF = 0.4;   // single-storey front extension
  const ZU = 4.8;   // upper floor, set back

  // ---------- Massing ----------
  caja(0, 11.5, 0, 2.95, ZF, ZU, 'liso', NARANJA);
  caja(0, 11.5, 0, 5.6, ZU, 18.5, 'liso', BLANCO);
  caja(0, 8.3, 0, 5.6, 18.5, 23.3, 'liso', CREMA);
  caja(0, 11.5, 0, 0.3, ZF - 0.05, ZF, 'concreto', 0x8d8780);

  // Front extension roof and fascia
  caja(0, 11.5, 2.95, 3.12, ZF - 0.4, ZU, 'concreto', 0xc9cbc8);
  caja(0, 11.5, 2.72, 2.95, ZF - 0.06, ZF, 'liso', NARANJA2);

  // ---------- Orange ground floor ----------
  function reja(a0, a1, y0, y1) {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: 0x4e565a, marco: REJA, grosor: 0.09, saliente: 0.07});
    const z0 = ZF - 0.12, z1 = ZF - 0.07;
    const n = Math.max(3, Math.round((a1 - a0) / 0.24));
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.02 + (a1 - a0 - 0.04) * i / n;
      caja(x - 0.018, x + 0.018, y0, y1, z0, z1, 'metal', REJA);
    }
    for (let k = 0; k < 4; k++) {
      const y = y0 + 0.03 + (y1 - y0 - 0.06) * k / 3;
      caja(a0, a1, y - 0.02, y + 0.02, z0, z1, 'metal', REJA);
    }
    // decorative arches in the ironwork
    const arcos = Math.max(1, Math.round((a1 - a0) / 1.2));
    const w = (a1 - a0) / arcos, seg = 8, za = ZF - 0.125;
    for (let a = 0; a < arcos; a++) {
      const cx = a0 + w * (a + 0.5), r = w / 2 - 0.04, base = y1 - 0.65;
      for (let s = 0; s < seg; s++) {
        const t0 = Math.PI * s / seg, t1 = Math.PI * (s + 1) / seg;
        const p = (rr, t) => [cx + rr * Math.cos(t), base + rr * Math.sin(t) * 0.55 / r, za];
        cuad(p(r, t0), p(r, t1), p(r - 0.07, t1), p(r - 0.07, t0), 'metal', REJA);
      }
    }
  }
  reja(0.7, 4.3, 0.75, 2.5);
  reja(8.0, 10.8, 0.75, 2.5);
  caja(0.6, 4.4, 0.63, 0.75, ZF - 0.14, ZF, 'concreto', 0xd8d4ca);
  caja(7.9, 10.9, 0.63, 0.75, ZF - 0.14, ZF, 'concreto', 0xd8d4ca);

  // Entrance
  caja(5.2, 7.1, 0, 2.55, ZF - 0.08, ZF, 'liso', REJA);
  caja(5.3, 6.35, 0.05, 2.15, ZF - 0.12, ZF - 0.08, 'metal', 0x8b4330);
  for (let i = 0; i < 3; i++) {
    caja(5.42, 6.23, 0.2 + i * 0.65, 0.72 + i * 0.65, ZF - 0.145, ZF - 0.12, 'metal', 0x9e5039);
  }
  ventana('frente', 6.45, 7.0, 0.5, 2.15, ZF - 0.08, {vidrio: VID, marco: REJA, grosor: 0.05, ny: 3});
  ventana('frente', 5.3, 7.0, 2.2, 2.5, ZF - 0.08, {vidrio: VID, marco: REJA, grosor: 0.04, nx: 3});

  // Pilasters
  for (const x of [0, 4.6, 7.4, 11.2]) {
    caja(x, x + 0.3, 0, 2.95, ZF - 0.08, ZF, 'liso', NARANJA2);
  }

  // ---------- Second floor ----------
  // left window
  ventana('frente', 0.5, 2.9, 3.8, 5.3, ZU, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 2});
  caja(0.4, 3.0, 3.68, 3.8, ZU - 0.14, ZU, 'concreto', 0xd2d2cc);
  // central projecting bay
  const B0 = 3.6, B1 = 7.9, ZB = ZU - 0.7;
  caja(B0, B1, 3.4, 5.6, ZB, ZU, 'liso', BLANCO);
  ventana('frente', B0 + 0.08, B1 - 0.08, 3.72, 5.42, ZB, {vidrio: 0x69757b, marco: 0xc6cacb, grosor: 0.08, nx: 7});
  caja(B0 + 0.08, B1 - 0.08, 4.98, 5.03, ZB - 0.05, ZB, 'metal', 0xc6cacb);
  ventana('izq', ZB + 0.06, ZU - 0.04, 3.72, 5.42, B0, {vidrio: VID, marco: 0xc6cacb, grosor: 0.05});
  ventana('der', ZB + 0.06, ZU - 0.04, 3.72, 5.42, B1, {vidrio: VID, marco: 0xc6cacb, grosor: 0.05});
  caja(B0 - 0.06, B1 + 0.06, 3.4, 3.52, ZB - 0.06, ZU, 'concreto', 0xc5c6c2);
  // right window
  ventana('frente', 8.35, 11.1, 3.8, 5.3, ZU, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: 5, ny: 2});
  caja(8.25, 11.2, 3.68, 3.8, ZU - 0.14, ZU, 'concreto', 0xd2d2cc);

  // Eave
  caja(0, 11.5, 5.6, 5.8, ZB - 0.35, 10, 'concreto', 0xb9bcbb);
  caja(0, 11.5, 5.68, 5.84, ZB - 0.42, ZB - 0.35, 'metal', 0xd9dbd9);

  // ---------- Sloped front roof ----------
  const R0 = ZB - 0.35;
  inclinado(0, 11.5, 5.81, R0, 6.65, 10, 'concreto', GRIS);
  for (let i = 0; i <= 11; i++) {
    const x = 0.05 + i * 1.02;
    cuad([x, 5.83, R0], [x + 0.07, 5.83, R0], [x + 0.07, 6.67, 10], [x, 6.67, 10], 'concreto', 0x858887);
  }
  for (const x of [0, 11.5]) {
    cuad([x, 5.8, R0], [x, 5.8, 10], [x, 6.65, 10], [x, 5.81, R0], 'liso', SUCIO);
  }
  // Weathered party parapets
  caja(11.3, 11.5, 5.8, 6.5, 5.4, 7.8, 'concreto', CREMA);
  caja(11.3, 11.5, 5.8, 7.2, 7.8, 10, 'concreto', CREMA);
  caja(0, 0.18, 5.8, 6.7, 6.4, 10, 'concreto', CREMA);

  // ---------- Set-back third floor ----------
  caja(1.6, 11.5, 5.6, 8.1, 10, 18.5, 'concreto', CREMA);
  caja(0, 1.6, 5.6, 6.65, 10, 10.2, 'concreto', CREMA);
  caja(1.45, 11.5, 8.1, 8.25, 9.75, 18.5, 'concreto', 0xb4ada0);
  ventana('frente', 2.3, 4.3, 6.85, 7.8, 10, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 6.3, 8.5, 6.85, 7.8, 10, {vidrio: VID, marco: MARCO, nx: 3});
  // aged stains and exposed masonry on the side wall
  pano('der', 10.6, 13.6, 7.35, 8.1, 11.51 - 0.01 + 0, 'concreto', SUCIO);
  ventana('izq', 12, 13.6, 6.8, 7.8, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  baranda('izq', 10.2, 18.5, 5.6, 0.08, {alto: 0.95, color: 0x777b7b, cada: 0.25});

  // Roof parapet and water tank
  caja(1.6, 11.5, 8.25, 8.45, 18.3, 18.5, 'concreto', CREMA);
  caja(11.3, 11.5, 8.25, 8.45, 10, 18.3, 'concreto', CREMA);
  caja(7.6, 9.4, 8.25, 8.45, 11.2, 13, 'concreto', 0x8f8b83);
  const tx = 8.5, tz = 12.1, N = 12;
  for (let i = 0; i < N; i++) {
    const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
    const p = (r, t, y) => [tx + r * Math.cos(t), y, tz + r * Math.sin(t)];
    cuad(p(0.7, a, 8.45), p(0.7, b, 8.45), p(0.65, b, 9.35), p(0.65, a, 9.35), 'liso', 0x25282a);
    cuad(p(0.65, a, 9.35), p(0.65, b, 9.35), p(0.2, b, 9.6), p(0.2, a, 9.6), 'liso', 0x303436);
    cuad(p(0.2, a, 9.6), p(0.2, b, 9.6), [tx, 9.6, tz], [tx, 9.6, tz], 'liso', 0x303436);
  }

  // ---------- Rear ----------
  caja(0, 8.3, 5.6, 5.75, 18.5, 23.3, 'concreto', GRIS);
  caja(0, 8.3, 5.75, 6.15, 23.12, 23.3, 'concreto', CREMA);
  caja(0, 0.18, 5.75, 6.15, 18.5, 23.12, 'concreto', CREMA);
  caja(8.12, 8.3, 5.75, 6.15, 18.5, 23.12, 'concreto', CREMA);
  // openings kept inside the lot line
  rejilla(0.5, 7.8, 0.5, 5.4, 3, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1, 23.24, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06});
    pano('fondo', a0, a1, y0 + 0.4, y1, 23.3, 'vidrio', VID);
  }, {margenX: 0.4, margenY: 0.3});
  ventana('fondo', 9.0, 10.9, 3.8, 5.1, 18.5 - 0.06, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 9.0, 10.9, 3.8, 5.1, 18.5, 'vidrio', VID);
  pano('fondo', 9.3, 10.3, 0.05, 2.15, 18.5, 'metal', 0x7c8082);
  pano('fondo', 3.2, 5.2, 6.8, 7.8, 18.5, 'vidrio', VID);
}
