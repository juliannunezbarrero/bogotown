export const medidas = { ancho: 8.0, fondo: 61.1, alto: 14.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc4b78c, ROSA = 0xa8705c, OCRE = 0xb98528, LADR = 0x8f5a42;
  const MARCO = 0x3a2c26, VID = 0x5f6b74, CORT = 0xa9adab, TEJA = 0x85817a, CANAL = 0xc9c8c0;
  const XM = 7.8, XR = 7.5, ZF = 1.1, ZB = 60.95, XC = 3.7;
  const HP = 2.4, N = 5;

  // ---- Volumes: brick half (projects at the front) and the coloured street-side modules
  caja(0, XC, 0, 12.3, 0, ZB, 'ladrillo', LADR);
  const tramos = [
    [ZF, 7.5, 'c', CREMA], [7.5, 13.3, 'p', ROSA], [13.3, 26, 'm', OCRE],
    [26, 31.5, 'p', ROSA], [31.5, 43.5, 'm', CREMA], [43.5, 49, 'p', ROSA],
    [49, ZB, 'm', OCRE]
  ];
  for (const [z0, z1, t, col] of tramos) {
    const x1 = t === 'p' ? XR : XM;
    caja(XC, x1, 0, 12.7, z0, z1, t === 'p' ? 'ladrillo' : 'concreto', col);
    // slightly darker plinth
    caja(x1 - 0.05, x1 + 0.04, 0, 0.45, z0, z1, 'concreto', t === 'p' ? 0x8a5a4a : (col === OCRE ? 0x94691f : 0xa3976f));
  }

  // ---- Gables and pitched roof
  cuad([0, 12.3, 0], [XC, 12.3, 0], [XC, 13.3, 0], [0, 12.4, 0], 'ladrillo', LADR);
  cuad([XC, 12.7, ZF], [XM, 12.7, ZF], [XM, 12.8, ZF], [XC, 13.3, ZF], 'concreto', CREMA);
  cuad([0, 12.3, ZB], [XC, 12.3, ZB], [XC, 13.3, ZB], [0, 12.4, ZB], 'ladrillo', LADR);
  cuad([XC, 12.7, ZB], [XM, 12.7, ZB], [XM, 12.8, ZB], [XC, 13.3, ZB], 'concreto', OCRE);
  pano('der', 0, ZF, 12.3, 13.3, XC, 'ladrillo', LADR);
  pano('izq', 0, ZB, 12.3, 12.4, 0, 'ladrillo', LADR);
  cuad([0, 12.42, -0.1], [XC, 13.32, -0.1], [XC, 13.32, 61], [0, 12.42, 61], 'metal', TEJA);
  cuad([XC, 13.32, 1.0], [8.0, 12.8, 1.0], [8.0, 12.8, 61], [XC, 13.32, 61], 'metal', TEJA);
  caja(XC - 0.12, XC + 0.12, 13.24, 13.38, 0, ZB, 'metal', 0x747069);
  // white gutter / eave along the long facade
  caja(7.45, 8.0, 12.66, 12.82, ZF, ZB, 'metal', CANAL);
  // dark edge over the front walls
  cuad([0, 12.32, -0.1], [XC, 13.22, -0.1], [XC, 13.34, -0.1], [0, 12.44, -0.1], 'metal', 0x5d5650);
  cuad([XC, 13.22, 1.0], [8.0, 12.7, 1.0], [8.0, 12.82, 1.0], [XC, 13.34, 1.0], 'metal', 0x5d5650);
  // ochre rooftop boxes over the stair cores
  for (const [z0, z1] of [[3.2, 6.2], [8.2, 12.8], [26.6, 31], [44, 48.6]]) {
    caja(2.6, 5.4, 12.6, 13.88, z0, z1, 'concreto', OCRE);
    caja(2.5, 5.5, 13.88, 13.98, z0 - 0.1, z1 + 0.1, 'concreto', 0x94691f);
  }

  // ---- Long facade, five storeys
  const grande = (z0, z1, k, s) => {
    const y0 = 1.1 + HP * k;
    const claro = (k * 3 + s) % 4 === 1 || (k === 3 && s === 0);
    ventana('der', z0, z1, y0, y0 + 1.5, XM, { vidrio: claro ? CORT : VID, marco: MARCO, nx: k < 2 ? 8 : 4, ny: k < 2 ? 2 : 1 });
    caja(XM - 0.02, XM + 0.1, y0 - 0.1, y0, z0 - 0.05, z1 + 0.05, 'concreto', 0x9a8d6c);
  };
  const chica = (z0, z1, k) => {
    const y0 = 1.65 + HP * k;
    ventana('der', z0, z1, y0, y0 + 0.92, XM, { vidrio: VID, marco: MARCO });
  };
  tramos.forEach(([z0, z1, t], i) => {
    for (let k = 0; k < N; k++) {
      if (t === 'c') {
        grande(z0 + 0.35, z0 + 4.25, k, 0);
        chica(z0 + 4.85, z0 + 5.75, k);
      } else if (t === 'm') {
        const L = z1 - z0, c = (z0 + z1) / 2;
        chica(z0 + 0.6, z0 + 1.4, k);
        grande(z0 + 1.95, c - 0.4, k, i);
        grande(c + 0.4, z0 + L - 1.95, k, i + 1);
        chica(z1 - 1.4, z1 - 0.6, k);
      } else {
        const y0 = 1.2 + HP * k;
        const v = (k + i) % 2 ? CORT : VID;
        ventana('der', z0 + 0.4, z0 + 1.55, y0, y0 + 1.35, XR, { vidrio: v, marco: MARCO, nx: 2 });
        ventana('der', z1 - 1.75, z1 - 0.6, y0, y0 + 1.35, XR, { vidrio: VID, marco: MARCO, nx: 2 });
      }
    }
    if (t === 'p') {
      // stair entrance in the recessed brick section
      const c = (z0 + z1) / 2;
      caja(XR - 0.02, XR + 0.07, 0, 2.2, c - 0.6, c + 0.6, 'metal', 0x4a2a22);
      pano('der', c - 0.45, c + 0.45, 1.1, 2.05, XR + 0.08, 'vidrio', VID);
      caja(XR - 0.02, 7.98, 2.3, 2.42, c - 0.9, c + 0.9, 'concreto', 0xa39c8c);
    }
  });

  // ---- Front end: blank cream wall, brick bay with windows
  for (let k = 1; k < N; k++) {
    const y0 = 1.1 + HP * k;
    ventana('frente', 1.1, 2.7, y0, y0 + 1.35, 0, { vidrio: k % 2 ? VID : CORT, marco: MARCO, nx: 2 });
    caja(1.05, 2.75, y0 - 0.1, y0, -0.1, 0.05, 'concreto', 0x9c8f7c);
  }
  // ground floor of the brick bay
  caja(0.45, 1.45, 0, 2.2, -0.06, 0.05, 'metal', 0x4a2a22);
  pano('frente', 0.6, 1.3, 1.1, 2.05, -0.07, 'vidrio', VID);
  ventana('frente', 1.9, 3.3, 1.0, 2.2, 0, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(0.1, 3.7, 2.45, 2.7, -0.35, 0.05, 'concreto', 0x4d3a32);
  // plinth of the end wall
  caja(XC, XM, 0, 0.45, ZF - 0.04, ZF + 0.05, 'concreto', 0xa3976f);

  // ---- Left side (inferred): regular windows in brick
  for (let k = 0; k < N; k++) {
    for (let j = 0; j < 10; j++) {
      const z = 3 + j * 5.9, y0 = 1.2 + HP * k;
      ventana('izq', z, z + 2, y0, y0 + 1.3, 0.08, { vidrio: (j + k) % 3 ? VID : CORT, marco: MARCO, nx: 2, saliente: 0.14 });
      pano('izq', z + 0.05, z + 1.95, y0 + 0.05, y0 + 1.25, 0, 'vidrio', VID);
    }
  }

  // ---- Back end (inferred): mostly blank, small service windows
  for (let k = 0; k < N; k++) {
    const y0 = 1.5 + HP * k;
    ventana('fondo', 1.4, 2.4, y0, y0 + 1, ZB, { vidrio: VID, marco: MARCO });
  }
}
