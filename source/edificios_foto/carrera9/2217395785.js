export const medidas = { ancho: 10.0, fondo: 108.4, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad6b4e, BR2 = 0xa26047, CO = 0xa7a59b, CO2 = 0x8f8e87;
  const RF = 0x85847f, FR = 0xb9bab5, DK = 0x3b3f41, GL = 0x46525a, FROST = 0xa9b2b3;
  const YB = 7.9, YL = 8.1, YR = 9.4;

  // Brick volume with a single-pitch roof rising from left to right
  function cuerpo(x0, x1, z0, z1, yr){
    caja(x0, x1, 0, YB, z0, z1, 'ladrillo', BR);
    cuad([x0,YB,z0],[x1,YB,z0],[x1,yr,z0],[x0,YL,z0],'ladrillo',BR);
    cuad([x1,YB,z1],[x0,YB,z1],[x0,YL,z1],[x1,yr,z1],'ladrillo',BR);
    cuad([x1,YB,z0],[x1,YB,z1],[x1,yr,z1],[x1,yr,z0],'ladrillo',BR);
    cuad([x0,YL,z0],[x1,yr,z0],[x1,yr,z1],[x0,YL,z1],'concreto',RF);
    // Grey fascia and gutter along the low eave
    caja(x0-0.28, x0+0.06, 7.84, 8.14, z0, z1, 'concreto', CO2);
    // Flashing along the high edge
    caja(x1-0.12, x1+0.05, yr-0.12, yr+0.05, z0, z1, 'metal', CO2);
  }
  cuerpo(0.7, 6.6, 0, 48.35, YR);
  cuerpo(0.7, 9.4, 48.35, 60.2, YR);
  cuerpo(3.4, 9.15, 60.2, 106, YR);
  cuerpo(3.4, 7.8, 106, 108.3, YL + (YR-YL)*4.4/5.75);

  // ---------- End wall facing the main street ----------
  // Sloping coping
  cuad([0.7,7.99,-0.04],[6.6,9.29,-0.04],[6.6,9.43,-0.04],[0.7,8.13,-0.04],'concreto',CO2);
  cuad([0.7,8.13,-0.04],[6.6,9.43,-0.04],[6.6,9.43,0.1],[0.7,8.13,0.1],'concreto',CO2);
  // Tall concrete and glass strip on the left
  caja(1.5, 2.12, 0, 5.92, -0.03, 0.08, 'concreto', CO);
  caja(1.47, 2.15, 7.74, 7.95, -0.06, 0.08, 'concreto', CO2);
  ventana('frente', 1.5, 2.12, 6.55, 7.74, -0.01, {vidrio: FROST, marco: FR, grosor: 0.05});
  ventana('frente', 1.5, 2.12, 5.92, 6.55, -0.01, {vidrio: GL, marco: FR, grosor: 0.05});
  ventana('frente', 1.5, 2.12, 0.9, 2.7, -0.04, {vidrio: GL, marco: FR, grosor: 0.05});
  // High window on the right, with lintel and sill
  ventana('frente', 5.2, 5.9, 7.02, 8.3, -0.01, {vidrio: GL, marco: FR, grosor: 0.05, nx: 2});
  caja(5.2, 5.9, 8.3, 8.66, -0.03, 0.08, 'concreto', CO);
  caja(5.15, 5.95, 6.94, 7.02, -0.1, 0.08, 'concreto', CO);
  // Ground-floor garden glazing, inferred: this part is hidden behind the fence in the photos
  ventana('frente', 2.5, 6.2, 0.1, 2.7, -0.01, {vidrio: GL, marco: FR, grosor: 0.05, nx: 4});
  caja(2.45, 6.25, 2.7, 2.88, -0.06, 0.08, 'concreto', CO);
  caja(2.45, 6.25, 0, 0.1, -0.08, 0.08, 'concreto', CO);
  // Corner chimney
  caja(5.45, 6.6, 8.9, 10.0, 0.01, 0.75, 'ladrillo', BR2);
  caja(5.41, 6.64, 10.0, 10.1, 0, 0.79, 'concreto', CO2);

  // ---------- One terraced house ----------
  function casa(z0, W, dir, X, XR, esquina){
    const r = (a, b) => dir > 0 ? [z0+a, z0+b] : [z0+W-b, z0+W-a];
    const b0 = esquina ? 0.35 : 0.75, b1 = esquina ? 5.0 : 4.4;
    let s = r(b0, b1);
    // Projecting concrete balcony
    caja(X-0.65, X+0.05, 2.95, 3.28, s[0], s[1], 'concreto', CO);
    caja(X-0.65, X+0.05, 3.28, 3.95, s[0], s[0]+0.12, 'concreto', CO);
    caja(X-0.65, X+0.05, 3.28, 3.95, s[1]-0.12, s[1], 'concreto', CO);
    baranda('izq', s[0]+0.1, s[1]-0.1, 3.28, X-0.58, {alto: 0.9, color: DK, cada: 0.35});
    // Balcony glazing
    s = r(1.4, 3.8);
    ventana('izq', s[0], s[1], 3.3, 5.5, X-0.01, {vidrio: GL, marco: FR, nx: 3});
    // Upper vertical strip
    s = r(1.7, 2.4);
    caja(X-0.03, X+0.05, 5.5, 5.95, s[0], s[1], 'concreto', CO);
    ventana('izq', s[0], s[1], 5.95, 7.6, X-0.01, {vidrio: GL, marco: FR, ny: 2});
    caja(X-0.04, X+0.05, 7.6, 7.84, s[0], s[1], 'concreto', CO);
    // Tall narrow stair window
    s = r(5.15, 5.65);
    ventana('izq', s[0], s[1], 5.6, 7.6, X-0.01, {vidrio: GL, marco: FR, grosor: 0.05});
    caja(X-0.03, X+0.05, 4.9, 5.6, s[0], s[1], 'concreto', CO);
    ventana('izq', s[0], s[1], 3.3, 4.9, X-0.01, {vidrio: GL, marco: FR, grosor: 0.05});
    // Ground floor: living room window and entrance
    s = r(1.1, 3.5);
    ventana('izq', s[0], s[1], 0.7, 2.5, X-0.01, {vidrio: GL, marco: FR, nx: 3});
    caja(X-0.09, X+0.05, 0.6, 0.7, s[0], s[1], 'concreto', CO);
    s = r(4.65, 5.6);
    caja(X-0.05, X+0.05, 0, 2.2, s[0], s[1], 'liso', 0x5b4033);
    caja(X-0.5, X+0.05, 2.4, 2.52, s[0]-0.1, s[1]+0.1, 'concreto', CO);

    // Rear side, inferred
    s = r(1.0, 2.8);
    ventana('der', s[0], s[1], 6.1, 7.5, XR+0.01, {vidrio: GL, marco: FR, nx: 2});
    ventana('der', s[0], s[1], 3.5, 4.9, XR+0.01, {vidrio: GL, marco: FR, nx: 2});
    ventana('der', s[0], s[1], 0.1, 2.3, XR+0.01, {vidrio: GL, marco: FR, nx: 2});
    s = r(4.5, 5.2);
    ventana('der', s[0], s[1], 6.4, 7.5, XR+0.01, {vidrio: GL, marco: FR, grosor: 0.05});
  }

  // Projecting brick party-wall pier rising above the eave
  function pilar(za, zb, X, XR){
    caja(X-0.38, X+0.75, 0, 8.85, za, zb, 'ladrillo', BR2);
    caja(X-0.41, X+0.78, 8.85, 8.93, za, zb, 'concreto', CO2);
    caja(XR-0.95, XR, 8.8, 9.95, za, zb, 'ladrillo', BR2);
    caja(XR-0.98, XR+0.03, 9.95, 10.03, za, zb, 'concreto', CO2);
  }

  // Front row: seven houses, piers shared by mirrored pairs
  const WA = 48.35/7;
  for (let i = 0; i < 7; i++){
    casa(i*WA, WA, (i === 0 || i % 2 === 1) ? 1 : -1, 0.7, 6.6, i === 0);
    if (i % 2 === 1) pilar(i*WA-0.35, i*WA+0.35, 0.7, 6.6);
  }
  // Middle pair
  const WB = 11.85/2;
  casa(48.35, WB, 1, 0.7, 9.4, false);
  casa(48.35+WB, WB, -1, 0.7, 9.4, false);
  pilar(48.35, 49.0, 0.7, 6.6);
  pilar(59.6, 60.2, 0.7, 9.4);

  // Set-back rear row
  const WC = 45.8/7;
  for (let i = 0; i < 7; i++){
    const z = 60.2 + i*WC;
    casa(z, WC, i % 2 === 0 ? 1 : -1, 3.4, 9.15, false);
    if (i === 0) pilar(z, z+0.65, 3.4, 9.15);
    else if (i % 2 === 0) pilar(z-0.35, z+0.35, 3.4, 9.15);
  }

  // Back end wall, inferred from the street end
  caja(4.4, 5.05, 0, 5.9, 108.25, 108.33, 'concreto', CO);
  ventana('fondo', 4.4, 5.05, 5.9, 7.7, 108.31, {vidrio: GL, marco: FR, grosor: 0.05, ny: 2});
  ventana('fondo', 6.4, 7.1, 6.4, 7.7, 108.31, {vidrio: GL, marco: FR, grosor: 0.05, nx: 2});
}
