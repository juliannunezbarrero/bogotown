export const medidas = { ancho: 12.0, fondo: 18.7, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4dc, BLANCO2 = 0xd8d5cb, ZOCALO = 0xb9b5aa;
  const TEJA = 0x9a6650, TEJA2 = 0x7a4c3b, CUMBRE = 0x86553f;
  const MADERA = 0x4a3226, OSCURO = 0x2b2523, VIDRIO = 0x2f3a42, REJA = 0x24211f;

  // sloped tile roof (constant x span) with raised tile rows
  function faldon(x0, x1, y0, z0, y1, z1, paso) {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    for (let x = x0 + paso / 2; x + 0.1 < x1; x += paso) {
      inclinado(x, x + 0.1, y0 + 0.03, z0, y1 + 0.03, z1, 'liso', TEJA2);
    }
  }
  // tiled canopy: solid timber base plus slope
  function alero(x0, x1, yb, yt, zf, zw) {
    caja(x0, x1, yb - 0.1, yb, zf, zw, 'liso', MADERA);
    faldon(x0, x1, yb, zf, yt, zw, 0.26);
    cuad([x0, yb, zf], [x0, yb, (zf + zw) / 2], [x0, yb, zw], [x0, yt, zw], 'liso', BLANCO2);
    cuad([x1, yb, zf], [x1, yb, (zf + zw) / 2], [x1, yb, zw], [x1, yt, zw], 'liso', BLANCO2);
  }
  // window bars
  function reja(a0, a1, y0, y1, z, n) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z - 0.1, z, 'metal', REJA);
    }
    caja(a0, a1, y0, y0 + 0.04, z - 0.11, z, 'metal', REJA);
    caja(a0, a1, y1 - 0.04, y1, z - 0.11, z, 'metal', REJA);
  }
  // arched window on the front
  function arco(a0, a1, y0, y1, p) {
    const r = (a1 - a0) / 2, cx = (a0 + a1) / 2, h = Math.min(r, 0.6), ys = y1 - h;
    ventana('frente', a0, a1, y0, ys, p, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const xa = cx - r * Math.cos(t0), xb = cx - r * Math.cos(t1);
      const ya = ys + h * Math.sin(t0), yb = ys + h * Math.sin(t1);
      cuad([xa, ys, p - 0.03], [xb, ys, p - 0.03], [xb, yb + 0.001, p - 0.03], [xa, ya + 0.001, p - 0.03], 'vidrio', VIDRIO);
      const k = 1.13;
      const xc = cx - r * k * Math.cos(t0), xd = cx - r * k * Math.cos(t1);
      const yc = ys + h * k * Math.sin(t0), yd = ys + h * k * Math.sin(t1);
      cuad([xa, ya, p - 0.05], [xb, yb, p - 0.05], [xd, yd, p - 0.05], [xc, yc, p - 0.05], 'liso', MADERA);
    }
    caja(cx - 0.03, cx + 0.03, ys, y1, p - 0.06, p, 'liso', MADERA);
  }

  // ===== MAIN TWO-STOREY VOLUME =====
  const F = 1.4;
  caja(0, 9.2, 0, 7.25, F, 10, 'liso', BLANCO);
  caja(0, 5.0, 0, 0.45, F - 0.05, F, 'concreto', ZOCALO);

  // main roof: gable on the left party wall, hip on the right
  const y0 = 7.3, yr = 9.0, zf = 0.9, zb = 10.4, zm = 5.65, xe = 9.6, xr = 6.2;
  caja(0, xe, 7.18, 7.3, zf, zb, 'liso', MADERA);
  cuad([0, y0, zf], [xe, y0, zf], [xr, yr, zm], [0, yr, zm], 'liso', TEJA);
  cuad([xe, y0, zb], [0, y0, zb], [0, yr, zm], [xr, yr, zm], 'liso', TEJA);
  cuad([xe, y0, zf], [xe, y0, zm], [xe, y0, zb], [xr, yr, zm], 'liso', TEJA);
  cuad([0, y0, zf], [0, y0, zm], [0, y0, zb], [0, yr, zm], 'liso', BLANCO);
  for (let x = 0.1; x < xe - 0.25; x += 0.27) {
    const t = x + 0.1 <= xr ? 1 : (xe - x - 0.1) / (xe - xr);
    const yy = y0 + (yr - y0) * t + 0.03;
    inclinado(x, x + 0.1, y0 + 0.03, zf, yy, zf + (zm - zf) * t, 'liso', TEJA2);
    cuad([x, y0 + 0.03, zb], [x + 0.1, y0 + 0.03, zb],
         [x + 0.1, yy, zb - (zb - zm) * t], [x, yy, zb - (zb - zm) * t], 'liso', TEJA2);
  }
  for (let z = zf + 0.25; z < zb - 0.3; z += 0.3) {
    const c = z + 0.05;
    const t = c < zm ? (c - zf) / (zm - zf) : (zb - c) / (zb - zm);
    const xx = xe - (xe - xr) * t, yy = y0 + (yr - y0) * t + 0.03;
    cuad([xe, y0 + 0.03, z], [xe, y0 + 0.03, z + 0.1], [xx, yy, z + 0.1], [xx, yy, z], 'liso', TEJA2);
  }
  caja(0, xr, yr - 0.08, yr + 0.08, zm - 0.12, zm + 0.12, 'liso', CUMBRE);
  // rafter ends under the front eave
  for (let x = 0.2; x < 9.4; x += 0.6) caja(x, x + 0.1, 7.06, 7.18, zf + 0.05, F, 'liso', MADERA);

  // chimney on the main roof
  caja(5.5, 6.15, 8.2, 9.75, 4.7, 5.35, 'liso', BLANCO);
  caja(5.42, 6.23, 9.75, 9.85, 4.62, 5.43, 'liso', TEJA2);
  caja(5.55, 6.1, 9.85, 10.05, 4.75, 5.3, 'liso', TEJA);

  // upper floor: pair of arched windows over a projecting ledge
  arco(0.9, 2.3, 5.5, 7.0, F);
  arco(2.7, 4.1, 5.5, 7.0, F);
  caja(0.65, 4.35, 4.9, 5.4, F - 0.45, F, 'liso', BLANCO);
  caja(0.6, 4.4, 5.4, 5.47, F - 0.5, F, 'liso', BLANCO2);

  // upper floor: dark timber balcony bay
  caja(6.7, 8.5, 4.55, 4.75, F - 0.6, F, 'liso', MADERA);
  pano('frente', 6.7, 8.5, 4.75, 7.1, F - 0.02, 'liso', MADERA);
  ventana('frente', 6.85, 8.35, 4.85, 6.95, F - 0.03, { vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 3 });
  baranda('frente', 6.7, 8.5, 4.75, F - 0.55, { alto: 0.95, color: MADERA, cada: 0.14 });
  baranda('izq', F - 0.55, F, 4.75, 6.73, { alto: 0.95, color: MADERA, cada: 0.14 });
  baranda('der', F - 0.55, F, 4.75, 8.47, { alto: 0.95, color: MADERA, cada: 0.14 });
  caja(6.7, 6.8, 4.75, 7.18, F - 0.58, F - 0.48, 'liso', MADERA);
  caja(8.4, 8.5, 4.75, 7.18, F - 0.58, F - 0.48, 'liso', MADERA);

  // ground floor left: tiled canopy and barred window
  alero(0.5, 4.6, 3.75, 4.3, F - 0.65, F);
  arco(1.7, 4.1, 1.4, 3.2, F);
  reja(1.7, 4.1, 1.4, 2.65, F, 12);
  caja(1.6, 4.2, 1.28, 1.4, F - 0.15, F, 'liso', BLANCO2);

  // entrance: dark timber door under its own canopy
  alero(4.8, 7.4, 3.85, 4.4, F - 0.7, F);
  caja(5.05, 5.2, 0, 3.35, F - 0.12, F, 'liso', BLANCO2);
  caja(7.1, 7.25, 0, 3.35, F - 0.12, F, 'liso', BLANCO2);
  caja(5.05, 7.25, 3.2, 3.38, F - 0.12, F, 'liso', BLANCO2);
  pano('frente', 5.2, 7.1, 0, 3.2, F - 0.02, 'liso', OSCURO);
  caja(5.2, 7.1, 0, 0.14, F - 0.35, F, 'concreto', ZOCALO);
  caja(5.3, 6.35, 0.14, 2.5, F - 0.08, F, 'liso', MADERA);
  for (let j = 0; j < 3; j++) {
    caja(5.42, 5.78, 0.3 + j * 0.73, 0.88 + j * 0.73, F - 0.11, F, 'liso', OSCURO);
    caja(5.87, 6.23, 0.3 + j * 0.73, 0.88 + j * 0.73, F - 0.11, F, 'liso', OSCURO);
  }
  ventana('frente', 6.45, 7.0, 0.2, 2.5, F - 0.02, { vidrio: VIDRIO, marco: MADERA, ny: 4 });
  ventana('frente', 5.3, 7.0, 2.6, 3.1, F - 0.02, { vidrio: VIDRIO, marco: MADERA, nx: 4 });

  // ===== PROJECTING SINGLE-STOREY WING, RIGHT =====
  const B = 0.6;
  caja(7.4, 9.2, 0, 3.3, B, F, 'liso', BLANCO);
  caja(9.2, 12, 0, 3.3, B, 5.7, 'liso', BLANCO);
  caja(7.4, 12, 0, 0.45, B - 0.05, B, 'concreto', ZOCALO);
  caja(7.4, 12, 3.2, 3.3, B - 0.35, B, 'liso', MADERA);
  faldon(7.4, 9.2, 3.3, B - 0.35, 3.8, F, 0.26);
  cuad([7.4, 3.3, 0.25], [7.4, 3.3, 0.8], [7.4, 3.3, F], [7.4, 3.8, F], 'liso', BLANCO);
  faldon(9.2, 12, 3.3, B - 0.35, 4.5, 2.95, 0.26);
  faldon(9.2, 12, 3.3, 5.7, 4.5, 2.95, 0.26);
  cuad([12, 3.3, 0.25], [12, 3.3, 2.95], [12, 3.3, 5.7], [12, 4.5, 2.95], 'liso', BLANCO);
  caja(9.2, 12, 4.44, 4.58, 2.84, 3.06, 'liso', CUMBRE);

  // barred, small-paned windows
  ventana('frente', 7.8, 9.8, 1.4, 2.8, B, { vidrio: VIDRIO, marco: BLANCO2, nx: 5, ny: 3 });
  reja(7.8, 9.8, 1.4, 2.8, B, 10);
  caja(7.7, 9.9, 1.28, 1.4, B - 0.15, B, 'liso', BLANCO2);
  ventana('frente', 10.35, 11.5, 1.4, 2.8, B, { vidrio: VIDRIO, marco: BLANCO2, nx: 3, ny: 3 });
  reja(10.35, 11.5, 1.4, 2.8, B, 6);
  caja(10.25, 11.6, 1.28, 1.4, B - 0.15, B, 'liso', BLANCO2);

  // right side of the main volume, above the wing and onto the patio
  ventana('der', 2.6, 3.8, 5.2, 6.6, 9.2, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  ventana('der', 6.4, 7.8, 5.0, 6.6, 9.2, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  ventana('der', 6.4, 8.6, 0.1, 2.5, 9.2, { vidrio: VIDRIO, marco: MADERA, nx: 3 });
  ventana('fondo', 9.8, 11.4, 0.1, 2.4, 5.7, { vidrio: VIDRIO, marco: MADERA, nx: 2 });

  // ===== REAR SINGLE-STOREY VOLUME =====
  caja(0, 8.4, 0, 3.3, 10, 14.7, 'liso', BLANCO2);
  techo(0, 8.4, 10, 14.7, 3.32, 'concreto', 0x99948a);
  caja(0, 8.4, 3.3, 3.6, 14.5, 14.7, 'liso', BLANCO2);
  caja(0, 0.2, 3.3, 3.6, 10, 14.5, 'liso', BLANCO2);
  for (let i = 0; i < 3; i++) {
    const a = 0.8 + i * 2.5;
    ventana('fondo', a, a + 1.6, 0.9, 2.4, 14.7, { vidrio: VIDRIO, marco: MADERA, nx: 2 });
    ventana('fondo', a + 0.1, a + 1.5, 5.0, 6.5, 10, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  }

  // ===== REAR TWO-STOREY WING =====
  caja(8.4, 12, 0, 6.4, 11.5, 17.4, 'liso', BLANCO);
  faldon(8.4, 12, 6.4, 11.5, 7.6, 14.45, 0.28);
  faldon(8.4, 12, 6.4, 17.4, 7.6, 14.45, 0.28);
  cuad([8.4, 6.4, 11.5], [8.4, 6.4, 14.45], [8.4, 6.4, 17.4], [8.4, 7.6, 14.45], 'liso', BLANCO);
  cuad([12, 6.4, 11.5], [12, 6.4, 14.45], [12, 6.4, 17.4], [12, 7.6, 14.45], 'liso', BLANCO);
  caja(8.4, 12, 7.54, 7.68, 14.34, 14.56, 'liso', CUMBRE);
  ventana('frente', 9.7, 11.5, 0.1, 2.4, 11.5, { vidrio: VIDRIO, marco: MADERA, nx: 3 });
  ventana('frente', 9.8, 11.4, 4.3, 5.7, 11.5, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  ventana('fondo', 9.4, 11.0, 4.3, 5.7, 17.4, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2 });
  // second chimney
  caja(10.55, 11.2, 6.4, 9.4, 13.1, 13.75, 'liso', BLANCO);
  caja(10.47, 11.28, 9.4, 9.5, 13.02, 13.83, 'liso', TEJA2);
  caja(10.6, 11.15, 9.5, 9.7, 13.15, 13.7, 'liso', TEJA);

  // small service annex at the back of the lot
  caja(9.8, 12, 0, 2.7, 17.4, 18.55, 'liso', BLANCO2);
  techo(9.8, 12, 17.4, 18.55, 2.72, 'concreto', 0x99948a);
  pano('fondo', 10.4, 11.3, 0, 2.1, 18.57, 'liso', MADERA);
}
