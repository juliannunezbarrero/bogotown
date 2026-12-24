export const medidas = { ancho: 32.1, fondo: 27.9, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2f37, OSCURO = 0x1d2026, JUNTA = 0x1b1e24, CREMA = 0xd9d5ca;
  const MARCO = 0x23262b, MADERA = 0x6e4a30, GRIS = 0x74767a;
  const ALTO = 22.7, AZOTEA = 21.7, SOF = 6.0;
  const base = 7.5, paso = 3.0, hv = 1.45;

  // ---------- upper volumes ----------
  caja(1.5, 31.7, SOF, AZOTEA, 0.35, 22.9, 'liso', OSCURO);
  caja(0.3, 1.5, SOF, AZOTEA, 5.9, 22.9, 'liso', OSCURO);
  caja(2.2, 31.7, SOF, AZOTEA, 22.9, 27.6, 'liso', OSCURO);
  // corner pier and right end wall
  caja(1.2, 1.6, SOF, ALTO, 0, 3.5, 'concreto', NEGRO);
  caja(31.7, 32, 0, ALTO, 0, 27.9, 'concreto', NEGRO);

  // ---------- horizontal bands ----------
  const bandas = [[SOF, base]];
  for (let f = 0; f < 4; f++) bandas.push([base + f * paso + hv, base + (f + 1) * paso]);
  bandas.push([base + 4 * paso + hv, ALTO]);
  for (const [y0, y1] of bandas) {
    caja(1.6, 31.7, y0, y1, 0, 0.4, 'concreto', NEGRO);
    caja(0, 0.35, y0, y1, 5.9, 22.9, 'concreto', NEGRO);
    caja(2.2, 31.7, y0, y1, 27.5, 27.9, 'concreto', NEGRO);
    // oblique corner on the left side
    cuad([1.2, y0, 3.5], [0, y0, 5.9], [0, y1, 5.9], [1.2, y1, 3.5], 'concreto', NEGRO);
    cuad([1.2, y0, 3.5], [0, y0, 5.9], [0.35, y0, 5.9], [1.55, y0, 3.5], 'liso', OSCURO);
    cuad([1.2, y1, 3.5], [0, y1, 5.9], [0.35, y1, 5.9], [1.55, y1, 3.5], 'liso', NEGRO);
    // underside of the front band
    cuad([1.6, y0, 0], [31.7, y0, 0], [31.7, y0, 0.4], [1.6, y0, 0.4], 'liso', OSCURO);
    // cladding joints
    for (let k = 1; k < 3; k++) {
      const y = y0 + (y1 - y0) * k / 3;
      pano('frente', 1.2, 32, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
    }
    for (let x = 2.2; x < 31.8; x += 1.0)
      pano('frente', x - 0.01, x + 0.01, y0, y1, -0.01, 'liso', JUNTA);
  }

  // ---------- main facade windows ----------
  const grupos = [[1.6, 6.8, 2], [7.3, 12.5, 2], [13.05, 20.4, 3], [20.9, 26.1, 2], [26.6, 31.7, 2]];
  const tonos = [0x8d9cab, 0xc9cbc8, 0x5f6f80, 0xb4bcc2, 0x71869b, 0xd4d3cc, 0x4d5966];
  for (let f = 0; f < 5; f++) {
    const y0 = base + f * paso, y1 = y0 + hv;
    let n = 0;
    for (let g = 0; g < 5; g++) {
      const [a, b, u] = grupos[g];
      const w = (b - a) / u;
      for (let i = 0; i < u; i++) {
        const x = a + i * w;
        const inv = (f + n) % 3;
        const cortes = inv === 0 ? [0, 0.25, 0.75, 1] : inv === 1 ? [0, 0.42, 0.72, 1] : [0, 0.27, 0.58, 1];
        for (let k = 0; k < 3; k++) {
          let c = tonos[(f * 3 + n * 5 + (k === 2 ? 1 : 0)) % 7];
          if (f === 4) c = (n % 4 === 1) ? 0x9a9fa3 : 0x56616e;
          if (f === 4 && g === 4 && i === 0) c = 0x9c3038;
          ventana('frente', x + w * cortes[k], x + w * cortes[k + 1], y0, y1, 0.35,
            { vidrio: c, marco: MARCO, grosor: 0.04, saliente: 0.05 });
        }
        n++;
      }
      // dark pier between groups
      if (g < 4) caja(b, grupos[g + 1][0], y0, y1, 0.2, 0.4, 'liso', OSCURO);
    }
  }
  // rental notices on the glass
  aviso('frente', 16.6, 17.7, 13.75, 14.6, 0.28, 'ARRIENDA 310 236 8365', { fondo: 0xf0f0ec, tinta: 0x222222 });
  aviso('frente', 19.0, 19.7, 13.6, 14.7, 0.28, 'SE ARRIENDA', { fondo: 0xf0f0ec, tinta: 0xa04030 });
  aviso('frente', 23.7, 25.8, 13.95, 14.25, 0.28, '313 661 5850', { fondo: 0xf0f0ec, tinta: 0x222222 });
  aviso('frente', 22.0, 22.9, 16.65, 17.5, 0.28, 'SE ARRIENDA', { fondo: 0xf0f0ec, tinta: 0x333333 });
  aviso('frente', 29.9, 30.7, 13.9, 14.4, 0.28, 'SE ARRIENDA', { fondo: 0xf0f0ec, tinta: 0x333333 });

  // ---------- left side and back windows ----------
  for (let f = 0; f < 5; f++) {
    const y0 = base + f * paso, y1 = y0 + hv;
    // oblique glazing
    cuad([1.5, y0, 3.5], [0.3, y0, 5.9], [0.3, y1, 5.9], [1.5, y1, 3.5], 'vidrio', 0xa9b5b6);
    caja(0.86, 0.94, y0, y1, 4.62, 4.72, 'metal', MARCO);
    let n = 0;
    for (const [a, b] of [[6.2, 11.3], [11.8, 16.9], [17.4, 22.5]]) {
      const m = (a + b) / 2;
      for (const [p, q] of [[a, m], [m, b]]) {
        ventana('izq', p, q, y0, y1, 0.3, { vidrio: tonos[(f * 2 + n * 3) % 7], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3 });
        n++;
      }
    }
    rejilla(2.6, 31.4, y0, y1, 8, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 27.6, { vidrio: tonos[(f * 3 + i * 2) % 7], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3 });
    }, { margenX: 0.2, margenY: 0 });
  }

  // ---------- ground floor and mezzanine volumes ----------
  const ZS = 3.2;
  caja(2.2, 13.2, 0, SOF, ZS, 27.9, 'liso', CREMA);
  caja(13.2, 17.9, 0, SOF, 7.5, 27.9, 'liso', CREMA);
  caja(17.9, 29.2, 0, SOF, ZS, 27.9, 'liso', CREMA);
  caja(29.2, 31.7, 0, SOF, 8, 27.9, 'liso', 0x3a3532);

  // sloped black soffit and timber ceiling of the arcade
  cuad([1.2, SOF, 0], [31.7, SOF, 0], [31.7, 5.5, 0.9], [1.2, 5.5, 0.9], 'liso', OSCURO);
  cuad([1.2, 5.5, 0.9], [31.7, 5.5, 0.9], [31.7, 5.5, ZS], [1.2, 5.5, ZS], 'liso', MADERA);
  cuad([1.2, SOF, 0], [1.2, 5.5, 0.9], [1.2, 5.5, 3.5], [1.2, SOF, 3.5], 'liso', NEGRO);
  cuad([13.2, 5.5, ZS], [17.9, 5.5, ZS], [17.9, 5.5, 7.5], [13.2, 5.5, 7.5], 'liso', MADERA);
  cuad([29.2, 5.5, ZS], [31.7, 5.5, ZS], [31.7, 5.5, 8], [29.2, 5.5, 8], 'liso', 0x3c2a20);
  // overhang soffit on the left side
  cuad([0, SOF, 5.9], [2.2, SOF, 5.9], [2.2, SOF, 22.9], [0, SOF, 22.9], 'liso', OSCURO);
  cuad([1.2, SOF, 3.2], [2.2, SOF, 3.2], [2.2, SOF, 5.9], [0, SOF, 5.9], 'liso', OSCURO);

  // black columns: 5.7 / 5.7 / 7.9 / 5.7 / 5.3 m bays
  caja(1.2, 1.95, 0, 5.85, 0.45, 1.5, 'concreto', NEGRO);
  for (const x of [7.05, 12.78, 20.65, 26.35])
    caja(x - 0.32, x + 0.32, 0, 5.85, 0.45, 1.4, 'concreto', NEGRO);
  for (const z of [9, 14.5, 20])
    caja(0.4, 1.0, 0, SOF, z - 0.3, z + 0.3, 'concreto', NEGRO);
  // inner cream columns
  for (const x of [2.45, 7.95, 13.0, 18.15, 21.4, 25.9])
    caja(x - 0.22, x + 0.22, 0, 5.5, 2.8, ZS + 0.1, 'liso', 0xe4e0d6);

  // shop windows on both levels
  const local = (a, b, n, v) => ventana('frente', a, b, 0.12, 2.55, ZS, { vidrio: v, marco: 0x3a3d40, nx: n, grosor: 0.06 });
  const alto = (a, b, n, v) => ventana('frente', a, b, 3.55, 5.35, ZS, { vidrio: v, marco: 0x2c2e31, nx: n, grosor: 0.06 });
  local(2.75, 5.0, 2, 0x56656f); local(5.1, 7.65, 3, 0x4a5358);
  local(8.25, 10.4, 2, 0x4c4a48); local(10.5, 12.7, 2, 0x586470);
  local(18.45, 21.1, 3, 0x5a6874);
  local(21.7, 23.8, 2, 0x4b4e52); local(23.9, 25.6, 2, 0x55544c);
  local(26.2, 29.0, 3, 0x3c4a5c);
  alto(2.75, 7.65, 4, 0x4e5a62); alto(8.25, 12.7, 4, 0x4a4f52);
  alto(18.45, 21.1, 2, 0x5c666c); alto(21.7, 25.6, 4, 0x6a747a); alto(26.2, 29.0, 3, 0x59636b);

  // sign fascia
  caja(2.2, 13.2, 2.6, 3.5, 3.05, ZS, 'liso', 0x33353a);
  caja(17.9, 29.2, 2.6, 3.5, 3.05, ZS, 'liso', 0x33353a);
  caja(2.7, 12.75, 3.4, 3.5, 2.75, 3.1, 'liso', CREMA);
  baranda('frente', 2.7, 7.7, 3.5, 2.8, { alto: 0.85, color: 0x2a2a2c, cada: 0.35 });
  baranda('frente', 8.2, 12.75, 3.5, 2.8, { alto: 0.85, color: 0x2a2a2c, cada: 0.35 });

  const S = 3.03, B = 2.72;
  aviso('frente', 2.7, 4.7, 2.65, 3.38, S, 'i-store', { fondo: 0x173a86, tinta: 0xffffff });
  aviso('frente', 4.9, 7.7, 2.65, 3.38, S, 'efecty', { fondo: 0xf2bd22, tinta: 0x1c1c1c });
  aviso('frente', 5.0, 7.5, 4.92, 5.32, 3.1, 'i-support', { fondo: 0x111214, tinta: 0xffffff });
  aviso('frente', 8.2, 10.9, 3.03, 3.4, S, 'DIVISAS UNICENTRO', { fondo: 0x141416, tinta: 0xffffff });
  aviso('frente', 8.2, 10.9, 2.62, 3.03, S, 'CAMBIOS', { fondo: 0x241214, tinta: 0xe03a30 });
  aviso('frente', 11.0, 12.76, 2.65, 3.38, S, 'gp PLOTTER IMPRESIÓN', { fondo: 0xeeeae6, tinta: 0xc8242c });
  aviso('frente', 9.3, 10.4, 0.3, 2.3, 3.11, 'DIVISAS UNICENTRO', { fondo: 0xeeeeea, tinta: 0xa03038 });
  aviso('frente', 11.3, 12.6, 0.3, 2.3, 3.11, 'GP PLOTTER', { fondo: 0xb9d3e4, tinta: 0x2a4c8c });
  pano('frente', 18.4, 20.0, 2.65, 3.38, S, 'liso', 0xb32530);
  pano('frente', 20.0, 21.15, 2.65, 3.38, S, 'liso', 0x1d4a9c);
  aviso('frente', 21.65, 24.1, 2.65, 3.38, S, 'LLAVES CERRAJERÍA 24 HORAS', { fondo: 0xb81f2a, tinta: 0xffffff });
  aviso('frente', 24.15, 25.66, 3.03, 3.4, S, 'ALARMAS Y CERRADURAS', { fondo: 0x2b2a22, tinta: 0xf0dc70 });
  aviso('frente', 24.15, 25.66, 2.62, 3.03, S, 'ELECTRO LINE', { fondo: 0xd8c65a, tinta: 0xb02020 });
  aviso('frente', 22.7, 24.5, 3.55, 3.9, 3.1, 'ELEGANZA', { fondo: 0xe6ebe6, tinta: 0x2c4a44 });
  aviso('frente', 26.7, 29.0, 2.65, 3.38, S, 'Valentinos', { fondo: 0x1b2c66, tinta: 0xffffff });

  // ---------- main entrance: deep hall, mezzanine and stair ----------
  ventana('frente', 13.4, 16.2, 0.1, 2.85, 7.5, { vidrio: 0x39424a, marco: 0x2a2c2e, nx: 4 });
  ventana('frente', 13.4, 17.7, 3.5, 5.3, 7.5, { vidrio: 0x48535a, marco: 0x2a2c2e, nx: 4 });
  caja(13.2, 16.3, 3.0, 3.4, 5.8, 7.5, 'liso', CREMA);
  cuad([13.2, 3.0, 5.8], [16.3, 3.0, 5.8], [16.3, 3.0, 7.5], [13.2, 3.0, 7.5], 'liso', 0x8a8378);
  baranda('frente', 13.2, 16.3, 3.4, 5.85, { alto: 0.9, color: 0x2a2a2c, cada: 0.3 });
  const pel = 16;
  for (let i = 0; i < pel; i++)
    caja(16.4, 17.85, 0, 3.4 * (i + 1) / pel, 3.3 + i * 0.26, i === pel - 1 ? 7.5 : 3.3 + (i + 1) * 0.26, 'liso', i % 2 ? 0xa98a68 : 0x9c7d5c);
  // stair stringer and handrail
  cuad([16.36, 0, 3.3], [16.36, 3.4, 7.3], [16.36, 3.75, 7.3], [16.36, 0.35, 3.3], 'liso', 0xe4e0d6);
  cuad([16.36, 1.1, 3.3], [16.36, 4.5, 7.3], [16.36, 4.58, 7.3], [16.36, 1.18, 3.3], 'metal', 0x2a2a2c);
  for (let i = 0; i < 6; i++) {
    const z = 3.32 + i * 0.78, y = (z - 3.3) * 0.85;
    caja(16.34, 16.38, y, y + 1.14, z, z + 0.04, 'metal', 0x2a2a2c);
  }

  // side passage at the right
  caja(29.2, 31.7, 2.9, 3.3, 7.8, 8, 'liso', 0x2a2624);
  ventana('frente', 29.5, 31.4, 0.05, 2.8, 8, { vidrio: 0x30353a, marco: 0x5a3a26, nx: 2 });
  pano('frente', 29.4, 31.5, 3.4, 5.3, 7.98, 'liso', MADERA);

  // left side and back, street level
  for (let i = 0; i < 5; i++) {
    const z = 4.0 + i * 3.7;
    ventana('izq', z, z + 3.0, 0.15, 2.6, 2.2, { vidrio: 0x55626b, marco: 0x3a3d40, nx: 3 });
    ventana('izq', z, z + 3.0, 3.5, 5.3, 2.2, { vidrio: 0x5c6870, marco: 0x3a3d40, nx: 3 });
  }
  aviso('izq', 4.0, 7.0, 2.7, 3.35, 2.17, 'efecty', { fondo: 0xf2bd22, tinta: 0x1c1c1c });
  rejilla(2.8, 31.2, 3.6, 5.2, 7, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 27.9 - 0.08, { vidrio: 0x5c6870, marco: MARCO, nx: 2, saliente: 0.08 });
    pano('fondo', a0, a1, 3.6, 5.2, 27.9, 'vidrio', 0x5c6870);
  }, { margenX: 0.4, margenY: 0 });
  pano('fondo', 14, 17, 0, 2.7, 27.9, 'metal', 0x4a4d50);
  pano('fondo', 24, 28, 0, 2.8, 27.9, 'metal', 0x5a5d60);

  // ---------- roof ----------
  techo(1.5, 31.7, 0.4, 22.6, AZOTEA + 0.02, 'concreto', GRIS);
  techo(0.35, 1.5, 5.9, 22.6, AZOTEA + 0.02, 'concreto', GRIS);
  techo(2.5, 31.7, 22.6, 27.5, AZOTEA + 0.02, 'concreto', GRIS);
  cuad([1.2, AZOTEA, 3.5], [0, AZOTEA, 5.9], [1.5, AZOTEA, 5.9], [1.5, AZOTEA, 3.5], 'concreto', GRIS);
  // parapets around the rear notch
  caja(0.35, 2.5, AZOTEA, ALTO, 22.6, 22.9, 'concreto', NEGRO);
  caja(2.2, 2.5, AZOTEA, ALTO, 22.9, 27.5, 'concreto', NEGRO);
  // stair and lift housing
  caja(14, 19, AZOTEA, 24.2, 12, 17, 'concreto', 0x4a4d53);
  techo(13.9, 19.1, 11.9, 17.1, 24.22, 'concreto', 0x66686c);
  pano('frente', 15, 15.9, AZOTEA, 23.8, 11.98, 'metal', 0x7b7f83);
  caja(22, 24.2, AZOTEA, 23.1, 14, 16, 'metal', 0x8b8e90);
  // floodlights on the front parapet
  for (const x of [2.3, 7.5, 13.1, 20.8, 26.4]) {
    caja(x - 0.04, x + 0.04, 22.6, 23.0, -0.3, 0.2, 'metal', 0x2a2c30);
    caja(x - 0.5, x + 0.5, 22.95, 23.08, -0.45, -0.1, 'metal', 0x33363a);
  }
  // antennas
  caja(6.97, 7.03, AZOTEA, 25.0, 5, 5.06, 'metal', 0x6d7074);
  for (let i = 0; i < 4; i++)
    caja(6.3 + i * 0.1, 7.7 - i * 0.1, 24.0 + i * 0.25, 24.04 + i * 0.25, 5, 5.05, 'metal', 0x6d7074);
  for (const x of [20.2, 20.8]) {
    caja(x - 0.04, x + 0.04, AZOTEA, 25.2, 6, 6.08, 'metal', 0x6d7074);
    caja(x - 0.12, x + 0.12, 23.7, 25.1, 5.88, 6.02, 'metal', 0xb9bcbe);
  }
  caja(20.2, 20.8, 23.3, 23.36, 6.01, 6.07, 'metal', 0x6d7074);
}
