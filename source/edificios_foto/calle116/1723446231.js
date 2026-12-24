export const medidas = { ancho: 17.0, fondo: 24.1, alto: 10.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c20, GRIS = 0x4b4d52, BEIGE = 0xb3a78c, CEM = 0x99968d;
  const LADR = 0xa5614a, AMAR = 0xd2a437, MARCO = 0x24262a;
  const X0 = 1.2, X1 = 16.9, ZF = 9.4;

  // ---------- front volume (showroom) ----------
  caja(X0, X1, 0, 8.0, 0.5, ZF, 'liso', NEGRO);
  // projecting black portal around the glazing
  caja(X0, X1, 7.4, 8.4, 0, 0.5, 'liso', NEGRO);
  caja(X0, X1, 3.65, 4.75, 0, 0.5, 'liso', NEGRO);
  caja(X0, X1, 0, 0.5, 0, 0.5, 'concreto', 0x77756f);
  caja(X0, 1.7, 0.5, 3.65, 0, 0.5, 'liso', NEGRO);
  caja(X0, 1.7, 4.75, 7.4, 0, 0.5, 'liso', NEGRO);
  caja(16.35, X1, 0.5, 3.65, 0, 0.5, 'liso', NEGRO);
  caja(16.35, X1, 4.75, 7.4, 0, 0.5, 'liso', NEGRO);
  // parapets and roof
  caja(X0, X0 + 0.2, 8.0, 8.4, 0.5, ZF, 'liso', GRIS);
  caja(X1 - 0.2, X1, 8.0, 8.4, 0.5, ZF, 'liso', GRIS);
  caja(X0, X1, 8.0, 8.4, ZF - 0.2, ZF, 'liso', GRIS);
  techo(X0 + 0.2, X1 - 0.2, 0.5, ZF - 0.2, 8.02, 'concreto', 0x7d7c78);
  // metal flashing over the parapet
  caja(X1 - 0.24, X1 + 0.04, 8.4, 8.46, 0.3, ZF, 'metal', 0x8b8e91);
  caja(X0, X1, 8.4, 8.45, 0, 0.12, 'metal', 0x303236);

  // ---------- upper floor: continuous band of tall panes ----------
  rejilla(1.7, 16.35, 4.75, 7.4, 13, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: 0x8c999e, marco: MARCO, grosor: 0.05, saliente: 0.07});
  }, {margenX: 0, margenY: 0});

  // ---------- ground floor shopfront ----------
  rejilla(1.7, 16.35, 0.5, 3.65, 8, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      // glazed double entrance door with transom
      ventana('frente', a0, a1, 2.85, y1, 0.5, {vidrio: 0x26313a, marco: MARCO, grosor: 0.06});
      ventana('frente', a0, a1, y0, 2.85, 0.5, {vidrio: 0x36444d, marco: 0x5a5e62, grosor: 0.07, nx: 2});
      const m = (a0 + a1) / 2;
      caja(m - 0.14, m - 0.09, 1.2, 2.1, 0.38, 0.5, 'metal', 0xb9bcbe);
      caja(m + 0.09, m + 0.14, 1.2, 2.1, 0.38, 0.5, 'metal', 0xb9bcbe);
    } else {
      ventana('frente', a0, a1, y0, y1, 0.5, {vidrio: i > 4 ? 0x18283a : 0x22303a, marco: MARCO, grosor: 0.06});
    }
  }, {margenX: 0, margenY: 0});

  // window graphics: large light-blue X
  const equis = (cx, cy, w, h) => {
    const t = 0.17, z = 0.41;
    cuad([cx - w - t, cy - h, z], [cx - w + t, cy - h, z], [cx + w + t, cy + h, z], [cx + w - t, cy + h, z], 'liso', 0x6bb9e6);
    cuad([cx - w - t, cy + h, z - 0.01], [cx - w + t, cy + h, z - 0.01], [cx + w + t, cy - h, z - 0.01], [cx + w - t, cy - h, z - 0.01], 'liso', 0x3a7fb8);
  };
  equis(15.4, 2.45, 0.5, 0.95);
  equis(4.4, 2.0, 0.6, 1.2);
  aviso('frente', 12.9, 14.5, 2.85, 3.2, 0.42, 'Smart Center', {fondo: 0x18283a, tinta: 0xffffff});
  aviso('frente', 12.9, 14.5, 1.95, 2.2, 0.42, 'Experience', {fondo: 0x18283a, tinta: 0xc9dcea});
  // phone shapes of the poster
  cuad([11.4, 1.0, 0.42], [11.95, 0.85, 0.42], [12.4, 2.3, 0.42], [11.85, 2.45, 0.42], 'liso', 0x54718c);
  cuad([13.0, 0.75, 0.42], [13.5, 0.65, 0.42], [13.8, 1.6, 0.42], [13.3, 1.7, 0.42], 'liso', 0x7295b0);

  // fascia signs
  aviso('frente', 12.5, 15.9, 3.85, 4.55, -0.03, 'SAMSUNG', {fondo: NEGRO, tinta: 0xf4f4f4});
  aviso('frente', 1.8, 3.3, 3.95, 4.25, -0.03, 'SAMSUNG', {fondo: NEGRO, tinta: 0xd8d8d8});

  // entrance platform and steps
  caja(X0, 16.35, 0, 0.17, -1.3, 0, 'concreto', 0x8f8c85);
  caja(X0, 16.35, 0.17, 0.34, -0.9, 0, 'concreto', 0x99968e);
  caja(X0, 16.35, 0.34, 0.5, -0.5, 0, 'concreto', 0x8a7461);

  // ---------- right side of the front volume ----------
  pano('der', 0.35, ZF, 3.95, 8.4, X1 + 0.015, 'liso', GRIS);
  for (let k = 1; k < 4; k++) {
    const z = 0.35 + k * 2.26;
    pano('der', z - 0.012, z + 0.012, 3.95, 8.38, X1 + 0.025, 'liso', 0x404247);
  }
  pano('der', 0.5, 2.7, 3.93, 4.12, X1 + 0.03, 'liso', 0xb9b7b0); // peeled paint
  pano('der', 0.05, 9.3, 1.3, 1.44, X1 + 0.03, 'liso', AMAR);
  caja(X1, X1 + 0.05, 2.4, 3.9, 0.1, 8.9, 'liso', 0x5e8fae);
  aviso('der', 0.18, 8.82, 2.48, 3.82, X1 + 0.065, 'Parqueadero', {fondo: 0xe9edee, tinta: 0x24333d});

  // left side of the front volume
  pano('izq', 0.35, ZF, 3.95, 8.4, X0 - 0.015, 'liso', GRIS);

  // ---------- rear volume: beige party walls ----------
  const R1 = 16.75, ZB = 23.75, HR = 7.8;
  caja(0.05, R1, 0, HR, ZF, ZB, 'concreto', BEIGE);
  caja(0.05, 0.25, HR, 8.05, ZF, ZB, 'concreto', 0xa09680);
  caja(R1 - 0.2, R1, HR, 8.05, ZF, ZB, 'concreto', 0xa09680);
  caja(0.05, R1, HR, 8.05, ZB - 0.2, ZB, 'concreto', 0xa09680);
  techo(0.25, R1 - 0.2, ZF, ZB - 0.2, HR + 0.02, 'concreto', 0x85827a);
  // grey rendered lower part with yellow marks
  pano('der', ZF, ZB, 0, 3.3, R1 + 0.015, 'concreto', CEM);
  pano('der', ZF, ZB, 0.75, 0.87, R1 + 0.03, 'liso', AMAR);
  pano('der', ZF, ZB, 3.3, 3.42, R1 + 0.03, 'concreto', 0x837c6c);
  for (let k = 1; k < 5; k++) {
    const z = ZF + k * 2.87;
    pano('der', z - 0.02, z + 0.02, 3.42, 7.9, R1 + 0.02, 'concreto', 0x9d927a);
  }
  // service ladder against the side wall
  caja(R1, R1 + 0.12, 3.2, 9.0, 10.1, 10.16, 'metal', 0x5b5952);
  caja(R1, R1 + 0.12, 3.2, 9.0, 10.6, 10.66, 'metal', 0x5b5952);
  for (let k = 0; k < 16; k++) {
    const y = 3.4 + k * 0.36;
    caja(R1 + 0.04, R1 + 0.09, y, y + 0.04, 10.16, 10.6, 'metal', 0x5b5952);
  }

  // back facade
  rejilla(1.2, 15.6, 4.6, 6.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x66757c, marco: 0x55585a, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  rejilla(1.2, 12.7, 1.2, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x5b696f, marco: 0x55585a, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  pano('fondo', 13.4, 14.5, 0, 2.3, ZB + 0.03, 'metal', 0x55585a);

  // ---------- set-back brick top ----------
  caja(4.5, 15.2, HR, 10.0, 14.0, 23.0, 'ladrillo', LADR);
  caja(4.4, 15.3, 10.0, 10.14, 13.9, 23.1, 'concreto', 0x9a9184);
  techo(4.5, 15.2, 14.0, 23.0, 10.16, 'concreto', 0x7f7b74);
  rejilla(5.0, 14.7, 8.3, 9.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 14.0, {vidrio: 0x5f6d74, marco: 0x3b3d40, nx: 2});
  }, {margenX: 0.45, margenY: 0.05});
  baranda('der', ZF + 0.3, ZB - 0.3, 8.05, R1 - 0.1, {alto: 0.7, color: 0x77736b, cada: 0.6});

  // concrete stubs and equipment on the front roof
  for (let k = 0; k < 4; k++) {
    const x = 2.2 + k * 2.1;
    caja(x, x + 0.7, 8.0, 9.0, 5.6, 6.3, 'concreto', 0xb0a18a);
  }
  caja(2.2, 9.2, 8.6, 8.85, 5.8, 6.1, 'concreto', 0xa39580);
  caja(11.6, 13.0, 8.0, 8.9, 5.8, 7.0, 'metal', 0x9a9d9f);
  // thin roof mast
  caja(16.45, 16.52, 8.0, 9.6, 9.0, 9.07, 'metal', 0x6d6f70);
  caja(16.36, 16.61, 9.6, 9.72, 8.95, 9.12, 'metal', 0xc4c6c7);
}
