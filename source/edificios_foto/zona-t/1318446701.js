export const medidas = { ancho: 12, fondo: 21, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x86594a, LADO = 0x6b463b, LADR = 0x94604b, ROJO = 0x7d4640;
  const NEGRO = 0x2a2b2f, BLANCO = 0xe2e0da, MARCO = 0x17181b, VID = 0x2c3238, CLARO = 0x89949a;
  const H = 17, P = 18.6, ZM = 10.5, ZB = 20.9, XI = 0.06, XD = 11.97;

  // ---------- Main volumes ----------
  caja(XI, XD, 0, 3.5, 2.5, ZB, 'ladrillo', LADR);
  caja(XI, XD, 3.5, H, 0.5, ZB, 'ladrillo', LADR);

  // ---------- Front skin with recessed window strips ----------
  caja(XI, XD, 4.1, 13.4, 0, 0.5, 'ladrillo', LAD);
  caja(XI, 0.8, 13.4, H, 0, 0.5, 'ladrillo', LAD);
  caja(11.2, XD, 13.4, H, 0, 0.5, 'ladrillo', LAD);
  caja(0.8, 11.2, 14.75, 15.5, 0, 0.5, 'ladrillo', LAD);
  caja(0.8, 11.2, 16.4, H, 0, 0.5, 'ladrillo', LAD);
  caja(XI, XD, 16.9, 17.0, -0.05, 0.5, 'ladrillo', LADO);

  const franjas = [[13.4, 14.5], [15.5, 16.4]];
  for (const [y0, y1] of franjas) {
    ventana('frente', 0.8, 3.0, y0, y1, 0.42, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 3.1, 7.4, y0, y1, 0.42, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('frente', 7.9, 11.2, y0, y1, 0.42, {vidrio: VID, marco: MARCO, nx: 3});
    caja(3.0, 3.1, y0, y1, 0.3, 0.5, 'liso', MARCO);
    caja(7.4, 7.9, y0, y1, 0.08, 0.5, 'liso', BLANCO);
    caja(0.8, 11.2, y0, y0 + 0.05, 0.02, 0.5, 'concreto', 0xb5b0a6);
  }
  // pale sloping lintel over the lower strip
  cuad([0.8, 14.75, 0.01], [11.2, 14.75, 0.01], [11.2, 14.45, 0.36], [0.8, 14.45, 0.36], 'liso', 0xc9c5bb);
  caja(0.8, 11.2, 14.45, 14.75, 0.36, 0.5, 'liso', 0xc9c5bb);

  // stepped brick ribs at both ends
  caja(XI, 0.55, 5.0, 14.75, -0.12, 0, 'ladrillo', LAD);
  caja(XI, 0.3, 5.0, 14.75, -0.22, -0.12, 'ladrillo', LADO);
  caja(11.45, XD, 5.0, 14.75, -0.12, 0, 'ladrillo', LAD);
  caja(11.7, XD, 5.0, 16.9, -0.22, 0, 'ladrillo', LADO);
  // red downpipes
  caja(0.62, 0.69, 4.9, 16.6, -0.08, 0, 'metal', 0x6b2f2a);
  caja(7.55, 7.61, 4.9, 13.2, -0.07, 0, 'metal', 0x6b2f2a);

  // brick cornice above the ground floor
  caja(XI, XD, 4.1, 4.35, -0.14, 0, 'ladrillo', LADO);
  caja(XI, XD, 4.35, 4.7, -0.26, 0, 'ladrillo', LAD);
  caja(XI, XD, 4.7, 4.88, -0.36, 0, 'ladrillo', LADO);
  for (let i = 0; i < 40; i++) {
    const x = 0.12 + i * 0.297;
    pano('frente', x, x + 0.04, 4.35, 4.7, -0.27, 'liso', 0x4b332c);
  }

  // ---------- Three glazed bays, five panes high ----------
  // trapezoidal prism against the facade: half widths at wall / front, bottom and top
  const prisma = (c, y0, y1, w0, f0, z0, w1, f1, z1, mat, col) => {
    const b = [[c - w0, y0, 0], [c - f0, y0, z0], [c + f0, y0, z0], [c + w0, y0, 0]];
    const t = [[c - w1, y1, 0], [c - f1, y1, z1], [c + f1, y1, z1], [c + w1, y1, 0]];
    for (let i = 0; i < 3; i++) cuad(b[i], b[i + 1], t[i + 1], t[i], mat, col);
    cuad(b[0], b[1], b[2], b[3], mat, col);
    cuad(t[0], t[1], t[2], t[3], mat, col);
  };
  const W = 1.25, F = 0.85, Z = -0.65, B0 = 5.4, RH = 1.48;
  const centros = [2.3, 6.0, 9.7];
  centros.forEach((c, k) => {
    prisma(c, 5.05, 5.22, 1.12, 0.74, -0.5, 1.3, 0.9, -0.72, 'liso', BLANCO);
    prisma(c, 5.22, B0, 1.33, 0.92, -0.75, 1.33, 0.92, -0.75, 'liso', BLANCO);
    const yT = B0 + RH * 5;
    prisma(c, yT, yT + 0.17, 1.33, 0.92, -0.75, 1.33, 0.92, -0.75, 'liso', BLANCO);
    prisma(c, yT + 0.17, yT + 0.3, 1.22, 0.82, -0.62, 1.22, 0.82, -0.62, 'liso', BLANCO);
    for (let j = 0; j < 5; j++) {
      const y0 = B0 + j * RH, y1 = y0 + RH;
      const col = j === 2 ? CLARO : (j === 0 && k === 2 ? 0x69706f : (j % 2 ? VID : 0x373e45));
      ventana('frente', c - F, c + F, y0, y1, Z, {vidrio: col, marco: MARCO, grosor: 0.05, saliente: 0.04});
      for (const s of [-1, 1]) {
        const xa = c + s * W, xb = c + s * F;
        cuad([xa, y0, 0], [xb, y0, Z], [xb, y1, Z], [xa, y1, 0], 'vidrio', j === 2 ? 0x5d676e : VID);
        const o = s * 0.02, q = -0.012;
        cuad([xa + o, y0 - 0.0, q], [xb + o, y0, Z + q], [xb + o, y0 + 0.07, Z + q], [xa + o, y0 + 0.07, q], 'liso', MARCO);
      }
    }
    for (const s of [-1, 1]) {
      const x = c + s * F;
      caja(x - 0.04, x + 0.04, B0, yT, Z - 0.05, Z + 0.04, 'metal', MARCO);
      const w = c + s * W;
      caja(w - 0.04, w + 0.04, B0, yT, -0.06, 0, 'metal', MARCO);
    }
  });
  aviso('frente', 5.75, 6.45, B0 + 2 * RH + 0.6, B0 + 2 * RH + 1.0, Z - 0.05, 'MO', {fondo: CLARO, tinta: 0xffffff});

  // ---------- Ground floor ----------
  caja(XI, 0.7, 0, 3.5, 0, 2.5, 'ladrillo', LAD);
  caja(11.35, XD, 0, 3.5, 0, 2.5, 'ladrillo', LAD);
  caja(XI, XD, 3.5, 4.1, -0.05, 0.5, 'liso', 0xa9784f);
  caja(XI, XD, 3.5, 3.56, -0.08, 0.5, 'liso', 0x6e4a33);
  aviso('frente', 2.7, 6.7, 3.62, 4.02, -0.07, 'BOULEVARD BUREAU 79', {fondo: 0xa9784f, tinta: 0x1c1512});

  // left bay: dark vehicle entrance
  pano('frente', 0.7, 3.3, 0, 3.5, 2.47, 'metal', 0x2b2a2a);
  for (let i = 1; i < 9; i++) caja(0.7, 3.3, i * 0.38, i * 0.38 + 0.04, 2.42, 2.5, 'metal', 0x3b3a39);
  caja(3.3, 3.6, 0, 3.5, 0.3, 2.5, 'ladrillo', LADO);

  // entrance stairs and glass doors
  for (let i = 0; i < 5; i++)
    caja(3.6, 6.9, i * 0.17, (i + 1) * 0.17, 0.7 + i * 0.27, 2.5, 'concreto', i % 2 ? 0x9b9284 : 0xa69d8f);
  ventana('frente', 3.7, 6.8, 0.85, 3.4, 2.46, {vidrio: 0x20262b, marco: MARCO, nx: 4});
  for (let i = 0; i < 5; i++) {
    const z = 0.78 + i * 0.27;
    caja(5.1, 5.14, (i + 1) * 0.17, (i + 1) * 0.17 + 0.9, z, z + 0.04, 'metal', 0xb8babb);
  }
  cuad([5.12, 1.03, 0.78], [5.12, 1.71, 1.9], [5.12, 1.77, 1.9], [5.12, 1.09, 0.78], 'metal', 0xb8babb);

  // white pier with the street number
  caja(6.9, 7.45, 0, 3.5, -0.1, 2.5, 'liso', BLANCO);
  aviso('frente', 7.02, 7.34, 2.85, 3.1, -0.12, '14', {fondo: BLANCO, tinta: 0x1a1a1a});
  aviso('frente', 7.02, 7.34, 2.55, 2.8, -0.12, '33', {fondo: BLANCO, tinta: 0x1a1a1a});

  // right-hand shop: white wall, dark window, picture panel, lower opening
  caja(7.45, 11.35, 0, 3.5, 0.75, 2.5, 'liso', 0xd5d3ce);
  caja(7.45, 9.35, 0, 2.05, 0.5, 0.75, 'liso', BLANCO);
  ventana('frente', 7.5, 9.35, 2.1, 3.48, 0.72, {vidrio: 0x191d20, marco: MARCO, nx: 2});
  caja(9.4, 11.35, 1.65, 3.5, 0.6, 0.75, 'liso', 0x8b7f78);
  pano('frente', 9.5, 11.25, 1.75, 3.4, 0.58, 'liso', 0xa8968c);
  cuad([9.8, 2.0, 0.57], [10.7, 1.9, 0.57], [11.1, 2.6, 0.57], [10.2, 3.0, 0.57], 'liso', 0xcdb5a7);
  cuad([9.6, 2.6, 0.565], [10.1, 2.4, 0.565], [10.5, 3.1, 0.565], [9.9, 3.3, 0.565], 'liso', 0x3a302d);
  caja(9.2, 11.35, 1.48, 1.65, 0.35, 0.75, 'liso', BLANCO);
  ventana('frente', 9.7, 11.2, 0, 1.45, 0.72, {vidrio: 0x15181a, marco: MARCO, nx: 2});
  caja(8.9, 11.35, 0, 0.85, 0.02, 0.1, 'liso', 0x24427f);
  aviso('frente', 8.95, 11.3, 0.42, 0.82, 0.0, 'SERVICIO TECNICO', {fondo: 0xb52c2c, tinta: 0xffffff});
  aviso('frente', 8.95, 11.3, 0.05, 0.4, 0.0, 'VENTAS Y REPUESTOS', {fondo: 0x24427f, tinta: 0xffffff});

  // ---------- Left party wall: black membrane, gabled outline ----------
  caja(0.02, XI, 0, H, 0, ZB, 'liso', NEGRO);
  cuad([0.02, H, ZM], [0.02, H, 0], [0.02, P, ZM], [0.02, H, ZB], 'liso', NEGRO);
  pano('izq', 0, ZB, 0, 2.3, 0.005, 'liso', 0x202d4c);
  for (let i = 1; i < 9; i++)
    pano('izq', 0.1, ZB - 0.1, 2.3 + i * 1.62, 2.33 + i * 1.62, 0.012, 'liso', i % 2 ? 0x34353a : 0x212226);
  pano('izq', 10.4, 10.44, 2.3, H, 0.011, 'liso', 0x36373b);
  // pale creases and worn patches
  cuad([0.008, 15.2, 0.3], [0.008, 15.26, 0.3], [0.008, 14.5, 8.5], [0.008, 14.46, 8.5], 'liso', 0x8c8d90);
  cuad([0.008, 12.9, 0.8], [0.008, 12.96, 0.8], [0.008, 12.5, 5.2], [0.008, 12.46, 5.2], 'liso', 0x808184);
  cuad([0.008, 4.0, 0.2], [0.008, 4.08, 0.2], [0.008, 3.9, 8.5], [0.008, 3.85, 8.5], 'liso', 0x77787b);
  const parches = [[11.2, 12.8, 12.9, 13.6], [12.2, 14.6, 11.8, 12.3], [11.0, 12.0, 10.4, 11.3], [13.4, 15.4, 10.2, 10.8], [15.2, 16.8, 12.4, 13.0]];
  for (const [a, b, c, d] of parches) pano('izq', a, b, c, d, 0.009, 'liso', 0x3b3c3f);
  // red-brown edge trim against the brick facade
  pano('izq', 0, 0.12, 2.3, H, 0.004, 'liso', 0x68372f);

  // ---------- Right party wall ----------
  pano('der', 0, ZB, 0, H, 11.985, 'liso', ROJO);
  cuad([11.985, H, ZM], [11.985, H, 0], [11.985, P, ZM], [11.985, H, ZB], 'liso', ROJO);

  // ---------- Pitched roof ----------
  inclinado(0.02, 11.985, H, 0, P, ZM, 'liso', 0x6d554b);
  inclinado(0.02, 11.985, H, ZB, P, ZM, 'liso', 0x6d554b);
  caja(0.02, 11.985, P - 0.08, P + 0.05, ZM - 0.12, ZM + 0.12, 'liso', 0x574239);
  for (let i = 1; i < 12; i++) {
    cuad([i, H + 0.02, 0], [i + 0.06, H + 0.02, 0], [i + 0.06, P + 0.02, ZM], [i, P + 0.02, ZM], 'liso', 0x5c463d);
    cuad([i, H + 0.02, ZB], [i + 0.06, H + 0.02, ZB], [i + 0.06, P + 0.02, ZM], [i, P + 0.02, ZM], 'liso', 0x5c463d);
  }
  // TV aerial on the ridge
  caja(0.5, 0.54, P - 0.1, 19.6, ZM - 0.02, ZM + 0.02, 'metal', 0x77797b);
  caja(0.5, 0.54, 19.42, 19.45, ZM - 0.7, ZM + 0.7, 'metal', 0x77797b);
  for (let i = 0; i < 5; i++) {
    const z = ZM - 0.65 + i * 0.32;
    caja(0.25, 0.79, 19.42, 19.45, z, z + 0.025, 'metal', 0x77797b);
  }
  // floodlights on the front corners
  for (const x of [0.45, 11.3]) {
    caja(x, x + 0.06, 16.9, 17.12, -0.45, 0.1, 'metal', 0x2a2a2a);
    caja(x - 0.12, x + 0.18, 17.0, 17.2, -0.7, -0.4, 'metal', 0x202020);
  }

  // ---------- Rear facade: five ribbon-window storeys over a white base ----------
  caja(XI, XD, 0, 3.2, ZB, ZB + 0.07, 'liso', 0xd9d7cf);
  for (let j = 0; j < 5; j++) {
    const y = 3.75 + j * 2.68;
    ventana('fondo', 0.7, 11.3, y, y + 1.4, ZB, {vidrio: 0x465159, marco: 0x24211f, nx: 10, grosor: 0.06});
    caja(0.6, 11.4, y - 0.1, y, ZB, ZB + 0.08, 'concreto', 0x7b5a4c);
    // a few panes with pale blinds
    for (const i of [(j * 3 + 1) % 10, (j * 5 + 6) % 10]) {
      const x = 0.7 + i * 1.06;
      pano('fondo', x + 0.08, x + 0.98, y + 0.75, y + 1.32, ZB + 0.05, 'vidrio', 0xa9b0b0);
    }
  }
  caja(XI, 0.22, 3.2, H, ZB, ZB + 0.08, 'liso', 0x4a302a);
  caja(XI, XD, 16.85, H, ZB, ZB + 0.08, 'ladrillo', LADO);
}
