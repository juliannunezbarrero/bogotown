export const medidas = { ancho: 7.5, fondo: 5.0, alto: 3.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9ebec, BLANCO2 = 0xd9dcdd, GRIS = 0xb4b5b0, HORM = 0x8b877c;
  const LAMA = 0x9aa3aa, OSCURO = 0x3d464d, MARCO = 0x858e95, ZOCALO = 0xc3c5c3;
  const XR = 7.0, ZB = 4.9;

  // Fin perpendicular to the facade, with a sloping top edge
  function aleta(x0, x1, yb, z0, z1, h0, h1, mat, col){
    cuad([x0,yb,z0],[x0,yb,z1],[x0,h1,z1],[x0,h0,z0],mat,col);
    cuad([x1,yb,z0],[x1,yb,z1],[x1,h1,z1],[x1,h0,z0],mat,col);
    cuad([x0,yb,z0],[x1,yb,z0],[x1,h0,z0],[x0,h0,z0],mat,col);
    cuad([x0,yb,z1],[x1,yb,z1],[x1,h1,z1],[x0,h1,z1],mat,col);
    cuad([x0,h0,z0],[x1,h0,z0],[x1,h1,z1],[x0,h1,z1],mat,col);
  }

  // Main body, behind the louvre recesses
  caja(0, XR, 0, 2.4, 0.3, ZB, 'liso', BLANCO);

  // White front skin: plinth and piers
  caja(0, XR, 0, 0.5, 0, 0.3, 'liso', BLANCO);
  caja(0, 0.12, 0.5, 2.4, 0, 0.3, 'liso', BLANCO);
  caja(2.1, 2.9, 0.5, 2.6, 0, 0.45, 'liso', BLANCO);
  caja(6.5, XR, 0.5, 2.6, 0, 0.45, 'liso', BLANCO);
  caja(0, XR, 0, 0.08, -0.03, 0, 'concreto', ZOCALO);

  // Large metal louvres over dark glazing
  function persiana(a0, a1, div){
    const y0 = 0.5, y1 = 2.4;
    pano('frente', a0, a1, y0, y1, 0.28, 'vidrio', OSCURO);
    caja(a0, a1, y0, y0 + 0.06, 0.02, 0.3, 'metal', MARCO);
    caja(a0, a1, y1 - 0.07, y1, 0.0, 0.3, 'metal', MARCO);
    caja(a0, a0 + 0.05, y0, y1, 0.02, 0.3, 'metal', MARCO);
    caja(a1 - 0.05, a1, y0, y1, 0.02, 0.3, 'metal', MARCO);
    for (let i = 1; i < div; i++){
      const x = a0 + (a1 - a0) * i / div;
      caja(x - 0.02, x + 0.02, y0, y1, 0.14, 0.3, 'metal', MARCO);
    }
    const n = 17, paso = (y1 - y0 - 0.13) / n;
    for (let i = 0; i < n; i++){
      const y = y0 + 0.06 + paso * (i + 0.3);
      caja(a0 + 0.03, a1 - 0.03, y, y + 0.05, 0.05, 0.17, 'metal', LAMA);
    }
  }
  persiana(0.12, 2.1, 2);
  persiana(2.9, 6.5, 3);

  // Set-back upper parapet with horizontal joints
  caja(0, XR - 0.2, 2.4, 3.25, 1.3, ZB, 'concreto', GRIS);
  for (let i = 0; i < 3; i++){
    const y = 2.62 + i * 0.22;
    caja(0, XR - 0.2, y, y + 0.025, 1.27, 1.3, 'liso', 0x92948f);
  }
  caja(0, XR - 0.2, 3.25, 3.32, 1.24, ZB, 'concreto', 0xa3a49e);
  techo(0.1, XR - 0.3, 1.4, ZB - 0.1, 3.33, 'concreto', 0x85867f);

  // Weathered concrete fins rising above the front
  aleta(0.02, 0.2, 2.35, 0.32, 3.4, 3.6, 3.35, 'concreto', HORM);
  aleta(2.62, 2.8, 2.35, 0.32, 3.4, 3.65, 3.35, 'concreto', HORM);

  // Grey equipment on the front ledge
  caja(1.35, 1.95, 2.4, 2.78, 0.55, 1.1, 'metal', 0x8b9194);
  caja(4.9, 5.5, 2.4, 2.75, 0.55, 1.1, 'metal', 0x8b9194);

  // White end wall and its slanted overhanging crown
  aleta(XR - 0.2, XR, 2.35, 0.1, ZB, 3.8, 3.4, 'liso', BLANCO);
  const cz0 = 0.5, cz1 = 4.6;
  cuad([XR,2.75,cz0],[7.5,3.15,cz0],[7.5,3.45,cz0],[XR,3.6,cz0],'liso',BLANCO2);
  cuad([XR,2.75,cz1],[7.5,3.15,cz1],[7.5,3.4,cz1],[XR,3.42,cz1],'liso',BLANCO2);
  cuad([XR,2.75,cz0],[XR,2.75,cz1],[7.5,3.15,cz1],[7.5,3.15,cz0],'concreto',0xa9aaa6);
  cuad([7.5,3.15,cz0],[7.5,3.15,cz1],[7.5,3.4,cz1],[7.5,3.45,cz0],'liso',BLANCO);
  cuad([XR,3.6,cz0],[7.5,3.45,cz0],[7.5,3.4,cz1],[XR,3.42,cz1],'concreto',GRIS);

  // Grey service cabinet against the right side
  caja(XR, 7.45, 0, 0.08, 0.7, 1.8, 'concreto', 0x9b9c98);
  caja(XR, 7.42, 0.08, 1.4, 0.75, 1.75, 'metal', 0xb9bdbd);
  caja(XR, 7.47, 1.4, 1.46, 0.7, 1.8, 'metal', 0xa5aaaa);
  pano('der', 0.82, 1.23, 0.18, 1.32, 7.43, 'metal', 0xc6caca);
  pano('der', 1.27, 1.68, 0.18, 1.32, 7.43, 'metal', 0xc6caca);

  // Right side: service door
  pano('der', 2.7, 3.6, 0.02, 2.1, XR + 0.02, 'metal', 0x8f979c);
  caja(XR, XR + 0.05, 2.1, 2.17, 2.65, 3.65, 'metal', MARCO);

  // Back: plausible door and high windows; the left side is a blank wall
  pano('fondo', 0.6, 1.6, 0.02, 2.1, ZB + 0.02, 'metal', 0x8f979c);
  ventana('fondo', 2.4, 4.2, 1.2, 2.1, ZB, {vidrio: OSCURO, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 4.8, 6.6, 1.2, 2.1, ZB, {vidrio: OSCURO, marco: MARCO, nx: 3, ny: 1});
}
