export const medidas = { ancho: 15.8, fondo: 26.6, alto: 19.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfcabb, CREMA2 = 0xc4bfb0, BASE = 0xd2cdc0, LADO = 0xc9c1a6;
  const OSC = 0x24211f, VID = 0x35332f, TECHO = 0x85827a, PIEDRA = 0xa39f96;
  const XR = 12.9, ZB = 21.85, ZW = 1.3, ZF = 0.2, ZV = 0.5;
  const YT = 16.9, YC = 17.4, YR = 19.1, ZR = 11;

  // ---------- Main volumes ----------
  caja(0, XR, 0, YT, ZW, ZB, 'liso', LADO);
  pano('frente', 0, XR, 0, 5.1, ZW - 0.01, 'liso', BASE);
  // set-back strip at the left end
  caja(0, 0.36, 5.1, YC, 0.6, ZW, 'liso', CREMA2);
  // low right wing
  caja(XR, 15.8, 0, 5.8, 1.65, ZB, 'liso', BASE);
  caja(XR, 15.8, 5.8, 5.92, 1.62, 1.95, 'liso', 0x8d8a83);
  techo(XR, 15.8, 1.95, ZB, 5.82, 'concreto', TECHO);
  // low back volume
  caja(1, 10, 0, 5.8, ZB, 26.4, 'liso', LADO);
  techo(1, 10, ZB, 26.4, 5.82, 'concreto', TECHO);

  // ---------- Projecting bands and continuous windows ----------
  const pisos = [6.7, 9.6, 12.5, 15.4];
  const H = 1.5;
  const bandas = [[5.1, 6.7], [8.2, 9.6], [11.1, 12.5], [14.0, 15.4], [16.9, 17.4]];
  bandas.forEach(function(b, k){
    caja(0.36, XR, b[0], b[1], ZF, ZW, 'concreto', CREMA);
    // underside of the overhang
    cuad([0.36, b[0], ZF], [XR, b[0], ZF], [XR, b[0], ZW], [0.36, b[0], ZW], 'liso', 0xa8a397);
    if (k < 4) caja(0.36, XR, b[1], b[1] + 0.06, ZF - 0.03, ZV + 0.02, 'metal', OSC);
  });
  cuad([0, 5.1, 0.6], [0.36, 5.1, 0.6], [0.36, 5.1, ZW], [0, 5.1, ZW], 'liso', 0xa8a397);

  const tonos = [
    [0x4a4540, 0x37332f, 0x5a4c45, 0x3c3431, 0x574840],
    [0x5f5b56, 0x716c66, 0x3a3836, 0x302e2c, 0x2d2b29],
    [0x5b5650, 0x69645d, 0x66625a, 0x343230, 0x302e2c],
    [0x4b4843, 0x57534d, 0x514d48, 0x4b4843, 0x46423e]
  ];
  const X0 = 0.45, X1 = 12.5, U = (X1 - X0) / 5;
  pisos.forEach(function(y, f){
    caja(X0, X1, y, y + H, ZV, ZW, 'liso', OSC);
    for (let i = 0; i < 5; i++){
      const a = X0 + i * U;
      ventana('frente', a, a + 0.4, y + 0.06, y + H, ZV, {vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.05});
      ventana('frente', a + 0.4, a + U, y + 0.06, y + H, ZV, {vidrio: tonos[f][i], marco: OSC, grosor: 0.06, saliente: 0.06});
    }
    // glazed corner return and recessed cream pier
    ventana('der', ZV + 0.02, 0.8, y + 0.06, y + H, X1, {vidrio: VID, marco: OSC, grosor: 0.04, saliente: 0.03});
    caja(X1, XR, y, y + H, 0.8, ZW, 'liso', 0xd6cdb4);
  });

  // ---------- Gently pitched roof, ridge parallel to the street ----------
  inclinado(0, XR, YC, ZF + 0.4, YR, ZR, 'concreto', TECHO);
  inclinado(0, XR, YR, ZR, YC, ZB, 'concreto', TECHO);
  [0, XR].forEach(function(x){
    cuad([x, YT, ZW], [x, YC + 0.11, ZW], [x, YR, ZR], [x, YT, ZR], 'liso', LADO);
    cuad([x, YT, ZR], [x, YR, ZR], [x, YC, ZB], [x, YT, ZB], 'liso', LADO);
  });
  pano('fondo', 0, XR, YT, YC, ZB, 'liso', LADO);
  caja(0.36, XR, YC, YC + 0.07, ZF - 0.03, ZF + 0.45, 'metal', 0x5b5750);

  // ---------- Raised ground floor ----------
  const PB = ZW - 0.01;
  [[0.4, 1.8], [2.2, 3.6], [4.0, 5.4], [9.2, 10.6], [11.0, 12.5]].forEach(function(w){
    ventana('frente', w[0], w[1], 3.4, 5.0, PB, {vidrio: 0x4b4640, marco: OSC, grosor: 0.07});
    caja(w[0], w[1], 4.68, 4.73, PB - 0.06, PB, 'metal', OSC);
    caja(w[0] - 0.04, w[1] + 0.04, 3.33, 3.4, PB - 0.09, PB, 'metal', OSC);
  });
  // entrance door
  ventana('frente', 6.2, 7.75, 2.5, 5.0, PB, {vidrio: 0x211f1f, marco: 0x171515, grosor: 0.09, nx: 2});
  caja(6.93, 6.97, 3.4, 4.0, PB - 0.12, PB, 'metal', 0x8f8b84);
  aviso('frente', 8.2, 8.75, 4.68, 4.92, PB - 0.02, '13-47', {fondo: 0xd2cdc0, tinta: 0x2a2826});
  // small no-parking plate above the garage
  aviso('frente', 2.5, 2.8, 2.15, 2.5, PB - 0.02, 'E', {fondo: 0xc9b9a0, tinta: 0x8a3a2a});

  // slatted dark garage gates
  function porton(a0, a1, y1, p){
    pano('frente', a0, a1, 0, y1, p - 0.01, 'metal', 0x141313);
    const n = Math.round((a1 - a0) / 0.19), d = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * d + 0.03, a0 + (i + 1) * d - 0.03, 0.05, y1 - 0.08, p - 0.05, p, 'metal', 0x2b2725);
    caja(a0, a1, y1 - 0.08, y1, p - 0.07, p, 'metal', OSC);
    caja(a0, a1, 1.0, 1.07, p - 0.07, p, 'metal', OSC);
  }
  porton(0.55, 5.2, 2.05, PB);
  porton(13.2, 15.5, 2.05, 1.65);

  // white louvre beside the garden
  caja(11.45, 12.6, 1.2, 1.95, PB - 0.05, PB, 'liso', 0xe2e0da);
  rejilla(11.5, 12.55, 1.24, 1.91, 2, 3, function(a0, a1, y0, y1){
    pano('frente', a0, a1, y0, y1, PB - 0.06, 'liso', 0x6d6b67);
  }, {margenX: 0.04, margenY: 0.05});

  // downpipe at the junction with the low wing
  caja(12.7, 12.78, 0, 5.1, PB - 0.08, PB, 'metal', 0xb3aea2);

  // ---------- Entrance stairs with sloping side walls ----------
  const N = 9, HS = 2.5;
  for (let i = 0; i < N; i++){
    const y0 = i * HS / N, y1 = (i + 1) * HS / N, z = -1.4 + i * 0.26;
    caja(5.6, 8.0, y0, y1, z, ZW, 'concreto', i % 2 ? PIEDRA : 0xaeaaa1);
    pano('frente', 5.6, 8.0, y1 - 0.04, y1, z - 0.005, 'liso', 0xc0bcb3);
  }
  [[5.3, 5.6], [8.0, 8.3]].forEach(function(m){
    const za = -1.45, zb = 0.85, ya = 0.75, yb = 3.2, c = 0xc3b69c;
    pano('frente', m[0], m[1], 0, ya, za, 'liso', c);
    inclinado(m[0], m[1], ya, za, yb, zb, 'liso', 0xd0c6b0);
    m.forEach(function(x){
      cuad([x, 0, za], [x, ya, za], [x, yb, zb], [x, 0, zb], 'liso', c);
    });
    caja(m[0], m[1], 0, yb, zb, ZW, 'liso', c);
  });

  // ---------- Garden planter ----------
  caja(8.3, XR, 0, 0.55, -1.3, -1.12, 'liso', 0xcac5b8);
  caja(12.72, XR, 0, 0.55, -1.12, ZW, 'liso', 0xcac5b8);
  caja(8.3, 12.72, 0, 0.48, -1.12, ZW, 'liso', 0x50702f);

  // ---------- Low wing ----------
  [[13.05, 14.25], [14.5, 15.7]].forEach(function(w){
    ventana('frente', w[0], w[1], 3.4, 5.0, 1.65, {vidrio: 0x79736a, marco: OSC, grosor: 0.07, saliente: 0.04});
    caja(w[0], w[1], 4.66, 4.72, 1.6, 1.65, 'metal', OSC);
  });

  // ---------- Right side: rows of small slots on the upper floors ----------
  for (let f = 1; f < 4; f++){
    const y = pisos[f] + 0.55;
    for (let i = 0; i < 9; i++){
      const z = 7.6 + i * 0.68;
      ventana('der', z, z + 0.42, y, y + 0.7, XR, {vidrio: 0x2c2b29, marco: 0x4a463f, grosor: 0.04, saliente: 0.03});
    }
    caja(XR, XR + 0.05, y - 0.08, y, 7.5, 13.6, 'liso', 0xb8b096);
  }

  // ---------- Back ----------
  pisos.forEach(function(y){
    [[0.9, 3.3], [4.0, 6.0], [6.9, 8.9], [9.6, 12.0]].forEach(function(w){
      ventana('fondo', w[0], w[1], y, y + 1.4, ZB, {vidrio: 0x3d3b38, marco: OSC, nx: 2, saliente: 0.04});
    });
  });
  [[1.8, 3.8], [4.5, 6.5], [7.2, 9.2]].forEach(function(w){
    ventana('fondo', w[0], w[1], 3.5, 4.9, 26.4, {vidrio: 0x3d3b38, marco: OSC, nx: 2});
  });
  pano('fondo', 5.0, 6.0, 0, 2.2, 26.42, 'metal', OSC);
}
