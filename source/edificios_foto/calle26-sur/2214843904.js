export const medidas = { ancho: 8.0, fondo: 17.4, alto: 4.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x74787b, GRISOSC = 0x5c6063, CLARO = 0xb4b8ba, NEGRO = 0x25282b;
  const JUNTA = 0x8d9194, VID = 0x2b353b, MARCO = 0x1d2023, STORE = 0xd5d8d8, ROJO = 0xc8202b;
  const zF = 5.2; // depth of the front block

  // ---------- FRONT BLOCK: ribbed grey box over recessed glazing ----------
  caja(0.05, 5.95, 0, 2.75, 0.5, zF, 'liso', NEGRO);
  caja(0, 6, 2.7, 4.3, 0, zF, 'metal', GRIS);
  caja(0, 0.75, 0, 2.7, 0, 0.55, 'metal', GRIS);
  caja(5.7, 6, 0, 2.7, 0, 0.55, 'metal', GRISOSC);
  caja(0.75, 5.7, 0, 0.3, 0.2, 0.55, 'concreto', 0x55585a);
  // vertical ribs of the metal cladding
  for (let i = 0; i < 30; i++) {
    const x = 0.06 + i * 0.2;
    caja(x, x + 0.06, 2.7, 4.3, -0.04, 0.02, 'metal', 0x7f8386);
  }
  for (let i = 0; i < 4; i++) {
    const x = 0.06 + i * 0.2;
    caja(x, x + 0.06, 0, 2.7, -0.04, 0.02, 'metal', 0x7f8386);
  }
  // front glazing with light blinds in the upper part
  rejilla(0.75, 5.7, 0.3, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, 1.7, 0.5, {vidrio: VID, marco: MARCO, grosor: 0.06});
    ventana('frente', a0, a1, 1.7, y1, 0.5, {vidrio: 0x59666d, marco: MARCO, grosor: 0.06});
    pano('frente', a0 + 0.09, a1 - 0.09, 1.95, y1 - 0.08, 0.47, 'liso', STORE);
  }, {margenX: 0.03, margenY: 0});
  // front roof cap
  caja(0, 6, 4.3, 4.42, -0.06, zF, 'metal', 0x4a4e51);
  techo(0.15, 5.85, 0.1, zF - 0.1, 4.44, 'concreto', 0x85888a);

  // ---------- REAR BODY: long lower pavilion ----------
  caja(0.12, 5.65, 0, 3.7, zF, 17.2, 'liso', GRIS);
  caja(0, 6, 3.7, 3.98, zF, 17.3, 'metal', 0x4a4e51);
  techo(0.15, 5.85, zF + 0.1, 17.15, 4.0, 'concreto', 0x85888a);

  // ---------- RIGHT SIDE ----------
  // front block flank: upper cladding ribs stay flush within the lot
  for (let i = 0; i < 13; i++) {
    const z = 0.2 + i * 0.4;
    pano('der', z, z + 0.05, 2.7, 4.3, 5.998 + 0.002, 'metal', GRISOSC);
  }
  // dark entrance bay
  caja(5.6, 5.75, 0, 3.7, zF, 7.3, 'liso', NEGRO);
  ventana('der', 5.6, 7.0, 0.05, 2.5, 5.75, {vidrio: VID, marco: 0x3a3e41, nx: 2, ny: 1});
  caja(5.7, 6, 2.6, 2.72, 5.3, 7.2, 'metal', GRISOSC);
  // glazed strip with blinds
  caja(5.6, 5.75, 0, 0.6, 7.3, 11.8, 'concreto', 0x606467);
  caja(5.6, 5.75, 3.0, 3.7, 7.3, 11.8, 'metal', GRISOSC);
  rejilla(7.35, 11.75, 0.6, 3.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 5.68, {vidrio: VID, marco: MARCO, saliente: 0.1, nx: 1, ny: 2});
    pano('der', a0 + 0.09, a1 - 0.09, 1.95, y1 - 0.09, 5.73, 'liso', STORE);
  }, {margenX: 0.02, margenY: 0});
  // windows of the lower front flank
  rejilla(0.7, 5.1, 0.4, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 5.93, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 1, ny: 2});
  }, {margenX: 0.06, margenY: 0});

  // ---------- PROJECTING LIGHT VOLUME WITH THE RED LOGO ----------
  caja(5.6, 7.95, 0, 3.6, 11.86, 14.75, 'liso', CLARO);
  caja(5.6, 8, 3.6, 3.75, 11.8, 14.8, 'metal', 0x6a6e71);
  for (let i = 1; i < 3; i++) {
    pano('frente', 6, 7.95, i * 1.2, i * 1.2 + 0.025, 11.85, 'liso', JUNTA);
    pano('der', 11.86, 14.75, i * 1.2, i * 1.2 + 0.025, 7.96, 'liso', JUNTA);
  }
  pano('der', 13.29, 13.32, 0, 3.6, 7.96, 'liso', JUNTA);
  // logo: red square with pale strokes, dark lettering lines below
  caja(6.75, 7.4, 2.2, 2.95, 11.82, 11.88, 'liso', ROJO);
  pano('frente', 6.87, 7.28, 2.7, 2.77, 11.81, 'liso', 0xf0eeee);
  pano('frente', 6.87, 7.28, 2.4, 2.47, 11.81, 'liso', 0xf0eeee);
  pano('frente', 6.87, 6.94, 2.4, 2.77, 11.81, 'liso', 0xf0eeee);
  for (let r = 0; r < 2; r++) {
    for (let k = 0; k < 6; k++) {
      const x = 6.55 + k * 0.18;
      pano('frente', x, x + 0.12, 1.83 - r * 0.24, 1.98 - r * 0.24, 11.84, 'liso', 0x292b2d);
    }
  }

  // right side behind the projecting volume
  ventana('der', 15.3, 16.7, 1.2, 2.7, 5.65, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- LEFT SIDE: light panels, dark recess, louvres ----------
  caja(0, 0.1, 0, 4.3, 0.02, zF, 'liso', CLARO);
  for (let i = 1; i < 4; i++) {
    pano('izq', i * 1.3, i * 1.3 + 0.03, 0, 4.3, 0, 'liso', JUNTA);
  }
  // light walls framing a recessed service entrance
  caja(0, 0.2, 0, 3.7, zF, 7.4, 'liso', CLARO);
  caja(0, 0.2, 2.8, 3.7, 7.4, 9.8, 'liso', CLARO);
  caja(0, 0.2, 0, 3.7, 9.8, 12.6, 'liso', CLARO);
  pano('izq', 7.4, 9.8, 0, 2.8, 0.11, 'liso', NEGRO);
  ventana('izq', 7.5, 8.55, 0.05, 2.65, 0.1, {vidrio: VID, marco: 0x45494c, saliente: 0.04});
  ventana('izq', 8.65, 9.7, 0.05, 2.65, 0.1, {vidrio: VID, marco: 0x45494c, saliente: 0.04});
  pano('izq', 11.2, 11.23, 0, 3.7, 0, 'liso', JUNTA);
  // louvred rear bay
  pano('izq', 12.6, 17.0, 0.2, 3.6, 0.11, 'liso', 0x35393b);
  for (let i = 0; i < 15; i++) {
    const y = 0.3 + i * 0.22;
    caja(0.02, 0.14, y, y + 0.09, 12.6, 17.0, 'metal', 0x9a9d9b);
  }
  caja(0, 0.16, 0, 3.7, 14.75, 14.87, 'metal', GRISOSC);
  caja(0, 0.16, 0, 3.7, 17.0, 17.2, 'metal', GRISOSC);

  // ---------- BACK ----------
  rejilla(0.5, 3.9, 1.1, 2.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  caja(4.3, 5.25, 0, 2.3, 17.15, 17.25, 'metal', GRISOSC);

  // ---------- ROOF EQUIPMENT ----------
  caja(2.2, 3.5, 3.95, 4.4, 9.0, 10.2, 'metal', 0x9a9d9e);
  caja(3.9, 4.6, 3.95, 4.3, 13.2, 14.0, 'metal', 0x8a8d8f);
}
