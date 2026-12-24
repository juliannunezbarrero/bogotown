export const medidas = { ancho: 26.3, fondo: 25.1, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, BLANCO2 = 0xd6d6d3, BANDA = 0xbcc0c9, AZUL = 0x1f3f94;
  const MARCO = 0x6f6a58, OSCURO = 0x23272c, REMATE = 0x3d4a57, CORTINA = 0x74818e;
  const W = 10.6, H = 8.3, ZB = 15.1;

  // ---------- MAIN VOLUME (front, two storeys, slightly oblique sides) ----------
  caja(0.56, W, 0, 7.85, 0.25, 15.0, 'liso', BLANCO);
  cuad([0, 0, 0], [0.54, 0, ZB], [0.54, H, ZB], [0, H, 0], 'liso', BLANCO2);
  cuad([W, 0, 0], [11.0, 0, ZB], [11.0, H, ZB], [W, H, 0], 'liso', BLANCO);
  cuad([0.54, 0, ZB], [11.0, 0, ZB], [11.0, H, ZB], [0.54, H, ZB], 'liso', BLANCO2);
  cuad([0, 7.9, 0], [W, 7.9, 0], [11.0, 7.9, ZB], [0.54, 7.9, ZB], 'concreto', 0x8d8d89);
  // parapet thickness and dark flashing
  caja(10.38, W, 7.85, H, 0, 15.0, 'liso', BLANCO);
  caja(10.34, W, H, H + 0.07, 0, 15.0, 'metal', REMATE);
  caja(0.56, 0.78, 7.85, H, 0.25, 15.0, 'liso', BLANCO2);
  caja(0.56, 0.8, H, H + 0.07, 0.25, 15.0, 'metal', REMATE);
  caja(0.56, 10.98, 7.85, H, 14.85, ZB, 'liso', BLANCO2);
  caja(0.56, 10.98, H, H + 0.07, 14.83, ZB, 'metal', REMATE);

  // ---------- FACADE: upper fascia ----------
  caja(0.01, W, 7.15, H, -0.22, 0.3, 'liso', BLANCO);
  caja(0.01, W, H, H + 0.08, -0.27, 0.34, 'metal', REMATE);

  // upper piers and sill
  caja(0.01, 0.75, 4.7, 7.15, 0, 0.25, 'liso', BLANCO);
  caja(10.1, W, 4.7, 7.15, 0, 0.25, 'liso', BLANCO);

  // upper ribbon window: 10 equal bays, with a transom row
  const u0 = 0.75, u1 = 10.1, paso = (u1 - u0) / 10;
  for (let i = 0; i < 10; i++) {
    const a = u0 + i * paso, b = a + paso;
    const claro = i < 2;
    ventana('frente', a, b, 4.7, 6.52, 0.2, {
      vidrio: claro ? 0x91a9b0 : (i === 7 ? 0x67767a : 0x3b4248), marco: MARCO, grosor: 0.045, saliente: 0.05 });
    ventana('frente', a, b, 6.52, 7.15, 0.2, {
      vidrio: claro ? 0x59636a : 0x40474e, marco: MARCO, grosor: 0.045, saliente: 0.05 });
  }
  caja(u0, u1, 4.66, 4.74, 0.1, 0.25, 'metal', MARCO);
  caja(u0, u1, 4.7, 7.15, 0.21, 0.25, 'liso', OSCURO);
  // open awning pane in the third bay
  const w0 = u0 + 2 * paso + 0.04, w1 = u0 + 3 * paso - 0.04;
  inclinado(w0, w1, 6.6, -0.12, 7.12, 0.14, 'vidrio', 0x7d8a90);
  caja(w0, w1, 6.57, 6.62, -0.14, 0.2, 'metal', MARCO);
  // small notice on the fifth bay
  pano('frente', u0 + 4 * paso + 0.25, u0 + 4 * paso + 0.7, 5.95, 6.2, 0.13, 'liso', 0xa9c4e2);

  // ---------- SIGN BAND ----------
  caja(0.01, W, 3.7, 4.7, -0.3, 0.3, 'liso', BANDA);
  caja(0.01, W, 3.66, 3.7, -0.3, 0.25, 'metal', 0x8b9098);
  pano('frente', 4.27, 4.3, 3.7, 4.7, -0.306, 'liso', 0x858a93);
  aviso('frente', 0.08, 2.5, 4.18, 4.54, -0.31, 'VIRREY SOLIS', { fondo: BANDA, tinta: AZUL });
  pano('frente', 0.1, 1.72, 4.06, 4.13, -0.312, 'liso', AZUL);
  aviso('frente', 1.76, 2.46, 3.99, 4.17, -0.311, 'I. P. S.', { fondo: BANDA, tinta: AZUL });
  // Virrey Solis logo: disc over an open V
  const cx = 2.98, cy = 4.42, r = 0.2, zl = -0.315;
  const pt = (k) => [cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), zl];
  for (let k = 0; k < 5; k++) cuad(pt(k), pt(k + 1), pt(11 - k), pt(12 - k), 'liso', AZUL);
  cuad([2.56, 4.35, zl], [2.76, 4.24, zl], [3.0, 4.06, zl], [2.94, 3.82, zl], 'liso', AZUL);
  cuad([2.94, 3.82, zl], [3.0, 4.06, zl], [3.22, 4.22, zl], [3.38, 4.2, zl], 'liso', AZUL);
  cuad([2.94, 3.81, zl - 0.004], [3.02, 3.8, zl - 0.004], [3.47, 4.2, zl - 0.004], [3.38, 4.2, zl - 0.004], 'liso', 0x3f8a58);
  // Salud Total
  aviso('frente', 5.4, 8.45, 4.05, 4.62, -0.31, 'SaludTotal', { fondo: BANDA, tinta: 0x1d46a0 });
  aviso('frente', 8.46, 8.92, 4.06, 4.2, -0.311, 'EPS-S', { fondo: BANDA, tinta: 0x1d46a0 });
  cuad([5.35, 3.91, zl], [8.9, 3.84, zl], [8.6, 3.93, zl], [5.7, 4.03, zl], 'liso', 0xe0b52c);
  cuad([5.9, 3.84, zl], [9.0, 3.78, zl], [8.8, 3.82, zl], [6.0, 3.88, zl], 'liso', 0xe0b52c);

  // ---------- GROUND FLOOR ----------
  caja(0.01, 0.75, 0, 3.7, 0, 0.25, 'liso', BLANCO);
  caja(3.3, 3.85, 0, 3.7, 0, 0.25, 'liso', BLANCO);
  caja(7.2, 7.75, 0, 3.7, 0, 0.25, 'liso', BLANCO);
  caja(10.0, W, 0, 3.7, 0, 0.25, 'liso', BLANCO);
  caja(0.75, 3.3, 0, 0.6, 0, 0.25, 'liso', BLANCO);
  caja(7.75, 10.0, 0, 0.6, 0, 0.25, 'liso', BLANCO);

  // barred shop windows, three bays each with a transom
  const vitrina = (a, b) => {
    const s = (b - a) / 3;
    for (let i = 0; i < 3; i++) {
      ventana('frente', a + i * s, a + (i + 1) * s, 0.6, 3.02, 0.24, { vidrio: 0x2b3133, marco: MARCO, grosor: 0.045, saliente: 0.08 });
      ventana('frente', a + i * s, a + (i + 1) * s, 3.02, 3.7, 0.24, { vidrio: 0x30373a, marco: MARCO, grosor: 0.045, saliente: 0.08 });
      for (let k = 1; k < 5; k++) {
        const x = a + i * s + k * s / 5;
        caja(x - 0.009, x + 0.009, 0.6, 3.7, 0.195, 0.25, 'metal', 0x4b4a42);
      }
    }
    caja(a, b, 0.56, 0.62, -0.04, 0.25, 'liso', BLANCO2);
  };
  vitrina(0.75, 3.3);
  vitrina(7.75, 10.0);

  // entrance: lintel, half-lowered roller shutter and glass doors
  caja(3.85, 7.2, 3.38, 3.7, -0.08, 0.25, 'metal', 0x5f6f7f);
  caja(3.85, 7.2, 2.4, 3.38, 0.12, 0.25, 'metal', CORTINA);
  for (let k = 0; k < 9; k++) {
    const y = 2.44 + k * 0.105;
    caja(3.92, 7.13, y, y + 0.055, 0.085, 0.12, 'metal', 0x8996a2);
  }
  caja(3.85, 7.2, 2.33, 2.42, 0.07, 0.25, 'metal', 0x4d5964);
  caja(3.85, 3.93, 0, 3.38, 0.04, 0.25, 'metal', 0x5f6f7f);
  caja(7.12, 7.2, 0, 3.38, 0.04, 0.25, 'metal', 0x5f6f7f);
  caja(3.93, 7.12, 0, 0.14, 0.05, 0.25, 'concreto', 0x8a8a86);
  ventana('frente', 3.93, 5.42, 0.14, 2.33, 0.23, { vidrio: 0x1e2326, marco: 0x4a4e52, grosor: 0.05 });
  ventana('frente', 5.42, 5.68, 0.14, 2.33, 0.23, { vidrio: 0x1e2326, marco: 0xaeb3b6, grosor: 0.05 });
  ventana('frente', 5.68, 7.12, 0.14, 2.33, 0.23, { vidrio: 0x1e2326, marco: 0x4a4e52, grosor: 0.05 });
  // door notices
  pano('frente', 4.3, 4.55, 1.5, 1.75, 0.14, 'liso', 0xc9d5e6);
  pano('frente', 4.34, 4.51, 1.56, 1.69, 0.136, 'liso', 0xb0474c);
  pano('frente', 4.65, 5.0, 1.42, 1.78, 0.14, 'liso', 0x3a74bd);
  pano('frente', 4.7, 4.95, 1.55, 1.59, 0.136, 'liso', 0xe6edf5);
  pano('frente', 5.08, 5.32, 1.5, 1.75, 0.14, 'liso', 0xc9d5e6);
  pano('frente', 5.12, 5.28, 1.56, 1.69, 0.136, 'liso', 0xb0474c);
  pano('frente', 6.45, 7.0, 1.25, 1.3, 0.14, 'liso', 0xd0733c);

  // blue access ramp
  inclinado(4.5, 7.0, 0.02, -1.2, 0.15, 0.06, 'metal', 0x3f6ca8);
  cuad([4.5, 0, -1.2], [4.5, 0, 0.06], [4.5, 0.15, 0.06], [4.5, 0.02, -1.2], 'metal', 0x31568a);
  cuad([7.0, 0, -1.2], [7.0, 0, 0.06], [7.0, 0.15, 0.06], [7.0, 0.02, -1.2], 'metal', 0x31568a);
  pano('frente', 4.5, 7.0, 0, 0.02, -1.2, 'metal', 0x31568a);
  cuad([5.73, 0.026, -1.2], [5.77, 0.026, -1.2], [5.77, 0.156, 0.06], [5.73, 0.156, 0.06], 'metal', 0x274670);

  // address plates on the left pier
  aviso('frente', 0.06, 0.68, 3.36, 3.62, -0.015, 'Av Carrera 45', { fondo: 0x1f5a44, tinta: 0xffffff });
  aviso('frente', 0.2, 0.62, 2.98, 3.14, -0.012, '162 52', { fondo: BLANCO, tinta: 0x55585c });
  pano('frente', 0.3, 0.5, 2.15, 2.4, -0.012, 'liso', 0xc9ccb8);

  // security camera and roof floodlight
  caja(0.42, 0.47, 6.5, 6.75, -0.08, 0, 'metal', 0x4a4a4a);
  caja(0.36, 0.62, 6.52, 6.63, -0.3, -0.07, 'metal', 0x33363a);
  caja(5.3, 5.35, 8.05, 8.12, -0.75, -0.2, 'metal', 0x3a3d40);
  caja(5.3, 5.35, 8.05, 8.3, -0.75, -0.7, 'metal', 0x3a3d40);
  caja(5.17, 5.48, 8.26, 8.46, -0.85, -0.65, 'metal', 0x2d3033);

  // ---------- ROOF: billboard perpendicular to the street ----------
  const px = 10.0, pz = 7.4, R = 0.23;
  caja(px - 0.45, px + 0.38, 7.85, 8.05, pz - 0.45, pz + 0.45, 'concreto', 0x9a9a96);
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
    const xa = px + R * Math.cos(a), za = pz + R * Math.sin(a);
    const xb = px + R * Math.cos(b), zb = pz + R * Math.sin(b);
    cuad([xa, 8.0, za], [xb, 8.0, zb], [xb, 13.8, zb], [xa, 13.8, za], 'metal', 0xd3d5d3);
  }
  caja(px - 0.2, px + 0.2, 13.6, 13.95, 0.4, 8.6, 'metal', 0xcfd1cf);
  for (let k = 0; k < 7; k++) {
    const z = 0.6 + k * 1.28;
    caja(px - 0.06, px + 0.06, 13.9, 14.3, z - 0.05, z + 0.05, 'metal', 0x8d9194);
  }
  caja(px - 0.26, px - 0.18, 14.2, 17.8, 0.3, 8.7, 'liso', 0x34383d);
  caja(px + 0.18, px + 0.26, 14.2, 17.8, 0.3, 8.7, 'liso', 0x34383d);
  pano('izq', 0.3, 8.7, 14.2, 14.36, px - 0.265, 'metal', 0xa9adb0);
  pano('der', 0.3, 8.7, 14.2, 14.36, px + 0.265, 'metal', 0xa9adb0);
  aviso('izq', 4.5, 6.0, 14.02, 14.36, px - 0.28, 'OUTDOOR', { fondo: 0xb9c9a8, tinta: 0x4c6b46 });
  for (let k = 0; k < 5; k++) {
    const y = 14.25 + k * 0.85;
    caja(px - 0.18, px + 0.18, y, y + 0.06, 0.34, 0.4, 'metal', 0x767b80);
    caja(px - 0.18, px + 0.18, y, y + 0.06, 8.6, 8.66, 'metal', 0x767b80);
  }
  caja(px - 0.18, px + 0.18, 14.2, 14.26, 0.3, 8.7, 'metal', 0x767b80);
  // lighting arms
  for (let k = 0; k < 4; k++) {
    const z = 1.3 + k * 2.1;
    caja(px - 1.4, px + 0.5, 13.92, 13.97, z - 0.025, z + 0.025, 'metal', 0x5b6064);
    caja(px - 1.5, px - 1.25, 13.95, 14.13, z - 0.14, z + 0.14, 'metal', 0x2d3033);
  }

  // TV antenna
  caja(8.6, 8.65, 7.85, 10.2, 5.0, 5.05, 'metal', 0x6c7074);
  caja(7.7, 9.3, 10.0, 10.04, 5.0, 5.04, 'metal', 0x6c7074);
  for (let k = 0; k < 6; k++) {
    const x = 7.75 + k * 0.29;
    caja(x, x + 0.025, 10.0, 10.03, 4.7, 5.35, 'metal', 0x6c7074);
  }
  // rooftop services
  caja(2.5, 4.3, 7.85, 9.0, 10.5, 12.5, 'liso', BLANCO2);
  techo(2.45, 4.35, 10.45, 12.55, 9.02, 'concreto', 0x858580);

  // rear windows of the main block, above the back shed
  ventana('fondo', 2.0, 4.6, 7.0, 7.7, ZB, { vidrio: 0x48545b, marco: MARCO, nx: 3 });
  ventana('fondo', 6.4, 9.0, 7.0, 7.7, ZB, { vidrio: 0x48545b, marco: MARCO, nx: 3 });

  // ---------- BACK VOLUME: low shed across the rear of the lot ----------
  const X0 = 0.92, X1 = 26.28, ZF = 25.0, ZM = 20.05, E = 5.3, C = 6.6;
  caja(X0, X1, 0, E, ZB, ZF, 'liso', BLANCO2);
  inclinado(X0, X1, E, ZB, C, ZM, 'metal', 0x8b8780);
  inclinado(X0, X1, C, ZM, E, ZF, 'metal', 0x858179);
  const hastial = (x) => {
    cuad([x, E - 0.1, ZB], [x, E - 0.1, ZM], [x, C, ZM], [x, E, ZB], 'liso', BLANCO2);
    cuad([x, E - 0.1, ZM], [x, E - 0.1, ZF], [x, E, ZF], [x, C, ZM], 'liso', BLANCO2);
  };
  hastial(X0);
  hastial(X1);
  // corrugation ribs and ridge
  for (let k = 0; k <= 32; k++) {
    const x = X0 + 0.05 + k * (X1 - X0 - 0.2) / 32;
    inclinado(x, x + 0.1, E + 0.025, ZB, C + 0.025, ZM, 'metal', 0x6f6b65);
    inclinado(x, x + 0.1, C + 0.025, ZM, E + 0.025, ZF, 'metal', 0x6a6660);
  }
  caja(X0, X1, C - 0.06, C + 0.06, ZM - 0.15, ZM + 0.15, 'metal', 0x77736c);
  // openings facing the interior of the block
  rejilla(12.2, 25.4, 2.9, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZB, { vidrio: 0x48545b, marco: MARCO, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  rejilla(1.6, 25.6, 3.0, 4.3, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: 0x48545b, marco: MARCO, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  pano('fondo', 12.6, 14.0, 0, 2.3, ZF + 0.02, 'metal', 0x65727d);
}
