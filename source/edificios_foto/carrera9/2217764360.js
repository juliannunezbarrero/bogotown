export const medidas = { ancho: 13.9, fondo: 35.9, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x91523b, L2 = 0x7d4532, L3 = 0x9a5a41, TE = 0x77706a;
  const OSC = 0x23272a, MARCO = 0x2b2a29, CLARO = 0xaeb8bd, VID = 0x3b4852;
  const R = 14.45, H = 15.0, B0 = 1.2, P = 2.65;
  const X0 = 0.1, X1 = 7.0, XD = 13.8;
  const piso = f => B0 + P * f;

  // ---------- Front block (blank brick tower with chamfered corners) ----------
  caja(X0, X1, 0, R, 3.9, 20.9, 'ladrillo', L);
  caja(1.3, 4.8, 0, R, 0.7, 3.9, 'ladrillo', L);
  caja(X0, 1.3, 0, R, 2.6, 3.9, 'ladrillo', L);
  // left chamfer
  cuad([X0, 0, 2.6], [1.3, 0, 0.7], [1.3, H, 0.7], [X0, H, 2.6], 'ladrillo', L2);
  cuad([X0, R, 2.6], [1.3, R, 0.7], [1.3, R, 2.6], [0.7, R, 2.6], 'concreto', TE);
  // right side of the front: set back, then oblique
  cuad([4.8, 0, 2.0], [7.0, 0, 3.9], [7.0, H, 3.9], [4.8, H, 2.0], 'ladrillo', L2);
  cuad([4.8, R, 2.0], [7.0, R, 3.9], [5.9, R, 3.9], [4.8, R, 3.9], 'concreto', TE);
  techo(X0, X1, 3.9, 20.9, R + 0.01, 'concreto', TE);
  techo(1.3, 4.8, 0.7, 3.9, R + 0.01, 'concreto', TE);
  techo(X0, 1.3, 2.6, 3.9, R + 0.01, 'concreto', TE);
  // parapets
  caja(1.3, 4.8, R, H, 0.7, 0.92, 'ladrillo', L);
  caja(4.58, 4.8, R, H, 0.92, 2.0, 'ladrillo', L);
  caja(X0, X0 + 0.22, R, H, 2.6, 20.9, 'ladrillo', L);
  caja(X1 - 0.22, X1, R, H, 3.9, 20.9, 'ladrillo', L);
  caja(X0 + 0.22, X1 - 0.22, R, H, 20.68, 20.9, 'ladrillo', L);
  // raised stretch of parapet on the left side
  caja(X0, X0 + 0.3, H, H + 0.35, 10.2, 14.6, 'ladrillo', L3);

  // ---------- Rear right block ----------
  caja(8.6, XD, 0, R, 9.6, 10.8, 'ladrillo', L3);
  caja(X1, XD, 0, R, 10.8, 30.8, 'ladrillo', L);
  techo(8.6, XD, 9.6, 10.8, R + 0.01, 'concreto', TE);
  techo(X1, XD, 10.8, 30.8, R + 0.01, 'concreto', TE);
  // pointed back end
  cuad([X1, 0, 30.8], [9.9, 0, 35.75], [9.9, H, 35.75], [X1, H, 30.8], 'ladrillo', L2);
  cuad([9.9, 0, 35.75], [XD, 0, 31.4], [XD, H, 31.4], [9.9, H, 35.75], 'ladrillo', L);
  cuad([XD, 0, 31.4], [XD, 0, 30.8], [XD, H, 30.8], [XD, H, 31.4], 'ladrillo', L);
  cuad([X1, R, 30.8], [9.9, R, 35.75], [XD, R, 31.4], [XD, R, 30.8], 'concreto', TE);
  // parapets
  caja(8.6, XD, R, H, 9.6, 9.82, 'ladrillo', L3);
  caja(8.6, 8.82, R, H, 9.82, 10.8, 'ladrillo', L3);
  caja(X1, 8.82, R, H, 10.8, 11.02, 'ladrillo', L);
  caja(XD - 0.22, XD, R, H, 9.82, 30.8, 'ladrillo', L);
  caja(X1, X1 + 0.22, R, H, 20.9, 30.8, 'ladrillo', L);

  // ---------- Roof elements ----------
  caja(7.3, 11.0, R, 16.1, 11.8, 16.2, 'ladrillo', L3);
  techo(7.2, 11.1, 11.7, 16.3, 16.12, 'concreto', 0x6d625b);
  pano('der', 13.0, 13.9, R + 0.02, 16.0, 11.02, 'metal', 0x3a3836);
  // black chimneys
  caja(0.9, 1.25, R, 16.5, 13.2, 13.55, 'metal', OSC);
  caja(0.8, 1.35, 16.5, 16.65, 13.1, 13.65, 'metal', OSC);
  for (let i = 0; i < 3; i++) {
    const z = 14.6 + i * 0.42;
    caja(0.9, 1.2, R, 16.2, z, z + 0.3, 'metal', OSC);
    caja(0.84, 1.26, 16.2, 16.35, z - 0.05, z + 0.35, 'metal', OSC);
  }
  caja(1.6, 1.72, R, 16.8, 12.5, 12.62, 'metal', 0x4a4a4a);
  // floodlight and small box on the front edge
  caja(3.6, 3.9, H, H + 0.2, 0.72, 0.98, 'metal', 0x4b5150);
  caja(4.25, 4.5, H, H + 0.28, 0.72, 0.92, 'concreto', 0xc4c2bc);

  // ---------- Main front: blank brick with one small opening per storey ----------
  for (let f = 0; f < 5; f++) {
    const y = piso(f);
    ventana('frente', 3.2, 3.7, y + 1.3, y + 1.72, 0.7,
      {vidrio: 0x1d2225, marco: MARCO, grosor: 0.05, saliente: 0.05, ny: 2});
  }
  // ground floor window with green lattice
  ventana('frente', 1.55, 2.75, B0 + 0.35, B0 + 1.95, 0.7,
    {vidrio: 0x9aa7a4, marco: 0x24483d, grosor: 0.07, saliente: 0.06, nx: 4, ny: 5});
  // small yellow plate on the oblique wall
  cuad([5.28, 3.3, 2.37], [5.61, 3.3, 2.655], [5.61, 3.55, 2.655], [5.28, 3.55, 2.37], 'liso', 0xc9a94e);

  // ---------- Left side: regular apartment windows ----------
  const colsIzq = [[4.6, 6.1], [8.2, 9.9], [11.0, 12.7], [15.0, 16.6], [18.2, 19.8]];
  for (let f = 0; f < 5; f++) {
    const y = piso(f);
    for (let c = 0; c < colsIzq.length; c++) {
      const a = colsIzq[c][0], b = colsIzq[c][1];
      ventana('izq', a, b, y + 0.85, y + 2.1, X0,
        {vidrio: (f + c) % 3 === 0 ? 0x7f8d94 : CLARO, marco: f === 0 ? 0x24483d : MARCO,
         grosor: 0.06, saliente: 0.05, nx: f === 0 ? 4 : 2, ny: f === 0 ? 3 : 1});
      pano('izq', a - 0.05, b + 0.05, y + 0.7, y + 0.8, X0 - 0.02, 'ladrillo', L2);
    }
  }

  // ---------- Right side of the front block, facing the courtyard ----------
  for (let f = 0; f < 5; f++) {
    const y = piso(f);
    ventana('der', 4.7, 5.9, y + 0.8, y + 2.1, X1, {vidrio: CLARO, marco: MARCO, nx: 2});
    ventana('der', 7.4, 8.3, y + 0.8, y + 2.1, X1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Recessed courtyard front of the rear block ----------
  for (let f = 0; f < 5; f++) {
    const y = piso(f);
    ventana('frente', 7.6, 8.2, y + 0.8, y + 1.9, 10.8, {vidrio: VID, marco: MARCO, ny: 2});
    ventana('frente', 9.5, 10.8, y + 0.65, y + 2.1, 9.6, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 11.9, 12.8, y + 1.25, y + 1.95, 9.6, {vidrio: 0x59656b, marco: MARCO, nx: 2});
    pano('frente', 9.45, 10.85, y + 0.5, y + 0.6, 9.58, 'ladrillo', L2);
  }
  // courtyard entrance
  pano('frente', 7.45, 8.35, 0, 2.0, 10.77, 'metal', 0x2c3a36);

  // ---------- Right side of the rear block ----------
  const colsDer = [[11.6, 12.4], [14.6, 16.2], [18.4, 20.0], [22.4, 24.0], [26.6, 28.2]];
  for (let f = 0; f < 5; f++) {
    const y = piso(f);
    for (let c = 0; c < colsDer.length; c++) {
      ventana('der', colsDer[c][0], colsDer[c][1], y + 0.85, y + 2.1, XD,
        {vidrio: (f * 2 + c) % 3 === 0 ? CLARO : VID, marco: MARCO, saliente: 0.05, nx: c === 0 ? 1 : 2});
    }
  }

  // ---------- Back faces ----------
  for (let f = 0; f < 5; f++) {
    const y = piso(f);
    ventana('fondo', 1.2, 2.8, y + 0.85, y + 2.1, 20.9, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
    ventana('fondo', 4.3, 5.5, y + 0.85, y + 2.1, 20.9, {vidrio: CLARO, marco: MARCO, saliente: 0.05, nx: 2});
    ventana('izq', 23.2, 24.8, y + 0.85, y + 2.1, X1, {vidrio: CLARO, marco: MARCO, saliente: 0.05, nx: 2});
    ventana('izq', 27.2, 28.8, y + 0.85, y + 2.1, X1, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  }
}
