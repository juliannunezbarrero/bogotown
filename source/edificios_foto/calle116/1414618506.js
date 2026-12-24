export const medidas = { ancho: 13.6, fondo: 25.6, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, GRIS = 0x74746e, LADR = 0xa3573a, ROJO = 0x5a1f1a, ROJO2 = 0x6d2a22;
  const VERDE = 0x4f7a4c, VERDE2 = 0x3c623b, MARCO = 0xdedcd2, NEGRO = 0x2a2826, VID = 0x59636a;

  // ---------- Main two-storey volume ----------
  caja(6.4, 9.3, 0, 2.8, 2.0, 14.1, 'concreto', BLANCO);      // recessed entrance
  caja(9.3, 13.5, 0, 2.8, 1.0, 14.1, 'concreto', BLANCO);     // living room
  caja(9.3, 9.72, 0, 2.8, 0.75, 1.1, 'concreto', BLANCO);     // projecting fin
  caja(6.3, 13.5, 2.75, 3.15, 0.65, 14.1, 'concreto', BLANCO); // overhanging slab
  caja(6.3, 8.0, 3.15, 4.95, 0.65, 14.1, 'concreto', BLANCO);
  caja(11.4, 13.5, 3.15, 4.95, 0.65, 14.1, 'concreto', BLANCO);
  caja(6.3, 8.0, 4.95, 5.4, 0.85, 14.1, 'concreto', BLANCO);
  caja(11.4, 13.5, 4.95, 5.4, 0.85, 14.1, 'concreto', BLANCO);
  caja(8.0, 11.4, 3.15, 5.4, 1.35, 14.1, 'concreto', BLANCO);  // balcony back wall
  caja(6.3, 6.6, 4.95, 5.4, 0.65, 0.9, 'concreto', BLANCO);
  caja(7.85, 8.0, 4.95, 5.4, 0.65, 0.9, 'concreto', BLANCO);
  caja(11.4, 11.5, 4.95, 5.4, 0.65, 0.9, 'concreto', BLANCO);
  caja(13.05, 13.5, 4.95, 5.4, 0.65, 0.9, 'concreto', BLANCO);
  caja(6.6, 7.85, 4.91, 4.98, 0.6, 0.9, 'liso', GRIS);
  caja(11.5, 13.05, 4.91, 4.98, 0.6, 0.9, 'liso', GRIS);
  caja(6.15, 13.5, 5.36, 5.8, 0.44, 14.1, 'concreto', GRIS);   // roof fascia
  caja(6.13, 13.52, 5.76, 5.83, 0.43, 0.7, 'metal', 0x5d5e59);

  // clerestory windows
  ventana('frente', 6.62, 7.83, 5.0, 5.34, 0.85, {vidrio: 0x3b4246, marco: 0xaaa9a2, grosor: 0.04, nx: 4, ny: 1});
  ventana('frente', 11.52, 13.03, 5.0, 5.34, 0.85, {vidrio: 0x3b4246, marco: 0xaaa9a2, grosor: 0.04, nx: 5, ny: 1});

  // balcony windows and door
  ventana('frente', 8.05, 9.33, 3.9, 5.3, 1.35, {vidrio: 0x7d7d76, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 10.17, 11.2, 3.9, 5.3, 1.35, {vidrio: 0x7d7d76, marco: MARCO, nx: 3, ny: 1});
  caja(8.05, 9.33, 4.98, 5.03, 1.27, 1.36, 'liso', MARCO);
  caja(10.17, 11.2, 4.98, 5.03, 1.27, 1.36, 'liso', MARCO);
  caja(8.0, 9.35, 3.8, 3.9, 1.22, 1.36, 'liso', GRIS);
  caja(10.15, 11.25, 3.8, 3.9, 1.22, 1.36, 'liso', GRIS);
  pano('frente', 8.0, 9.35, 3.15, 3.8, 1.34, 'ladrillo', LADR);
  pano('frente', 10.15, 11.25, 3.15, 3.8, 1.34, 'ladrillo', LADR);
  caja(9.38, 10.13, 3.15, 5.34, 1.28, 1.36, 'liso', 0xd9d6ca);
  ventana('frente', 9.56, 9.95, 3.95, 5.2, 1.28, {vidrio: 0x8a8b84, marco: 0xe6e3d8, grosor: 0.05, nx: 2, ny: 1});
  caja(9.86, 9.92, 3.78, 3.86, 1.2, 1.29, 'metal', 0x9a8450);
  caja(9.41, 9.5, 4.85, 5.05, 1.14, 1.29, 'metal', NEGRO);     // wall lamp

  // brick balcony parapet with dark rails
  caja(8.05, 11.35, 3.15, 3.55, 0.6, 0.8, 'ladrillo', LADR);
  caja(8.02, 11.38, 3.12, 3.2, 0.55, 0.82, 'liso', GRIS);
  for (const x of [8.65, 10.75]) caja(x - 0.08, x + 0.08, 3.2, 3.68, 0.54, 0.76, 'liso', 0x4b4744);
  caja(8.0, 11.4, 3.62, 3.72, 0.56, 0.74, 'liso', 0x595650);
  // security-fence posts at both sides of the balcony
  for (const x of [7.93, 11.47]) {
    caja(x - 0.025, x + 0.025, 3.1, 4.35, 0.55, 0.6, 'metal', NEGRO);
    for (let i = 0; i < 6; i++) caja(x - 0.05, x + 0.05, 3.2 + i * 0.21, 3.25 + i * 0.21, 0.53, 0.67, 'metal', NEGRO);
  }

  // ground-floor window with bars, brick apron
  caja(9.72, 11.55, 0.05, 0.88, 0.95, 1.02, 'ladrillo', LADR);
  caja(9.72, 11.58, 0.88, 0.97, 0.88, 1.02, 'liso', GRIS);
  ventana('frente', 9.76, 11.5, 0.97, 2.73, 1.0, {vidrio: 0x87908b, marco: MARCO, nx: 1, ny: 1});
  caja(11.0, 11.06, 0.97, 2.73, 0.92, 1.01, 'liso', MARCO);
  caja(9.76, 11.5, 2.33, 2.39, 0.92, 1.01, 'liso', MARCO);
  for (let i = 1; i < 9; i++) caja(9.8, 11.46, 0.97 + i * 0.15, 0.99 + i * 0.15, 0.94, 1.01, 'metal', 0xc9cac4);
  for (let i = 1; i < 7; i++) caja(9.8 + i * 0.24, 9.82 + i * 0.24, 0.99, 2.7, 0.94, 1.01, 'metal', 0xc9cac4);
  caja(11.55, 13.5, 0, 0.1, 0.96, 1.02, 'concreto', 0x9b9992);

  // entrance: step, glazed double door with white grille
  caja(6.6, 9.3, 0, 0.1, 1.0, 2.05, 'ladrillo', 0x7d4a3b);
  ventana('frente', 6.7, 8.2, 0.1, 2.18, 2.0, {vidrio: 0x34302d, marco: 0xe9e8e2, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 6.7, 8.2, 2.18, 2.7, 2.0, {vidrio: 0x34302d, marco: 0xe9e8e2, grosor: 0.06, nx: 1, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 6.72 + i * 0.122;
    caja(x - 0.009, x + 0.009, 0.15, 2.66, 1.95, 2.01, 'metal', 0xe0dfd8);
  }
  for (const y of [0.55, 0.95, 1.35, 1.75]) caja(6.75, 8.15, y, y + 0.02, 1.95, 2.01, 'metal', 0xe0dfd8);
  caja(7.39, 7.51, 0.1, 2.2, 1.91, 2.01, 'liso', 0xe9e8e2);
  caja(7.4, 7.5, 1.05, 1.2, 1.88, 1.95, 'metal', 0x8b8b88);
  caja(8.32, 8.6, 2.48, 2.6, 1.97, 2.01, 'liso', NEGRO);       // house number plate

  // ---------- Garage (single storey) ----------
  caja(0.05, 6.4, 0, 2.8, 1.2, 14.0, 'concreto', BLANCO);
  caja(0.05, 0.37, 0, 2.8, 0.95, 1.25, 'ladrillo', LADR);
  caja(6.3, 6.6, 0, 2.8, 0.95, 2.05, 'ladrillo', LADR);
  caja(0.02, 6.32, 2.78, 3.15, 0.83, 14.0, 'concreto', GRIS);
  pano('frente', 0.37, 6.3, 2.35, 2.78, 1.18, 'liso', 0x211b1a);
  for (let i = 0; i <= 48; i++) {
    const x = 0.4 + i * 0.121;
    caja(x, x + 0.03, 2.35, 2.78, 1.13, 1.21, 'metal', 0x46312c);
  }
  caja(0.37, 6.3, 2.29, 2.38, 1.07, 1.21, 'liso', ROJO);
  for (const [a, b] of [[0.37, 3.31], [3.36, 6.3]]) {
    caja(a, b, 0.03, 2.3, 1.12, 1.21, 'liso', ROJO);
    const w = (b - a) / 4;
    for (let i = 0; i < 4; i++) {
      const u = a + i * w + 0.1, v = a + (i + 1) * w - 0.1;
      for (const [c, d] of [[0.15, 0.62], [0.74, 1.62], [1.74, 2.18]]) {
        caja(u, v, c, d, 1.09, 1.13, 'liso', ROJO2);
        caja(u + 0.08, v - 0.08, c + 0.08, d - 0.08, 1.07, 1.1, 'liso', ROJO);
      }
    }
    caja((a + b) / 2 - 0.012, (a + b) / 2 + 0.012, 0.03, 2.3, 1.08, 1.13, 'liso', 0x3a1411);
  }
  caja(3.31, 3.36, 0.03, 2.3, 1.15, 1.21, 'liso', 0x1d0d0b);
  caja(0.35, 0.6, 2.84, 3.08, 0.81, 0.84, 'liso', 0xc9c6b8);
  caja(6.02, 6.28, 2.84, 3.08, 0.81, 0.84, 'liso', 0xb9b4a0);

  // ---------- Green corrugated roofs ----------
  // main hipped roof
  const X0 = 6.35, X1 = 13.4, Z0 = 1.0, Z1 = 14.0, XR = 9.87, R0 = 4.6, R1 = 10.4, YB = 5.79, YR = 7.0;
  cuad([X0, YB, Z0], [X1, YB, Z0], [XR + 0.08, YR, R0], [XR - 0.08, YR, R0], 'metal', VERDE);
  cuad([X0, YB, Z1], [X1, YB, Z1], [XR + 0.08, YR, R1], [XR - 0.08, YR, R1], 'metal', VERDE);
  cuad([X0, YB, Z0], [X0, YB, Z1], [XR - 0.08, YR, R1], [XR - 0.08, YR, R0], 'metal', VERDE);
  cuad([X1, YB, Z0], [X1, YB, Z1], [XR + 0.08, YR, R1], [XR + 0.08, YR, R0], 'metal', VERDE);
  caja(XR - 0.12, XR + 0.12, YR - 0.08, YR + 0.06, R0 - 0.05, R1 + 0.05, 'metal', VERDE2);
  const e = 0.025;
  for (let z = Z0 + 0.3; z < Z1 - 0.2; z += 0.3) {
    const t = Math.min(1, (z - Z0) / (R0 - Z0), (Z1 - z) / (Z1 - R1));
    const y = YB + (YR - YB) * t;
    const xa = X0 + (XR - 0.08 - X0) * t, xb = X1 + (XR + 0.08 - X1) * t;
    cuad([X0, YB + e, z], [X0, YB + e, z + 0.1], [xa, y + e, z + 0.1], [xa, y + e, z], 'metal', VERDE2);
    cuad([X1, YB + e, z], [X1, YB + e, z + 0.1], [xb, y + e, z + 0.1], [xb, y + e, z], 'metal', VERDE2);
  }
  for (let x = X0 + 0.3; x < X1 - 0.2; x += 0.3) {
    const t = Math.min(1, (x - X0) / (XR - X0), (X1 - x) / (X1 - XR));
    const y = YB + (YR - YB) * t;
    const za = Z0 + (R0 - Z0) * t, zb = Z1 + (R1 - Z1) * t;
    cuad([x, YB + e, Z0], [x + 0.1, YB + e, Z0], [x + 0.1, y + e, za], [x, y + e, za], 'metal', VERDE2);
    cuad([x, YB + e, Z1], [x + 0.1, YB + e, Z1], [x + 0.1, y + e, zb], [x, y + e, zb], 'metal', VERDE2);
  }

  // garage roof: hipped on the left, dying against the house wall
  const GX0 = 0.3, GX1 = 6.3, GR = 3.3, GZ0 = 1.2, GZ1 = 8.2, GZR = 4.7, GY = 3.14, GH = 4.0;
  cuad([GX0, GY, GZ0], [GX1, GY, GZ0], [GX1, GH, GZR], [GR, GH, GZR], 'metal', VERDE);
  cuad([GX0, GY, GZ1], [GX1, GY, GZ1], [GX1, GH, GZR], [GR, GH, GZR], 'metal', VERDE);
  cuad([GX0, GY, GZ0], [GX0, GY, GZ1], [GR, GH, GZR + 0.05], [GR, GH, GZR - 0.05], 'metal', VERDE);
  caja(GR, GX1, GH - 0.06, GH + 0.05, GZR - 0.1, GZR + 0.1, 'metal', VERDE2);
  for (let x = GX0 + 0.25; x < GX1 - 0.1; x += 0.28) {
    const t = Math.min(1, (x - GX0) / (GR - GX0));
    const y = GY + (GH - GY) * t;
    cuad([x, GY + e, GZ0], [x + 0.1, GY + e, GZ0], [x + 0.1, y + e, GZ0 + (GZR - GZ0) * t], [x, y + e, GZ0 + (GZR - GZ0) * t], 'metal', VERDE2);
    cuad([x, GY + e, GZ1], [x + 0.1, GY + e, GZ1], [x + 0.1, y + e, GZ1 + (GZR - GZ1) * t], [x, y + e, GZ1 + (GZR - GZ1) * t], 'metal', VERDE2);
  }

  // ---------- Left side, upper floor ----------
  for (const z of [6.6, 9.2, 11.6]) {
    ventana('izq', z, z + 1.3, 4.0, 5.15, 6.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(6.2, 6.32, 3.92, 4.0, z - 0.05, z + 1.35, 'liso', GRIS);
  }

  // ---------- Rear ----------
  for (const x of [6.9, 9.3, 11.6]) {
    ventana('fondo', x, x + 1.4, 3.95, 5.15, 14.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.4, 0.95, 2.35, 14.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  // low service wing along the deep arm of the lot
  caja(0.05, 3.95, 0, 2.8, 13.9, 25.4, 'concreto', BLANCO);
  caja(0.02, 3.98, 2.78, 3.0, 13.9, 25.45, 'concreto', GRIS);
  techo(0.15, 3.85, 14.1, 25.3, 3.02, 'concreto', 0x85857f);
  for (const z of [15.6, 18.8, 22.0]) ventana('der', z, z + 1.5, 0.95, 2.3, 3.95, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 1.2, 2.8, 0.95, 2.3, 25.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Satellite dish above the fascia ----------
  caja(11.73, 11.77, 5.78, 6.12, 0.88, 0.92, 'metal', 0x55585a);
  cuad([11.5, 6.22, 0.9], [11.62, 6.36, 0.98], [11.98, 6.12, 0.98], [11.9, 5.98, 0.9], 'metal', 0x666b70);
  cuad([11.5, 6.22, 0.9], [11.58, 6.06, 0.84], [11.78, 5.96, 0.84], [11.9, 5.98, 0.9], 'metal', 0x666b70);
  caja(11.75, 12.1, 6.08, 6.11, 0.88, 0.91, 'metal', 0x55585a);
}
