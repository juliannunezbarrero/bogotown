export const medidas = { ancho: 15.8, fondo: 37.2, alto: 7.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb0a692, JUNTA = 0x8d8371, LADR = 0xc0ad8c, BLANCO = 0xd3ccbd;
  const SOFITO = 0x5a5348, BORDE = 0x9a9484, MARCO = 0xd4d8d6, AZUL = 0x1f2f9c;
  const ESMERIL = 0x92a19d, OSCURO = 0x2f383a, FRANJA = 0xc3cbc8;
  const X0 = 0.7, X1 = 15.1, ZB = 7.5, G0 = 1.85, G1 = 8.55;
  const PISO = 0.5, H = 6.9, E0 = 7.08, E1 = 7.3;

  // ---------- main volume ----------
  caja(X0, G1, 0, H, 0.15, ZB, 'liso', BLANCO);
  caja(G1, X1, 0, E0, 0, ZB, 'concreto', PIEDRA);
  caja(X0, G0, 0, 6.45, 0, 0.45, 'ladrillo', LADR);
  caja(X0, G1, 6.45, E0, 0, ZB, 'liso', 0x6b6354);
  caja(G0, G1, 0, PISO, 0, 0.15, 'concreto', PIEDRA);
  for (const x of [2.9, 5.35, 7.3]) pano('frente', x, x + 0.02, 6.47, 6.88, -0.012, 'liso', 0x4c463c);

  // ---------- rear volumes ----------
  caja(2.75, 10.4, 0, E0, ZB, 16.5, 'ladrillo', LADR);
  caja(2.8, 8.4, 0, 4.2, 16.5, 25.7, 'ladrillo', LADR);
  caja(2.75, 13.05, 0, 4.6, 25.7, 37.05, 'liso', BLANCO);
  techo(2.8, 8.4, 16.5, 25.7, 4.215, 'concreto', 0x8f8d86);
  techo(2.75, 13.05, 25.7, 37.05, 4.615, 'concreto', 0x8f8d86);
  // low parapets
  caja(2.8, 2.95, 4.2, 4.45, 16.5, 25.7, 'concreto', BORDE);
  caja(8.25, 8.4, 4.2, 4.45, 16.5, 25.7, 'concreto', BORDE);
  caja(2.75, 13.05, 4.6, 4.85, 25.7, 25.85, 'concreto', BORDE);
  caja(2.75, 13.05, 4.6, 4.85, 36.9, 37.05, 'concreto', BORDE);
  caja(2.75, 2.9, 4.6, 4.85, 25.85, 36.9, 'concreto', BORDE);
  caja(12.9, 13.05, 4.6, 4.85, 25.85, 36.9, 'concreto', BORDE);

  // ---------- flying roof with sloping soffit ----------
  const alero = (x0, x1, z0, z1, a0, a1, b0, b1) => {
    caja(x0, x1, E0, E1, z0, z1, 'concreto', BORDE);
    techo(x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, E1 + 0.015, 'concreto', 0xa5a49e);
    if (b0 > z0) cuad([x0, E0, z0], [x1, E0, z0], [a1, H - 0.12, b0], [a0, H - 0.12, b0], 'liso', SOFITO);
    cuad([x0, E0, z1], [x1, E0, z1], [a1, H - 0.12, b1], [a0, H - 0.12, b1], 'liso', SOFITO);
    cuad([x0, E0, z0], [x0, E0, z1], [a0, H - 0.12, b1], [a0, H - 0.12, b0], 'liso', SOFITO);
    cuad([x1, E0, z0], [x1, E0, z1], [a1, H - 0.12, b1], [a1, H - 0.12, b0], 'liso', SOFITO);
  };
  alero(0, 15.8, -1.2, 8, X0, X1, 0, ZB);
  alero(2.25, 10.8, 8, 17, 2.75, 10.4, 8, 16.5);

  // ---------- glazed left half of the main facade ----------
  const f = [0, 0.167, 0.34, 0.52, 0.81, 1];
  const gx = f.map(t => G0 + (G1 - G0) * t);
  const P = 0.15;
  for (let i = 0; i < 5; i++) {
    const a = gx[i], b = gx[i + 1];
    // upper floor
    ventana('frente', a, b, 4.2, 6.45, P, { vidrio: i < 2 ? ESMERIL : (i === 2 ? 0x74817f : 0x47545a), marco: MARCO, grosor: 0.05 });
    if (i === 2) pano('frente', b - 0.42, b - 0.06, 4.27, 6.39, P - 0.03, 'vidrio', OSCURO);
    for (let k = 0; k < 7; k++) {
      const y = 4.82 + k * 0.13;
      pano('frente', a + 0.06, b - 0.06, y, y + 0.05, P - 0.04, 'liso', i < 3 ? 0xa9b5b1 : FRANJA);
    }
    // opaque spandrel
    pano('frente', a, b, 3.05, 4.2, P - 0.02, 'liso', 0xaab3a9);
    caja(a, a + 0.05, 3.05, 4.2, P - 0.06, P, 'metal', MARCO);
    // ground floor
    if (i === 3) {
      const m = a + (b - a) * 0.47;
      ventana('frente', a, m, PISO, 3.05, P, { vidrio: 0x59666a, marco: 0xe2e5e3, grosor: 0.1, saliente: 0.1 });
      ventana('frente', m, b, PISO, 3.05, P, { vidrio: 0x20272a, marco: 0xe2e5e3, grosor: 0.07, saliente: 0.08 });
      caja(m - 0.17, m - 0.13, 1.2, 2.2, P - 0.16, P, 'metal', 0xb8bcbc);
    } else {
      ventana('frente', a, b, PISO, 3.05, P, { vidrio: OSCURO, marco: MARCO, grosor: 0.05 });
      for (let k = 0; k < 6; k++) {
        const y = 1.2 + k * 0.15;
        pano('frente', a + 0.06, b - 0.06, y, y + 0.045, P - 0.04, 'liso', 0x98a3a1);
      }
    }
  }
  caja(G1 - 0.05, G1, 3.05, 4.2, P - 0.06, P, 'metal', MARCO);
  caja(G0, G1, 3.02, 3.09, P - 0.08, P, 'metal', MARCO);
  caja(G0, G1, 4.16, 4.23, P - 0.08, P, 'metal', MARCO);
  aviso('frente', gx[3] + 0.12, gx[4] - 0.12, 3.12, 3.42, P - 0.05, 'Calle 92 # 15-80', { fondo: 0xaab3a9, tinta: 0x15181a });
  // round light on the brick pier
  caja(1.15, 1.37, 0.95, 1.13, -0.06, 0, 'metal', 0x4a443c);

  // ---------- stone right half: slab joints ----------
  const S0 = 9.1, S1 = 14.5, ST = 3.05;
  for (let k = 0; k < 18; k++) {
    const y = PISO + 0.36 * k;
    if (y > 6.8) break;
    const y2 = Math.min(y + 0.36, 6.85);
    if (y > ST) {
      pano('frente', G1, X1, y, y + 0.015, -0.012, 'liso', JUNTA);
      for (let n = 0; n < 6; n++) {
        const x = G1 + 0.35 + n * 1.12 + ((k * 5) % 7) * 0.12;
        if (x < X1 - 0.1) pano('frente', x, x + 0.013, y, y2, -0.012, 'liso', JUNTA);
      }
    } else {
      pano('frente', G1, S0, y, y + 0.015, -0.012, 'liso', JUNTA);
      pano('frente', S1, X1, y, y + 0.015, -0.012, 'liso', JUNTA);
    }
    pano('der', 0, ZB, y, y + 0.015, X1 + 0.012, 'liso', JUNTA);
    for (let n = 0; n < 5; n++) {
      const z = 0.5 + n * 1.35 + ((k * 3) % 5) * 0.2;
      if (z < 5.4) pano('der', z, z + 0.013, y, y2, X1 + 0.012, 'liso', JUNTA);
    }
  }

  // ---------- right-hand shopfront ----------
  const sx = [S0, 10.45, 11.55, 13.05, S1];
  for (let i = 0; i < 4; i++) {
    ventana('frente', sx[i], sx[i + 1], PISO, ST, 0, {
      vidrio: i === 3 ? 0x7f8d8a : (i === 0 ? 0x6d7a77 : 0x8fa09e), marco: 0xdde0de, grosor: i === 1 || i === 2 ? 0.07 : 0.05
    });
  }
  for (let k = 0; k < 6; k++) pano('frente', S0 + 0.06, sx[1] - 0.06, 1.3 + k * 0.15, 1.34 + k * 0.15, -0.04, 'liso', 0xa5b0ad);
  // poster 1
  pano('frente', 10.62, 11.42, 0.62, 2.95, -0.04, 'liso', 0xd3e4e4);
  pano('frente', 10.74, 11.3, 1.55, 2.5, -0.05, 'liso', 0x2b4fae);
  for (let k = 0; k < 5; k++) {
    pano('frente', 10.8, 10.88, 1.65 + k * 0.17, 1.73 + k * 0.17, -0.056, 'liso', 0xe8f0f4);
    pano('frente', 10.94, 11.24, 1.67 + k * 0.17, 1.71 + k * 0.17, -0.056, 'liso', 0xb9c9ea);
  }
  aviso('frente', 10.7, 11.34, 2.6, 2.85, -0.05, 'Servicios', { fondo: 0xd3e4e4, tinta: AZUL });
  pano('frente', 10.9, 11.16, 1.12, 1.4, -0.05, 'liso', 0x3a4668);
  pano('frente', 10.62, 11.42, 0.62, 0.78, -0.05, 'liso', 0xa7cf6c);
  // poster 2
  pano('frente', 11.68, 12.92, 0.62, 2.98, -0.04, 'liso', 0xcfe3de);
  aviso('frente', 11.72, 12.45, 2.72, 2.93, -0.05, 'Un servicio pensado en ti', { fondo: 0xcfe3de, tinta: AZUL });
  pano('frente', 11.75, 12.15, 1.75, 2.62, -0.05, 'liso', 0xd8a9a4);
  pano('frente', 11.85, 12.03, 2.3, 2.55, -0.056, 'liso', 0x6b4638);
  pano('frente', 12.15, 12.55, 1.7, 2.3, -0.05, 'liso', 0x8c4a48);
  pano('frente', 12.25, 12.43, 2.08, 2.3, -0.056, 'liso', 0x33262a);
  pano('frente', 12.6, 12.88, 1.75, 2.1, -0.05, 'liso', 0x3a4668);
  pano('frente', 11.75, 12.7, 1.4, 1.46, -0.05, 'liso', 0x8cba57);
  pano('frente', 11.75, 12.5, 1.25, 1.31, -0.05, 'liso', 0x8cba57);
  pano('frente', 11.68, 12.92, 0.62, 0.74, -0.05, 'liso', 0xa7cf6c);
  // door handles
  caja(11.47, 11.51, 1.2, 2.1, -0.13, 0, 'metal', 0xb8bcbc);
  caja(11.6, 11.64, 1.2, 2.1, -0.13, 0, 'metal', 0xb8bcbc);

  // ---------- Fundacion Santa Fe sign ----------
  aviso('frente', 9.95, 12.8, 4.17, 4.45, -0.03, 'Fundación Santa Fe', { fondo: PIEDRA, tinta: AZUL });
  aviso('frente', 11.35, 12.8, 3.9, 4.17, -0.03, 'de Bogotá', { fondo: PIEDRA, tinta: AZUL });
  aviso('frente', 10.75, 12.88, 3.3, 3.9, -0.03, 'Cerca', { fondo: PIEDRA, tinta: 0xe6e8e8 });
  caja(10.02, 10.66, 3.5, 3.7, -0.09, 0, 'liso', AZUL);
  caja(10.24, 10.44, 3.28, 3.92, -0.09, 0, 'liso', AZUL);
  // radial emblem
  const cx = 13.6, cy = 3.88, zl = -0.04;
  const trazo = (xa, ya, xb, yb, w) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, zl], [xb + nx, yb + ny, zl], [xb - nx, yb - ny, zl], [xa - nx, ya - ny, zl], 'liso', AZUL);
  };
  for (let k = 0; k < 10; k++) {
    const t = Math.PI * 2 * k / 10 + Math.PI / 10;
    const pt = (r, d) => [cx + r * Math.cos(t + d), cy + r * Math.sin(t + d)];
    const a = pt(0.2, 0), b = pt(0.56, 0), c = pt(0.32, 0), d = pt(0.54, 0.24), e = pt(0.54, -0.24);
    trazo(a[0], a[1], b[0], b[1], 0.08);
    trazo(c[0], c[1], d[0], d[1], 0.08);
    trazo(c[0], c[1], e[0], e[1], 0.08);
  }

  // ---------- left side: two rows of tall windows ----------
  for (let i = 0; i < 4; i++) {
    const z = 0.8 + i * 1.7;
    ventana('izq', z, z + 1.0, 3.95, 6.15, X0, { vidrio: i === 0 ? 0x39464a : 0x71858a, marco: 0x8b8f8c, grosor: 0.05 });
    ventana('izq', z, z + 1.0, 0.6, 2.85, X0, { vidrio: i === 1 ? 0x39464a : 0x71858a, marco: 0x8b8f8c, grosor: 0.05 });
    pano('izq', z + 1.33, z + 1.345, PISO, 6.45, X0 - 0.012, 'liso', 0xaaa294);
  }
  pano('izq', 0.45, ZB, 3.4, 3.43, X0 - 0.012, 'liso', 0xaaa294);

  // ---------- right side ----------
  ventana('der', 5.75, 6.5, 3.3, 6.1, X1, { vidrio: 0x3b474b, marco: 0x6d6f6c, grosor: 0.05, ny: 2 });
  for (let i = 0; i < 3; i++) {
    const z = 9.2 + i * 2.4;
    ventana('der', z, z + 1.2, 3.95, 6.0, 10.4, { vidrio: 0x5b6b70, marco: 0x8b8f8c });
    ventana('der', z, z + 1.2, 0.8, 2.85, 10.4, { vidrio: 0x5b6b70, marco: 0x8b8f8c });
  }
  for (let i = 0; i < 3; i++) {
    const z = 18 + i * 2.5;
    ventana('der', z, z + 1.3, 1.0, 2.9, 8.4, { vidrio: 0x5b6b70, marco: 0x8b8f8c });
  }
  for (let i = 0; i < 4; i++) {
    const z = 26.9 + i * 2.6;
    ventana('der', z, z + 1.3, 1.1, 3.1, 13.05, { vidrio: 0x5b6b70, marco: 0x8b8f8c });
  }

  // ---------- backs ----------
  ventana('fondo', 11.3, 12.7, 3.95, 6.0, ZB, { vidrio: 0x5b6b70, marco: 0x8b8f8c, nx: 2 });
  ventana('fondo', 13.2, 14.6, 3.95, 6.0, ZB, { vidrio: 0x5b6b70, marco: 0x8b8f8c, nx: 2 });
  ventana('fondo', 13.2, 14.6, 0.8, 2.85, ZB, { vidrio: 0x5b6b70, marco: 0x8b8f8c, nx: 2 });
  pano('fondo', 11.5, 12.5, 0, 2.3, ZB + 0.02, 'metal', 0x62645f);
  ventana('fondo', 3.6, 5.6, 4.8, 6.2, 16.5, { vidrio: 0x5b6b70, marco: 0x8b8f8c, nx: 2 });
  ventana('fondo', 6.6, 8.6, 4.8, 6.2, 16.5, { vidrio: 0x5b6b70, marco: 0x8b8f8c, nx: 2 });
  for (let i = 0; i < 4; i++) {
    const x = 3.5 + i * 2.45;
    if (i === 2) pano('fondo', x, x + 1.1, 0, 2.4, 37.07, 'metal', 0x62645f);
    else ventana('fondo', x, x + 1.4, 1.1, 3.1, 37.05, { vidrio: 0x5b6b70, marco: 0x8b8f8c, nx: 2 });
  }

  // ---------- plinth, steps, planter and ramp railing ----------
  const PASO = 0xb9a988;
  caja(0, X0, 0, PISO, 0, ZB, 'concreto', PASO);
  caja(0, 15.8, 0, PISO, -0.8, 0, 'concreto', PASO);
  caja(4.3, 15.8, 0, 0.34, -1.15, -0.8, 'concreto', PASO);
  caja(4.3, 15.8, 0, 0.17, -1.5, -1.15, 'concreto', PASO);
  pano('frente', 4.3, 15.8, 0.46, 0.5, -0.812, 'liso', 0x958566);
  pano('frente', 4.3, 15.8, 0.3, 0.34, -1.162, 'liso', 0x958566);
  caja(0, 4.3, 0, 0.6, -1.5, -0.8, 'concreto', 0xcfc5b4);
  techo(0.1, 4.2, -1.4, -0.85, 0.612, 'liso', 0x3f3427);
  for (let i = 0; i < 9; i++) {
    const x = 0.15 + i * 0.45;
    caja(x, x + 0.38, 0.6, 0.78 + ((i * 3) % 4) * 0.06, -1.38, -0.92, 'liso', i % 3 === 0 ? 0x5d7f35 : 0x3c5a2a);
  }
  baranda('frente', 0.9, 4.2, PISO, -0.7, { alto: 0.9, color: 0x8c8f8e, cada: 1.1 });
}
