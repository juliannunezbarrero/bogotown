export const medidas = { ancho: 21.6, fondo: 49.6, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe3e8, GRIS = 0x9a9fa6, GRIS2 = 0x8b9198, JUNTA = 0x737a82;
  const REMATE = 0x6d737a, TECHO = 0x8d9092, ACERO = 0xa3a8ab, AZUL = 0x2d5f9e;
  const VID = 0x27333d, MARCO = 0x596068, ZOC = 0x6b6d6c;
  const H = 7.9, P = 8.5;
  const X0 = 0.6, X1 = 21.6, ZB = 49.5;

  // Octagonal vertical cylinder
  function cil(cx, cz, r, y0, y1, mat, col){
    const q = [];
    for (let i = 0; i < 8; i++){
      const a = Math.PI / 8 + i * Math.PI / 4;
      q.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
    for (let i = 0; i < 8; i++){
      const a = q[i], b = q[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const t = i => [q[i][0], y1, q[i][1]];
    cuad(t(0), t(1), t(2), t(3), mat, col);
    cuad(t(0), t(3), t(4), t(7), mat, col);
    cuad(t(4), t(5), t(6), t(7), mat, col);
  }

  // Main volumes, following the stepped lot outline
  caja(4.0, X1, 0, H, 0.1, 6.7, 'liso', GRIS);
  caja(2.1, 4.0, 0, H, 1.6, 6.7, 'liso', GRIS);
  caja(X0, X1, 0, H, 6.6, ZB, 'liso', BLANCO);
  techo(X0, X1, 6.6, ZB, H + 0.02, 'metal', TECHO);
  techo(4.0, X1, 0.1, 6.6, H + 0.02, 'metal', TECHO);

  // Parapets
  const e = 0.25;
  caja(4.0, X1, H, P, 0.1, 0.1 + e, 'liso', GRIS);
  caja(4.0, 4.0 + e, H, P, 0.1, 1.6 + e, 'liso', BLANCO);
  caja(2.1, 4.0 + e, H, P, 1.6, 1.6 + e, 'liso', GRIS);
  caja(2.1, 2.1 + e, H, P, 1.6, 6.6 + e, 'liso', BLANCO);
  caja(X0, 2.1 + e, H, P, 6.6, 6.6 + e, 'liso', GRIS);
  caja(X0, X0 + e, H, P, 6.6, ZB, 'liso', BLANCO);
  caja(X1 - e, X1, H, P, 0.1, ZB, 'liso', GRIS);
  caja(X0, X1, H, P, ZB - e, ZB, 'liso', GRIS);

  // Metal coping
  caja(4.0, X1, P, P + 0.1, 0.04, 0.4, 'metal', REMATE);
  caja(3.95, 4.3, P, P + 0.1, 0.1, 1.9, 'metal', REMATE);
  caja(2.05, 4.3, P, P + 0.1, 1.55, 1.9, 'metal', REMATE);
  caja(2.05, 2.4, P, P + 0.1, 1.6, 6.9, 'metal', REMATE);
  caja(0.55, 2.4, P, P + 0.1, 6.55, 6.9, 'metal', REMATE);
  caja(0.55, 0.9, P, P + 0.1, 6.6, ZB, 'metal', REMATE);
  caja(X1 - 0.3, X1, P, P + 0.1, 0.1, ZB, 'metal', REMATE);
  caja(X0, X1, P, P + 0.1, ZB - 0.3, ZB, 'metal', REMATE);

  // White painted skin on the short left returns
  pano('izq', 0.1, 1.6, 0, P, 3.98, 'liso', BLANCO);
  pano('izq', 1.6, 6.6, 0, P, 2.08, 'liso', BLANCO);

  // Main facade: grey panels, tonal bands and joints
  pano('frente', 4.0, X1, 5.9, 7.1, 0.08, 'liso', GRIS2);
  pano('frente', 4.0, X1, 3.5, 4.1, 0.08, 'liso', GRIS2);
  for (const y of [1.2, 2.4, 3.5, 4.7, 5.9, 7.1]){
    pano('frente', 4.0, X1, y - 0.025, y + 0.025, 0.065, 'liso', JUNTA);
    pano('frente', 2.1, 4.0, y - 0.025, y + 0.025, 1.58, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++){
    const x = 4 + i * 17.6 / 6;
    pano('frente', x - 0.03, x + 0.03, 0, P, 0.06, 'liso', JUNTA);
  }
  caja(4.0, X1, 0, 0.5, 0.02, 0.1, 'concreto', ZOC);

  // Low light-grey service volume on the main front
  caja(5.6, 10.6, 0, 3.8, -0.9, 0.1, 'liso', 0xb4b9be);
  caja(5.5, 10.7, 3.8, 3.95, -1.0, 0.1, 'metal', REMATE);
  for (let i = 1; i < 4; i++){
    const x = 5.6 + i * 1.25;
    pano('frente', x - 0.02, x + 0.02, 0, 3.8, -0.92, 'liso', JUNTA);
  }
  ventana('frente', 6.0, 8.0, 1.5, 2.9, -0.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 8.3, 10.2, 1.5, 2.9, -0.9, {vidrio: VID, marco: MARCO, nx: 2});

  // Dark high-level windows and lower windows
  ventana('frente', 4.4, 5.35, 4.2, 5.6, 0.06, {vidrio: VID, marco: MARCO});
  rejilla(11.0, 21.2, 4.2, 5.6, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.06, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.2, margenY: 0});
  ventana('frente', 11.2, 13.3, 1.4, 2.9, 0.06, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 16.6, 18.6, 1.4, 2.9, 0.06, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 19.0, 21.0, 1.4, 2.9, 0.06, {vidrio: VID, marco: MARCO, nx: 2});

  // Entrance and canopy
  ventana('frente', 14.0, 16.0, 0.05, 2.7, 0.02, {vidrio: VID, marco: 0x3f464c, nx: 2});
  caja(13.7, 16.3, 2.9, 3.08, -0.9, 0.1, 'metal', REMATE);

  // Downpipes and wall ducts
  for (const x of [10.85, 21.3]) caja(x, x + 0.14, 0, P, -0.08, 0.1, 'metal', ACERO);
  caja(11.0, 21.3, 6.25, 6.4, -0.06, 0.1, 'metal', 0x747b82);

  // Long white left facade: tall panels with vertical joints
  for (let i = 0; i <= 12; i++){
    const z = 6.75 + i * 3.54;
    caja(X0 - 0.06, X0, 0, P, z - 0.05, z + 0.05, 'liso', 0xb7bdc4);
  }
  pano('izq', 6.6, ZB, 7.75, 7.82, X0 - 0.02, 'liso', 0xb7bdc4);
  caja(X0 - 0.05, X0, 0, 0.6, 6.6, ZB, 'concreto', ZOC);
  // Louvred bay at the far end
  for (let i = 0; i < 14; i++){
    const z = 42.4 + i * 0.43;
    caja(X0 - 0.1, X0, 3.0, 6.8, z, z + 0.14, 'metal', 0x858c91);
  }
  // Service door
  caja(X0 - 0.08, X0, 0, 3.6, 25.0, 27.7, 'metal', 0x9299a0);

  // Right side: blank grey panel wall
  pano('der', 0.1, ZB, 0, P, X1 - 0.001, 'liso', GRIS);
  for (let i = 1; i < 14; i++){
    const z = 0.1 + i * 3.53;
    pano('der', z - 0.03, z + 0.03, 0, P, X1, 'liso', JUNTA);
  }

  // Back: loading doors and high windows
  pano('fondo', X0, X1, 0, P, ZB + 0.01, 'liso', GRIS);
  for (let i = 0; i < 3; i++){
    const x = 2.2 + i * 6.6;
    caja(x, x + 4, 0, 4, ZB, ZB + 0.05, 'metal', 0x858c91);
    for (let j = 1; j < 7; j++)
      pano('fondo', x, x + 4, j * 0.57, j * 0.57 + 0.04, ZB + 0.06, 'metal', JUNTA);
    ventana('fondo', x, x + 4, 5.2, 6.4, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 4});
  }

  // Low metal roof ridges and skylights
  for (let i = 0; i < 3; i++){
    const z = 10 + i * 7;
    caja(9, 19, H, H + 0.35, z, z + 1.4, 'metal', ACERO);
    techo(9.15, 18.85, z + 0.15, z + 1.25, H + 0.37, 'vidrio', 0x7f98a5);
  }

  // Isolated stack near the front left
  caja(2.6, 3.8, H, H + 0.4, 17.4, 18.6, 'concreto', ZOC);
  cil(3.2, 18, 0.38, H, 11.7, 'metal', ACERO);
  cil(3.2, 18, 0.45, 11.45, 11.75, 'metal', REMATE);

  // Mast with orange windsock
  caja(4.45, 4.53, H, 13.2, 14.4, 14.48, 'metal', 0xb9bdc0);
  cuad([4.5, 10.2, 14.44], [5.8, 9.9, 14.44], [5.8, 10.15, 14.44], [4.5, 10.65, 14.44], 'liso', 0xe5604a);

  // Blue process tank on steel platform
  caja(2.4, 6.6, H, H + 0.6, 28.4, 32.6, 'metal', 0x596168);
  cil(4.5, 30.5, 1.65, H + 0.6, 11.0, 'metal', AZUL);
  cil(4.5, 30.5, 1.72, 10.75, 11.05, 'metal', 0x244d80);
  baranda('izq', 28.4, 32.6, H + 0.6, 2.45, {alto: 1.0, color: AZUL, cada: 0.7});

  // Curved silver duct beside it, approximated in segments
  cil(4.5, 26.2, 0.42, H, 10.3, 'metal', ACERO);
  caja(4.1, 4.9, 9.9, 10.65, 25.8, 29.0, 'metal', ACERO);
  caja(3.5, 5.5, H, 9.3, 23.8, 26.0, 'metal', 0x7f878d);

  // Group of exhaust stacks
  const st = [[2.8, 34.6, 0.3, 12.4], [3.4, 36.6, 0.34, 12.7], [2.7, 38.4, 0.24, 12.5],
              [3.5, 41.8, 0.26, 11.9], [2.8, 44.0, 0.24, 11.6]];
  for (const s of st){
    caja(s[0] - 0.55, s[0] + 0.55, H, H + 0.35, s[1] - 0.55, s[1] + 0.55, 'metal', ZOC);
    cil(s[0], s[1], s[2], H, s[3], 'metal', ACERO);
    cil(s[0], s[1], s[2] + 0.06, s[3] - 0.25, s[3] + 0.03, 'metal', REMATE);
  }
  caja(2.7, 3.5, 9.6, 9.75, 34.5, 38.5, 'metal', 0x596168);

  // Far elbow vent
  cil(3.2, 47, 0.42, H, 10.9, 'metal', ACERO);
  caja(2.0, 3.6, 10.6, 11.3, 46.6, 47.4, 'metal', ACERO);

  // Small twin vents and air units towards the right
  cil(13.0, 8.0, 0.16, H, 9.9, 'metal', ACERO);
  cil(14.2, 8.0, 0.16, H, 9.9, 'metal', ACERO);
  caja(10, 13, H, 9.2, 32, 34.5, 'metal', ACERO);
  caja(15, 18, H, 9.2, 38, 40.5, 'metal', ACERO);
}
