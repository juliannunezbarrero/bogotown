export const medidas = { ancho: 9.9, fondo: 16.1, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6df, BLANCO2 = 0xd9d6ce, NEGRO = 0x1d1e21, NEGRO2 = 0x2b2d31;
  const VID = 0x7f9994, VIDC = 0x8fb0a8, VOSC = 0x20262b, ALU = 0xd4d8d6;
  const ORO = 0xc09a4a, LAD = 0xa67f69, CREMA = 0xf1eee6;

  // point on a disc: axis 'z' = facing the street, axis 'x' = facing sideways
  const pt = (eje, u, v, p) => eje === 'z' ? [u, v, p] : [p, v, u];
  const disco = (eje, cu, cv, r, p, color, mat) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const q = k => {
        const a = k * 2 * Math.PI / n;
        return pt(eje, cu + r * Math.cos(a), cv + r * Math.sin(a), p);
      };
      cuad(pt(eje, cu, cv, p), q(i), q(i + 1), q(i + 2), mat || 'liso', color);
    }
  };
  const anillo = (eje, cu, cv, r0, r1, p, color) => {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad(pt(eje, cu + r0 * Math.cos(a), cv + r0 * Math.sin(a), p),
           pt(eje, cu + r1 * Math.cos(a), cv + r1 * Math.sin(a), p),
           pt(eje, cu + r1 * Math.cos(b), cv + r1 * Math.sin(b), p),
           pt(eje, cu + r0 * Math.cos(b), cv + r0 * Math.sin(b), p), 'liso', color);
    }
  };
  const trazo = (eje, u0, v0, u1, v1, g, p, color) => {
    const dx = u1 - u0, dy = v1 - v0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad(pt(eje, u0 + nx, v0 + ny, p), pt(eje, u1 + nx, v1 + ny, p),
         pt(eje, u1 - nx, v1 - ny, p), pt(eje, u0 - nx, v0 - ny, p), 'liso', color);
  };
  // scissors emblem of Luxury Studio; s = outward direction of the face
  const emblema = (eje, cu, cv, r, p, s) => {
    disco(eje, cu, cv, r, p, CREMA);
    disco(eje, cu, cv, r * 0.9, p + s * 0.012, 0x17181b);
    const q = p + s * 0.024;
    anillo(eje, cu, cv, r * 0.72, r * 0.78, q, CREMA);
    trazo(eje, cu - r * 0.5, cv + r * 0.75, cu + r * 0.2, cv - r * 0.4, r * 0.13, q, CREMA);
    trazo(eje, cu - r * 0.6, cv - r * 0.1, cu + r * 0.55, cv + r * 0.1, r * 0.11, q, CREMA);
    anillo(eje, cu + r * 0.28, cv - r * 0.45, r * 0.1, r * 0.2, q, CREMA);
    anillo(eje, cu + r * 0.45, cv + r * 0.3, r * 0.13, r * 0.25, q, CREMA);
  };

  // ---------- main massing ----------
  caja(0, 9.9, 0, 6.6, 0.3, 16.1, 'liso', BLANCO);
  techo(0.2, 9.7, 0.3, 15.9, 6.62, 'concreto', 0x9c9a94);
  caja(0, 9.9, 0, 4.1, 0, 0.3, 'liso', BLANCO);
  caja(0, 1.2, 4.1, 6.3, 0, 0.3, 'liso', BLANCO);
  caja(4.37, 4.75, 4.1, 6.3, 0.04, 0.3, 'liso', BLANCO);
  caja(9.0, 9.9, 4.1, 6.3, 0, 0.3, 'liso', BLANCO);
  caja(1.2, 4.37, 5.42, 5.72, 0.12, 0.3, 'liso', BLANCO);
  caja(4.75, 9.0, 5.42, 5.72, 0.12, 0.3, 'liso', BLANCO);
  // deep top beam and parapets
  caja(0, 9.9, 6.25, 7.0, -0.12, 0.3, 'liso', BLANCO);
  caja(0, 9.9, 7.0, 7.05, -0.15, 0.33, 'concreto', 0xc4c1b8);
  caja(0, 0.2, 6.6, 7.0, 0.3, 16.1, 'liso', BLANCO2);
  caja(9.7, 9.9, 6.6, 7.0, 0.3, 16.1, 'liso', BLANCO2);
  caja(0.2, 9.7, 6.6, 7.0, 15.9, 16.1, 'liso', BLANCO2);
  // sill
  caja(1.2, 9.0, 4.08, 4.15, -0.05, 0.3, 'liso', BLANCO2);

  // ---------- second floor windows ----------
  const op = { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 };
  const op2 = { vidrio: VIDC, marco: ALU, grosor: 0.05, saliente: 0.05, nx: 2 };
  ventana('frente', 1.35, 4.35, 4.15, 5.1, 0.3, op);
  ventana('frente', 1.35, 4.35, 5.1, 5.42, 0.3, op2);
  ventana('frente', 4.77, 8.85, 4.15, 5.1, 0.3, op);
  ventana('frente', 4.77, 8.85, 5.1, 5.42, 0.3, op2);
  ventana('frente', 1.6, 4.35, 5.74, 6.23, 0.3, op2);
  ventana('frente', 4.85, 8.8, 5.74, 6.23, 0.3, op2);

  // ---------- projecting black shopfront ----------
  const F = -1.1;
  caja(0.5, 9.85, 0, 3.0, F, 0, 'liso', NEGRO);
  caja(0.5, 9.85, 0, 0.18, F - 0.06, F, 'liso', NEGRO2);
  caja(0.5, 9.85, 2.72, 2.95, F - 0.08, F, 'metal', NEGRO2);
  const postes = [[0.5, 0.68], [3.47, 3.73], [6.52, 6.92], [9.6, 9.85]];
  for (const [a, b] of postes) caja(a, b, 0, 2.95, F - 0.1, F, 'metal', NEGRO2);
  const os = { vidrio: VOSC, marco: NEGRO, grosor: 0.07, saliente: 0.05 };
  const cl = { vidrio: 0x4b5557, marco: NEGRO, grosor: 0.07, saliente: 0.05 };
  ventana('frente', 0.7, 2.07, 0.2, 2.7, F, os);
  ventana('frente', 2.07, 3.45, 0.2, 2.7, F, os);
  ventana('frente', 3.75, 5.05, 0.2, 2.7, F, cl);
  ventana('frente', 5.05, 6.5, 0.2, 2.7, F, cl);
  // entrance door
  ventana('frente', 7.0, 9.52, 0.05, 2.7, F, { vidrio: 0x424c50, marco: NEGRO, grosor: 0.2, saliente: 0.07 });
  caja(7.1, 7.15, 0.5, 1.4, F - 0.14, F - 0.05, 'metal', ORO);
  // side glazing of the shopfront
  ventana('izq', -1.0, -0.12, 0.2, 2.7, 0.5, os);

  // golden JARLS logos on the glass
  const jarls = (cx, cy, r) => {
    const p = F - 0.035;
    anillo('z', cx, cy, r * 0.88, r, p, ORO);
    trazo('z', cx - r * 0.5, cy + r * 0.4, cx + r * 0.45, cy - r * 0.1, r * 0.28, p, ORO);
    trazo('z', cx - r * 0.45, cy - r * 0.05, cx + r * 0.2, cy + r * 0.55, r * 0.12, p, ORO);
    trazo('z', cx - r * 0.55, cy - r * 0.42, cx + r * 0.55, cy - r * 0.42, r * 0.22, p, ORO);
  };
  jarls(1.38, 1.62, 0.3);
  jarls(2.76, 1.62, 0.3);
  jarls(4.4, 1.55, 0.3);
  jarls(5.78, 1.55, 0.32);
  jarls(8.26, 1.25, 0.6);
  // stickers, intercom
  aviso('frente', 7.32, 7.95, 2.12, 2.45, F - 0.04, 'bold', { fondo: 0xd8405f, tinta: 0xffffff });
  pano('frente', 7.32, 7.95, 2.0, 2.12, F - 0.04, 'liso', 0x4c79c4);
  disco('z', 9.08, 2.25, 0.16, F - 0.04, 0xe2c55c);
  pano('frente', 8.98, 9.2, 1.82, 2.0, F - 0.04, 'liso', 0x79b4d8);
  caja(6.65, 6.79, 1.75, 1.95, F - 0.14, F - 0.1, 'liso', 0xe8e8e8);

  // canopy
  inclinado(0.35, 9.9, 3.07, -1.45, 3.2, 0, 'metal', 0x4a5054);
  caja(0.35, 9.9, 2.95, 3.08, -1.47, -1.38, 'metal', NEGRO2);
  for (let i = 0; i < 8; i++) {
    const x = 0.36 + i * 1.354;
    caja(x, x + 0.06, 2.95, 3.06, -1.4, 0, 'metal', NEGRO2);
  }

  // ---------- main wooden sign ----------
  caja(2.35, 7.95, 3.18, 4.62, -0.42, 0, 'liso', NEGRO2);
  pano('frente', 2.42, 7.88, 3.25, 4.55, -0.43, 'liso', 0xc9a47c);
  for (let i = 1; i < 9; i++) {
    const y = 3.25 + i * 0.144;
    pano('frente', 2.42, 7.88, y, y + 0.02, -0.436, 'liso', i % 2 ? 0xa97f58 : 0xdcbc96);
  }
  aviso('frente', 2.5, 7.8, 3.45, 4.35, -0.445, 'SPA DE UÑAS', { fondo: 0xc9a47c, tinta: 0x121212 });

  // ---------- Luxury Studio emblems ----------
  caja(2.2, 2.8, 6.55, 7.1, -0.2, -0.1, 'metal', NEGRO);
  emblema('z', 2.5, 6.88, 0.52, -0.21, -1);
  aviso('frente', 2.0, 3.0, 6.27, 6.43, -0.245, 'LUXURY STUDIO', { fondo: 0x17181b, tinta: 0xf1eee6 });
  // blade signs, perpendicular to the facade
  const bandera = (x, y, z, r) => {
    caja(x - 0.04, x + 0.04, y - r * 0.65, y + r * 0.65, z - r * 0.65, z + r * 0.65, 'liso', NEGRO);
    caja(x - 0.025, x + 0.025, y - 0.03, y + 0.03, z, 0, 'metal', NEGRO);
    emblema('x', z, y, r, x - 0.05, -1);
    emblema('x', z, y, r, x + 0.05, 1);
  };
  bandera(0.2, 2.75, -0.75, 0.52);
  bandera(9.75, 4.35, -0.72, 0.58);

  // small facade details: camera and coiled cable
  caja(8.35, 8.55, 7.05, 7.17, -0.14, 0.1, 'liso', 0xeeeeee);
  anillo('z', 9.3, 5.4, 0.1, 0.17, -0.015, 0x222222);
  caja(9.29, 9.31, 5.5, 6.25, -0.02, 0, 'liso', 0x333333);

  // ---------- set-back brick roof volume ----------
  caja(2.6, 6.4, 6.6, 9.65, 8.5, 12.5, 'ladrillo', LAD);
  caja(2.55, 6.45, 9.65, 9.8, 8.45, 12.55, 'concreto', 0x9b8577);
  ventana('frente', 2.9, 4.7, 8.2, 9.3, 8.5, { vidrio: 0x77868d, marco: 0x2c2c2c, nx: 3 });
  ventana('frente', 4.95, 6.2, 8.7, 9.3, 8.5, { vidrio: 0x5c686e, marco: 0x2c2c2c, nx: 3 });
  ventana('fondo', 3.4, 5.6, 8.0, 9.2, 12.5, { vidrio: 0x77868d, marco: 0x2c2c2c, nx: 2 });
  pano('der', 9.3, 10.2, 6.64, 8.7, 6.415, 'metal', 0x55585a);

  // ---------- back facade ----------
  rejilla(0.6, 9.3, 4.0, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.1, { vidrio: VID, marco: ALU, nx: 2 });
  }, { margenX: 0.35, margenY: 0.15 });
  ventana('fondo', 0.95, 3.15, 1.0, 2.4, 16.1, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 6.75, 8.95, 1.0, 2.4, 16.1, { vidrio: VID, marco: ALU, nx: 2 });
  caja(4.4, 5.5, 0, 2.25, 16.05, 16.1, 'metal', 0x55585a);
  pano('fondo', 4.4, 5.5, 0, 2.25, 16.1, 'metal', 0x55585a);
}
