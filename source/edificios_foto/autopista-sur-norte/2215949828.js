export const medidas = { ancho: 54.6, fondo: 35.3, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9735c, LAD2 = 0x9c6751, VID = 0x66747c, MAR = 0x4a4744;
  const CUB = 0x8b8a84, REM = 0xb58a75, TEJ = 0x73796f;
  const PISO = 3.2, ANTE = 1.35, DINTEL = 2.9, NP = 4;
  const CUBIERTA = 13.6, ALTO = 14.3, R = 0.45;

  // Block with continuous window strips recessed between brick bands.
  function bloque(x0, x1, z0, z1, vanos, baja) {
    caja(x0 + R, x1 - R, 0, CUBIERTA - 0.05, z0 + R, z1 - R, 'ladrillo', LAD2);
    caja(x0, x1, 0, ANTE, z0, z1, 'ladrillo', LAD);
    for (let i = 1; i < NP; i++) {
      caja(x0, x1, (i - 1) * PISO + DINTEL, i * PISO + ANTE, z0, z1, 'ladrillo', LAD);
    }
    caja(x0, x1, (NP - 1) * PISO + DINTEL, CUBIERTA, z0, z1, 'ladrillo', LAD);
    // roof and parapet
    techo(x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, CUBIERTA + 0.03, 'concreto', CUB);
    caja(x0, x1, CUBIERTA, ALTO, z0, z0 + 0.25, 'ladrillo', LAD);
    caja(x0, x1, CUBIERTA, ALTO, z1 - 0.25, z1, 'ladrillo', LAD);
    caja(x0, x0 + 0.25, CUBIERTA, ALTO, z0 + 0.25, z1 - 0.25, 'ladrillo', LAD);
    caja(x1 - 0.25, x1, CUBIERTA, ALTO, z0 + 0.25, z1 - 0.25, 'ladrillo', LAD);

    const e = 0.04;
    const caras = ['frente', 'fondo', 'izq', 'der'];
    for (const c of caras) {
      const enX = c === 'frente' || c === 'fondo';
      const ini = enX ? x0 : z0, fin = enX ? x1 : z1;
      const p = c === 'frente' ? z0 + R : c === 'fondo' ? z1 - R : c === 'izq' ? x0 + R : x1 - R;
      for (let i = 0; i < NP; i++) {
        const lista = (i === 0 && baja && baja[c]) ? baja[c] : (vanos[c] || []);
        const ya = i * PISO + ANTE, yb = i * PISO + DINTEL;
        const macizo = (a, b) => {
          const m = Math.max(a, ini + e), n = Math.min(b, fin - e);
          if (n - m < 0.1) return;
          if (c === 'frente') caja(m, n, ya, yb, z0 + e, z0 + R + 0.1, 'ladrillo', LAD);
          else if (c === 'fondo') caja(m, n, ya, yb, z1 - R - 0.1, z1 - e, 'ladrillo', LAD);
          else if (c === 'izq') caja(x0 + e, x0 + R + 0.1, ya, yb, m, n, 'ladrillo', LAD);
          else caja(x1 - R - 0.1, x1 - e, ya, yb, m, n, 'ladrillo', LAD);
        };
        let cursor = ini;
        for (const v of lista) {
          // a strip starting at the corner wraps around it, with no pier
          if (v[0] - cursor > R + 0.05) macizo(cursor, v[0]);
          ventana(c, v[0], v[1], ya, yb, p, {
            vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06,
            nx: Math.max(1, Math.round((v[1] - v[0]) / 2.1)), ny: 1
          });
          cursor = v[1];
        }
        if (fin - cursor > R + 0.05) macizo(cursor, fin);
      }
    }
  }

  // Low hipped metal roof resting on the slab
  function tejado(x0, x1, z0, z1, y0, y1, d) {
    caja(x0, x1, CUBIERTA, y0, z0, z1, 'liso', 0x5f625c);
    const a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y0, z1], f = [x0, y0, z1];
    const A = [x0 + d, y1, z0 + d], B = [x1 - d, y1, z0 + d];
    const C = [x1 - d, y1, z1 - d], F = [x0 + d, y1, z1 - d];
    cuad(a, b, B, A, 'metal', TEJ);
    cuad(b, c, C, B, 'metal', TEJ);
    cuad(c, f, F, C, 'metal', TEJ);
    cuad(f, a, A, F, 'metal', TEJ);
    cuad(A, B, C, F, 'metal', TEJ);
  }

  // Front wing
  bloque(0.35, 31.1, 0.4, 12.95, {
    frente: [[0.8, 28.9]],
    izq: [[0.85, 4.6], [8.6, 12.5]],
    fondo: [[0.8, 30.0]],
    der: [[2.4, 8.8]]
  });

  // Recessed connector
  bloque(31.0, 36.8, 10.9, 13.3, {
    frente: [[31.8, 36.0]],
    fondo: [[31.8, 36.0]]
  });

  // Right wing, along the side street
  bloque(36.72, 54.45, 0.55, 34.65, {
    frente: [[37.17, 40.6]],
    izq: [[1.0, 10.2], [14.2, 21.4]],
    der: [[2.8, 10.2], [12.8, 20.2], [22.8, 31.8]],
    fondo: [[38.8, 52.4]]
  }, {
    frente: [[37.17, 40.6], [41.6, 53.4]]
  });

  // Rear wing
  bloque(0.75, 36.8, 22.3, 34.6, {
    frente: [[1.2, 35.6]],
    izq: [[22.75, 26.4], [30.4, 34.15]],
    fondo: [[1.2, 16.5], [18.5, 35.0]]
  });

  // Large blank brick wall at the front of the right wing
  caja(40.9, 54.45, 3.0, 14.6, 0.49, 0.9, 'ladrillo', LAD);
  caja(40.9, 54.45, 14.6, 14.68, 0.49, 0.95, 'concreto', REM);
  // Slender brick piers on the ground-floor window strip
  for (let i = 1; i < 6; i++) {
    const x = 41.6 + i * 11.8 / 6;
    caja(x - 0.14, x + 0.14, 1.3, 2.95, 0.6, 1.05, 'ladrillo', LAD);
  }

  // Brick fins on the side street elevation
  for (const z of [1.7, 11.5, 21.5, 33.2]) {
    caja(54.2, 54.49, 0, 14.4, z - 0.55, z + 0.55, 'ladrillo', LAD2);
  }

  // Entrance in the recess
  caja(32.2, 35.6, 0, 2.95, 10.87, 11.5, 'ladrillo', LAD2);
  ventana('frente', 32.4, 35.4, 0.05, 2.7, 10.87, {
    vidrio: 0x46525a, marco: 0x393735, grosor: 0.08, saliente: 0.05, nx: 4, ny: 1
  });

  // Side street doorway
  ventana('der', 11.05, 11.95, 0.05, 2.35, 54.49, {
    vidrio: 0x3d474d, marco: 0x393735, saliente: 0.03
  });

  // Brick stair and lift tower
  caja(26.0, 30.6, CUBIERTA, 18.1, 4.6, 9.8, 'ladrillo', LAD);
  caja(25.95, 30.65, 18.1, 18.22, 4.55, 9.85, 'concreto', REM);
  caja(27.2, 28.1, 18.22, 18.6, 6.2, 7.2, 'metal', 0x858986);
  caja(29.3, 29.36, 18.22, 18.78, 6.0, 6.06, 'metal', 0x55595a);
  ventana('fondo', 27.4, 29.2, 14.6, 16.6, 9.8, { vidrio: VID, marco: MAR, nx: 2 });

  // Low machine room beside the tower
  caja(23.9, 26.0, CUBIERTA, 15.2, 4.2, 9.2, 'liso', 0xb69a82);
  caja(23.85, 26.0, 15.2, 15.28, 4.15, 9.25, 'concreto', 0x9a9187);

  // Metal roofs visible above the parapets
  tejado(5.8, 14.9, 2.6, 10.6, 14.4, 15.1, 1.1);
  tejado(18.3, 23.6, 2.6, 10.6, 14.4, 15.1, 1.1);
  tejado(39.2, 53.0, 2.4, 14.6, 14.5, 15.3, 2.2);
  tejado(39.2, 53.0, 18.0, 32.6, 14.4, 15.1, 2.2);
  tejado(4.5, 16.0, 24.6, 32.4, 14.4, 15.1, 1.2);
  tejado(19.5, 32.5, 24.6, 32.4, 14.4, 15.1, 1.2);
}
