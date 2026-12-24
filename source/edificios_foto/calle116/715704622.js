export const medidas = { ancho: 7.1, fondo: 7.0, alto: 3.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7b8086, OSC = 0x3f454b, FASCIA = 0x59626a, BEIGE = 0xb5aa98;
  const VID = 0x1d262c, MARCO = 0x2c3136;
  const AMA = 0xe8c62a, AZUL = 0x1f3f94, ROJO = 0xb3283a, VERDE = 0x1f8a55, BLANCO = 0xe6e8e6;

  // --- Main volumes: front booth, plus core behind the entrance recess ---
  caja(0.5, 5.2, 0, 2.7, 0, 1.0, 'liso', OSC);
  caja(0.5, 6.05, 0, 2.7, 1.0, 6.4, 'liso', GRIS);
  caja(5.2, 6.05, 0, 0.1, 0, 1.0, 'concreto', 0x8d8a84);

  // --- Leaning concrete wall at the right end ---
  const zi = -0.2, zf = 6.4, xi = 5.95, xb = 6.35, xt = 6.85, h = 2.7;
  cuad([xi,0,zi],[xb,0,zi],[xt,h,zi],[xi,h,zi],'concreto',BEIGE);
  cuad([xi,0,zf],[xb,0,zf],[xt,h,zf],[xi,h,zf],'concreto',BEIGE);
  cuad([xb,0,zi],[xb,0,zf],[xt,h,zf],[xt,h,zi],'concreto',BEIGE);
  cuad([xi,0,zi],[xi,0,zf],[xi,h,zf],[xi,h,zi],'concreto',BEIGE);
  // high window on the leaning wall, towards the back
  const xw = y => xb + (xt - xb) * y / h + 0.02;
  cuad([xw(1.65),1.65,3.4],[xw(1.65),1.65,5.2],[xw(2.25),2.25,5.2],[xw(2.25),2.25,3.4],'vidrio',VID);

  // --- Main facade: projecting grey counter panel ---
  caja(0.45, 5.2, 0.12, 1.12, -0.12, 0, 'metal', 0x858b92);
  caja(0.45, 5.2, 0, 0.12, -0.06, 0, 'liso', 0x33373b);
  caja(0.42, 5.23, 1.12, 1.18, -0.17, 0, 'metal', 0x4a5056);
  for (const x of [2.45, 3.35]) pano('frente', x, x + 0.02, 0.12, 1.12, -0.125, 'liso', 0x5c6268);
  // coloured stripes
  pano('frente', 0.85, 1.13, 0.12, 1.12, -0.13, 'liso', AMA);
  pano('frente', 1.13, 1.33, 0.12, 1.12, -0.13, 'liso', 0x23304f);
  pano('frente', 1.33, 1.61, 0.12, 1.12, -0.13, 'liso', ROJO);
  pano('frente', 4.3, 4.55, 0.12, 1.12, -0.13, 'liso', BLANCO);
  pano('frente', 4.55, 4.98, 0.12, 1.12, -0.13, 'liso', VERDE);

  // window band
  ventana('frente', 0.6, 1.75, 1.2, 2.17, 0, {vidrio: VID, marco: MARCO});
  ventana('frente', 1.75, 4.0, 1.2, 2.17, 0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.0, 5.12, 1.2, 2.17, 0, {vidrio: VID, marco: MARCO});

  // dark sign band with emblem and lettering
  caja(0.5, 5.2, 2.2, 2.7, -0.08, 0, 'liso', 0x262c30);
  pano('frente', 0.78, 1.08, 2.3, 2.62, -0.09, 'liso', 0xb9c3b0);
  pano('frente', 0.85, 1.01, 2.37, 2.55, -0.1, 'liso', 0x2f6b47);
  aviso('frente', 1.35, 2.35, 2.25, 2.66, -0.09, 'CAI', {fondo: 0x262c30, tinta: 0xf2f2f2});
  aviso('frente', 2.5, 4.4, 2.3, 2.6, -0.09, 'Tel. 6379437', {fondo: 0x262c30, tinta: 0xf2f2f2});

  // --- Recessed entrance ---
  ventana('frente', 5.25, 5.92, 0.1, 2.15, 1.0, {vidrio: VID, marco: MARCO, ny: 2});
  pano('frente', 5.2, 5.95, 2.2, 2.7, 0.98, 'liso', 0x262c30);

  // --- Left side: blue panel/door, then window and grey panels ---
  caja(0.44, 0.5, 0, 2.6, 0.25, 1.5, 'liso', AZUL);
  pano('izq', 0.86, 0.88, 0.05, 2.55, 0.435, 'liso', 0x142a66);
  caja(0.39, 0.44, 0.95, 1.2, 0.95, 1.0, 'metal', 0xb8bcc0);
  ventana('izq', 1.8, 3.8, 1.2, 2.3, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 4.5, 5.8, 1.7, 2.3, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(0.46, 0.5, 0, 0.15, 1.5, 6.4, 'liso', 0x33373b);
  for (const z of [2.8, 4.15]) pano('izq', z, z + 0.02, 0.15, 1.15, 0.49, 'liso', 0x5c6268);

  // --- Back: service door and high windows ---
  caja(4.6, 5.5, 0, 2.15, 6.4, 6.45, 'metal', 0x4a5056);
  caja(4.7, 4.75, 0.95, 1.15, 6.45, 6.5, 'metal', 0xb8bcc0);
  ventana('fondo', 0.95, 2.25, 1.6, 2.25, 6.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 2.7, 4.0, 1.6, 2.25, 6.4, {vidrio: VID, marco: MARCO, nx: 2});

  // --- Overhanging roof: thin eave and fascia sloping inwards to the top ---
  const X0 = 0, X1 = 7.1, Z0 = -1.0, Z1 = 7.0, e = 0.38, ya = 2.8, yb = 3.35;
  caja(X0, X1, 2.68, ya, Z0, Z1, 'metal', 0x3d444a);
  // soffit
  cuad([X0,2.675,Z0],[X1,2.675,Z0],[X1,2.675,Z1],[X0,2.675,Z1],'liso',0x6b7074);
  cuad([X0,ya,Z0],[X1,ya,Z0],[X1-e,yb,Z0+e],[X0+e,yb,Z0+e],'metal',FASCIA);
  cuad([X0,ya,Z1],[X1,ya,Z1],[X1-e,yb,Z1-e],[X0+e,yb,Z1-e],'metal',FASCIA);
  cuad([X0,ya,Z0],[X0,ya,Z1],[X0+e,yb,Z1-e],[X0+e,yb,Z0+e],'metal',FASCIA);
  cuad([X1,ya,Z0],[X1,ya,Z1],[X1-e,yb,Z1-e],[X1-e,yb,Z0+e],'metal',FASCIA);
  techo(X0+e, X1-e, Z0+e, Z1-e, yb, 'liso', 0x737a80);

  // low rim around the roof
  const r = 0.08, yr = 3.42;
  caja(X0+e, X1-e, yb, yr, Z0+e, Z0+e+r, 'metal', 0x4b535a);
  caja(X0+e, X1-e, yb, yr, Z1-e-r, Z1-e, 'metal', 0x4b535a);
  caja(X0+e, X0+e+r, yb, yr, Z0+e+r, Z1-e-r, 'metal', 0x4b535a);
  caja(X1-e-r, X1-e, yb, yr, Z0+e+r, Z1-e-r, 'metal', 0x4b535a);

  // small rooftop equipment
  caja(4.7, 5.6, yb, 3.75, 4.4, 5.1, 'metal', 0x9a9fa3);
  caja(1.6, 2.3, yb, 3.6, 4.6, 5.3, 'metal', 0x858b90);
}
