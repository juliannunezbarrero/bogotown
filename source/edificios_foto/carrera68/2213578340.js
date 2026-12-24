export const medidas = { ancho: 13.8, fondo: 11.0, alto: 5.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x8e99ad, AZUL_OSC = 0x687b9b, JUNTA = 0x778298, GRIS = 0xa6abb2;
  const PLATA = 0xb9b8b3, ROJO = 0xb8382f, BLANCO = 0xd9dadb, OSCURO = 0x25272b;
  const CUB = 0x92959a, REJ = 0xa9afb9;

  // ---------- LOW LEFT WING ----------
  const H = 3.8, HR = 3.55;
  caja(0.9, 8.8, 0, HR, 2.0, 8.7, 'liso', AZUL);
  // oblique left side
  cuad([0.9,0,2.0], [0,0,8.7], [0,H,8.7], [0.9,H,2.0], 'liso', AZUL);
  cuad([0,0,8.7], [0.9,0,8.7], [0.9,H,8.7], [0,H,8.7], 'liso', AZUL);
  cuad([0.9,HR,2.0], [0.9,HR,8.7], [0,HR,8.7], [0.45,HR,5.35], 'concreto', CUB);
  techo(0.9, 8.8, 2.15, 8.55, HR + 0.01, 'concreto', CUB);
  // parapets and coping
  caja(0.9, 8.8, HR, H, 2.0, 2.15, 'liso', AZUL);
  caja(0.9, 8.8, HR, H, 8.55, 8.7, 'liso', AZUL);
  caja(0.9, 8.8, H - 0.14, H, 1.95, 2.0, 'metal', AZUL_OSC);
  // roof ribs
  for (let i = 1; i < 8; i++) caja(0.9 + i, 0.95 + i, HR, HR + 0.05, 2.15, 8.55, 'metal', 0x858a91);
  // wall joints
  for (let y = 0.6; y < 3.5; y += 0.6) {
    pano('frente', 0.9, 8.8, y, y + 0.025, 1.99, 'liso', JUNTA);
    pano('fondo', 0.9, 8.8, y, y + 0.025, 8.71, 'liso', JUNTA);
  }
  for (let i = 1; i < 7; i++) pano('frente', 0.9 + i * 1.2, 0.925 + i * 1.2, 0, 3.65, 1.988, 'liso', JUNTA);
  pano('frente', 0.9, 8.8, 0, 0.18, 1.985, 'liso', 0x737a86);

  // louvred doors
  const persiana = (a0, a1, y0, y1, hojas) => {
    pano('frente', a0, a1, y0, y1, 1.975, 'vidrio', 0x59616d);
    caja(a0 - 0.06, a0, y0, y1 + 0.06, 1.92, 2.0, 'metal', BLANCO);
    caja(a1, a1 + 0.06, y0, y1 + 0.06, 1.92, 2.0, 'metal', BLANCO);
    caja(a0, a1, y1, y1 + 0.06, 1.92, 2.0, 'metal', BLANCO);
    const n = Math.round((y1 - y0) / 0.15);
    const d = (y1 - y0) / n;
    for (let i = 0; i < n; i++) caja(a0, a1, y0 + i * d, y0 + i * d + d * 0.68, 1.94, 1.99, 'metal', REJ);
    for (let k = 1; k < hojas; k++) {
      const x = a0 + (a1 - a0) * k / hojas;
      caja(x - 0.03, x + 0.03, y0, y1, 1.92, 1.99, 'metal', BLANCO);
    }
  };
  persiana(3.1, 3.95, 0.05, 2.3, 1);
  persiana(4.15, 5.3, 0.05, 2.3, 2);
  persiana(7.3, 8.6, 0.05, 2.75, 2);
  // high window with small awning
  ventana('frente', 4.9, 5.8, 2.6, 3.1, 2.0, {vidrio: 0x46525f, marco: BLANCO, nx: 2});
  caja(4.8, 5.9, 3.17, 3.24, 1.75, 2.0, 'metal', BLANCO);
  // service door with yellow warning sign
  caja(6.25, 7.05, 0, 2.3, 1.94, 2.0, 'metal', 0xb4bac3);
  ventana('frente', 6.35, 6.95, 1.75, 2.18, 1.94, {vidrio: 0x46525f, marco: BLANCO, grosor: 0.04, saliente: 0.03});
  pano('frente', 6.42, 6.88, 1.05, 1.55, 1.93, 'liso', 0xe2bd2e);
  pano('frente', 6.52, 6.78, 1.17, 1.43, 1.922, 'liso', 0xe9e4d0);
  // yellow and black advertising board
  caja(1.05, 2.85, 1.5, 3.05, 1.92, 2.0, 'metal', 0x27282a);
  pano('frente', 1.13, 2.77, 1.58, 2.97, 1.91, 'liso', 0xd9b52c);
  pano('frente', 1.22, 1.95, 1.7, 2.45, 1.902, 'liso', 0x2b2925);
  pano('frente', 2.1, 2.65, 1.7, 2.3, 1.902, 'liso', 0x6d4a24);
  aviso('frente', 1.22, 2.68, 2.52, 2.9, 1.9, 'LUBRICANTES', {fondo: 0x2b2925, tinta: 0xf0c831});
  // back of the wing
  ventana('fondo', 2.0, 3.4, 2.3, 3.0, 8.7, {vidrio: 0x46525f, marco: BLANCO, nx: 2});
  ventana('fondo', 5.4, 6.8, 2.3, 3.0, 8.7, {vidrio: 0x46525f, marco: BLANCO, nx: 2});

  // ---------- TALL SERVICE BAY ----------
  const B = 5.1, BP = 5.3;
  caja(8.8, 13.8, 0, B, 4.5, 11.0, 'liso', GRIS);
  caja(8.8, 9.0, 0, B, 0.6, 4.5, 'liso', GRIS);
  caja(13.6, 13.8, 0, B, 0.6, 4.5, 'liso', GRIS);
  caja(9.0, 13.6, 4.3, B, 0.6, 4.5, 'liso', GRIS);
  // roof and parapets
  techo(9.0, 13.6, 0.9, 10.8, B + 0.01, 'metal', CUB);
  caja(8.8, 8.95, B, BP, 0.9, 11.0, 'liso', AZUL_OSC);
  caja(13.65, 13.8, B, BP, 0.9, 11.0, 'liso', AZUL_OSC);
  caja(8.95, 13.65, B, BP, 10.85, 11.0, 'liso', AZUL_OSC);
  for (let i = 1; i < 10; i++) caja(8.95, 13.65, B, B + 0.06, 0.9 + i, 0.95 + i, 'metal', 0x858a91);
  // right side: grey below, blue upper band
  pano('der', 0.9, 11.0, 3.3, BP, 13.797, 'liso', AZUL_OSC);
  pano('der', 0.9, 11.0, 3.24, 3.32, 13.799, 'liso', BLANCO);
  pano('der', 0.9, 11.0, 0, 0.25, 13.799, 'liso', 0x737a86);
  for (let i = 1; i < 6; i++) pano('der', 0.9 + i * 1.7, 0.93 + i * 1.7, 0.25, 3.24, 13.799, 'liso', 0x8b9199);
  // left side above the wing
  pano('izq', 0.9, 11.0, 3.8, BP, 8.797, 'liso', AZUL_OSC);
  // back
  pano('fondo', 8.8, 13.8, 3.3, BP, 11.0, 'liso', AZUL_OSC);

  // open recess
  pano('der', 0.6, 4.5, 0, 4.3, 9.01, 'liso', 0x3a3d43);
  pano('izq', 0.6, 4.5, 0, 4.3, 13.59, 'liso', 0x4a4d52);
  pano('frente', 9.0, 13.6, 0, 4.3, 4.49, 'liso', OSCURO);
  cuad([9.0,4.28,0.6], [13.6,4.28,0.6], [13.6,4.28,4.5], [9.0,4.28,4.5], 'liso', 0x2c2e32);
  techo(9.0, 13.6, 0, 4.5, 0.02, 'concreto', 0x85847f);
  // rear glazing, shelving and white panels
  ventana('frente', 9.3, 11.5, 1.1, 2.9, 4.48, {vidrio: 0x36424e, marco: 0x8b9096, nx: 3});
  ventana('frente', 9.3, 13.3, 3.1, 4.0, 4.48, {vidrio: 0x303a45, marco: 0x5b6066, nx: 5});
  caja(11.8, 13.4, 0.02, 2.1, 4.35, 4.49, 'liso', 0xc9cbcb);
  for (let i = 0; i < 4; i++) caja(11.92 + i * 0.37, 12.17 + i * 0.37, 0.9, 1.8, 4.29, 4.35, 'liso', 0x2a2b2e);
  caja(9.3, 11.4, 0.02, 0.9, 4.0, 4.49, 'metal', 0x7b2e2a);
  for (let j = 0; j < 3; j++) caja(13.2, 13.59, 0.7 + j * 0.65, 0.76 + j * 0.65, 1.8, 3.6, 'metal', 0x9a9da1);
  caja(13.2, 13.59, 0.02, 0.7, 1.8, 3.6, 'metal', 0x63676c);

  // rolled shutter under the fascia
  caja(9.0, 13.6, 3.85, 4.4, 0.25, 0.6, 'metal', BLANCO);
  for (let i = 0; i < 5; i++) pano('frente', 9.0, 13.6, 3.9 + i * 0.1, 3.93 + i * 0.1, 0.24, 'metal', 0xa2a5a8);
  caja(9.0, 9.12, 0, 3.85, 0.3, 0.6, 'metal', 0x9a9da1);
  caja(13.48, 13.6, 0, 3.85, 0.3, 0.6, 'metal', 0x9a9da1);

  // silver fascia with rounded top
  const X0 = 8.96, X1 = 13.64;
  caja(X0, X1, 4.4, 5.0, -0.3, 0.9, 'metal', PLATA);
  cuad([X0,4.39,-0.3], [X1,4.39,-0.3], [X1,4.39,0.9], [X0,4.39,0.9], 'metal', 0x8f8f8c);
  const curva = [[-0.3,5.0], [-0.22,5.2], [-0.02,5.36], [0.3,5.46], [0.9,5.5]];
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    inclinado(X0, X1, a[1], a[0], b[1], b[0], 'metal', PLATA);
  }
  pano('fondo', X0, X1, 5.0, 5.5, 0.9, 'metal', PLATA);
  caja(X0, X1, 4.36, 4.44, -0.34, -0.3, 'metal', BLANCO);
  // lettering and logo
  aviso('frente', 9.25, 10.95, 4.56, 4.96, -0.32, 'lubriplus', {fondo: PLATA, tinta: 0xb5342c});
  const cx = 12.8, cy = 4.79, r = 0.2;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), -0.32],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), -0.32],
         [cx - r * Math.cos(a), cy - r * Math.sin(a), -0.32],
         [cx - r * Math.cos(b), cy - r * Math.sin(b), -0.32], 'liso', 0xd4472b);
  }
  pano('frente', cx - 0.09, cx + 0.09, cy - 0.05, cy + 0.07, -0.33, 'liso', 0xf0b43a);
  aviso('frente', 12.45, 13.15, 4.45, 4.58, -0.33, 'terpel', {fondo: PLATA, tinta: 0xb5342c});

  // side blades with curved red tubular edge
  const ext = [[-0.5,5.2], [-0.45,5.48], [-0.28,5.7], [0,5.82], [0.35,5.85], [0.9,5.85]];
  const int = [[-0.36,5.2], [-0.32,5.42], [-0.2,5.58], [0.03,5.69], [0.35,5.71], [0.9,5.71]];
  const pilon = (x0, x1, r0, r1) => {
    caja(x0, x1, 0, 5.2, -0.36, 0.9, 'metal', BLANCO);
    caja(r0, r1, 0, 5.2, -0.5, -0.36, 'metal', ROJO);
    caja(r0, r1, 0, 5.71, 0.78, 0.92, 'metal', ROJO);
    for (let i = 0; i < ext.length - 1; i++) {
      const a = ext[i], b = ext[i + 1], c = int[i], d = int[i + 1];
      cuad([r0,a[1],a[0]], [r1,a[1],a[0]], [r1,b[1],b[0]], [r0,b[1],b[0]], 'metal', ROJO);
      cuad([r0,c[1],c[0]], [r1,c[1],c[0]], [r1,d[1],d[0]], [r0,d[1],d[0]], 'metal', ROJO);
      for (const x of [r0, r1])
        cuad([x,a[1],a[0]], [x,b[1],b[0]], [x,d[1],d[0]], [x,c[1],c[0]], 'metal', ROJO);
      for (const x of [x0 + 0.01, x1 - 0.01])
        cuad([x,5.2,c[0]], [x,5.2,d[0]], [x,d[1],d[0]], [x,c[1],c[0]], 'metal', BLANCO);
    }
    cuad([r0,5.71,0.9], [r1,5.71,0.9], [r1,5.85,0.9], [r0,5.85,0.9], 'metal', ROJO);
    // panel joints on both faces
    for (let k = 1; k < 5; k++) {
      pano('izq', -0.36, 0.78, k * 1.04, k * 1.04 + 0.02, x0 + 0.002 - (x0 > 10 ? 0.006 : 0), 'liso', 0xa4a8ad);
      pano('der', -0.36, 0.78, k * 1.04, k * 1.04 + 0.02, x1 + (x0 > 10 ? 0 : 0.004), 'liso', 0xa4a8ad);
    }
  };
  pilon(8.82, 8.96, 8.8, 9.0);
  pilon(13.64, 13.78, 13.6, 13.8);

  // rear service door and high windows
  caja(10.7, 11.9, 0, 2.3, 10.93, 11.0, 'metal', 0x858b94);
  pano('fondo', 10.7, 11.9, 0, 2.3, 11.0, 'metal', 0x858b94);

  // small rooftop extractor
  caja(11.0, 11.6, B, B + 0.45, 7.2, 7.8, 'metal', 0xa2a5a8);
  caja(10.92, 11.68, B + 0.45, B + 0.52, 7.12, 7.88, 'metal', 0x858a91);
}
