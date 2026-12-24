export const medidas = { ancho: 20.8, fondo: 16.4, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9b6b52, LAD2 = 0x865843, CON = 0xa39c90, GRIS = 0x8d9296, OSC = 0x2b2d30;
  const VID = 0x4a5960, MAD = [0x8b7961, 0x786751, 0x9a8a72, 0x6b5b48, 0x857760];
  const W = 20.8, D = 16.4;

  // ---------- Ground floor ----------
  caja(0, W, 0, 3.3, 0.7, D, 'ladrillo', LAD);
  caja(0, W, 3.3, 3.75, 0, D, 'concreto', CON);
  const ejes = [0, 4.1, 8.2, 12.3, 16.4, 20.35];
  for (const x of ejes) caja(x, x + 0.45, 0, 3.3, 0, 0.7, 'ladrillo', LAD2);
  for (let i = 0; i < 5; i++) {
    const a = ejes[i] + 0.45, b = ejes[i + 1];
    caja(a, b, 0, 0.12, 0.1, 0.7, 'concreto', 0x77736c);
    caja(a, b, 2.75, 3.3, 0.45, 0.7, 'liso', 0x3a3a3a);
    if (i === 4) {
      // dark closed front at the right end
      caja(a, b, 0.12, 2.75, 0.5, 0.7, 'metal', 0x222326);
      for (let k = 1; k < 9; k++) caja(a, b, 0.12 + k * 0.29, 0.15 + k * 0.29, 0.47, 0.5, 'metal', 0x3a3c40);
    } else {
      const d = a + 1.15;
      ventana('frente', a + 0.05, d, 0.12, 2.72, 0.7, {vidrio: 0x2f3a40, marco: OSC, ny: 1});
      caja(d, b, 0.12, 0.6, 0.55, 0.7, 'ladrillo', LAD2);
      ventana('frente', d + 0.05, b - 0.05, 0.62, 2.72, 0.7, {vidrio: 0x3a474d, marco: OSC, nx: 3});
    }
  }

  // Awnings: red, blue, blue, green
  const toldos = [
    [0.3, 4.1, 0x8f3a34], [4.4, 8.2, 0x28509a],
    [8.4, 12.3, 0x2b4f91], [12.5, 17.6, 0x1f6b55]
  ];
  for (const [a, b, c] of toldos) {
    inclinado(a, b, 2.55, -1.3, 3.25, 0, 'liso', c);
    pano('frente', a, b, 2.3, 2.55, -1.3, 'liso', c);
    for (const x of [a, b]) {
      cuad([x, 2.55, -1.3], [x, 3.25, 0], [x, 2.55, 0], [x, 2.55, -1.3], 'liso', c);
      caja(x === a ? x : x - 0.05, x === a ? x + 0.05 : x, 2.5, 2.55, -1.3, 0.02, 'metal', 0x777777);
    }
  }
  // Blue sign box above the central awning
  caja(8.0, 11.6, 3.32, 4.05, -0.22, 0, 'liso', 0x3a6ea5);
  pano('frente', 8.15, 11.45, 3.45, 3.92, -0.23, 'liso', 0x5f8fbd);

  // ---------- Timber-slatted terrace screen ----------
  caja(0, 17, 3.75, 5.2, 0.16, 0.26, 'liso', 0x4d4336);
  const n = 84, paso = 17 / n;
  for (let i = 0; i < n; i++) {
    const h = 5.3 + ((i * 7) % 5) * 0.045;
    caja(i * paso + 0.015, (i + 1) * paso - 0.015, 3.75, h, 0.05, 0.16, 'liso', MAD[(i * 3 + (i % 4)) % 5]);
  }
  caja(0, 0.12, 3.75, 5.2, 0.26, 2.5, 'liso', 0x786751);
  techo(0.12, 17, 0.26, 2.5, 3.77, 'concreto', 0x837a6e);

  // ---------- Second floor, full depth ----------
  caja(0, 17, 3.75, 5.6, 2.5, D, 'ladrillo', LAD);
  caja(17, W, 3.75, 6.1, 0, D, 'ladrillo', LAD);
  caja(17, W, 6.1, 6.3, 0, D, 'concreto', CON);
  ventana('frente', 17.5, 20.4, 4.15, 5.75, 0, {vidrio: 0x66747a, marco: GRIS, nx: 4, ny: 2});
  // low roof and parapets
  techo(0.2, 17, 2.5, D - 0.2, 5.62, 'concreto', 0x77736d);
  caja(0, 0.2, 5.6, 6.0, 2.5, D, 'ladrillo', LAD2);
  caja(0.2, 17, 5.6, 6.0, D - 0.2, D, 'ladrillo', LAD2);
  caja(0.2, 4, 5.6, 6.0, 2.5, 2.7, 'ladrillo', LAD2);

  // ---------- Brick tower ----------
  const TX0 = 4, TX1 = 17.4, TZ0 = 2.5, TZ1 = 12;
  caja(TX0, TX1, 5.6, 9.2, TZ0, TZ1, 'ladrillo', LAD);
  techo(TX0 + 0.25, TX1 - 0.25, TZ0 + 0.25, TZ1 - 0.25, 9.22, 'concreto', 0x7d7871);
  caja(TX0, TX1, 9.2, 9.75, TZ0, TZ0 + 0.25, 'ladrillo', LAD);
  caja(TX0, TX1, 9.2, 9.75, TZ1 - 0.25, TZ1, 'ladrillo', LAD);
  caja(TX0, TX0 + 0.25, 9.2, 9.75, TZ0 + 0.25, TZ1 - 0.25, 'ladrillo', LAD);
  caja(TX1 - 0.25, TX1, 9.2, 9.75, TZ0 + 0.25, TZ1 - 0.25, 'ladrillo', LAD);
  caja(TX0 - 0.08, 13.2, 9.75, 9.85, TZ0 - 0.08, TZ0 + 0.3, 'ladrillo', LAD2);
  // stepped left corner
  caja(TX0 - 0.15, TX0 + 1.3, 5.6, 9.45, TZ0 - 0.2, TZ0, 'ladrillo', LAD2);

  // blank white billboard panel
  caja(5.9, 12.7, 7.35, 9.4, TZ0 - 0.16, TZ0, 'metal', 0x9a9a96);
  pano('frente', 6.0, 12.6, 7.45, 9.3, TZ0 - 0.17, 'liso', 0xdedfdb);

  // four small windows below it
  rejilla(7.4, 12.2, 5.95, 6.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, TZ0, {vidrio: 0x3b4245, marco: 0x5b4438, nx: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, TZ0 - 0.1, TZ0, 'ladrillo', LAD2);
  }, {margenX: 0.2, margenY: 0});

  // tall projecting brick pier
  caja(13.2, 16.6, 3.75, 10.85, 1.5, 5.2, 'ladrillo', LAD);
  caja(13.1, 16.7, 10.85, 11.0, 1.4, 5.3, 'ladrillo', LAD2);
  caja(13.1, 16.7, 9.75, 9.87, 1.42, 1.5, 'ladrillo', LAD2);

  // large galvanised duct on the right of the pier
  caja(16.75, 17.65, 6.0, 10.2, 1.75, 2.5, 'metal', 0xa3aaae);
  caja(16.6, 17.65, 10.2, 10.8, 1.75, 2.7, 'metal', 0x949ca1);
  for (let i = 0; i < 6; i++)
    caja(16.7, 17.7, 6.3 + i * 0.72, 6.36 + i * 0.72, 1.7, 2.5, 'metal', 0x7c8488);

  // chimney with cap behind the duct
  caja(16.5, 17.0, 9.2, 12.0, 3.4, 3.9, 'metal', 0x92989b);
  caja(16.3, 17.2, 12.0, 12.12, 3.2, 4.1, 'metal', 0x70777b);
  caja(16.4, 17.1, 12.12, 12.4, 3.3, 4.0, 'metal', 0x858c90);

  // ---------- Pyramidal roof lantern ----------
  const piramide = (x0, x1, z0, z1, y0, u0, u1, w0, w1, y1, mat, c) => {
    cuad([x0, y0, z0], [x1, y0, z0], [u1, y1, w0], [u0, y1, w0], mat, c);
    cuad([x1, y0, z0], [x1, y0, z1], [u1, y1, w1], [u1, y1, w0], mat, c);
    cuad([x1, y0, z1], [x0, y0, z1], [u0, y1, w1], [u1, y1, w1], mat, c);
    cuad([x0, y0, z1], [x0, y0, z0], [u0, y1, w0], [u0, y1, w1], mat, c);
  };
  piramide(7.6, 12.8, 4.2, 9.4, 9.2, 9.4, 11.0, 6.0, 7.6, 11.1, 'liso', 0xaaa28e);
  caja(9.4, 11.0, 11.1, 11.45, 6.0, 7.6, 'vidrio', 0x64747d);
  piramide(9.2, 11.2, 5.8, 7.8, 11.45, 10.1, 10.3, 6.7, 6.9, 12.0, 'metal', 0x66737d);

  // ---------- Satellite dish on the pier ----------
  const C = [14.7, 12.7, 3.1], N = [-0.351, 0.803, -0.482];
  const U = [-0.808, 0, 0.589];
  const V = [
    N[1] * U[2] - N[2] * U[1],
    N[2] * U[0] - N[0] * U[2],
    N[0] * U[1] - N[1] * U[0]
  ];
  const R = 1.7, S = 18;
  const pt = (r, t, h) => [0, 1, 2].map(k =>
    C[k] + r * (Math.cos(t) * U[k] + Math.sin(t) * V[k]) + h * N[k]);
  const radios = [0.08, 0.6, 1.15, R];
  const hondo = r => -0.5 + 0.5 * (r / R) * (r / R);
  for (let i = 0; i < S; i++) {
    const t0 = i / S * Math.PI * 2, t1 = (i + 1) / S * Math.PI * 2;
    for (let j = 0; j < 3; j++) {
      const r0 = radios[j], r1 = radios[j + 1];
      cuad(pt(r0, t0, hondo(r0)), pt(r1, t0, hondo(r1)), pt(r1, t1, hondo(r1)), pt(r0, t1, hondo(r0)),
        'metal', (i + j) % 2 ? 0x5b6064 : 0x666b6f);
    }
  }
  const ap = pt(0, 0, -0.5);
  caja(ap[0] - 0.12, ap[0] + 0.12, 11.0, ap[1] + 0.05, ap[2] - 0.12, ap[2] + 0.12, 'metal', 0x80868a);
  caja(ap[0] - 0.4, ap[0] + 0.4, 11.0, 11.15, ap[2] - 0.4, ap[2] + 0.4, 'metal', 0x70767a);
  const foco = pt(0, 0, 0.85);
  for (let i = 0; i < 3; i++) {
    const t = i * Math.PI * 2 / 3 + 0.4;
    cuad(pt(1.55, t - 0.02, hondo(1.55)), pt(1.55, t + 0.02, hondo(1.55)),
      [foco[0] + 0.03, foco[1], foco[2]], [foco[0] - 0.03, foco[1], foco[2]], 'metal', 0x4a4e51);
  }
  caja(foco[0] - 0.1, foco[0] + 0.1, foco[1] - 0.12, foco[1] + 0.1, foco[2] - 0.1, foco[2] + 0.1, 'metal', 0x4a4e51);

  // white ventilator beside the dish
  caja(15.7, 16.3, 11.0, 11.3, 1.8, 2.4, 'metal', 0xb9bcbc);
  caja(15.55, 16.45, 11.3, 11.65, 1.65, 2.55, 'metal', 0xd2d4d2);
  piramide(15.55, 16.45, 1.65, 2.55, 11.65, 15.85, 16.15, 1.95, 2.25, 11.85, 'metal', 0xc6c9c8);

  // ---------- Tower sides and back ----------
  for (let i = 0; i < 3; i++) {
    const z = 4.2 + i * 2.5;
    ventana('izq', z, z + 1.2, 6.7, 8.1, TX0, {vidrio: VID, marco: 0x5b4438, nx: 2});
    ventana('der', z + 1.1, z + 2.2, 6.9, 8.1, TX1, {vidrio: VID, marco: 0x5b4438, nx: 2});
  }
  rejilla(4.6, 16.8, 6.7, 8.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, TZ1, {vidrio: VID, marco: 0x5b4438, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // Rear facade, kept inside the lot
  rejilla(0.6, 20.2, 4.1, 5.3, 6, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, D - 0.001 + 0.001, 'vidrio', VID);
  }, {margenX: 0.7, margenY: 0});

  // roof equipment on the rear and right wings
  techo(17.45, W - 0.2, 0.2, D - 0.2, 6.32, 'concreto', 0x7d7871);
  caja(18.3, 19.8, 6.3, 7.2, 8, 9.6, 'metal', 0x9aa0a2);
  caja(7, 8.6, 5.6, 6.6, 13.2, 14.6, 'metal', 0x9aa0a2);
}
