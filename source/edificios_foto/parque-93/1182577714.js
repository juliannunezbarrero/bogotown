export const medidas = { ancho: 21.1, fondo: 5.0, alto: 4.16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb8a596, FASCIA = 0xbcaa9b, JUNTA = 0x5c5049, ROJIZO = 0xa3705a,
        ROSADO = 0xbd9682, MARRON = 0x5f4335, LAMA = 0x7a5643, MARCO = 0x6a5945,
        VIDRIO = 0x2c3835, OSCURO = 0x35271f, BLANCO = 0xdedfdb, CLARO = 0xcfc4b2;
  const XI = 0.12, XM = 10.1, XD = 21.04, ZB = 4.92;
  // The frontage is oblique: z grows from 0 (left) to 1 (right)
  const Z = (x, d) => x / 21.1 + d;

  // Prism with its front parallel to the oblique frontage; straight back if zb is given
  function prisma(x0, x1, y0, y1, d0, d1, mat, col, zb){
    const a = Z(x0, d0), b = Z(x1, d0);
    const c = zb === undefined ? Z(x1, d1) : zb;
    const e = zb === undefined ? Z(x0, d1) : zb;
    cuad([x0,y0,a],[x1,y0,b],[x1,y1,b],[x0,y1,a],mat,col);
    cuad([x1,y0,c],[x0,y0,e],[x0,y1,e],[x1,y1,c],mat,col);
    cuad([x0,y0,e],[x0,y0,a],[x0,y1,a],[x0,y1,e],mat,col);
    cuad([x1,y0,b],[x1,y0,c],[x1,y1,c],[x1,y1,b],mat,col);
    cuad([x0,y1,a],[x1,y1,b],[x1,y1,c],[x0,y1,e],mat,col);
    cuad([x0,y0,e],[x1,y0,c],[x1,y0,b],[x0,y0,a],mat,col);
  }
  function lamina(x0, x1, y0, y1, d, mat, col){
    cuad([x0,y0,Z(x0,d)],[x1,y0,Z(x1,d)],[x1,y1,Z(x1,d)],[x0,y1,Z(x0,d)],mat,col);
  }
  const jv = (x, y0, y1, d) => lamina(x - 0.012, x + 0.012, y0, y1, d - 0.008, 'liso', JUNTA);
  const jh = (x0, x1, y, d) => lamina(x0, x1, y - 0.012, y + 0.012, d - 0.008, 'liso', JUNTA);
  function lamas(x0, x1, y0, y1, d, n){
    prisma(x0, x1, y0, y1, d, d + 0.08, 'liso', OSCURO);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      prisma(x0, x1, y0 + i*h + h*0.18, y0 + i*h + h*0.85, d - 0.045, d + 0.01, 'liso', LAMA);
  }

  // ---------- LEFT VOLUME: stone wall with a ribbon window ----------
  const W = 0.06, V0 = 0.93, V1 = 9.3, Y0 = 1.2, Y1 = 3.12;
  prisma(XI, XM, 0, 3.18, 0.26, 0, 'concreto', PIEDRA, ZB);
  prisma(XI, XM, 0, Y0, W, 0.27, 'concreto', PIEDRA);
  prisma(XI, V0, Y0, 3.18, W, 0.27, 'concreto', PIEDRA);
  prisma(V1, XM, Y0, 3.18, W, 0.27, 'concreto', PIEDRA);
  prisma(V0, V1, Y1, 3.18, W, 0.27, 'liso', MARCO);
  lamina(V0, V1, Y0, Y1, 0.17, 'vidrio', VIDRIO);
  prisma(V0 - 0.04, V1 + 0.04, Y0 - 0.05, Y0 + 0.05, 0.01, 0.2, 'metal', MARCO);
  prisma(V0, V1, Y1 - 0.06, Y1, 0.03, 0.2, 'metal', MARCO);
  for (let i = 0; i <= 4; i++){
    const x = V0 + 0.035 + (V1 - V0 - 0.07) * i / 4;
    prisma(x - 0.04, x + 0.04, Y0, Y1, 0.03, 0.2, 'metal', MARCO);
  }
  // Stone cladding joints
  for (let i = 1; i < 11; i++) jv(XI + i * (XM - XI) / 11, 0.2, Y0 - 0.06, W);
  jh(XI, XM, 0.2, W);
  jh(XI, V0 - 0.05, 1.2, W);
  jh(XI, V0 - 0.05, 2.2, W);
  jh(V1 + 0.05, XM, 1.2, W);
  jh(V1 + 0.05, XM, 2.1, W);

  // Embassy sign
  caja(9.38, 10.03, 2.18, 3.08, 0.45, 0.56, 'metal', 0x8b8d90);
  aviso('frente', 9.4, 10.01, 2.83, 3.06, 0.44, 'EMBAJADA DE FRANCIA', {fondo: 0x9b9da0, tinta: 0x15171c});
  pano('frente', 9.54, 9.65, 2.66, 2.81, 0.44, 'liso', 0x24418f);
  pano('frente', 9.65, 9.76, 2.66, 2.81, 0.44, 'liso', 0xf2f2f2);
  pano('frente', 9.76, 9.87, 2.66, 2.81, 0.44, 'liso', 0xc93036);
  aviso('frente', 9.4, 10.01, 2.4, 2.64, 0.44, 'VISAS', {fondo: 0x9b9da0, tinta: 0x15171c});
  aviso('frente', 9.4, 10.01, 2.2, 2.38, 0.44, '10-26', {fondo: 0x9b9da0, tinta: 0x15171c});

  // ---------- RIGHT VOLUME: recessed entrance under the fascia ----------
  const R = 1.3;
  prisma(XM, XD, 0, 3.18, R, 0, 'concreto', ROJIZO, ZB);
  prisma(XM, XD, 0, 0.08, 0.1, R + 0.01, 'ladrillo', 0xa65f48);
  prisma(XM, XD, 3.1, 3.18, 0.08, R + 0.01, 'liso', MARRON);

  // Louvred roller door
  lamas(10.3, 11.95, 0.08, 2.85, R - 0.09, 26);
  prisma(10.1, 10.3, 0.08, 3.1, R - 0.16, R + 0.01, 'liso', MARRON);
  prisma(11.95, 12.18, 0.08, 3.1, R - 0.25, R + 0.01, 'liso', MARRON);
  prisma(10.3, 11.95, 2.85, 3.1, R - 0.16, R + 0.01, 'liso', MARRON);

  // Reddish panels
  jh(12.18, 13.2, 1.05, R);
  jh(12.18, 13.2, 2.1, R);
  jv(12.72, 0.08, 3.1, R);

  // Reception window bay
  const B = 0.95;
  prisma(13.2, 16.3, 0.08, 1.12, B, R + 0.01, 'concreto', ROSADO);
  prisma(13.2, 16.3, 1.12, 3.1, B + 0.12, R + 0.01, 'liso', MARRON);
  jv(14.23, 0.08, 1.1, B);
  jv(15.27, 0.08, 1.1, B);
  lamina(13.25, 16.25, 1.15, 2.6, B + 0.08, 'vidrio', 0x3c4c48);
  prisma(13.2, 16.3, 1.1, 1.18, B - 0.02, B + 0.13, 'metal', MARCO);
  prisma(13.2, 16.3, 2.54, 2.62, B, B + 0.13, 'metal', MARCO);
  for (const x of [13.24, 13.85, 16.26])
    prisma(x - 0.04, x + 0.04, 1.15, 2.6, B, B + 0.13, 'metal', MARCO);
  lamas(13.2, 16.3, 2.63, 3.1, B + 0.05, 5);
  prisma(16.3, 16.7, 0.08, 3.1, B - 0.15, R + 0.01, 'liso', 0x76503f);

  // Louvred timber gates
  for (let i = 0; i < 2; i++){
    const a = 16.78 + i * 1.02;
    lamas(a + 0.07, a + 0.95, 0.12, 3.0, R - 0.09, 26);
    prisma(a, a + 0.07, 0.08, 3.1, R - 0.15, R + 0.01, 'liso', MARRON);
    prisma(a + 0.95, a + 1.02, 0.08, 3.1, R - 0.15, R + 0.01, 'liso', MARRON);
  }

  // Glazed panel beside the gates
  lamina(18.92, 19.88, 0.9, 2.9, R - 0.04, 'vidrio', 0x42504c);
  for (const x of [18.92, 19.4, 19.88])
    prisma(x - 0.035, x + 0.035, 0.9, 2.9, R - 0.09, R + 0.01, 'metal', MARCO);
  for (const y of [0.87, 1.55, 2.2, 2.87])
    prisma(18.89, 19.91, y, y + 0.06, R - 0.09, R + 0.01, 'metal', MARCO);

  // Pale end wall reaching the frontage
  prisma(19.95, XD, 0, 3.18, W, R + 0.01, 'concreto', CLARO);
  for (const x of [20.3, 20.67]) jv(x, 0.1, 3.15, W);

  // ---------- CONTINUOUS STONE FASCIA ----------
  prisma(XI, XD, 3.18, 4.04, 0.03, 0, 'concreto', FASCIA, ZB);
  jh(XI, XD, 3.19, 0.03);
  for (let i = 1; i < 11; i++) jv(XI + i * (XM - XI) / 11, 3.18, 4.03, 0.03);
  for (let i = 0; i < 12; i++) jv(XM + i * (XD - XM) / 12, 3.18, 4.03, 0.03);
  lamina(12.35, 12.65, 3.82, 3.93, 0.018, 'liso', 0x8a6138);

  // ---------- ROOF ----------
  cuad([XI,4.06,Z(XI,0.1)],[XD,4.06,Z(XD,0.1)],[XD,4.06,ZB],[XI,4.06,ZB],'concreto',0x8e8d88);
  prisma(XI, XD, 4.03, 4.15, 0, 0.16, 'metal', BLANCO);
  caja(XI, XD, 4.03, 4.15, ZB - 0.14, ZB + 0.03, 'metal', BLANCO);
  caja(XI, XI + 0.14, 4.03, 4.15, 0.1, ZB, 'metal', BLANCO);
  caja(XD - 0.14, XD + 0.03, 4.03, 4.15, 1.05, ZB, 'metal', BLANCO);

  // ---------- SIDES: blank clad walls ----------
  for (const y of [1.2, 2.2, 3.18]){
    pano('izq', 0.3, ZB, y - 0.012, y + 0.012, XI - 0.01, 'liso', JUNTA);
    pano('der', 1.1, ZB, y - 0.012, y + 0.012, XD + 0.01, 'liso', JUNTA);
  }
  for (let i = 1; i < 5; i++){
    pano('izq', i - 0.012, i + 0.012, 0, 4.03, XI - 0.01, 'liso', JUNTA);
    if (i > 1) pano('der', i - 0.012, i + 0.012, 0, 4.03, XD + 0.01, 'liso', JUNTA);
  }
  // White downpipe at the left corner
  caja(XI, XI + 0.08, 0, 4.04, 0.02, 0.12, 'metal', 0xc9c8c2);

  // ---------- BACK: inferred service elevation ----------
  pano('fondo', XI, XD, 3.17, 3.195, ZB + 0.01, 'liso', JUNTA);
  for (let i = 1; i < 12; i++){
    const x = XI + i * (XD - XI) / 12;
    pano('fondo', x - 0.012, x + 0.012, 0, 4.03, ZB + 0.01, 'liso', JUNTA);
  }
  for (const i of [0, 1, 2, 3, 4, 7, 8, 10]){
    const x = XI + i * (XD - XI) / 12;
    ventana('fondo', x + 0.25, x + 1.5, 1.7, 2.8, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }
  caja(10.75, 11.75, 0, 2.3, ZB - 0.02, ZB + 0.05, 'metal', MARRON);
}
