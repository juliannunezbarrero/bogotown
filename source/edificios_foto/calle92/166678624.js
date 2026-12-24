export const medidas = { ancho: 14.9, fondo: 20.1, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9553d, BR2 = 0x964733, WH = 0xe6e4dc, DK = 0x39434a, PALE = 0xb4bab6,
        MID = 0x7f8a8c, GR = 0x8b8983, ROOF = 0x77736c, BASE = 0x6e4a3e;

  // ---------- main massing ----------
  caja(0, 11.4, 0, 3.5, 0.9, 18.3, 'ladrillo', BR);            // recessed ground floor
  caja(0.25, 11.15, 3.5, 13.3, 0.25, 1.5, 'ladrillo', BR);     // core behind the window strips
  caja(0, 11.4, 3.5, 13.35, 1.5, 18.3, 'ladrillo', BR);        // main body
  caja(0, 9, 0, 15.1, 18.3, 20, 'ladrillo', BR);               // rear wing
  caja(0, 11.4, 0, 0.35, 0.82, 0.9, 'concreto', BASE);         // plinth

  // projecting brick bands
  const bands = [[3.5, 4.8], [6.4, 7.75], [9.2, 10.5], [12.0, 13.35]];
  for (const [b0, b1] of bands) {
    caja(0, 11.4, b0, b1, 0, 1.5, 'ladrillo', BR);
  }
  // central pier, flush with the bands
  for (const [y0, y1] of [[4.8, 6.4], [7.75, 9.2], [10.5, 12.0]]) {
    caja(4.45, 6.9, y0, y1, 0, 0.25, 'ladrillo', BR);
  }
  // shaded soffit line and parapet coping
  caja(0.05, 11.35, 3.42, 3.5, 0.1, 0.95, 'liso', BR2);
  caja(0, 11.4, 13.35, 13.43, 0, 0.2, 'concreto', 0xb0755f);
  caja(0, 0.2, 13.35, 13.43, 0.2, 3, 'concreto', 0xb0755f);
  caja(11.2, 11.4, 13.35, 13.43, 0.2, 3, 'concreto', 0xb0755f);

  // window made of panes of unequal width
  const tira = (cara, a0, a1, y0, y1, p, cortes, vidrios, ny) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      const u0 = a0 + (a1 - a0) * cortes[i];
      const u1 = a0 + (a1 - a0) * cortes[i + 1];
      ventana(cara, u0, u1, y0, y1, p, {
        vidrio: vidrios[i % vidrios.length], marco: WH, grosor: 0.07, saliente: 0.06, nx: 1, ny: ny || 1
      });
    }
  };
  const R4 = [0, 0.36, 0.5, 0.64, 1];
  const R5 = [0, 0.3, 0.42, 0.58, 0.7, 1];

  // ---------- main facade, floors 2 to 4 ----------
  const pisos = [
    { y0: 4.8, y1: 6.4, izq: [PALE, PALE, MID, PALE], der: [MID, PALE, PALE, MID, PALE], lado: PALE },
    { y0: 7.75, y1: 9.2, izq: [DK, PALE, DK, DK], der: [DK, MID, DK, MID, DK], lado: MID },
    { y0: 10.5, y1: 12.0, izq: [PALE, PALE, MID, PALE], der: [PALE, MID, PALE, PALE, PALE], lado: PALE }
  ];
  pisos.forEach((f, k) => {
    tira('frente', 0.28, 4.43, f.y0 + 0.05, f.y1, 0.25, R4, f.izq);
    tira('frente', 6.92, 11.12, f.y0 + 0.05, f.y1, 0.25, R5, f.der);
    // glazing returning around both corners
    ventana('izq', 0.3, 1.46, f.y0 + 0.05, f.y1, 0.25, { vidrio: f.lado, marco: WH });
    ventana('der', 0.3, 1.46, f.y0 + 0.05, f.y1, 11.15, { vidrio: f.lado, marco: WH });
    // white sills
    caja(0.04, 4.45, f.y0, f.y0 + 0.06, 0.03, 0.25, 'liso', WH);
    caja(6.9, 11.36, f.y0, f.y0 + 0.06, 0.03, 0.25, 'liso', WH);
    // white security grille on the second floor, right-hand window
    if (k === 0) {
      for (let i = 0; i <= 8; i++) {
        const x = 6.98 + i * 0.29;
        caja(x, x + 0.025, f.y0 + 0.06, f.y1, 0.12, 0.15, 'metal', WH);
      }
      for (let j = 0; j < 4; j++) {
        const y = f.y0 + 0.2 + j * 0.4;
        caja(6.9, 9.33, y, y + 0.025, 0.12, 0.25, 'metal', WH);
      }
    }
  });

  // ---------- ground floor windows ----------
  tira('frente', 1.1, 4.7, 1.55, 3.2, 0.9, R4, [PALE, MID, PALE, PALE], 4);
  tira('frente', 6.95, 10.65, 1.55, 3.2, 0.9, R5, [PALE, PALE, MID, PALE, PALE], 4);
  caja(1.0, 4.8, 1.45, 1.55, 0.78, 0.9, 'liso', WH);
  caja(6.85, 10.75, 1.45, 1.55, 0.78, 0.9, 'liso', WH);
  // wall lamp on the central pier
  caja(5.75, 5.9, 2.5, 2.75, 0.75, 0.9, 'metal', 0x2b2b2b);

  // ---------- penthouse ----------
  caja(0.5, 10.9, 13.35, 15.0, 0.9, 3, 'ladrillo', BR);
  caja(0, 11.4, 13.35, 15.1, 3, 18.3, 'ladrillo', BR);
  tira('frente', 0.55, 5.55, 13.5, 14.92, 0.9, [0, 0.24, 0.36, 0.62, 0.74, 1], [DK, MID, DK, DK, DK]);
  tira('frente', 5.85, 10.85, 13.5, 14.92, 0.9, [0, 0.26, 0.38, 0.64, 0.76, 1], [DK, DK, DK, MID, DK]);
  ventana('izq', 1.0, 2.95, 13.5, 14.92, 0.5, { vidrio: DK, marco: WH, nx: 2 });
  ventana('der', 1.0, 2.95, 13.5, 14.92, 10.9, { vidrio: DK, marco: WH, nx: 2 });
  caja(0.2, 11.2, 15.0, 15.14, 0.45, 3.1, 'concreto', 0xb9b5ab); // thin projecting roof slab

  // ---------- roof ----------
  techo(0.1, 11.3, 3.1, 18.2, 15.12, 'concreto', ROOF);
  techo(0.1, 8.9, 18.2, 19.9, 15.12, 'concreto', ROOF);
  caja(0, 0.18, 15.1, 15.4, 3.1, 20, 'ladrillo', BR);
  caja(11.22, 11.4, 15.1, 15.4, 3.1, 18.3, 'ladrillo', BR);
  caja(0.18, 9, 15.1, 15.4, 19.82, 20, 'ladrillo', BR);
  caja(9, 11.22, 15.1, 15.4, 18.12, 18.3, 'ladrillo', BR);
  caja(8.82, 9, 15.1, 15.4, 18.3, 19.82, 'ladrillo', BR);
  // stair / lift tower
  caja(5.6, 10.4, 15.1, 16.75, 6.5, 11.5, 'ladrillo', BR);
  caja(5.5, 10.5, 16.75, 16.9, 6.4, 11.6, 'concreto', 0xa06a56);
  ventana('fondo', 7.2, 8.6, 15.7, 16.4, 11.5, { vidrio: DK, marco: WH, nx: 2 });

  // ---------- side facades ----------
  const alturas = [[4.85, 6.3], [7.8, 9.15], [10.55, 11.95], [13.45, 14.75]];
  alturas.forEach(([y0, y1], k) => {
    for (const [z0, z1] of [[4.8, 6.2], [10.6, 11.8], [14.6, 15.8]]) {
      const v = (k + Math.floor(z0)) % 2 ? MID : DK;
      ventana('der', z0, z1, y0, y1, 11.4, { vidrio: v, marco: WH, nx: 2 });
      ventana('izq', z0, z1, y0, y1, 0, { vidrio: v, marco: WH, nx: 2 });
    }
  });
  // side entrance on the left passage
  ventana('izq', 5, 6.6, 0.05, 2.5, 0, { vidrio: DK, marco: 0x4a3327, nx: 2, grosor: 0.09 });
  ventana('izq', 10.6, 11.8, 1.6, 2.9, 0, { vidrio: MID, marco: WH, nx: 2 });

  // ---------- back ----------
  const atras = [[1.4, 2.9], [4.85, 6.3], [7.8, 9.15], [10.55, 11.95], [13.45, 14.75]];
  atras.forEach(([y0, y1], k) => {
    ventana('fondo', 0.9, 3.7, y0, y1, 20, { vidrio: k % 2 ? MID : DK, marco: WH, nx: 3 });
    ventana('fondo', 5.3, 8.1, y0, y1, 20, { vidrio: k % 2 ? DK : MID, marco: WH, nx: 3 });
    if (k > 0) ventana('fondo', 9.6, 10.8, y0, y1, 18.3, { vidrio: DK, marco: WH, nx: 2 });
  });

  // ---------- garage annex on the right ----------
  caja(11.4, 14.85, 0, 4.0, 1.5, 18.3, 'concreto', GR);
  caja(11.4, 11.7, 0, 2.85, 1.32, 1.5, 'ladrillo', BR);
  caja(14.6, 14.85, 0, 2.85, 1.32, 1.5, 'concreto', GR);
  caja(11.4, 14.85, 2.85, 4.0, 1.32, 1.5, 'concreto', 0x74675a);
  caja(11.4, 14.85, 4.0, 4.14, 1.3, 1.65, 'concreto', 0xa39a8c);
  pano('frente', 11.7, 14.6, 0, 2.85, 1.48, 'liso', WH);
  for (let i = 1; i < 10; i++) {
    const y = i * 0.285;
    caja(11.7, 14.6, y, y + 0.03, 1.45, 1.5, 'metal', 0xbdbcb6);
  }
  techo(11.42, 14.8, 1.65, 18.25, 4.02, 'concreto', ROOF);
}
