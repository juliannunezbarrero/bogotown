export const medidas = { ancho: 13.5, fondo: 26.6, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e6, BLANCO2 = 0xd3d4d5, SUCIO = 0x8b8a84, REJA = 0xe9e8e6;
  const MADERA = 0x9c6338, MADERA2 = 0x6f4224, VIDRIO = 0x46525a, OSCURO = 0x3a4240;
  const TEJAS = [0xa8644a, 0x96563f, 0xb5745a, 0x874d3a, 0xa06a52, 0x7d4b3b];
  const X0 = 0.12, X1 = 13.38, ZF = 5.3;

  // ---------- Clay tile roofs ----------
  function tejas(x0, x1, za, ya, zb, yb, filas){
    inclinado(x0, x1, ya, za, yb, zb, 'liso', 0x7b4838);
    const n = Math.max(1, Math.round((x1 - x0) / 0.28)), w = (x1 - x0) / n;
    const sube = yb > ya;
    for (let r = 0; r < filas; r++){
      const t0 = r / filas, t1 = (r + 1) / filas;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const y0 = ya + (yb - ya) * t0 + (sube ? 0.05 : 0.01);
      const y1 = ya + (yb - ya) * t1 + (sube ? 0.01 : 0.05);
      for (let i = 0; i < n; i++){
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = TEJAS[(i * 7 + r * 11 + ((i * r) % 5)) % TEJAS.length];
        cuad([a, y0, z0], [m, y0 + 0.08, z0], [m, y1 + 0.08, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + 0.08, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.08, z1], 'liso', c);
      }
    }
  }

  // ---------- Front garden and forecourt ----------
  caja(X0, 5.3, 0, 0.07, 0.5, ZF, 'liso', 0x5c7040);
  caja(5.3, X1, 0, 0.05, 0.5, 7.0, 'concreto', 0xb9b9b3);

  // ---------- House massing ----------
  caja(X0, 5.6, 0, 3.25, ZF, 16.4, 'liso', BLANCO);
  caja(5.6, 8.1, 0, 3.25, 7.0, 16.4, 'liso', BLANCO2);
  caja(8.1, X1, 0, 3.25, ZF, 16.4, 'liso', BLANCO);
  caja(5.6, 8.1, 2.85, 3.25, ZF, 7.0, 'liso', BLANCO);
  caja(3.15, X1, 0, 3.1, 16.4, 19.4, 'liso', BLANCO2);
  caja(8.5, X1, 0, 2.9, 19.4, 26.5, 'liso', BLANCO2);
  techo(3.15, X1, 16.4, 19.4, 3.12, 'concreto', 0x9a9890);
  techo(8.5, X1, 19.4, 26.5, 2.92, 'concreto', 0x9a9890);

  // Eave, gutter and fascia
  caja(X0, X1, 3.02, 3.24, 4.85, ZF, 'liso', BLANCO);
  caja(X0, X1, 3.14, 3.27, 4.74, 4.87, 'metal', 0xc9cbcc);
  caja(8.3, 8.42, 0.05, 3.1, 5.18, 5.31, 'metal', 0xd5d6d6);

  // Main roof: right side is one slope, left side is stepped
  const yr = z => 3.27 + 0.35 * (z - 4.8);
  const RID = yr(12);
  const yu = z => 4.6 + (RID - 4.6) * (z - 7.6) / 4.4;
  tejas(8.4, X1, 4.8, yr(4.8), 12, RID, 10);
  tejas(X0, 8.4, 4.8, yr(4.8), 8.0, yr(8.0), 5);
  caja(X0, 8.4, 4.1, 4.58, 7.85, 8.05, 'liso', BLANCO);
  tejas(X0, 8.4, 7.6, 4.6, 12, RID, 6);
  tejas(X0, X1, 12, RID, 16.4, 3.3, 5);
  caja(X0, X1, RID - 0.05, RID + 0.13, 11.88, 12.12, 'liso', 0x965a45);

  // Gable walls
  for (const x of [X0, X1]){
    cuad([x, 3.2, 4.85], [x, RID, 12], [x, 3.3, 16.4], [x, 3.2, 16.4], 'liso', BLANCO2);
  }
  for (const x of [X0, 8.4]){
    cuad([x, yr(7.85), 7.85], [x, yu(7.85), 7.85], [x, RID, 12], [x, RID - 0.02, 12], 'liso', BLANCO);
  }

  // Grey flashing against the right party wall
  cuad([13.02, yr(4.8) + 0.12, 4.8], [X1, yr(4.8) + 0.18, 4.8],
       [X1, RID + 0.18, 12], [13.02, RID + 0.12, 12], 'concreto', 0xb4b5b0);
  cuad([13.02, yr(4.8), 4.8], [13.02, yr(4.8) + 0.12, 4.8],
       [13.02, RID + 0.12, 12], [13.02, RID, 12], 'concreto', 0xa5a69f);

  // ---------- Raised clerestory ----------
  const C0 = 9.1, C1 = 12.6;
  caja(C0, C1, 4.0, 5.16, 8.8, 12.05, 'liso', BLANCO);
  for (const x of [C0, C1]){
    cuad([x, 5.1, 8.8], [x, 5.3, 8.8], [x, 6.14, 12.05], [x, 5.1, 12.05], 'liso', BLANCO);
  }
  caja(C0, C1, 5.1, 6.1, 11.93, 12.05, 'liso', BLANCO2);
  caja(C0 - 0.1, C1 + 0.1, 5.04, 5.2, 8.42, 8.8, 'liso', BLANCO);
  tejas(C0 - 0.15, C1 + 0.1, 8.4, 5.2, 12.1, 6.17, 5);
  ventana('frente', C0 + 0.2, 10.75, 4.7, 5.02, 8.8, {vidrio: 0x2c3336, marco: BLANCO2, grosor: 0.04, nx: 3});
  ventana('frente', 10.95, C1 - 0.2, 4.7, 5.02, 8.8, {vidrio: 0x2c3336, marco: BLANCO2, grosor: 0.04, nx: 3});
  cuad([C1 - 0.05, 5.32, 8.4], [C1 + 0.4, 5.12, 8.5], [C1 + 0.4, 6.05, 12.1], [C1 - 0.05, 6.29, 12.1], 'metal', 0xa9aeac);
  caja(11.6, 11.7, 5.7, 6.42, 11.0, 11.1, 'metal', 0x6d6a64);

  // ---------- Chimney with tiled cap ----------
  caja(5.75, 6.4, 4.7, 6.08, 9.3, 9.95, 'liso', 0xd8d5cf);
  caja(5.68, 6.47, 6.08, 6.16, 9.23, 10.02, 'ladrillo', 0x9c5f48);
  for (let i = 0; i < 3; i++) caja(5.75 + i * 0.25, 5.9 + i * 0.25, 6.16, 6.3, 9.3, 9.95, 'ladrillo', 0x8b5140);
  inclinado(5.62, 6.53, 6.3, 9.17, 6.48, 9.62, 'liso', 0xa8644a);
  inclinado(5.62, 6.53, 6.48, 9.62, 6.3, 10.08, 'liso', 0x96563f);
  caja(5.68, 6.47, 6.27, 6.33, 9.22, 10.03, 'liso', 0x874d3a);

  // ---------- Skylight ----------
  caja(6.75, 8.15, 4.9, 5.72, 10.1, 11.4, 'metal', 0x8d9494);
  techo(6.82, 8.08, 10.17, 11.33, 5.74, 'vidrio', 0x8fa3ab);
  for (let i = 0; i < 4; i++) caja(6.75 + i * 0.45, 6.8 + i * 0.45, 5.7, 5.77, 10.1, 11.4, 'metal', 0xb9bdbc);

  // ---------- House front ----------
  ventana('frente', 0.8, 2.65, 0.85, 2.5, ZF, {vidrio: VIDRIO, marco: 0xf0f0ee, nx: 3});
  ventana('frente', 3.15, 5.0, 0.85, 2.5, ZF, {vidrio: VIDRIO, marco: 0xf0f0ee, nx: 3});
  caja(0.7, 2.75, 0.75, 0.84, 5.18, ZF, 'liso', BLANCO2);
  caja(3.05, 5.1, 0.75, 0.84, 5.18, ZF, 'liso', BLANCO2);
  // Recessed entrance
  pano('frente', 5.6, 8.1, 0.05, 2.85, 6.98, 'ladrillo', 0x7e4a35);
  caja(5.95, 6.95, 0.05, 2.3, 6.9, 7.0, 'liso', MADERA2);
  caja(6.8, 6.86, 1.0, 1.25, 6.85, 6.9, 'metal', 0xb9a878);
  ventana('frente', 7.1, 7.9, 0.3, 2.3, 6.97, {vidrio: VIDRIO, marco: BLANCO, ny: 2});
  // Wide timber garage front with high window strip
  caja(8.85, 12.95, 0.05, 2.4, 5.22, ZF, 'liso', MADERA);
  for (let i = 1; i < 10; i++) pano('frente', 8.85, 12.95, 0.05 + i * 0.235, 0.075 + i * 0.235, 5.21, 'liso', MADERA2);
  for (const x of [10.2, 11.58]) caja(x, x + 0.05, 0.05, 2.4, 5.19, 5.23, 'liso', MADERA2);
  ventana('frente', 8.85, 12.95, 2.48, 2.9, ZF, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.05, nx: 6});
  // White meter cabinet
  caja(9.5, 10.15, 0.05, 1.3, 4.5, 4.85, 'liso', 0xdfe1e2);
  pano('frente', 9.57, 10.08, 0.7, 1.2, 4.49, 'liso', 0xc6c9ca);

  // ---------- Back of the house ----------
  ventana('fondo', 0.7, 2.5, 0.9, 2.4, 16.4, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 3.8, 5.6, 0.1, 2.4, 19.4, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 6.1, 7.9, 0.9, 2.4, 19.4, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 9.2, 10.7, 0.9, 2.3, 26.5, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 11.3, 12.7, 0.9, 2.3, 26.5, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('izq', 20.6, 22.4, 0.9, 2.3, 8.5, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('izq', 23.4, 25.2, 0.9, 2.3, 8.5, {vidrio: VIDRIO, marco: BLANCO, nx: 2});

  // ---------- Street enclosure ----------
  const FZ0 = 0.52, FZ1 = 0.92, FM = 0.72;
  function pilar(x0, x1, z0, z1, h, remate){
    caja(x0, x1, 0, h, z0, z1, 'liso', BLANCO);
    for (let y = 0.4; y < h - 0.15; y += 0.4){
      pano('frente', x0 + 0.05, x1 - 0.05, y, y + 0.025, z0 - 0.006, 'liso', 0xb4b5b6);
    }
    if (remate){
      caja(x0, x1 + 0.05, h, h + 0.08, z0, z1 + 0.05, 'concreto', 0xb8b7b2);
      caja(x0 + 0.08, x1 - 0.08, h + 0.08, h + 0.16, z0 + 0.08, z1 - 0.08, 'concreto', SUCIO);
    }
  }
  pilar(0.12, 0.56, FZ0, FZ1, 2.4, true);
  pilar(0.12, 0.5, 3.0, 3.38, 2.4, true);
  pilar(5.1, 5.52, FZ0, FZ1, 2.2, false);
  pilar(8.5, 8.92, FZ0, FZ1, 2.2, false);
  pilar(12.98, X1, FZ0, FZ1, 2.2, false);
  pilar(13.0, X1, 3.0, 3.38, 2.4, true);
  // Intercom
  caja(8.67, 8.77, 1.3, 1.5, 0.5, 0.53, 'metal', 0x2d2f31);

  // Portal beam with raised blocks and weathered coping
  caja(5.08, X1, 2.2, 2.74, FZ0, FZ1, 'liso', BLANCO);
  caja(5.04, X1, 2.74, 2.81, 0.505, 0.98, 'liso', BLANCO2);
  caja(5.02, X1, 2.81, 2.89, 0.5, 1.0, 'concreto', SUCIO);
  rejilla(5.15, 13.32, 2.32, 2.6, 20, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, 0.514, 'liso', 0xc4c6c8);
    pano('frente', a + 0.02, b - 0.02, c + 0.025, d - 0.01, 0.508, 'liso', 0xf0f0f0);
  }, {margenX: 0.03, margenY: 0});

  // Fence facing the street: bars, spear tips, rails and base
  function reja(x0, x1, base, top, rieles, zocalo){
    if (zocalo) caja(x0, x1, 0, 0.2, 0.58, 0.86, 'concreto', 0xd6d6d3);
    for (const y of rieles) caja(x0, x1, y, y + 0.035, FM - 0.025, FM + 0.025, 'metal', 0xcfcac2);
    const n = Math.round((x1 - x0) / 0.19), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const x = x0 + (i + 0.5) * w;
      caja(x - 0.018, x + 0.018, base, top - 0.12, FM - 0.018, FM + 0.018, 'metal', REJA);
      cuad([x, top - 0.16, FM], [x - 0.04, top - 0.1, FM], [x, top, FM], [x + 0.04, top - 0.1, FM], 'metal', REJA);
    }
  }
  reja(0.56, 5.1, 0.15, 2.4, [0.3, 0.46, 2.06, 2.16], true);
  reja(5.56, 6.92, 0.05, 2.08, [0.12, 0.5, 1.7, 1.78], false);
  reja(6.98, 8.34, 0.05, 2.08, [0.12, 0.5, 1.7, 1.78], false);
  reja(8.92, 12.98, 0.1, 2.12, [0.28, 0.44, 1.72, 1.8], true);
  // Gate frames, dark post and lock plate
  for (const x of [5.52, 6.92]) caja(x, x + 0.05, 0.04, 2.2, 0.69, 0.75, 'metal', REJA);
  caja(8.34, 8.5, 0, 2.2, 0.62, 0.8, 'metal', OSCURO);
  caja(6.66, 7.2, 0.7, 1.12, 0.67, 0.71, 'metal', 0xe4e5e6);
  pano('frente', 6.9, 6.97, 0.88, 0.95, 0.665, 'metal', 0x25282a);

  // Side returns of the fence up to the house
  function rejaLado(x, z0, z1){
    caja(x - 0.1, x + 0.1, 0, 0.2, z0, z1, 'concreto', 0xd6d6d3);
    for (const y of [0.46, 2.1]) caja(x - 0.025, x + 0.025, y, y + 0.035, z0, z1, 'metal', 0xcfcac2);
    const n = Math.round((z1 - z0) / 0.19), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++){
      const z = z0 + (i + 0.5) * w;
      caja(x - 0.018, x + 0.018, 0.15, 2.28, z - 0.018, z + 0.018, 'metal', REJA);
      cuad([x, 2.24, z], [x, 2.3, z - 0.04], [x, 2.4, z], [x, 2.3, z + 0.04], 'metal', REJA);
    }
  }
  rejaLado(0.3, FZ1, 3.0);
  rejaLado(0.3, 3.38, ZF);
  rejaLado(13.2, FZ1, 3.0);
  rejaLado(13.2, 3.38, ZF);
}
