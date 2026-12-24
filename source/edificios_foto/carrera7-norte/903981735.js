export const medidas = { ancho: 23.0, fondo: 13.9, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc4ae80, BEIGE2 = 0xb09a6e, BRICK = 0x9c5a3e, BRICK2 = 0x874a33;
  const MARCO = 0x202428, VID = 0x8599a5, ROOF = 0x77736c, GRIS = 0xb8ae98, OSC = 0x25282a;
  const F = [2.5, 5.2, 7.9, 10.6];
  const T = 13.3;
  const XL = 4.8, XR = 17.6, ZB = 13.85, ZW = 11.8;
  const V = {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06};
  const V2 = {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2};
  const V3 = {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 3};

  // ---------- recessed ground floor and supports ----------
  caja(5.6, 16.8, 0, 2.5, 1.5, 13.3, 'liso', BEIGE);
  caja(2.0, 5.6, 0, 2.5, 5.0, 11.3, 'ladrillo', BRICK);
  caja(16.8, 20.8, 0, 2.5, 5.0, 11.3, 'ladrillo', BRICK);
  for (const x of [4.9, 7.95, 14.1, 17.1]) {
    caja(x, x + 0.4, 0, 2.5, 0.15, 0.6, 'concreto', GRIS);
  }
  for (const x of [0.75, 21.1]) {
    for (const z of [1.35, 6.0, 11.2]) caja(x, x + 0.4, 0, 2.5, z, z + 0.4, 'concreto', GRIS);
  }
  // entrance and ground openings
  pano('frente', 9.6, 10.7, 0, 2.25, 1.47, 'metal', OSC);
  ventana('frente', 9.68, 10.62, 0.1, 2.15, 1.45, {vidrio: 0x3b454b, marco: MARCO, nx: 2});
  ventana('frente', 6.3, 7.6, 1.2, 2.1, 1.5, V2);
  ventana('frente', 11.8, 13.2, 1.2, 2.1, 1.5, V2);
  ventana('frente', 14.9, 16.2, 1.2, 2.1, 1.5, V2);
  ventana('frente', 2.7, 4.3, 1.1, 2.1, 5.0, V2);
  ventana('frente', 18.2, 19.8, 1.1, 2.1, 5.0, V2);

  // ---------- central beige volume ----------
  caja(XL, XR, 2.5, T, 0, ZB, 'concreto', BEIGE);
  // undersides of the overhangs
  cuad([XL, 2.49, 0], [XR, 2.49, 0], [XR, 2.49, 1.5], [XL, 2.49, 1.5], 'concreto', BEIGE2);
  // formwork joints and lower drip edge
  for (let k = 1; k < 12; k++) {
    const y = 2.5 + k * 0.9;
    pano('frente', XL, XR, y - 0.012, y + 0.012, -0.012, 'liso', BEIGE2);
  }
  caja(XL, XR, 2.42, 2.56, -0.05, 0.25, 'concreto', BEIGE2);

  // ---------- brick wings ----------
  caja(0.62, XL, 2.5, 14.2, 1.22, ZW, 'ladrillo', BRICK);
  caja(XR, 21.55, 2.5, 14.2, 1.22, ZW, 'ladrillo', BRICK);
  caja(0.62, XL, 2.3, 2.62, 1.2, ZW, 'concreto', GRIS);
  caja(XR, 21.57, 2.3, 2.62, 1.2, ZW, 'concreto', GRIS);
  // oblique right side of the right wing
  const rx = z => 21.55 + (z - 1.22) * 0.121;
  const X2 = rx(ZW);
  cuad([21.55, 2.3, 1.22], [X2, 2.3, ZW], [X2, 14.2, ZW], [21.55, 14.2, 1.22], 'ladrillo', BRICK);
  cuad([21.55, 2.3, ZW], [X2, 2.3, ZW], [X2, 14.2, ZW], [21.55, 14.2, ZW], 'ladrillo', BRICK);
  for (const y of [2.3, 14.2]) {
    cuad([21.55, y, 1.22], [rx(6.5), y, 6.5], [X2, y, ZW], [21.55, y, ZW], 'concreto', y > 5 ? ROOF : GRIS);
  }
  // wing roofs and copings
  techo(0.62, XL, 1.22, ZW, 14.21, 'concreto', ROOF);
  techo(XR, 21.55, 1.22, ZW, 14.21, 'concreto', ROOF);
  caja(0.62, XL, 14.2, 14.32, 1.2, 1.42, 'concreto', GRIS);
  caja(XR, 21.57, 14.2, 14.32, 1.2, 1.42, 'concreto', GRIS);
  caja(0.62, 0.84, 14.2, 14.32, 1.42, ZW, 'concreto', GRIS);
  caja(0.84, XL, 14.2, 14.32, ZW - 0.2, ZW, 'concreto', GRIS);
  caja(XR, X2, 14.2, 14.32, ZW - 0.2, ZW, 'concreto', GRIS);
  // downpipe beside the central volume
  caja(17.68, 17.8, 0, 14.0, 1.1, 1.22, 'metal', BRICK2);
  caja(4.6, 4.72, 0, 14.0, 1.1, 1.22, 'metal', BRICK2);

  // ---------- sloped brick crown ----------
  caja(XL, XR, T, 14.3, 0, ZB, 'ladrillo', BRICK);
  const xm = 11.2, yl = 14.35, yh = 15.6;
  for (const xo of [XL, XR]) {
    for (const z of [0, ZB]) {
      cuad([xm, 14.25, z], [xo, 14.25, z], [xo, yh, z], [xm, yl, z], 'ladrillo', BRICK);
    }
    cuad([xo, 14.25, 0], [xo, 14.25, ZB], [xo, yh, ZB], [xo, yh, 0], 'ladrillo', BRICK);
    cuad([xm, yl, 0], [xo, yh, 0], [xo, yh, ZB], [xm, yl, ZB], 'concreto', ROOF);
    // thin coping following the slope
    cuad([xm, yl - 0.02, -0.03], [xo, yh - 0.02, -0.03], [xo, yh + 0.07, -0.03], [xm, yl + 0.07, -0.03], 'concreto', GRIS);
    cuad([xm, yl + 0.07, -0.03], [xo, yh + 0.07, -0.03], [xo, yh + 0.07, 0.2], [xm, yl + 0.07, 0.2], 'concreto', GRIS);
  }

  // ---------- main facade: beige volume windows ----------
  for (let i = 0; i < 4; i++) {
    const b = F[i];
    if (i < 2) {
      // narrow vertical windows
      ventana('frente', 7.4, 7.95, b + 0.95, b + 2.4, 0, V);
      ventana('frente', 8.85, 9.42, b + 0.95, b + 2.4, 0, V);
      ventana('frente', 12.65, 13.35, b + 0.95, b + 2.4, 0, V);
      ventana('frente', 5.4, 6.3, b + 0.95, b + 2.4, 0, V2);
      if (i === 0) ventana('frente', 15.8, 16.8, b + 0.95, b + 2.4, 0, V2);
      else ventana('frente', 15.55, 16.85, b + 0.85, b + 2.4, 0, V2);
    } else if (i === 2) {
      // short horizontal strips
      ventana('frente', 14.8, 16.8, b + 1.45, b + 2.3, 0, V3);
      ventana('frente', 12.2, 13.4, b + 1.45, b + 2.3, 0, V2);
      ventana('frente', 8.2, 9.5, b + 1.45, b + 2.3, 0, V2);
      ventana('frente', 5.4, 6.7, b + 0.95, b + 2.3, 0, V2);
    } else {
      ventana('frente', 15.7, 16.8, b + 0.9, b + 2.35, 0, V2);
      ventana('frente', 12.65, 13.35, b + 0.9, b + 2.35, 0, V);
      ventana('frente', 8.85, 9.42, b + 0.9, b + 2.35, 0, V);
      ventana('frente', 7.4, 7.95, b + 0.9, b + 2.35, 0, V);
      ventana('frente', 5.4, 6.5, b + 0.9, b + 2.35, 0, V2);
    }
    // brick wing windows
    ventana('frente', 18.7, 19.65, b + 0.8, b + 2.35, 1.22, V);
    ventana('frente', 2.9, 3.85, b + 0.8, b + 2.35, 1.22, V);
  }
  // tilted open sash on the first upper floor
  cuad([8.9, 4.88, -0.07], [9.37, 4.88, -0.07], [9.37, 4.5, -0.32], [8.9, 4.5, -0.32], 'vidrio', 0xa9bac2);

  // ---------- sides ----------
  for (let i = 0; i < 4; i++) {
    const b = F[i];
    for (const z of [3.0, 6.0, 9.0]) {
      const w = z === 6.0 ? 0.8 : 1.4;
      ventana('izq', z, z + w, b + 0.9, b + 2.35, 0.62, w > 1 ? V2 : V);
      const q = (z0, z1, y0, y1, d, m, c) => cuad(
        [rx(z0) + d, y0, z0], [rx(z1) + d, y0, z1],
        [rx(z1) + d, y1, z1], [rx(z0) + d, y1, z0], m, c);
      q(z, z + w, b + 0.9, b + 2.35, 0.015, 'metal', MARCO);
      if (w > 1) {
        q(z + 0.07, z + w / 2 - 0.035, b + 0.97, b + 2.28, 0.03, 'vidrio', VID);
        q(z + w / 2 + 0.035, z + w - 0.07, b + 0.97, b + 2.28, 0.03, 'vidrio', VID);
      } else {
        q(z + 0.07, z + w - 0.07, b + 0.97, b + 2.28, 0.03, 'vidrio', VID);
      }
    }
  }

  // ---------- back ----------
  for (let i = 0; i < 4; i++) {
    const b = F[i];
    for (const [a, c] of [[5.6, 7.2], [8.6, 9.3], [10.6, 11.8], [13.1, 13.8], [15.2, 16.8]]) {
      ventana('fondo', a, c, b + 0.9, b + 2.35, ZB, c - a > 1 ? V2 : V);
    }
    ventana('fondo', 2.0, 3.4, b + 0.9, b + 2.35, ZW, V2);
    ventana('fondo', 19.1, 20.5, b + 0.9, b + 2.35, ZW, V2);
  }
  ventana('fondo', 7.0, 9.0, 1.1, 2.1, 13.3, V3);
  ventana('fondo', 13.2, 15.2, 1.1, 2.1, 13.3, V3);
  pano('fondo', 10.7, 11.7, 0, 2.15, 13.33, 'metal', OSC);
}
