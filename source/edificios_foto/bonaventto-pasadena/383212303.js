export const medidas = { ancho: 12, fondo: 20, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2dcd0, CREMA = 0xd9cfb8, ZOCALO = 0xb5aa98;
  const TEJAS = [0xa8674a, 0x96583f, 0xb67a5a, 0x8a5542, 0xa06f55];
  const MADERA = 0x4b3426, NEGRO = 0x24221f, VID = 0x46545a;

  // ---------- paved courtyard joining garden wall and house ----------
  caja(0, 12, 0, 0.06, 0.1, 3.3, 'concreto', 0x8d897c);

  // ---------- street wall with arched openings ----------
  const w0 = 0.1, w1 = 0.35, H = 2.15;
  const sill = 0.58, spring = 1.42, rise = 0.46, half = 0.64;
  const centros = [2.95, 5.65, 8.35, 11.0];
  // gate at the left end
  caja(0, 0.3, 0, H, w0, w1, 'concreto', BLANCO);
  caja(0.3, 1.4, 2.0, H, w0, w1, 'concreto', BLANCO);
  caja(0.3, 1.4, 0, 2.0, 0.17, 0.25, 'liso', 0x6b4a38);
  for (let i = 1; i < 6; i++) {
    const x = 0.3 + i * 1.1 / 6;
    caja(x - 0.012, x + 0.012, 0.05, 1.97, 0.15, 0.18, 'liso', MADERA);
  }
  caja(1.22, 1.27, 0.95, 1.1, 0.11, 0.18, 'metal', 0xa39a80);
  let px = 1.4;
  for (const c of centros) {
    const a = c - half, b = c + half;
    caja(px, a, 0, H, w0, w1, 'concreto', BLANCO);
    caja(a, b, 0, sill, w0, w1, 'concreto', BLANCO);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const xa = a + (b - a) * i / n, xb = a + (b - a) * (i + 1) / n;
      const u = ((xa + xb) / 2 - c) / half;
      const y = spring + rise * Math.sqrt(Math.max(0, 1 - u * u));
      caja(xa, xb, y, H, w0, w1, 'concreto', BLANCO);
    }
    px = b;
  }
  caja(px, 12, 0, H, w0, w1, 'concreto', BLANCO);
  // weathered base, slightly proud of the wall
  caja(1.4, 12, 0, 0.16, 0.07, 0.12, 'concreto', ZOCALO);

  // side garden walls up to the house
  caja(0, 0.2, 0, H, w1, 3.25, 'concreto', BLANCO);
  caja(11.8, 12, 0, H, w1, 3.25, 'concreto', BLANCO);
  caja(0, 0.24, H, H + 0.08, 0.5, 3.25, 'liso', TEJAS[0]);
  caja(11.76, 12, H, H + 0.08, 0.5, 3.25, 'liso', TEJAS[0]);

  // clay tile coping
  caja(0, 12, H, H + 0.09, -0.04, 0.48, 'liso', 0x7d4c3a);
  const nt = 50, tw = 12 / nt;
  for (let i = 0; i < nt; i++) {
    const a = i * tw, b = a + tw, m = (a + b) / 2;
    const col = TEJAS[(i * 7 + (i % 3)) % 5];
    const zr = 0.22, yr = H + 0.24;
    for (const ze of [-0.14, 0.56]) {
      const ye = H + 0.02;
      cuad([a, ye, ze], [m, ye + 0.12, ze], [m, yr + 0.1, zr], [a, yr, zr], 'liso', col);
      cuad([m, ye + 0.12, ze], [b, ye, ze], [b, yr, zr], [m, yr + 0.1, zr], 'liso', col);
    }
  }

  // ---------- two-storey house behind the garden ----------
  const F = 3.2, B = 11.5, T = 5.69;
  caja(0, 12, 0, T, F, B, 'concreto', CREMA);
  caja(0.2, 11.8, 0, 0.4, F - 0.04, F + 0.02, 'concreto', ZOCALO);
  caja(0, 12, 2.78, 2.92, F - 0.08, F + 0.02, 'liso', BLANCO);

  // gabled tile roof
  const e0 = 2.8, e1 = 11.9, zr = 7.35, ye = 5.5, yr = 7.7;
  const faldon = (ze) => {
    inclinado(0, 12, ye, ze, yr, zr, 'liso', 0x87503c);
    const n = 40, w = 12 / n;
    for (let i = 0; i < n; i++) {
      const a = i * w, b = a + w, m = (a + b) / 2;
      const col = TEJAS[(i * 3 + (i % 4)) % 5];
      cuad([a, ye + 0.01, ze], [m, ye + 0.1, ze], [m, yr + 0.1, zr], [a, yr + 0.01, zr], 'liso', col);
      cuad([m, ye + 0.1, ze], [b, ye + 0.01, ze], [b, yr + 0.01, zr], [m, yr + 0.1, zr], 'liso', col);
    }
  };
  faldon(e0);
  faldon(e1);
  caja(0, 12, yr - 0.03, yr + 0.14, zr - 0.12, zr + 0.12, 'liso', 0x935a43);
  // eaves
  caja(0, 12, ye - 0.12, ye, e0, e0 + 0.08, 'liso', MADERA);
  caja(0, 12, ye - 0.12, ye, e1 - 0.08, e1, 'liso', MADERA);
  caja(0, 12, ye - 0.05, ye, e0 + 0.08, F + 0.02, 'liso', 0x6a4c39);
  caja(0, 12, ye - 0.05, ye, B - 0.02, e1 - 0.08, 'liso', 0x6a4c39);
  for (let i = 0; i < 20; i++) {
    const x = 0.25 + i * 0.6;
    caja(x, x + 0.08, ye - 0.15, ye - 0.04, e0 + 0.06, F + 0.02, 'liso', MADERA);
  }
  // gable ends
  for (const x of [0, 12]) {
    cuad([x, T, F], [x, T, B], [x, yr, zr], [x, (T + yr) / 2, (F + zr) / 2], 'concreto', CREMA);
  }

  // front windows
  const hueco = (a, b, y0, y1, nx, ny) => {
    ventana('frente', a, b, y0, y1, F, { vidrio: VID, marco: 0xeeeae0, nx, ny });
    caja(a - 0.1, b + 0.1, y0 - 0.1, y0, F - 0.13, F + 0.02, 'concreto', BLANCO);
  };
  rejilla(0.5, 11.5, 3.65, 5.0, 4, 1, (a0, a1, y0, y1) => {
    hueco(a0, a1, y0, y1, 3, 1);
  }, { margenX: 0.45, margenY: 0 });
  hueco(2.4, 4.9, 0.85, 2.35, 3, 1);
  hueco(5.6, 8.1, 0.85, 2.35, 3, 1);
  hueco(8.8, 11.3, 0.85, 2.35, 3, 1);
  // black window grilles on the ground floor
  for (const a of [2.4, 5.6, 8.8]) {
    for (let i = 0; i <= 10; i++) {
      const x = a + 0.03 + i * 0.244;
      caja(x - 0.012, x + 0.012, 0.8, 2.38, F - 0.12, F - 0.095, 'metal', NEGRO);
    }
    caja(a, a + 2.5, 0.83, 0.87, F - 0.12, F + 0.01, 'metal', NEGRO);
    caja(a, a + 2.5, 2.34, 2.38, F - 0.12, F + 0.01, 'metal', NEGRO);
  }
  // entrance door, aligned with the gate
  caja(0.55, 1.75, 0, 2.35, F - 0.06, F + 0.02, 'liso', BLANCO);
  caja(0.65, 1.65, 0.06, 2.25, F - 0.1, F, 'liso', MADERA);
  caja(0.45, 1.85, 0, 0.14, F - 0.45, F, 'concreto', 0x9c5f49);
  inclinado(0.35, 1.95, 2.48, F - 0.6, 2.76, F, 'liso', TEJAS[0]);
  caja(0.35, 1.95, 2.4, 2.48, F - 0.6, F + 0.01, 'liso', MADERA);

  // rear elevation
  for (const a of [4.9, 7.3, 9.7]) {
    ventana('fondo', a, a + 1.5, 3.65, 4.95, B, { vidrio: VID, marco: 0xeeeae0, nx: 2 });
  }
  ventana('fondo', 0.9, 2.3, 4.25, 5.1, B, { vidrio: VID, marco: 0xeeeae0, nx: 2 });
  ventana('fondo', 4.8, 7.2, 0.1, 2.3, B, { vidrio: VID, marco: 0xeeeae0, nx: 3 });
  ventana('fondo', 8.4, 10.6, 0.9, 2.3, B, { vidrio: VID, marco: 0xeeeae0, nx: 2 });

  // brick chimney
  caja(9.2, 10.0, 6.3, 8.2, 8.3, 8.9, 'ladrillo', 0x9a6248);
  caja(9.1, 10.1, 8.2, 8.32, 8.2, 9.0, 'concreto', 0xa77a5e);
  caja(9.4, 9.8, 8.32, 8.4, 8.45, 8.75, 'liso', NEGRO);

  // ---------- narrow single-storey rear wing ----------
  const WZ = 19.5, WX = 3.85, h0 = 3.9, h1 = 2.95, zf = 19.8;
  const hw = h0 + (h1 - h0) * (WZ - B) / (zf - B);
  caja(0, WX, 0, hw - 0.01, B, WZ, 'concreto', BLANCO);
  for (const x of [0, WX]) {
    cuad([x, hw - 0.01, B], [x, hw - 0.01, WZ], [x, hw, WZ], [x, h0, B], 'concreto', BLANCO);
  }
  inclinado(0, 4.05, h0, B, h1, zf, 'liso', 0x87503c);
  for (let i = 0; i < 14; i++) {
    const w = 4.05 / 14, a = i * w, b = a + w, m = (a + b) / 2;
    const col = TEJAS[(i * 3 + 1) % 5];
    cuad([a, h0 + 0.01, B], [m, h0 + 0.09, B], [m, h1 + 0.09, zf], [a, h1 + 0.01, zf], 'liso', col);
    cuad([m, h0 + 0.09, B], [b, h0 + 0.01, B], [b, h1 + 0.01, zf], [m, h1 + 0.09, zf], 'liso', col);
  }
  caja(0, 4.05, h1 - 0.1, h1, WZ - 0.02, zf, 'liso', MADERA);
  for (const z of [12.6, 15.0, 17.4]) {
    ventana('der', z, z + 1.4, 0.95, 2.25, WX, { vidrio: VID, marco: 0xeeeae0, nx: 2 });
  }
  ventana('fondo', 1.2, 2.7, 0.95, 2.25, WZ, { vidrio: VID, marco: 0xeeeae0, nx: 2 });
}
