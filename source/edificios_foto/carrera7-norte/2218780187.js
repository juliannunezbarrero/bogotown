export const medidas = { ancho: 14.8, fondo: 10.4, alto: 16.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, BLANCO2 = 0xd6d8da, LADR = 0xb5744c, NEGRO = 0x25272b;
  const VID = 0xaab4ba, VIDCLARO = 0xc3cacd, VIDOSC = 0x59626a, BEIGE = 0xc9c1b2, MURO = 0xa4553a;
  const B = 1.1;        // raised ground floor level
  const S = 3.8;        // underside of the upper storeys
  const H = 2.7;        // storey pitch
  const R = S + 4 * H;  // 14.6, roof slab
  const ZW = 1.1;       // main wall plane
  const ZR = 2.1;       // right wing plane
  const ZG = 2.5;       // right wing, recessed ground floor

  // ---------- massing ----------
  caja(0.1, 6.75, 0, S, ZW, 10.4, 'liso', BLANCO);
  caja(8.0, 12.0, 0, S, ZW, 10.4, 'liso', BLANCO);
  caja(6.75, 8.0, 0, S, 2.8, 10.4, 'liso', BLANCO2);
  caja(6.75, 8.0, 0, B, ZW, 2.8, 'concreto', BEIGE);
  caja(12.0, 14.7, 0, S, ZG, 10.4, 'liso', BLANCO);
  caja(0.1, 12.0, S, R, ZW, 10.4, 'liso', BLANCO);
  caja(12.0, 14.7, S, R, ZR, 10.4, 'liso', BLANCO);

  // ---------- window helpers ----------
  const poste = (x, y0, y1, p, w) => caja(x - w / 2, x + w / 2, y0, y1, p - 0.07, p + 0.02, 'metal', NEGRO);

  const ventanaBlanca = (x0, x1, y0, y1, p, izq, der, col) => {
    ventana('frente', x0, x1, y0, y1, p, { vidrio: col, marco: NEGRO, grosor: 0.08 });
    if (izq) poste(x0 + 0.33, y0, y1, p, 0.07);
    if (der) poste(x1 - 0.33, y0, y1, p, 0.07);
    caja(x0 - 0.04, x1 + 0.04, y0 - 0.06, y0, p - 0.1, p + 0.02, 'metal', NEGRO);
  };

  const reja = (x0, x1, y0, y1, p, n) => {
    const c = 0xa7a9a8;
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.1, p + 0.01, 'metal', c);
    }
    const filas = 5;
    for (let j = 1; j < filas; j++) {
      const y = y0 + (y1 - y0) * j / filas;
      for (let i = 0; i < n; i++) {
        const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
        const yy = y + (i % 2 ? 0.1 : -0.1);
        caja(a, b, yy - 0.011, yy + 0.011, p - 0.095, p + 0.01, 'metal', c);
      }
    }
  };

  // ---------- projecting brick bays ----------
  const mirador = (x0, x1, z0, derecho) => {
    const g = 0.18;
    const gx0 = x0 + g, gx1 = x1 - g, gz = z0 + g;
    caja(x0 + 0.02, x1 - 0.02, S - 0.1, S, z0 + 0.02, ZW, 'liso', BLANCO2);
    for (let i = 0; i < 4; i++) {
      const y = S + i * H;
      const s = y + 1.05, t = y + H;
      caja(x0, x1, y, s, z0, ZW, 'ladrillo', LADR);
      caja(x0 - 0.03, x1 + 0.03, s, s + 0.06, z0 - 0.03, ZW, 'metal', NEGRO);
      caja(gx0, gx1, s + 0.06, t, gz, ZW, 'liso', NEGRO);
      const col = (i + (derecho ? 1 : 0)) % 2 ? VIDCLARO : VID;
      ventana('frente', gx0, gx1, s + 0.06, t, gz, { vidrio: col, marco: NEGRO, grosor: 0.08 });
      ventana('izq', gz, ZW, s + 0.06, t, gx0, { vidrio: col, marco: NEGRO, grosor: 0.07 });
      ventana('der', gz, ZW, s + 0.06, t, gx1, { vidrio: col, marco: NEGRO, grosor: 0.07 });
      if (derecho) {
        poste(gx0 + 0.36, s + 0.06, t, gz, 0.08);
        poste(gx0 + 2.05, s + 0.06, t, gz, 0.035);
        if (i === 0) {
          // half-raised blind: dark lower part of the left pane
          pano('frente', gx0 + 0.42, gx0 + 2.02, s + 0.15, s + 0.95, gz - 0.035, 'vidrio', VIDOSC);
        }
      } else {
        poste((gx0 + gx1) / 2, s + 0.06, t, gz, 0.04);
        poste(gx1 - 0.13, s + 0.06, t, gz, 0.08);
      }
      // dark head line under the next brick band
      caja(x0 + 0.05, x1 - 0.05, t - 0.05, t, z0 + 0.05, ZW, 'metal', NEGRO);
    }
    // brick parapet crowning the bay
    caja(x0, x1, R, R + 0.85, z0, ZW + 0.2, 'ladrillo', LADR);
    caja(x0 - 0.03, x1 + 0.03, R + 0.85, R + 0.92, z0 - 0.03, ZW + 0.23, 'metal', NEGRO);
  };
  mirador(2.75, 6.8, 0.4, false);
  mirador(7.65, 11.95, 0.05, true);

  // ---------- upper windows in the white walls ----------
  for (let i = 0; i < 4; i++) {
    const y = S + i * H;
    ventanaBlanca(0.5, 2.6, y + 1.05, y + 2.4, ZW, i > 0, i !== 1 && i !== 3, i % 2 ? VID : VIDCLARO);
    ventanaBlanca(12.35, 14.4, y + 1.0, y + 2.4, ZR, true, i > 0, i === 0 ? 0x9b9c94 : VID);
    if (i === 0) {
      // ochre side frame of the second-floor right window
      caja(12.45, 12.5, y + 1.1, y + 2.3, ZR - 0.08, ZR, 'metal', 0xa58348);
      caja(12.6, 12.65, y + 1.1, y + 2.3, ZR - 0.08, ZR, 'metal', 0xa58348);
    }
  }

  // ---------- ground floor: barred windows ----------
  const gy0 = B + 0.75, gy1 = S - 0.2;
  ventanaBlanca(0.45, 2.45, gy0 + 0.15, gy1 - 0.1, ZW, true, false, 0x7d858b);
  reja(0.5, 2.4, gy0 + 0.2, gy1 - 0.15, ZW, 10);
  ventanaBlanca(3.2, 6.5, gy0, gy1, ZW, true, true, 0x8b9294);
  reja(3.25, 6.45, gy0 + 0.05, gy1 - 0.05, ZW, 16);
  ventanaBlanca(8.3, 11.4, gy0, gy1, ZW, true, true, 0x656566);
  reja(8.35, 11.35, gy0 + 0.05, gy1 - 0.05, ZW, 15);
  ventanaBlanca(12.35, 14.45, gy0 + 0.1, gy1, ZG, true, false, 0x656b6e);
  reja(12.4, 14.4, gy0 + 0.15, gy1 - 0.05, ZG, 10);

  // ---------- recessed entrance ----------
  ventana('frente', 6.8, 7.95, B, S - 0.25, 2.8, { vidrio: 0x5d6b6e, marco: 0x8d9293, grosor: 0.05, nx: 2 });
  caja(7.34, 7.37, B + 0.8, B + 1.5, 2.7, 2.8, 'metal', 0xc8cbcc);
  aviso('frente', 8.03, 8.27, S - 0.38, S - 0.22, ZW - 0.02, '150-55', { fondo: 0x303234, tinta: 0xffffff });
  caja(6.6, 6.7, B + 1.25, B + 1.5, ZW - 0.06, ZW, 'metal', NEGRO);

  // ---------- raised terrace with brick-red retaining wall ----------
  caja(0.1, 10.1, 0, B - 0.06, 0.5, ZW, 'ladrillo', MURO);
  caja(0.1, 10.1, B - 0.06, B, 0.47, ZW, 'concreto', BEIGE);
  caja(9.85, 10.1, B, B + 0.42, 0.5, ZW, 'concreto', BEIGE);
  // concrete planters
  for (let i = 0; i < 3; i++) {
    const x = 0.75 + i * 1.25;
    caja(x, x + 1.2, B, B + 0.35, 0.6, 0.95, 'concreto', 0xb9b7ae);
    caja(x + 0.05, x + 1.15, B + 0.35, B + 0.55, 0.64, 0.91, 'liso', 0x3f5230);
  }
  caja(7.95, 9.5, B, B + 0.35, 0.6, 0.95, 'concreto', 0xb9b7ae);
  caja(8.0, 9.45, B + 0.35, B + 0.55, 0.64, 0.91, 'liso', 0x79827c);
  // name sign
  caja(4.75, 6.5, B, B + 0.98, 0.65, 0.75, 'metal', 0x6b3a2c);
  aviso('frente', 4.8, 6.45, B + 0.5, B + 0.92, 0.635, 'Edif. Yupanqui', { fondo: 0x6b3a2c, tinta: 0xf2eee8 });
  aviso('frente', 4.8, 6.45, B + 0.1, B + 0.48, 0.635, 'Cra 7 # 150 - 55', { fondo: 0x6b3a2c, tinta: 0xf2eee8 });

  // entrance steps
  for (let k = 0; k < 5; k++) {
    const z = 0.1 + k * 0.2, y = B * (k + 1) / 5;
    caja(10.1, 11.95, 0, y, z, ZW, 'concreto', BEIGE);
    caja(10.1, 11.95, y - 0.03, y + 0.005, z - 0.015, z + 0.02, 'liso', 0x77736b);
  }
  // black handrail
  caja(11.76, 11.8, 0.2, 1.15, 0.18, 0.22, 'metal', NEGRO);
  caja(11.76, 11.8, B, 2.0, 0.98, 1.02, 'metal', NEGRO);
  cuad([11.78, 1.1, 0.18], [11.78, 1.95, 1.02], [11.78, 2.01, 1.02], [11.78, 1.16, 0.18], 'metal', NEGRO);
  cuad([11.75, 1.15, 0.18], [11.81, 1.15, 0.18], [11.81, 2.0, 1.02], [11.75, 2.0, 1.02], 'metal', NEGRO);

  // ---------- right side: almost blank, horizontal joints ----------
  for (let i = 0; i < 5; i++) {
    const y = S + i * H - 0.02;
    pano('der', i ? ZR : ZG, 10.4, y, y + 0.04, 14.712, 'liso', 0xa9adb0);
  }
  ventana('der', 3.0, 4.2, gy0, gy1, 14.7, { vidrio: VIDOSC, marco: NEGRO, nx: 2 });

  // ---------- left side: party wall with joints ----------
  for (let i = 0; i < 4; i++) {
    const y = S + i * H - 0.02;
    pano('izq', ZW, 10.4, y, y + 0.04, 0.088, 'liso', 0xb9bcbe);
  }

  // ---------- back ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? B - 0.05 : S + (f - 1) * H;
    const xs = [[0.8, 2.6], [3.6, 5.9], [6.9, 7.7], [8.7, 11.0], [12.2, 14.0]];
    for (let k = 0; k < xs.length; k++) {
      const chico = k === 2;
      ventana('fondo', xs[k][0], xs[k][1], y + (chico ? 1.5 : 1.0), y + 2.35, 10.33,
        { vidrio: VID, marco: NEGRO, nx: chico ? 1 : 2, saliente: 0.07 });
      pano('fondo', xs[k][0] + 0.07, xs[k][1] - 0.07, y + (chico ? 1.57 : 1.07), y + 2.28, 10.4, 'vidrio', VID);
    }
  }

  // ---------- roof ----------
  techo(0.1, 12.0, ZW, 10.4, R + 0.02, 'concreto', 0x9a9a96);
  techo(12.0, 14.7, ZR, 10.4, R + 0.02, 'concreto', 0x9a9a96);
  const P = R + 0.4, C = P + 0.06;
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, R, P, z0, z1, 'liso', BLANCO);
    caja(x0, x1, P, C, z0, z1, 'metal', NEGRO);
  };
  pretil(0.1, 2.75, ZW, ZW + 0.18);
  pretil(6.8, 7.65, ZW, ZW + 0.18);
  pretil(11.82, 12.0, ZW, ZR);
  pretil(11.82, 14.7, ZR, ZR + 0.18);
  pretil(0.1, 0.28, ZW + 0.18, 10.22);
  pretil(14.52, 14.7, ZR + 0.18, 10.22);
  pretil(0.1, 14.7, 10.22, 10.4);
  // stair and lift housing, set back from the street
  caja(5.8, 8.8, R, 16.6, 5.6, 8.8, 'liso', BLANCO2);
  caja(5.7, 8.9, 16.6, 16.7, 5.5, 8.9, 'concreto', 0x8f908d);
  ventana('der', 6.4, 7.6, R + 0.9, R + 1.6, 8.8, { vidrio: VIDOSC, marco: NEGRO });
}
