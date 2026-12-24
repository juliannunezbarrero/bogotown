export const medidas = { ancho: 96.3, fondo: 77.3, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdde2e4, JUNTA = 0xc3cacc, TRASL = 0xd9d2b8, OSCURO = 0x34382f,
        ACERO = 0x596057, PANEL = 0xa18a70, POSTE = 0xb5a893, MURO = 0xc9c7bd,
        NEGRO = 0x24262a, VID = 0x5d6b73, MARCO = 0x6d736f, LAD = 0xa5573d;
  const E = 6.4;            // eaves
  const XL = 7, XP = 26, XR = 47, P = 11.2; // street-facing gable
  const ZB = 25.5, ZM = 12.75;

  const mid = (a, b) => [(a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2];
  const tri = (a, b, c, m, col) => cuad(a, b, mid(b, c), c, m, col);

  // gabled roof with its ridge parallel to the street
  function nave(x0, x1, z0, z1, r, paso){
    const zm = (z0 + z1) / 2;
    for (const ze of [z0, z1]) {
      cuad([x0,E,ze],[x1,E,ze],[x1,r,zm],[x0,r,zm],'metal',BLANCO);
      const n = Math.max(1, Math.round((x1 - x0) / paso));
      const w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const c = x0 + w * (i + 0.5);
        const s = x0 + w * i;
        if (i > 0) cuad([s-0.05,E+0.03,ze],[s+0.05,E+0.03,ze],[s+0.05,r+0.03,zm],[s-0.05,r+0.03,zm],'liso',JUNTA);
        if (i % 2 === 1) {
          const ya = E + (r - E) * 0.12, yb = E + (r - E) * 0.9;
          const za = ze + (zm - ze) * 0.12, zb = ze + (zm - ze) * 0.9;
          cuad([c-0.6,ya+0.04,za],[c+0.6,ya+0.04,za],[c+0.6,yb+0.04,zb],[c-0.6,yb+0.04,zb],'liso',TRASL);
        }
      }
    }
    caja(x0, x1, r-0.12, r+0.1, zm-0.25, zm+0.25, 'metal', JUNTA);
  }

  // ---------- FRONT RIGHT HALL: long white roof ----------
  const RR = 10.6;
  caja(XR, 95.5, 0, E, 1.2, ZB, 'liso', MURO);
  nave(XR, 95.9, 0, ZB, RR, 5.5);
  tri([95.5,E,0],[95.5,E,ZB],[95.5,RR,ZM],'metal',MURO);
  caja(XR, 95.9, E-0.28, E, 0, 0.16, 'metal', ACERO);
  caja(XR, 95.5, 0, 2.4, 0.7, 1.2, 'concreto', PANEL);
  for (let k = 1; k < 4; k++) caja(XR, 95.5, k*0.6-0.02, k*0.6+0.02, 0.67, 0.7, 'liso', 0x7c6a56);
  pano('frente', XR, 95.5, 2.4, E-0.05, 1.17, 'liso', OSCURO);
  {
    const n = 9, w = (95.4 - XR) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(XR + i*w, 95.2);
      caja(x, x+0.28, 0, E, 0.16, 0.7, 'concreto', POSTE);
    }
    for (let i = 0; i < n; i++)
      ventana('frente', XR+i*w+0.5, XR+(i+1)*w-0.25, 3.0, 5.7, 1.15, {vidrio:VID, marco:MARCO, nx:4, ny:2});
  }

  // ---------- FRONT LEFT WING: lower white roof ----------
  const RL = 8.7;
  caja(0.7, XL, 0, E, 1.2, ZB, 'liso', MURO);
  nave(0.35, XL, 0, ZB, RL, 3.4);
  tri([0.7,E,0],[0.7,E,ZB],[0.7,RL,ZM],'metal',MURO);
  caja(0.35, XL, E-0.28, E, 0, 0.16, 'metal', ACERO);
  caja(0.7, XL, 0, 2.4, 0.7, 1.2, 'concreto', PANEL);
  for (const x of [0.7, 3.8, 6.7]) caja(x, x+0.28, 0, E, 0.16, 0.7, 'concreto', POSTE);
  ventana('frente', 1.2, 3.6, 3.0, 5.7, 1.2, {vidrio:VID, marco:MARCO, nx:3, ny:2});
  ventana('frente', 4.3, 6.5, 3.0, 5.7, 1.2, {vidrio:VID, marco:MARCO, nx:3, ny:2});

  // ---------- STREET-FACING GABLE, open shed front ----------
  const yG = x => x <= XP ? E + (P-E)*(x-XL)/(XP-XL) : E + (P-E)*(XR-x)/(XR-XP);
  const ZR = 6;
  caja(XL, XR, 0, E, ZR, ZB, 'liso', OSCURO);
  for (const xe of [XL, XR]) {
    cuad([xe,E,0],[XP,P,0],[XP,P,ZB],[xe,E,ZB],'metal',BLANCO);
    // dark underside of the canopy
    cuad([xe,E-0.1,0.05],[XP,P-0.1,0.05],[XP,P-0.1,ZR],[xe,E-0.1,ZR],'liso',0x454a42);
    // front fascia
    cuad([xe,E-0.4,0],[XP,P-0.4,0],[XP,P+0.05,0],[xe,E+0.05,0],'metal',0x7b8479);
    tri([xe,E,ZR],[XP,E,ZR],[XP,P,ZR],'liso',OSCURO);
    tri([xe,E,ZB],[XP,E,ZB],[XP,P,ZB],'metal',MURO);
    // steel rafters
    for (const z of [0.5, 3.2, 5.8])
      cuad([xe,E-0.75,z],[XP,P-0.75,z],[XP,P-0.05,z],[xe,E-0.05,z],'metal',ACERO);
    // roof seams and translucent sheets
    for (let i = 1; i < 6; i++) {
      const z = i * 4.25;
      cuad([xe,E+0.03,z-0.05],[XP,P+0.03,z-0.05],[XP,P+0.03,z+0.05],[xe,E+0.03,z+0.05],'liso',JUNTA);
    }
  }
  // purlins below the canopy
  for (let i = 1; i < 14; i++) {
    const x = XL + i * (XR - XL) / 14, y = yG(x);
    caja(x-0.06, x+0.06, y-0.35, y-0.06, 0.1, ZR, 'metal', ACERO);
  }
  caja(XP-0.3, XP+0.3, P-0.15, P+0.12, 0, ZB, 'metal', JUNTA);
  // valleys where the lateral roofs run into the gable
  for (const ze of [0, ZB]) {
    const xr = XR - (RR-E)*(XR-XP)/(P-E);
    tri([XR,E,ze],[XR,RR,ZM],[xr,RR,ZM],'metal',BLANCO);
    const xl = XL + (RL-E)*(XP-XL)/(P-E);
    tri([XL,E,ze],[XL,RL,ZM],[xl,RL,ZM],'metal',BLANCO);
  }
  // columns
  for (const x of [XL, 13.5, 20, 33.6, 40.2, XR-0.3])
    caja(x, x+0.3, 0, yG(x+0.15)-0.1, 0.35, 0.65, 'metal', ACERO);
  // low precast enclosure on both sides of the central opening
  for (const [a, b] of [[XL, 20.3], [33.6, XR]]) {
    caja(a, b, 0, 2.4, 0.65, 0.85, 'concreto', PANEL);
    for (let k = 1; k < 4; k++) caja(a, b, k*0.6-0.02, k*0.6+0.02, 0.62, 0.65, 'liso', 0x7c6a56);
    const n = 6;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.2) * i / n;
      caja(x, x+0.2, 0, 2.55, 0.55, 0.9, 'concreto', POSTE);
    }
  }
  // recessed back wall: gates and high windows
  caja(XL, XR, 0, 1.2, ZR-0.12, ZR, 'ladrillo', LAD);
  for (const x of [21.2, 27.4]) {
    caja(x, x+5, 0, 4.2, ZR-0.2, ZR, 'metal', NEGRO);
    caja(x+2.45, x+2.55, 0, 4.2, ZR-0.25, ZR-0.2, 'metal', ACERO);
  }
  rejilla(XL+0.6, 20.4, 3, 5.6, 3, 1, (a,b,c,d) =>
    ventana('frente', a, b, c, d, ZR, {vidrio:VID, marco:MARCO, nx:3, ny:2}), {margenX:0.3, margenY:0});
  rejilla(33.4, XR-0.6, 3, 5.6, 3, 1, (a,b,c,d) =>
    ventana('frente', a, b, c, d, ZR, {vidrio:VID, marco:MARCO, nx:3, ny:2}), {margenX:0.3, margenY:0});

  // ---------- REAR HALLS: two parallel naves ----------
  const X0 = 23.2, X1 = 88.9, ZC = 51.3, ZF = 77.1;
  caja(X0, X1, 0, E, ZB, 76.7, 'liso', MURO);
  for (const [a, b] of [[ZB, ZC], [ZC, ZF]]) {
    nave(22.9, 89.2, a, b, 10.4, 5.5);
    for (const x of [X0, X1]) tri([x,E,a],[x,E,b],[x,10.4,(a+b)/2],'metal',MURO);
  }
  caja(22.9, 89.2, E-0.1, E+0.12, ZC-0.3, ZC+0.3, 'metal', ACERO);
  caja(22.9, 89.2, E-0.28, E, ZF-0.16, ZF, 'metal', ACERO);

  // back facade
  caja(X0, X1, 0, 2.4, 76.7, 76.85, 'concreto', PANEL);
  for (let i = 0; i <= 12; i++) {
    const x = X0 + (X1 - X0 - 0.3) * i / 12;
    caja(x, x+0.3, 0, E, 76.7, 76.98, 'concreto', POSTE);
  }
  rejilla(X0, X1, 3.2, 5.5, 12, 1, (a,b,c,d) =>
    ventana('fondo', a, b, c, d, 76.7, {vidrio:VID, marco:MARCO, nx:3}), {margenX:0.7, margenY:0});

  // left side facades
  function ladoIzq(p, z0, z1, n){
    caja(p-0.12, p, 0, 2.4, z0, z1, 'concreto', PANEL);
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.3) * i / n;
      caja(p-0.22, p, 0, E, z, z+0.3, 'concreto', POSTE);
    }
    rejilla(z0, z1, 3.2, 5.5, n, 1, (a,b,c,d) =>
      ventana('izq', a, b, c, d, p, {vidrio:VID, marco:MARCO, nx:3}), {margenX:0.7, margenY:0});
  }
  ladoIzq(0.7, 1.2, ZB, 4);
  ladoIzq(X0, 26, 76.7, 9);

  // right side facade of the front hall
  caja(95.5, 95.62, 0, 2.4, 1.2, ZB, 'concreto', PANEL);
  for (let i = 0; i <= 4; i++) {
    const z = 1.2 + (ZB - 1.5) * i / 4;
    caja(95.5, 95.72, 0, E, z, z+0.3, 'concreto', POSTE);
  }
  rejilla(1.2, ZB, 3.2, 5.5, 4, 1, (a,b,c,d) =>
    ventana('der', a, b, c, d, 95.5, {vidrio:VID, marco:MARCO, nx:3}), {margenX:0.7, margenY:0});

  // ---------- LEAN-TO ANNEXES on the right side ----------
  function anexo(x1, z0, z1, n){
    const h = 4.1, t = 5.7;
    caja(X1, x1-0.2, 0, h, z0+0.2, z1-0.2, 'ladrillo', LAD);
    cuad([X1,t,z0],[x1,h,z0],[x1,h,z1],[X1,t,z1],'metal',BLANCO);
    for (const z of [z0+0.2, z1-0.2])
      tri([X1,h,z],[x1,h,z],[X1,t,z],'liso',MURO);
    caja(x1-0.2, x1, h-0.2, h, z0, z1, 'metal', ACERO);
    rejilla(z0+0.2, z1-0.2, 1.2, 3, n, 1, (a,b,c,d) =>
      ventana('der', a, b, c, d, x1-0.2, {vidrio:VID, marco:0xe4e4de, nx:2}), {margenX:0.9, margenY:0});
  }
  anexo(94.6, 30.8, 55.2, 6);
  anexo(96.1, 55.6, 68.8, 3);
  // exposed strips of the rear hall beside the annexes
  ventana('der', 26.4, 30, 3.2, 5.5, X1, {vidrio:VID, marco:MARCO, nx:3});
  ventana('der', 70, 75.6, 3.2, 5.5, X1, {vidrio:VID, marco:MARCO, nx:4});
}
