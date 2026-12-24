export const medidas = { ancho: 16.1, fondo: 24.7, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e2de, FB = 0xd8d5cf, AZ = 0x2a43ae, AZ2 = 0x3f5fcb, GR = 0x8d9092,
        OSC = 0x24282c, VID = 0x38444c, MET = 0xb9bdc0, CEL = 0x3f9fc6, LAD = 0xa4553f;

  // ---------- helpers ----------
  const P = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];
  const anillo = (cara, ca, cy, p, r0, r1, col, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI * 2, t1 = (i + 1) / n * Math.PI * 2;
      cuad(P(cara, ca + r0 * Math.cos(t0), cy + r0 * Math.sin(t0), p),
           P(cara, ca + r1 * Math.cos(t0), cy + r1 * Math.sin(t0), p),
           P(cara, ca + r1 * Math.cos(t1), cy + r1 * Math.sin(t1), p),
           P(cara, ca + r0 * Math.cos(t1), cy + r0 * Math.sin(t1), p), 'liso', col);
    }
  };
  // barred semi-basement window
  const reja = (cara, a0, a1, y0, y1, p, nx) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: 0x2b3135, marco: 0x9a9d9f, nx: nx, ny: 1 });
    const n = Math.round((a1 - a0) / 0.17);
    const b = (u0, u1, v0, v1) => cara === 'frente'
      ? caja(u0, u1, v0, v1, p - 0.08, p, 'metal', 0xc9ccce)
      : caja(p - 0.08, p, v0, v1, u0, u1, 'metal', 0xc9ccce);
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      b(a - 0.012, a + 0.012, y0, y1);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      b(a0, a1, y - 0.012, y + 0.012);
    }
  };

  // ---------- semi-basement ----------
  caja(1.6, 6.5, 0, 1.9, 0, 24.5, 'liso', BL);
  caja(8.15, 16, 0, 1.9, 0, 24.5, 'liso', BL);
  caja(6.5, 8.15, 1.75, 1.9, 0, 1.6, 'liso', BL);
  caja(6.5, 8.15, 0, 1.9, 1.6, 24.5, 'liso', BL);
  pano('frente', 6.5, 8.15, 0, 1.75, 1.58, 'liso', 0x25211f);
  ventana('frente', 6.65, 8.0, 0.05, 1.6, 1.57, { vidrio: 0x2a2c2e, marco: 0x4a4a4a, nx: 2, ny: 1 });
  caja(6.42, 6.5, 0, 1.8, -0.05, 0.1, 'metal', 0x6c6f72);
  caja(8.15, 8.23, 0, 1.8, -0.05, 0.1, 'metal', 0x6c6f72);
  caja(6.42, 8.23, 1.72, 1.8, -0.05, 0.1, 'metal', 0x6c6f72);
  caja(6.65, 7.75, 1.64, 1.72, -0.03, 0.05, 'liso', 0xffffff);

  reja('frente', 2.25, 4.15, 0.3, 1.42, 0, 3);
  reja('frente', 4.4, 6.2, 0.3, 1.42, 0, 3);
  reja('frente', 11.0, 13.25, 0.3, 1.42, 0, 3);
  reja('frente', 14.0, 15.85, 0.3, 1.42, 0, 3);
  // papers and signs on the basement shops
  aviso('frente', 2.75, 3.8, 1.4, 1.93, -0.1, 'Papelería', { fondo: 0x58a9cf, tinta: 0xc02a35 });
  aviso('frente', 4.8, 5.85, 1.4, 1.93, -0.1, 'PIJAMAS', { fondo: 0xb9b39c, tinta: 0x2a2624 });
  aviso('frente', 11.6, 12.3, 0.85, 1.36, -0.1, 'SE ARRIENDA', { fondo: 0xf1efee, tinta: 0xc23038 });
  aviso('frente', 15.05, 15.75, 0.9, 1.38, -0.1, 'SE ARRIENDA', { fondo: 0xf1efee, tinta: 0xc23038 });
  // white double door with barred lights
  caja(9.3, 10.95, 0, 1.45, -0.05, 0, 'metal', 0xf0f0ee);
  for (let k = 0; k < 2; k++) {
    const a = 9.38 + k * 0.8;
    reja('frente', a + 0.05, a + 0.65, 0.65, 1.35, -0.05, 1);
    caja(a + 0.05, a + 0.65, 0.12, 0.55, -0.08, -0.05, 'metal', 0xdedfde);
  }
  caja(10.1, 10.15, 0, 1.45, -0.09, -0.05, 'metal', 0xc4c6c6);
  aviso('frente', 9.85, 10.1, 1.6, 1.72, -0.02, '70-10', { fondo: 0x30343a, tinta: 0xffffff });
  // meter cabinet
  caja(13.42, 13.9, 0, 0.8, -0.14, 0, 'liso', 0xefeeea);
  caja(13.54, 13.8, 0.35, 0.65, -0.16, -0.14, 'metal', 0x8f9294);

  // ---------- main floor ----------
  caja(1.6, 2.4, 1.9, 4.2, 0, 1.3, 'liso', BL);
  caja(3.0, 8.23, 1.9, 4.2, 1.3, 4.5, 'liso', BL);
  caja(8.23, 16, 1.9, 4.2, 0, 4.5, 'liso', BL);
  caja(1.6, 16, 1.9, 4.2, 4.5, 24.5, 'liso', BL);
  // recessed balcony, glazed wall
  ventana('frente', 3.5, 4.55, 1.95, 3.85, 1.3, { vidrio: VID, marco: 0x5a5f63 });
  ventana('frente', 4.7, 8.15, 1.95, 3.95, 1.3, { vidrio: VID, marco: 0x5a5f63, nx: 3, ny: 1 });
  anillo('frente', 3.2, 3.05, 1.27, 0.07, 0.19, CEL, 10);
  // stepped edge beside the balcony
  caja(8.05, 8.75, 1.55, 2.2, -0.06, 0, 'liso', BL);
  // frosted balustrade with tooth icons
  caja(2.4, 8.23, 1.97, 2.88, 0.02, 0.07, 'vidrio', 0x8b9698);
  caja(2.4, 8.23, 1.9, 1.97, 0, 0.1, 'metal', MET);
  caja(2.4, 8.23, 2.88, 2.93, 0, 0.09, 'metal', MET);
  for (let i = 0; i <= 5; i++) {
    const a = 2.4 + i * (5.83 - 0.04) / 5;
    caja(a, a + 0.04, 1.9, 2.93, 0, 0.09, 'metal', MET);
  }
  for (let i = 0; i < 4; i++) {
    const a = 4.0 + i * 1.2;
    anillo('frente', a, 2.43, 0.005, 0.26, 0.29, 0x3b4346, 14);
    caja(a - 0.13, a + 0.13, 2.38, 2.5, 0.005, 0.02, 'liso', 0x4b5558);
  }
  // hanging arrow sign and address plate
  caja(7.45, 8.23, 3.78, 4.12, -0.03, 0.03, 'liso', 0xf2f0f4);
  aviso('frente', 7.48, 8.2, 3.81, 4.09, -0.045, 'ENTRADA', { fondo: 0xf2f0f4, tinta: 0x4a3f8f });
  aviso('frente', 8.3, 8.62, 3.85, 4.05, -0.02, 'CALLE 70', { fondo: 0x23302b, tinta: 0xffffff });

  // big shop windows on the right
  const vitrina = (a0, a1, n) => {
    ventana('frente', a0, a1, 2.0, 3.92, 0, { vidrio: 0x3a4656, marco: 0xc8cacb, nx: n, ny: 1 });
    caja(a0, a1, 3.92, 4.2, -0.05, 0, 'metal', 0x55585a);
    for (let j = 0; j < 3; j++) caja(a0, a1, 3.97 + j * 0.08, 3.99 + j * 0.08, -0.08, -0.05, 'metal', 0x8a8d8f);
  };
  vitrina(9.05, 12.8, 3);
  vitrina(13.32, 15.6, 2);
  // vinyls: spectacles, eye logo, poster, yellow alarm stickers
  anillo('frente', 11.95, 3.22, -0.03, 0.15, 0.2, 0x8fd6dc, 12);
  anillo('frente', 12.4, 3.22, -0.03, 0.15, 0.2, 0x8fd6dc, 12);
  caja(12.12, 12.23, 3.24, 3.28, -0.035, 0, 'liso', 0x8fd6dc);
  anillo('frente', 9.7, 3.2, -0.03, 0.17, 0.38, 0xb9a98a, 14);
  anillo('frente', 9.7, 3.2, -0.03, 0, 0.13, 0x5a5f9c, 10);
  cuad([9.15, 2.1, -0.03], [10.1, 2.1, -0.03], [10.1, 2.45, -0.03], [9.15, 2.75, -0.03], 'liso', 0xc7b169);
  caja(14.7, 15.35, 2.45, 3.35, -0.03, 0, 'liso', 0xe9eef2);
  caja(14.8, 15.25, 3.0, 3.2, -0.04, -0.03, 'liso', 0x4c62b4);
  [[9.12], [11.62], [15.33]].forEach(([a]) => caja(a, a + 0.2, 2.05, 2.28, -0.07, 0, 'liso', 0xe2b92a));

  // ---------- corner entrance: stairs, landing, ramp ----------
  const N = 9;
  for (let i = 0; i < N; i++)
    caja(0.12 + i * 1.48 / N, 1.6, i * 1.9 / N, (i + 1) * 1.9 / N, 1.3, 3.2, 'liso', LAD);
  caja(0.12, 1.6, 0, 1.9, 3.2, 4.5, 'liso', BL);
  cuad([0.12, 0, 4.5], [0.12, 1.9, 4.5], [0.12, 0.05, 9.2], [0.12, 0, 9.2], 'liso', BL);
  inclinado(0.12, 1.6, 1.9, 4.5, 0.05, 9.2, 'concreto', 0x9b9791);
  // stair handrails
  for (const z of [1.33, 3.12]) {
    for (let i = 0; i < 4; i++) {
      const x = 0.2 + i * 0.44, y = Math.min(N, Math.floor((x - 0.12) / (1.48 / N)) + 1) * 1.9 / N;
      caja(x, x + 0.04, y - 0.05, 1.05 + (x - 0.12) * 1.284, z, z + 0.04, 'metal', MET);
    }
    for (const h of [0.55, 0.98])
      cuad([0.16, h + 0.05, z], [1.6, h + 1.9, z], [1.6, h + 1.96, z], [0.16, h + 0.11, z], 'metal', MET);
  }
  // ramp handrail
  for (let i = 0; i < 6; i++) {
    const z = 4.55 + i * 0.9, y = 1.9 - (z - 4.5) * 1.85 / 4.7;
    caja(0.13, 0.17, Math.max(0, y - 0.08), y + 0.92, z, z + 0.04, 'metal', MET);
  }
  for (const h of [0.45, 0.88])
    cuad([0.15, 1.9 + h, 4.5], [0.15, 0.05 + h, 9.2], [0.15, 0.11 + h, 9.2], [0.15, 1.96 + h, 4.5], 'metal', MET);
  baranda('izq', 3.2, 4.5, 1.9, 0.16, { alto: 0.95, color: MET, cada: 0.6 });
  // recessed entrance door
  ventana('izq', 1.5, 4.35, 1.92, 4.0, 3.0, { vidrio: VID, marco: 0x8b8f92, nx: 3, ny: 1 });

  // ---------- left side, main floor and basement ----------
  anillo('izq', 5.2, 3.3, 1.57, 0, 0.36, CEL, 14);
  anillo('izq', 5.2, 3.3, 1.555, 0.12, 0.2, 0xffffff, 12);
  ventana('izq', 6.0, 10.7, 2.0, 3.95, 1.6, { vidrio: VID, marco: 0x9a9fa2, nx: 3, ny: 1 });
  reja('izq', 9.4, 11.2, 0.3, 1.42, 1.6, 2);
  ventana('izq', 11.9, 15.2, 2.0, 4.0, 1.6, { vidrio: 0x2a3035, marco: 0x5a5f63, nx: 3, ny: 1 });
  ventana('izq', 15.6, 17.4, 1.92, 4.0, 1.6, { vidrio: 0x2a3035, marco: 0x5a5f63, nx: 2, ny: 1 });
  ventana('izq', 17.8, 23.9, 2.0, 4.0, 1.6, { vidrio: 0x2a3035, marco: 0x5a5f63, nx: 5, ny: 1 });
  for (let i = 0; i < 8; i++)
    caja(0.2 + i * 0.175, 1.6, i * 1.9 / 8, (i + 1) * 1.9 / 8, 15.6, 17.4, 'concreto', 0xa5a19a);
  for (const z of [15.62, 17.34]) {
    caja(0.25, 0.29, 0.1, 1.1, z, z + 0.04, 'metal', MET);
    cuad([0.25, 1.05, z], [1.6, 2.8, z], [1.6, 2.86, z], [0.25, 1.11, z], 'metal', MET);
  }
  reja('izq', 12.0, 15.0, 0.3, 1.42, 1.6, 3);
  reja('izq', 18.2, 23.5, 0.3, 1.42, 1.6, 5);
  // columns carrying the projecting slab
  caja(0.3, 0.7, 0, 4.2, 11.2, 11.6, 'liso', BL);
  caja(0.3, 0.7, 0, 4.2, 24.0, 24.4, 'liso', BL);

  // ---------- projecting slab and fascia ----------
  caja(0.12, 8.35, 4.2, 5.6, -1.0, 11, 'concreto', FB);
  caja(8.35, 16.1, 4.2, 5.6, -1.0, 0.3, 'concreto', AZ);
  caja(8.35, 16.0, 4.2, 5.6, 0.3, 11, 'liso', BL);
  caja(0.12, 1.6, 4.2, 5.6, 11, 24.6, 'concreto', AZ);
  caja(1.6, 16.0, 4.2, 5.6, 11, 24.6, 'liso', BL);
  techo(0.2, 15.95, -0.9, 24.5, 5.615, 'concreto', 0x9c948a);

  // Dentisa sign (front)
  caja(0.75, 4.5, 4.4, 5.5, -1.1, -1.0, 'liso', 0xc9cbcb);
  aviso('frente', 1.0, 4.35, 4.72, 5.45, -1.115, 'Dentisa', { fondo: 0xc9cbcb, tinta: 0x2f92bd });
  aviso('frente', 1.2, 4.1, 4.44, 4.7, -1.115, 'CLÍNICA ODONTOLÓGICA', { fondo: 0xc9cbcb, tinta: 0x3a3f63 });
  // corner logo box with QR
  caja(0.03, 0.85, 4.35, 5.6, -1.2, -1.0, 'liso', CEL);
  anillo('frente', 0.85, 4.975, -1.2, 0, 0.42, CEL, 14);
  caja(0.14, 0.84, 4.6, 5.35, -1.22, -1.2, 'liso', 0xe8eef2);
  rejilla(0.19, 0.79, 4.66, 5.29, 7, 7, (a0, a1, y0, y1, i, j) => {
    const esquina = (i < 2 && j < 2) || (i < 2 && j > 4) || (i > 4 && j > 4);
    if (esquina || (i * 3 + j * 5 + i * j) % 3 === 0)
      pano('frente', a0, a1, y0, y1, -1.23, 'liso', 0x2d3f63);
  });
  // Dentisa signs (side)
  caja(0.03, 0.12, 4.35, 5.55, -0.9, 1.0, 'liso', CEL);
  anillo('izq', 0.05, 4.95, 0.02, 0.24, 0.42, 0xffffff, 14);
  caja(0.05, 0.12, 4.4, 5.5, 1.3, 6.6, 'liso', 0xdadcdc);
  aviso('izq', 1.6, 6.3, 4.72, 5.45, 0.03, 'Dentisa', { fondo: 0xdadcdc, tinta: 0x2f92bd });
  aviso('izq', 2.0, 5.9, 4.44, 4.7, 0.03, 'CLÍNICA ODONTOLÓGICA', { fondo: 0xdadcdc, tinta: 0x3a3f63 });
  caja(0.05, 0.12, 4.5, 5.35, 13.0, 17.0, 'liso', 0xd5d8da);

  // A&B Vision sign
  caja(9.35, 13.0, 4.55, 5.42, -1.1, -1.0, 'liso', 0xdcdcda);
  aviso('frente', 10.45, 12.95, 4.86, 5.38, -1.115, 'A&BVISION', { fondo: 0xdcdcda, tinta: 0x35407c });
  aviso('frente', 10.6, 12.75, 4.61, 4.83, -1.115, 'Profesionales en Salud Visual', { fondo: 0xdcdcda, tinta: 0x33363c });
  anillo('frente', 9.95, 5.1, -1.115, 0.13, 0.2, 0xd9b845, 14);
  anillo('frente', 9.95, 5.1, -1.12, 0, 0.1, 0x3d4b9a, 10);
  cuad([9.48, 5.0, -1.12], [9.62, 4.98, -1.12], [9.95, 4.78, -1.12], [9.85, 4.66, -1.12], 'liso', 0xd9b845);
  cuad([9.85, 4.66, -1.125], [10.05, 4.64, -1.125], [10.4, 4.95, -1.125], [9.95, 4.8, -1.125], 'liso', 0x3d4b9a);

  // ---------- terrace glass balustrade ----------
  const bv = { alto: 0.95, color: MET, vidrio: 0xb9c6cc };
  baranda('frente', 0.2, 15.95, 5.6, -0.92, bv);
  baranda('izq', -0.9, 11, 5.6, 0.22, bv);
  baranda('izq', 11, 24.4, 5.6, 0.22, bv);
  baranda('der', -0.9, 2.2, 5.6, 15.94, bv);
  for (let i = 0; i <= 13; i++) {
    const x = 0.2 + i * 15.7 / 13;
    caja(x, x + 0.04, 5.6, 6.65, -0.94, -0.9, 'metal', MET);
  }

  // ---------- set-back upper floor ----------
  caja(1.6, 15.4, 5.6, 7.5, 2.2, 24.0, 'liso', 0xdedad2);
  caja(15.4, 16.0, 5.6, 8.0, 1.2, 24.0, 'liso', BL);
  // blue perimeter beam / eave
  caja(0.35, 15.4, 7.45, 8.05, 1.6, 24.4, 'liso', AZ2);
  techo(0.6, 15.3, 1.8, 24.2, 8.065, 'concreto', 0x8e8b86);
  // blue posts with projecting beam heads
  for (const x of [1.35, 8.55, 13.5]) {
    caja(x - 0.38, x + 0.38, 5.6, 8.1, 1.4, 2.2, 'liso', AZ2);
    caja(x - 0.32, x + 0.32, 8.0, 8.65, 0.3, 2.3, 'liso', AZ);
  }
  // side beam heads
  for (const z of [6.5, 12.0, 21.5]) caja(0.12, 1.8, 7.55, 8.3, z - 0.3, z + 0.3, 'liso', AZ);
  const vu = (n) => ({ vidrio: 0x55636b, marco: 0xd0d2d2, nx: n, ny: 1 });
  ventana('frente', 2.2, 4.8, 5.75, 7.3, 2.2, vu(3));
  ventana('frente', 5.2, 7.8, 5.75, 7.3, 2.2, vu(3));
  ventana('frente', 9.3, 12.7, 5.75, 7.3, 2.2, vu(4));
  ventana('frente', 14.1, 15.2, 5.75, 7.3, 2.2, vu(1));
  ventana('izq', 3.0, 6.0, 6.0, 7.3, 1.6, vu(3));
  ventana('izq', 7.0, 11.3, 6.0, 7.3, 1.6, vu(4));
  ventana('izq', 12.6, 17.0, 6.2, 7.3, 1.6, vu(5));
  ventana('izq', 17.6, 23.4, 6.2, 7.3, 1.6, vu(6));

  // ---------- rear attic storey with blue gabled roof ----------
  const zx0 = 14, zx1 = 21, zm = 17.5, ax0 = 1.6, ax1 = 8.4;
  caja(ax0, ax1, 8.0, 9.4, zx0, zx1, 'liso', BL);
  cuad([ax0, 9.4, zx0], [ax0, 9.4, zx1], [ax0, 10.5, zm], [ax0, 10.5, zm], 'vidrio', 0x5a6a74);
  cuad([ax1, 9.4, zx0], [ax1, 9.4, zx1], [ax1, 10.5, zm], [ax1, 10.5, zm], 'liso', BL);
  // roof slabs, closed underneath and along their edges
  for (const s of [-1, 1]) {
    const ze = zm + s * 4.1, r0 = 1.0, r1 = 8.8, yb = 9.22, yr = 10.51, g = 0.25;
    cuad([r0, yb + g, ze], [r1, yb + g, ze], [r1, yr + g, zm], [r0, yr + g, zm], 'liso', AZ2);
    cuad([r0, yb, ze], [r1, yb, ze], [r1, yr, zm], [r0, yr, zm], 'liso', BL);
    cuad([r0, yb, ze], [r1, yb, ze], [r1, yb + g, ze], [r0, yb + g, ze], 'liso', AZ);
    for (const x of [r0, r1])
      cuad([x, yb, ze], [x, yr, zm], [x, yr + g, zm], [x, yb + g, ze], 'liso', AZ);
  }
  ventana('izq', 14.4, 20.6, 8.25, 9.3, ax0, vu(6));
  ventana('frente', 2.2, 7.8, 8.3, 9.15, zx0, vu(5));
  ventana('fondo', 2.2, 7.8, 8.3, 9.15, zx1, vu(5));

  // ---------- water tanks on their blue slab ----------
  caja(8.6, 11.0, 8.0, 8.8, 7.2, 9.0, 'liso', BL);
  caja(8.1, 11.5, 8.8, 9.0, 6.8, 9.4, 'liso', AZ);
  for (const cx of [9.4, 10.7]) {
    const r = 0.42, cz = 8.1, n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI * 2, t1 = (i + 1) / n * Math.PI * 2;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      cuad([cx + r * 0.85 * c0, 9.0, cz + r * 0.85 * s0], [cx + r * 0.85 * c1, 9.0, cz + r * 0.85 * s1],
           [cx + r * c1, 9.65, cz + r * s1], [cx + r * c0, 9.65, cz + r * s0], 'liso', OSC);
      cuad([cx + r * c0, 9.65, cz + r * s0], [cx + r * c1, 9.65, cz + r * s1],
           [cx, 9.78, cz], [cx, 9.78, cz], 'liso', 0x30353a);
    }
  }

  // ---------- back facade (inferred) ----------
  rejilla(2.0, 15.6, 2.3, 3.8, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 24.5, { vidrio: VID, marco: GR, nx: 2, ny: 1 }), { margenX: 0.45, margenY: 0 });
  rejilla(2.0, 15.2, 6.0, 7.2, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 24.0, vu(2)), { margenX: 0.45, margenY: 0 });
  caja(12.2, 13.2, 0, 1.85, 24.5, 24.56, 'metal', 0x7d8285);
}
