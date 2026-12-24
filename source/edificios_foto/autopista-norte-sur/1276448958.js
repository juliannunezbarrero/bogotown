export const medidas = { ancho: 15, fondo: 24.7, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15, D = 24.7;
  const GRAN = 0x4b4d53, GRAN_D = 0x29292c, JUNTA = 0x34363b;
  const GRIS = 0x969aa1, BANDA = 0xc3c6ca, BLANCO = 0xdcdcdc;
  const NARANJA = 0xd0603f, PLATA = 0xc4c9cd, OSCURO = 0x24272a, ACERO = 0x8d9296;
  const SOF = 3.95, TOP = 19.0, ZG = 0.25, ZB = 1.4;

  // ---------- massing ----------
  caja(0.05, W - 0.05, 0, SOF, ZB, D, 'liso', GRIS);
  caja(0.05, W - 0.05, SOF, 18.2, 0.3, D, 'liso', GRIS);
  caja(0.05, W - 0.05, 18.2, 21.2, 4, D, 'liso', GRIS);
  techo(0.3, W - 0.3, 0.3, 4, 18.22, 'concreto', 0x85868a);

  // granite portal frame
  caja(0, 1.2, SOF, TOP, 0, 1.3, 'liso', GRAN);
  caja(W - 1.2, W, SOF, TOP, 0, 1.3, 'liso', GRAN);
  caja(1.2, W - 1.2, SOF, 4.7, 0, 0.5, 'liso', GRAN_D);
  caja(1.2, W - 1.2, 17.8, TOP, 0, 0.5, 'liso', GRAN);
  // darker polished granite at the bottom of the piers
  for (const x of [0, W - 1.2]) {
    pano('frente', x, x + 1.2, SOF, 6.4, -0.006, 'liso', 0x35363a);
  }

  // granite joints
  for (let y = 4.7; y < 18.9; y += 0.62) {
    pano('frente', 0, 1.2, y, y + 0.025, -0.012, 'liso', JUNTA);
    pano('frente', W - 1.2, W, y, y + 0.025, -0.012, 'liso', JUNTA);
    pano('izq', 0, 1.3, y, y + 0.025, -0.008, 'liso', JUNTA);
    pano('der', 0, 1.3, y, y + 0.025, W + 0.008, 'liso', JUNTA);
  }
  for (let i = 0; i <= 10; i++) {
    const x = 1.2 + i * 1.26;
    pano('frente', x - 0.012, x + 0.012, SOF, 4.7, -0.01, 'liso', 0x18181a);
  }
  pano('frente', 1.2, W - 1.2, 4.32, 4.345, -0.01, 'liso', 0x18181a);
  pano('frente', 1.2, W - 1.2, 18.4, 18.425, -0.01, 'liso', JUNTA);

  // pale soffit slab under the overhang
  caja(0, W, 3.76, SOF, -0.06, 1.45, 'liso', BLANCO);
  cuad([0, 3.755, -0.06], [W, 3.755, -0.06], [W, 3.755, 1.45], [0, 3.755, 1.45], 'liso', 0xc9c9c7);

  // ---------- curtain wall: 10 columns, 4 storeys ----------
  const X0 = 1.2, CW = 1.26, B0 = 4.7, FH = 3.4;
  const cortes = [0, 0.9, 1.15, 2.9, 3.4];
  const tonos = [0x4d5b60, 0x445156, 0x5b6a6f, 0x3f4b50];
  for (let f = 0; f < 4; f++) {
    const b = B0 + f * FH;
    const filas = f === 3 ? 3 : 4;
    for (let r = 0; r < filas; r++) {
      for (let c = 0; c < 10; c++) {
        const t = (c * 3 + f * 5 + r) % 7 === 0 ? 0x526166 : tonos[r];
        pano('frente', X0 + c * CW, X0 + (c + 1) * CW, b + cortes[r], b + cortes[r + 1], ZG, 'vidrio', t);
      }
      const yl = b + cortes[r];
      caja(X0, W - X0, yl, yl + 0.06, ZG - 0.07, 0.3, 'metal', PLATA);
    }
  }
  caja(X0, W - X0, 17.72, 17.8, ZG - 0.07, 0.3, 'metal', OSCURO);
  for (let c = 1; c < 10; c++) {
    const x = X0 + c * CW;
    caja(x - 0.016, x + 0.016, B0, 17.8, ZG - 0.03, 0.3, 'metal', OSCURO);
  }
  for (const x of [X0, W - X0 - 0.06]) {
    caja(x, x + 0.06, B0, 17.8, ZG - 0.1, 0.3, 'metal', PLATA);
  }

  // open awning windows in the narrow strips [storey, column]
  for (const [f, c] of [[0, 0], [0, 4], [2, 4], [2, 5], [3, 1], [3, 2], [3, 6]]) {
    const a = X0 + c * CW + 0.03, e = a + CW - 0.06;
    const y = B0 + f * FH + 0.95, z = -0.08;
    pano('frente', a, e, y, y + 0.2, ZG - 0.02, 'liso', 0x15181a);
    cuad([a, y, z], [e, y, z], [e, y + 0.22, ZG], [a, y + 0.22, ZG], 'vidrio', 0x8d989b);
    caja(a, e, y - 0.02, y + 0.02, z - 0.02, z + 0.02, 'metal', PLATA);
    for (const s of [a, e]) {
      cuad([s, y, z], [s, y, ZG], [s, y + 0.22, ZG], [s, y + 0.2, ZG], 'metal', ACERO);
    }
  }

  // ---------- orange projecting bars ----------
  for (const [a, e, y] of [[1.2, 4.6, 7.6], [7.15, 13.8, 11.0], [4.1, 13.8, 14.4]]) {
    caja(a, e, y, y + 0.52, -0.2, 0.3, 'liso', NARANJA);
    cuad([a, y - 0.004, -0.2], [e, y - 0.004, -0.2], [e, y - 0.004, 0.3], [a, y - 0.004, 0.3], 'liso', 0x7c3626);
  }

  // ---------- rooftop sign ----------
  caja(2.7, 12.35, 17.95, 19.15, -0.16, 0.3, 'metal', 0xd6d6da);
  cuad([2.7, 17.945, -0.16], [12.35, 17.945, -0.16], [12.35, 17.945, 0.02], [2.7, 17.945, 0.02], 'liso', 0x55575c);
  aviso('frente', 5.85, 8.95, 18.27, 18.97, -0.175, 'compensar', { fondo: 0xd6d6da, tinta: 0x4d5058 });
  aviso('frente', 9.2, 10.6, 18.1, 18.6, -0.175, 'salud', { fondo: 0xd6d6da, tinta: 0x4d5058 });
  pano('frente', 9.05, 9.09, 18.1, 18.95, -0.18, 'liso', NARANJA);
  const disco = (cx, cy, r) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * (i / 4 + 0.125);
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), -0.18]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', NARANJA);
    cuad(p[0], p[3], p[4], p[7], 'liso', NARANJA);
    cuad(p[4], p[5], p[6], p[7], 'liso', NARANJA);
  };
  disco(4.75, 18.55, 0.16);
  disco(5.12, 18.55, 0.17);
  disco(5.15, 18.85, 0.16);
  disco(5.5, 18.87, 0.16);
  disco(5.15, 18.25, 0.16);
  disco(5.5, 18.23, 0.16);
  cuad([11.7, 19.13, -0.18], [12.33, 19.13, -0.18], [12.33, 18.75, -0.18], [12.1, 19.0, -0.18], 'liso', NARANJA);

  // ---------- ground floor ----------
  // granite piers
  caja(0, 1.1, 0, 3.76, 1.2, 2.5, 'liso', GRAN_D);
  caja(14.3, W, 0, 3.76, 1.2, 2.5, 'liso', GRAN_D);
  for (let y = 0.6; y < 3.7; y += 0.6) {
    pano('frente', 0, 1.1, y, y + 0.02, 1.19, 'liso', 0x101012);
    pano('frente', 14.3, W, y, y + 0.02, 1.19, 'liso', 0x101012);
  }
  aviso('frente', 0.12, 0.75, 3.42, 3.62, 1.18, 'Edificio', { fondo: GRAN_D, tinta: 0xe8e8e8 });
  aviso('frente', 0.25, 1.05, 3.12, 3.42, 1.18, 'Malibú', { fondo: GRAN_D, tinta: 0xf2f2f2 });
  aviso('frente', 0.12, 1.02, 2.68, 3.0, 1.18, '118 - 59', { fondo: GRAN_D, tinta: 0xf2f2f2 });
  pano('frente', 0.7, 0.92, 1.7, 2.1, 1.18, 'liso', 0xe6dede);

  // entrance: dark clear glass
  const ZV = 1.34;
  pano('frente', 1.1, 2.9, 0, 3.76, ZV, 'vidrio', 0x20272a);
  caja(1.1, 2.9, 2.82, 2.87, ZV - 0.04, ZB, 'metal', ACERO);
  caja(1.98, 2.02, 0, 2.82, ZV - 0.03, ZB, 'metal', ACERO);
  aviso('frente', 2.06, 2.85, 1.15, 1.38, ZV - 0.02, 'compensar', { fondo: 0xaeb6b8, tinta: 0x33383c });
  for (const x of [1.86, 2.1]) caja(x, x + 0.04, 0.6, 1.7, ZV - 0.1, ZB, 'metal', PLATA);

  // frosted shopfront
  const div = [2.9, 4.4, 5.9, 7.45, 8.4, 9.45, 11.05];
  for (let i = 0; i < 6; i++) {
    const a = div[i], e = div[i + 1];
    if (i < 4) {
      pano('frente', a, e, 0, 2.85, ZV, 'vidrio', 0x9aa1a3);
    } else {
      pano('frente', a, e, 0, 1.15, ZV, 'liso', 0xa98d5c);
      pano('frente', a, e, 1.15, 1.65, ZV, 'vidrio', 0x3a4143);
      pano('frente', a, e, 1.65, 2.85, ZV, 'vidrio', 0x858d8d);
    }
    pano('frente', a, e, 2.85, 3.76, ZV, 'vidrio', i < 4 ? 0x36423f : 0x6a7472);
  }
  for (const x of div) {
    caja(x - 0.035, x + 0.035, 0, 3.76, ZV - 0.08, ZB, 'metal', ACERO);
    for (const y of [0.35, 2.85]) {
      caja(x - 0.09, x + 0.09, y - 0.03, y + 0.03, ZV - 0.1, ZB, 'metal', PLATA);
    }
  }
  caja(1.1, 11.05, 3.66, 3.76, ZV - 0.05, ZB, 'metal', OSCURO);
  caja(1.1, 11.05, 0, 0.06, ZV - 0.05, ZB, 'metal', ACERO);
  // white round column seen behind the glass
  pano('frente', 5.2, 5.6, 0.06, 3.66, ZV - 0.012, 'liso', 0xc6c8c2);
  // information panel, small signs and door handle
  pano('frente', 3.4, 3.88, 0.12, 2.1, ZV - 0.015, 'liso', 0xc9cecf);
  pano('frente', 3.4, 3.88, 2.05, 2.1, ZV - 0.02, 'liso', 0xb8584a);
  pano('frente', 3.5, 3.77, 2.35, 2.5, ZV - 0.015, 'liso', 0xe4e6e6);
  pano('frente', 6.45, 6.98, 0.98, 1.4, ZV - 0.015, 'liso', 0xd2d6d6);
  caja(8.46, 8.5, 0.4, 1.6, ZV - 0.12, ZB, 'metal', PLATA);

  // garage roller shutter
  caja(11.05, 11.2, 0, 3.76, 1.25, ZB, 'liso', 0x1d1e20);
  pano('frente', 11.2, 14.3, 0, 3.76, 1.37, 'metal', 0x70757a);
  for (let i = 0; i < 24; i++) {
    const y = 0.08 + i * 0.15;
    caja(11.28, 14.22, y, y + 0.1, 1.32, ZB, 'metal', 0xb0b5ba);
  }
  caja(11.2, 11.28, 0, 3.76, 1.28, ZB, 'metal', ACERO);
  caja(14.22, 14.3, 0, 3.76, 1.28, ZB, 'metal', ACERO);
  caja(12.6, 13.25, 1.55, 2.05, 1.26, ZB, 'liso', 0xe2e4e6);
  aviso('frente', 12.78, 13.07, 1.74, 2.02, 1.25, 'P', { fondo: 0x2d6fb5, tinta: 0xffffff });

  // ---------- side party walls: pale slab bands ----------
  for (let f = 0; f < 5; f++) {
    const y = 4.0 + f * FH;
    pano('izq', 1.3, D, y, y + 0.55, 0.035, 'liso', BANDA);
    pano('der', 1.3, D, y, y + 0.55, W - 0.035, 'liso', BANDA);
  }

  // ---------- roof terrace and set-back top floor ----------
  caja(0.05, 0.3, 18.2, 18.95, 1.3, 4, 'liso', GRIS);
  caja(W - 0.3, W - 0.05, 18.2, 18.95, 1.3, 4, 'liso', GRIS);
  pano('frente', 0.05, W - 0.05, 18.2, 21.2, 3.985, 'liso', 0x65686e);
  ventana('frente', 1.0, 3.4, 19.3, 20.5, 3.98, { vidrio: 0x3c484d, marco: OSCURO, nx: 2 });
  ventana('frente', 4.8, 10.2, 18.3, 20.6, 3.98, { vidrio: 0x3c484d, marco: OSCURO, nx: 4 });
  ventana('frente', 11.6, 14.0, 19.3, 20.5, 3.98, { vidrio: 0x3c484d, marco: OSCURO, nx: 2 });
  techo(0.05, W - 0.05, 4, D, 21.21, 'concreto', 0x8b8c8f);
  caja(0.05, W - 0.05, 21.2, 21.5, 4, 4.2, 'liso', GRAN);
  caja(0.05, W - 0.05, 21.2, 21.5, D - 0.2, D, 'liso', GRIS);
  caja(0.05, 0.25, 21.2, 21.5, 4.2, D - 0.2, 'liso', GRIS);
  caja(W - 0.25, W - 0.05, 21.2, 21.5, 4.2, D - 0.2, 'liso', GRIS);

  // ---------- back facade (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const b = B0 + f * FH;
    if (f < 4) pano('fondo', 0.05, W - 0.05, b - 0.7, b - 0.15, D + 0 - 0.0, 'liso', BANDA);
    rejilla(1.2, W - 1.2, b + 0.6, b + 2.3, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.06, { vidrio: 0x4a575c, marco: ACERO, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
  }
  pano('fondo', 6.7, 8.3, 0, 2.4, D, 'metal', 0x5a5e62);
}
