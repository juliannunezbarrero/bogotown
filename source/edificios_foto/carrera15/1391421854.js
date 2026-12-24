export const medidas = { ancho: 14.7, fondo: 23.8, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.7;
  const NEGRO = 0x1b1c1f, BLANCO = 0xd3d6d8, ALU = 0xa9adb0, AZUL = 0x1f5674;
  const MURO = 0x8f8c86, LADR = 0xa8674a, OSC = 0x24272b;
  const T = 11.0; // top of the glass skin

  // ---------- massing ----------
  caja(0.04, W - 0.04, 0, 3.6, 0.5, 23.7, 'concreto', MURO);
  caja(0.04, W - 0.04, 3.6, T, 0, 20.5, 'concreto', MURO);
  // soffit and fascia over the recessed ground floor
  caja(0.04, W - 0.04, 2.7, 3.6, 0, 0.5, 'liso', NEGRO);
  // roof edge
  caja(0, W, T, 11.2, -0.12, 0.35, 'concreto', 0xb9bab8);
  caja(0.04, W - 0.04, T, 11.2, 20.2, 20.5, 'concreto', MURO);
  techo(0.04, W - 0.04, 0.35, 20.2, 11.03, 'concreto', 0x77746f);
  techo(0.04, W - 0.04, 20.5, 23.7, 3.63, 'concreto', 0x77746f);

  // ---------- curtain wall ----------
  const filas = [
    [3.6, 4.3], [4.3, 4.55], [4.55, 5.8], [5.8, 7.0], [7.0, 7.25],
    [7.25, 8.45], [8.45, 9.65], [9.65, 9.9], [9.9, T]
  ];
  const tonos = [0x14171b, 0x181b20, 0x15191e, 0x252b33, 0x1d2229, 0x2b323b, 0x2a323d, 0x1c2430, 0x1b2a40];
  const NC = 10, paso = (W - 0.2) / NC;
  for (let j = 0; j < filas.length; j++) {
    for (let i = 0; i < NC; i++) {
      const d = ((i * 7 + j * 3) % 4) * 0x020202;
      pano('frente', 0.1 + i * paso, 0.1 + (i + 1) * paso, filas[j][0], filas[j][1], -0.03, 'vidrio', tonos[j] + d);
    }
  }
  // thin dark vertical joints
  for (let i = 1; i < NC; i++) {
    const x = 0.1 + i * paso;
    caja(x - 0.018, x + 0.018, 3.6, T, -0.05, 0, 'metal', 0x30343a);
  }
  // a few lighter joints visible in the photos
  caja(0.1 + 8 * paso - 0.02, 0.1 + 8 * paso + 0.02, 7.25, T, -0.06, 0, 'metal', 0x8d949b);
  caja(0.1 + 5 * paso - 0.02, 0.1 + 5 * paso + 0.02, 5.8, 7.0, -0.06, 0, 'metal', 0x8d949b);
  // continuous aluminium horizontals
  for (const y of [3.63, 4.3, 4.55, 5.8, 7.0, 7.25, 8.45, 9.65, 9.9]) {
    caja(0.04, W - 0.04, y - 0.03, y + 0.03, -0.1, 0, 'metal', BLANCO);
  }
  // end trims
  caja(0, 0.1, 3.6, T, -0.1, 0.12, 'metal', ALU);
  caja(W - 0.1, W, 3.6, T, -0.1, 0.12, 'metal', ALU);
  // small white-framed hopper windows in the narrow bands
  for (const y of [4.3, 7.0, 9.65]) {
    for (const h of [[0.8, 1.95], [3.36, 4.46], [10.4, 11.5], [12.93, 14.0]]) {
      ventana('frente', h[0], h[1], y - 0.02, y + 0.27, -0.06, { vidrio: 0x23282e, marco: 0xf0f1f1, grosor: 0.05, saliente: 0.09 });
    }
  }

  // ---------- ground floor ----------
  // pillars
  for (const c of [[0.04, 0.3], [4.8, 5.2], [9.68, 10.1], [12.5, 12.82], [14.5, 14.66]]) {
    caja(c[0], c[1], 0, 2.75, -0.03, 0.5, 'liso', NEGRO);
  }
  // left shop (MI)
  caja(0.3, 4.8, 0, 0.08, 0.1, 0.5, 'concreto', 0x9a9894);
  ventana('frente', 0.3, 2.3, 0.08, 2.7, 0.5, { vidrio: 0x5c6a6c, marco: 0x8c9294, grosor: 0.05, nx: 2 });
  ventana('frente', 2.3, 3.6, 0.08, 2.7, 0.5, { vidrio: 0x23282a, marco: 0x55595c, grosor: 0.05 });
  caja(3.6, 4.8, 0, 2.7, 0.12, 0.5, 'liso', 0xd9dbdc);
  aviso('frente', 1.2, 1.5, 1.2, 1.55, 0.42, 'MI', { fondo: 0x2a86b8, tinta: 0xffffff });

  // Segway shop
  caja(5.2, 9.68, 0, 0.12, 0.02, 0.5, 'liso', 0xc4c5c4);
  ventana('frente', 5.2, 7.65, 0.12, 2.7, 0.15, { vidrio: 0x23292d, marco: 0x3a3e42, grosor: 0.05, nx: 2 });
  ventana('frente', 7.65, 9.5, 0.12, 2.7, 0.15, { vidrio: 0x1d2226, marco: 0xaeb2b4, grosor: 0.05, nx: 2 });
  caja(5.2, 9.68, 2.62, 2.75, 0.15, 0.5, 'liso', NEGRO);
  caja(5.2, 9.5, 0.12, 2.62, 0.17, 0.5, 'liso', OSC);
  caja(9.5, 9.68, 0, 2.7, 0.04, 0.5, 'metal', 0xc9cccd);
  // door handles
  caja(7.8, 7.84, 0.7, 1.9, 0.03, 0.15, 'metal', 0xd8dadb);
  caja(8.48, 8.52, 0.7, 1.9, 0.03, 0.15, 'metal', 0xd8dadb);

  // window with the No.1 poster, plus entrance
  caja(10.1, 12.5, 0, 0.12, 0.02, 0.5, 'liso', 0xc4c5c4);
  caja(10.1, 12.5, 0.12, 2.75, 0.17, 0.5, 'liso', OSC);
  ventana('frente', 10.1, 11.35, 0.12, 2.7, 0.15, { vidrio: 0x22272b, marco: 0x2c2f33, grosor: 0.05 });
  ventana('frente', 11.35, 12.5, 0.12, 2.7, 0.15, { vidrio: 0x1b2024, marco: 0x3b3f43, grosor: 0.05 });
  pano('frente', 10.3, 11.1, 0.4, 2.5, 0.08, 'liso', 0x2a1f22);
  aviso('frente', 10.35, 11.05, 1.85, 2.25, 0.06, 'NO.1', { fondo: 0x2a1f22, tinta: 0xf2f2f2 });
  aviso('frente', 10.35, 11.05, 1.6, 1.8, 0.06, 'MARCA No.1', { fondo: 0x2a1f22, tinta: 0xd9574f });

  // frosted door at the right end
  caja(12.82, 14.5, 0, 0.1, 0.1, 0.5, 'concreto', 0x9a9894);
  ventana('frente', 12.82, 14.5, 0.1, 2.7, 0.35, { vidrio: 0x69736f, marco: 0x4a4f50, grosor: 0.06, nx: 2 });
  caja(13.72, 13.76, 0.9, 1.5, 0.25, 0.35, 'metal', 0xd0d2d3);
  caja(12.82, 14.5, 2.62, 2.75, 0.3, 0.5, 'liso', NEGRO);
  aviso('frente', 12.54, 12.78, 2.2, 2.5, -0.05, 'AVISO', { fondo: 0xd9dbd8, tinta: 0x9b2f2a });
  aviso('frente', 14.2, 14.64, 2.35, 2.55, -0.05, '86-25', { fondo: 0x2c7a50, tinta: 0xffffff });

  // ---------- signs ----------
  caja(0.04, 5.15, 2.72, 3.56, -0.3, 0, 'liso', AZUL);
  caja(5.15, 12.7, 2.68, 3.6, -0.38, 0, 'liso', 0x202124);
  caja(12.7, 14.66, 2.78, 3.55, -0.08, 0, 'liso', 0x222326);

  // flat strokes and discs for the logos
  const trazo = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const disco = (cx, cy, r, z, col) => {
    const n = 20, s = 2 * Math.PI / n;
    const pt = k => [cx + r * Math.cos(k * s), cy + r * Math.sin(k * s), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), 'liso', col);
  };

  // blue sign: scooter icon, texts, MI and drop
  const zb = -0.325, CL = 0xbfdcea;
  trazo(0.42, 3.42, 0.62, 3.42, 0.07, zb, CL);
  trazo(0.56, 3.42, 0.7, 2.98, 0.08, zb, CL);
  trazo(0.7, 3.0, 0.3, 2.9, 0.09, zb, CL);
  disco(0.3, 2.89, 0.075, zb - 0.01, CL);
  disco(0.73, 2.93, 0.075, zb - 0.01, CL);
  aviso('frente', 0.88, 2.62, 3.12, 3.38, zb, 'Patinetas Eléctricas', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 0.95, 2.5, 2.93, 3.09, zb, 'Servicio técnico Multimarca', { fondo: AZUL, tinta: 0xe4eef3 });
  // MI lettering drawn as thick strokes
  const LB = 0xffffff;
  caja(2.74, 2.9, 2.86, 3.38, -0.34, -0.3, 'liso', LB);
  caja(3.0, 3.14, 2.86, 3.38, -0.34, -0.3, 'liso', LB);
  caja(3.24, 3.4, 2.86, 3.38, -0.34, -0.3, 'liso', LB);
  caja(2.9, 3.24, 3.27, 3.42, -0.34, -0.3, 'liso', LB);
  caja(3.48, 3.64, 2.86, 3.42, -0.34, -0.3, 'liso', LB);
  disco(3.9, 3.04, 0.19, zb, LB);
  cuad([3.72, 3.1, zb], [3.94, 3.48, zb], [4.08, 3.1, zb], [3.9, 3.0, zb], 'liso', LB);
  trazo(3.83, 2.98, 3.97, 3.16, 0.07, zb - 0.015, AZUL);
  aviso('frente', 4.25, 5.0, 3.1, 3.29, zb, 'by EcoMI', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 4.27, 4.98, 2.96, 3.07, zb, '@ecomioficial', { fondo: AZUL, tinta: 0xe4eef3 });

  // Segway sign
  const zs = -0.4;
  disco(7.08, 3.14, 0.32, zs, 0xf5f5f5);
  trazo(6.94, 3.29, 7.24, 3.29, 0.06, zs - 0.015, 0x202124);
  trazo(7.22, 3.29, 7.08, 2.92, 0.07, zs - 0.015, 0x202124);
  trazo(6.9, 3.17, 7.06, 3.17, 0.05, zs - 0.015, 0x202124);
  trazo(6.94, 3.05, 7.04, 3.05, 0.05, zs - 0.015, 0x202124);
  aviso('frente', 7.48, 11.1, 2.9, 3.38, zs, 'Segway - Ninebot', { fondo: 0x202124, tinta: 0xffffff });
  // round hanging logo on the shop glass
  disco(8.6, 2.5, 0.2, 0.07, 0x5668c8);
  trazo(8.5, 2.58, 8.7, 2.58, 0.04, 0.055, 0xffffff);
  trazo(8.69, 2.58, 8.6, 2.36, 0.04, 0.055, 0xffffff);

  // vertical blue banner on the exposed strip of the left side
  pano('izq', 0.15, 0.95, 5.2, 10.6, 0.02, 'liso', AZUL);
  aviso('izq', 0.2, 0.9, 9.7, 10.2, 0.01, 'MI', { fondo: AZUL, tinta: 0xffffff });

  // ---------- roof terrace ----------
  baranda('frente', 0.5, W - 0.5, 11.2, 0.15, { alto: 1.0, color: 0xb8bdc0, vidrio: 0x87939a, cada: 1.0 });
  for (let i = 0; i <= 14; i++) {
    const x = 0.5 + i * (W - 1.0) / 14;
    caja(x - 0.025, x + 0.025, 11.15, 12.25, 0.1, 0.16, 'metal', 0xc3c7c9);
  }
  // brick side walls with a slanted top
  const murete = (x0, x1) => {
    const z0 = 0.4, z1 = 5.5, ya = 12.95, yb = 12.0, b = 11.0;
    cuad([x0, b, z0], [x0, b, z1], [x0, yb, z1], [x0, ya, z0], 'ladrillo', LADR);
    cuad([x1, b, z0], [x1, b, z1], [x1, yb, z1], [x1, ya, z0], 'ladrillo', LADR);
    pano('frente', x0, x1, b, ya, z0, 'ladrillo', LADR);
    inclinado(x0, x1, ya, z0, yb, z1, 'concreto', 0x9b7a68);
    caja(x0, x1, b, yb, z1, 20.5, 'ladrillo', LADR);
  };
  murete(0.04, 0.26);
  murete(W - 0.26, W - 0.04);
  baranda('fondo', 0.26, W - 0.26, 11.2, 20.35, { alto: 0.9, color: 0x8a8f92, cada: 0.6 });
  // stair and service room, well back from the street
  caja(9.6, W - 0.26, T, 13.0, 13.5, 18.5, 'liso', 0xa9a49b);
  caja(9.45, W - 0.26, 13.0, 13.15, 13.3, 18.7, 'concreto', 0x84817b);
  ventana('frente', 10.1, 11.0, 11.05, 12.8, 13.5, { vidrio: 0x3a4146, marco: 0x777b7d });
  ventana('frente', 11.6, 13.8, 11.9, 12.7, 13.5, { vidrio: 0x3a4146, marco: 0x777b7d, nx: 3 });

  // ---------- back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.55 + f * 2.45;
    rejilla(0.6, W - 0.6, y, y + 1.35, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.5, { vidrio: 0x3b444b, marco: 0x8f9497, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
  }
  ventana('fondo', 1.2, 4.2, 1.1, 2.5, 23.7, { vidrio: 0x3b444b, marco: 0x8f9497, nx: 3 });
  ventana('fondo', 10.4, 13.4, 1.1, 2.5, 23.7, { vidrio: 0x3b444b, marco: 0x8f9497, nx: 3 });
  caja(6.7, 7.8, 0, 2.2, 23.68, 23.75, 'metal', 0x5b5f62);
}
