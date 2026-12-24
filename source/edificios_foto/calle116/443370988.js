export const medidas = { ancho: 9.0, fondo: 22.3, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.03, XM = 4.83, XR = 8.87;
  const GRIS = 0x474b53, GRIS2 = 0x3b3f47, BLANCO = 0xdcdbd6, AZUL = 0x3f70c6, AZUL2 = 0x3561b0;
  const TEJA = 0xb5664f, TEJA2 = 0x9c523f, CEM = 0x65635f, CEM2 = 0x575551, JUNTA = 0xa8936f;
  const PIEDRA = [0xcdb78e, 0xd9c8a2, 0xbfa477, 0xd2bd93, 0xc6ad80, 0xe0d2b2, 0xb99c70, 0xd6c49f];

  // irregular stone cladding laid in courses
  function piedra(x0, x1, y0, y1, p, s){
    const n = Math.max(1, Math.round((y1 - y0) / 0.23)), h = (y1 - y0) / n;
    for (let j = 0; j < n; j++){
      let x = x0, k = 0;
      while (x < x1 - 0.02){
        const r = (j * 37 + k * 53 + s * 29 + j * k * 11) % 17;
        let e = x + 0.3 + r * 0.032;
        if (e > x1 - 0.16) e = x1;
        pano('frente', x + 0.008, e - 0.008, y0 + j * h + 0.008, y0 + (j + 1) * h - 0.008, p - 0.012, 'concreto', PIEDRA[(r + j * 3 + k) % 8]);
        x = e; k++;
      }
    }
  }
  function muro(x0, x1, y0, y1, z0, z1, s){
    caja(x0, x1, y0, y1, z0, z1, 'concreto', JUNTA);
    piedra(x0, x1, y0, y1, z0, s);
  }
  // corrugated or tiled slope made of alternating strips
  function faldon(x0, x1, za, ya, zb, yb, paso, c1, c2, mat){
    const n = Math.max(2, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, b = a + w;
      cuad([a, ya, za], [b, ya, za], [b, yb, zb], [a, yb, zb], mat, i % 2 ? c2 : c1);
    }
  }

  // ---------- volumes ----------
  caja(XM, XR, 0, 2.95, 0.45, 7, 'liso', BLANCO);
  caja(XL, XM, 0, 2.95, 5.76, 7, 'liso', 0xb9b2a2);
  caja(XL, XR, 0, 5.92, 7, 14.5, 'liso', GRIS);
  caja(XL, XR, 5.92, 6.15, 7, 7.15, 'liso', GRIS);
  caja(XL, XR, 0, 2.9, 14.5, 21.63, 'liso', BLANCO);

  // ---------- stone street wall with recessed door ----------
  muro(XM, 5.5, 0, 2.55, 0.13, 0.45, 1);
  muro(5.5, 7.4, 0, 2.55, 0.21, 0.45, 2);
  muro(7.4, 7.55, 0, 2.55, 0.13, 0.45, 3);
  muro(8.2, 8.55, 0, 2.55, 0.13, 0.45, 4);
  muro(XM, 8.55, 2.55, 3.02, 0.13, 0.45, 5);
  caja(XM, 8.57, 3.02, 3.1, 0.11, 0.47, 'concreto', 0xb7a78a);
  caja(8.55, XR, 0, 3.1, 0.13, 0.45, 'liso', 0xe2e1dc);
  caja(7.55, 8.2, 0, 0.14, 0.2, 0.45, 'concreto', 0x99938a);
  caja(7.58, 8.17, 0.14, 2.52, 0.38, 0.45, 'liso', 0xcfc6b8);
  caja(7.64, 7.68, 1.15, 1.35, 0.34, 0.38, 'metal', 0x55575a);
  pano('izq', 0.13, 5.6, 0, 2.95, XM - 0.01, 'concreto', 0xc2ad85);

  // ---------- set-back left bay: stone and grey metal garage gate ----------
  muro(XL, 0.75, 0, 2.5, 5.58, 5.76, 6);
  muro(4.0, XM, 0, 2.5, 5.58, 5.76, 7);
  muro(XL, XM, 2.5, 3.02, 5.58, 5.76, 8);
  caja(XL, XM, 3.02, 3.09, 5.56, 5.78, 'concreto', 0xb7a78a);
  caja(0.75, 4.0, 0, 2.5, 5.7, 5.76, 'metal', 0x4b4e54);
  for (let i = 0; i < 4; i++){
    const a = 0.8 + i * 0.8;
    caja(a, a + 0.74, 0.08, 1.1, 5.67, 5.7, 'metal', 0x5b5e65);
    caja(a, a + 0.74, 1.16, 2.42, 5.67, 5.7, 'metal', 0x5b5e65);
  }
  rejilla(2.5, 3.05, 1.6, 2.15, 1, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y0 + 0.05, 5.65, 5.67, 'metal', 0x3a3c41);
  }, {margenX: 0, margenY: 0});

  // ---------- low roofs in front of the upper storey ----------
  const yT = z => 2.98 + (z - 0.45) * 0.145;
  faldon(XM, XR, 0.45, yT(0.45), 7, yT(7), 0.14, TEJA, TEJA2, 'liso');
  for (let k = 1; k < 13; k++){
    const z = 0.45 + k * 0.5;
    cuad([XM, yT(z) + 0.035, z], [XR, yT(z) + 0.035, z], [XR, yT(z) - 0.02, z], [XM, yT(z) - 0.02, z], 'liso', 0x87432f);
  }
  cuad([XR, 2.9, 0.45], [XR, 2.9, 7], [XR, yT(7), 7], [XR, yT(0.45), 0.45], 'liso', BLANCO);
  cuad([XM, 2.9, 0.45], [XM, 2.9, 7], [XM, yT(7), 7], [XM, yT(0.45), 0.45], 'liso', 0xb9b2a2);
  faldon(XL, XM, 5.76, 3.0, 7, 3.65, 0.2, CEM, CEM2, 'concreto');
  cuad([XL, 2.9, 5.76], [XL, 2.9, 7], [XL, 3.65, 7], [XL, 3.0, 5.76], 'liso', 0xb9b2a2);
  // pale corrugated sheet at the right corner
  faldon(7.0, XR, 4.2, 3.72, 7, 4.25, 0.13, 0xb9bab4, 0xa3a59f, 'metal');
  cuad([7.0, 3.5, 4.2], [XR, 3.5, 4.2], [XR, 3.72, 4.2], [7.0, 3.72, 4.2], 'liso', 0xa9a8a2);
  cuad([7.0, 3.5, 4.2], [7.0, 3.9, 7], [7.0, 4.25, 7], [7.0, 3.72, 4.2], 'liso', 0x8f8f8a);
  cuad([XR, 3.5, 4.2], [XR, 3.9, 7], [XR, 4.25, 7], [XR, 3.72, 4.2], 'liso', BLANCO);

  // ---------- upper storey front ----------
  for (let k = 0; k < 9; k++) caja(XL, XR, 4.05 + k * 0.23, 4.065 + k * 0.23, 6.985, 7, 'liso', GRIS2);
  caja(0.1, 1.0, 3.3, 5.75, 6.35, 7, 'liso', 0x40444c);
  caja(0.07, 1.03, 5.75, 5.82, 6.32, 7, 'liso', 0x33363d);
  ventana('frente', 2.6, 4.3, 4.45, 5.65, 6.98, {vidrio: 0xb4bbbd, marco: 0xd5d6d4, nx: 4, ny: 1, grosor: 0.06});
  caja(2.5, 4.4, 4.36, 4.43, 6.88, 7, 'concreto', 0x5a5e66);
  ventana('frente', 6.05, 7.15, 4.55, 5.65, 6.98, {vidrio: 0x47525c, marco: 0x24272c, nx: 2, ny: 1});
  caja(5.97, 7.23, 4.46, 4.53, 6.88, 7, 'concreto', 0x5a5e66);
  caja(5.5, 5.58, 3.6, 6.1, 6.9, 7, 'metal', 0x2c2f35);
  caja(1.75, 1.81, 3.4, 6.1, 6.92, 7, 'metal', 0x33363d);

  // ---------- white side wall with yellow and black band ----------
  pano('der', 7, 14.5, 0, 5.92, XR + 0.01, 'liso', BLANCO);
  pano('der', 2.5, 21.6, 0.75, 1.02, XR + 0.018, 'liso', 0xd9a32c);
  pano('der', 2.5, 21.6, 0.45, 0.75, XR + 0.018, 'liso', 0x2b2b2d);
  pano('der', 0.5, 21.6, 0, 0.2, XR + 0.018, 'liso', 0xaaa9a4);
  pano('der', 3.0, 3.4, 1.5, 2.1, XR + 0.018, 'liso', 0xd8b13a);
  pano('izq', 7, 14.5, 0, 5.92, XL - 0.01, 'liso', 0x8b8d90);

  // ---------- gable ends and blue sheet roof ----------
  const zE = 6.7, yE = 6.1, zC = 10, yC = 6.95, zB = 14.8, yB = 5.9;
  const y7 = yE + (yC - yE) * 0.3 / 3.3, y14 = yB + (yC - yB) * 0.3 / 4.8;
  for (const [x, c] of [[XR + 0.01, BLANCO], [XL, 0x8b8d90]]){
    cuad([x, 5.9, 7], [x, 5.9, zC], [x, yC, zC], [x, y7, 7], 'liso', c);
    cuad([x, 5.9, zC], [x, 5.9, 14.5], [x, y14, 14.5], [x, yC, zC], 'liso', c);
  }
  faldon(0.01, 8.89, zE, yE + 0.02, zC, yC + 0.02, 0.17, AZUL, AZUL2, 'metal');
  faldon(0.01, 8.89, zC, yC + 0.02, zB, yB + 0.02, 0.17, AZUL, AZUL2, 'metal');
  caja(0.01, 8.89, yE - 0.09, yE + 0.02, zE, zE + 0.08, 'metal', 0x2f549c);
  caja(0.01, 8.89, yE - 0.09, yE - 0.05, zE, 7.02, 'liso', 0x5a5d63);
  caja(0.01, 8.89, yB - 0.08, yB + 0.02, 14.5, zB, 'metal', 0x2f549c);
  caja(0.01, 8.89, yC - 0.03, yC + 0.06, zC - 0.12, zC + 0.12, 'metal', 0x4a7bd0);
  // dark roof vent
  caja(3.5, 4.3, 6.6, 7.2, 10.3, 11.0, 'liso', 0x3a3d42);
  caja(3.4, 4.4, 7.2, 7.32, 10.2, 11.1, 'liso', 0x24262a);

  // ---------- rear single storey and back facade ----------
  faldon(XL, XR, 14.5, 3.6, 21.63, 2.95, 0.3, 0x8d8c87, 0x7d7c78, 'concreto');
  cuad([XR, 2.85, 14.5], [XR, 2.85, 21.63], [XR, 2.95, 21.63], [XR, 3.6, 14.5], 'liso', BLANCO);
  cuad([XL, 2.85, 14.5], [XL, 2.85, 21.63], [XL, 2.95, 21.63], [XL, 3.6, 14.5], 'liso', 0xb9b2a2);
  cuad([XL, 2.85, 21.63], [XR, 2.85, 21.63], [XR, 2.95, 21.63], [XL, 2.95, 21.63], 'liso', BLANCO);
  ventana('fondo', 1.4, 2.8, 4.3, 5.4, 14.5, {vidrio: 0x55616b, marco: 0xd5d6d4, nx: 2, ny: 1});
  ventana('fondo', 5.8, 7.2, 4.3, 5.4, 14.5, {vidrio: 0x55616b, marco: 0xd5d6d4, nx: 2, ny: 1});
  ventana('fondo', 1.2, 2.8, 1.0, 2.2, 21.63, {vidrio: 0x55616b, marco: 0xd5d6d4, nx: 2, ny: 1});
  ventana('fondo', 6.2, 7.8, 1.0, 2.2, 21.63, {vidrio: 0x55616b, marco: 0xd5d6d4, nx: 2, ny: 1});
  caja(4.0, 4.95, 0, 2.15, 21.63, 21.68, 'metal', 0x4b4e54);

  // ---------- security fence posts on the side wall ----------
  for (let i = 0; i < 4; i++){
    const z = 0.6 + i * 1.1;
    caja(8.78, 8.82, 2.9, 4.0, z, z + 0.04, 'metal', 0x2a2c30);
  }
  for (let k = 0; k < 3; k++) caja(8.79, 8.81, 3.55 + k * 0.17, 3.565 + k * 0.17, 0.6, 3.94, 'metal', 0x3a3c40);
}
