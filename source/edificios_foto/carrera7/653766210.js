export const medidas = { ancho: 12.9, fondo: 36.0, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb56f50, BR2 = 0xa96547, RED = 0x74352f, MARCO = 0x2b2a29;
  const LIGHT = 0xc3cacd, MID = 0x8d999e, DARK = 0x3d474b, BROWN = 0x574b45;
  const ROOF = 0x8f8b84, STEEL = 0x3a302b;
  const XR = 12.75, YR = 23.1, YP = 23.7;
  const sill = i => 4.4 + 2.8 * (i - 1);   // i = 1..7 : storeys 2..8
  const head = i => sill(i) + 1.6;

  // ---------- main volumes ----------
  caja(0.1, 3.0, 0, 14.9, 1.95, 8.6, 'ladrillo', BR);
  caja(3.0, 9.1, 0, YR, 1.95, 8.6, 'ladrillo', BR);
  caja(9.1, XR, 0, 3.1, 3.2, 8.6, 'ladrillo', BR);
  caja(9.1, XR, 3.1, YR, 2.3, 8.6, 'ladrillo', BR);
  caja(2.55, XR, 0, YR, 8.6, 19.7, 'ladrillo', BR);
  caja(0.55, XR, 0, YR, 19.7, 35.2, 'ladrillo', BR);

  // ---------- projecting brick pier with chamfered right side ----------
  caja(6.7, 8.0, 0, 24.2, 0.03, 1.95, 'ladrillo', BR);
  cuad([8.0, 0, 0.03], [9.1, 0, 1.55], [9.1, 24.2, 1.55], [8.0, 24.2, 0.03], 'ladrillo', BR2);
  cuad([8.0, 24.2, 0.03], [9.1, 24.2, 1.55], [9.1, 24.2, 1.95], [8.0, 24.2, 1.95], 'ladrillo', BR);
  pano('der', 1.55, 1.95, 0, 24.2, 9.1, 'ladrillo', BR);
  pano('der', 1.95, 3.2, 0, 3.1, 9.1, 'ladrillo', BR);
  pano('fondo', 8.0, 9.1, YR, 24.2, 1.95, 'ladrillo', BR);

  // ---------- left bay: ground floor shopfront ----------
  caja(0.1, 5.35, 0, 0.65, 1.82, 1.95, 'ladrillo', BR);
  caja(0.1, 0.5, 0.65, 3.1, 1.82, 1.95, 'ladrillo', BR);
  ventana('frente', 0.5, 2.95, 0.65, 3.1, 1.95, {vidrio: 0x566066, marco: MARCO});
  ventana('frente', 2.95, 5.35, 0.65, 3.1, 1.95, {vidrio: 0x566066, marco: MARCO});
  ventana('frente', 5.4, 6.4, 0.05, 3.1, 1.95, {vidrio: 0x2c3336, marco: 0x1f1f1f, grosor: 0.1});
  pano('frente', 5.5, 6.3, 2.4, 2.48, 1.87, 'metal', 0x1f1f1f);
  caja(6.4, 6.7, 0, 3.1, 1.82, 1.95, 'ladrillo', BR);
  caja(5.35, 6.45, 0, 0.1, 1.8, 1.95, 'concreto', 0x9a948a);

  // ---------- left bay: ribbon windows and brick bands ----------
  caja(0.1, 6.7, 3.1, sill(1), 1.82, 1.95, 'ladrillo', BR);
  const leftGlass = [0, 0x66716f, DARK, LIGHT, BROWN, MID, LIGHT, LIGHT];
  for (let i = 1; i <= 7; i++) {
    const low = i <= 4;
    const xa = low ? 0.1 : 3.0, wa = low ? 0.45 : 3.08;
    const s = sill(i), h = head(i);
    caja(xa, wa, s, h, 1.82, 1.95, 'ladrillo', BR);
    caja(6.4, 6.7, s, h, 1.82, 1.95, 'ladrillo', BR);
    caja(xa, 6.7, h, i === 7 ? YP : sill(i + 1), 1.82, 1.95, 'ladrillo', BR);
    if (i === 2) {
      const m = s + 0.75;
      ventana('frente', wa, 3.2, s, m, 1.95, {vidrio: DARK, marco: MARCO, nx: 2});
      ventana('frente', 3.2, 6.4, s, m, 1.95, {vidrio: DARK, marco: MARCO, nx: 2});
      ventana('frente', wa, 3.2, m, h, 1.95, {vidrio: LIGHT, marco: MARCO, nx: 2, grosor: 0.05});
      ventana('frente', 3.2, 6.4, m, h, 1.95, {vidrio: LIGHT, marco: MARCO, nx: 2, grosor: 0.05});
    } else if (low) {
      ventana('frente', wa, 3.2, s, h, 1.95, {vidrio: leftGlass[i], marco: MARCO, nx: 2});
      ventana('frente', 3.2, 6.4, s, h, 1.95, {vidrio: leftGlass[i], marco: MARCO, nx: 2});
    } else {
      ventana('frente', wa, 6.4, s, h, 1.95, {vidrio: leftGlass[i], marco: MARCO, nx: 3});
    }
  }

  // ---------- right bay: recessed entrance ----------
  ventana('frente', 9.2, 12.35, 0.05, 3.0, 3.2, {vidrio: 0x2f3537, marco: 0x241f1c, nx: 4, grosor: 0.09});
  pano('frente', 9.25, 12.3, 2.3, 2.38, 3.12, 'metal', 0x241f1c);
  caja(12.4, XR, 0, 3.1, 2.35, 3.2, 'ladrillo', BR);
  caja(11.95, 12.4, 0, 0.95, 2.35, 3.1, 'ladrillo', BR2);
  techo(12.0, 12.35, 2.4, 3.05, 0.97, 'liso', 0x4d6236);
  // soffit over the entrance
  cuad([9.1, 3.1, 1.55], [12.2, 3.1, 1.55], [12.2, 3.1, 3.2], [9.1, 3.1, 3.2], 'liso', 0x8a6a58);
  cuad([12.2, 3.1, 1.55], [XR, 3.1, 2.3], [XR, 3.1, 3.2], [12.2, 3.1, 3.2], 'liso', 0x8a6a58);

  // ---------- right bay: bands and windows turning the chamfered corner ----------
  const band = (y0, y1) => {
    caja(9.1, 12.2, y0, y1, 1.55, 2.3, 'ladrillo', BR);
    cuad([12.2, y0, 1.55], [XR, y0, 2.3], [XR, y1, 2.3], [12.2, y1, 1.55], 'ladrillo', BR2);
    cuad([12.2, y1, 1.55], [XR, y1, 2.3], [12.5, y1, 2.3], [12.2, y1, 2.3], 'ladrillo', BR);
    cuad([12.2, y0, 1.55], [XR, y0, 2.3], [12.5, y0, 2.3], [12.2, y0, 2.3], 'ladrillo', BR2);
    cuad([9.1, y0, 1.55], [12.2, y0, 1.55], [12.2, y0, 2.3], [9.1, y0, 2.3], 'ladrillo', BR2);
  };
  band(3.1, sill(1));
  const rightGlass = [0, DARK, 0x4b5557, LIGHT, BROWN, MID, 0x7b878b, LIGHT];
  for (let i = 1; i <= 7; i++) {
    const s = sill(i), h = head(i), g = rightGlass[i];
    band(h, i === 7 ? YP : sill(i + 1));
    caja(9.1, 12.15, s, h, 1.72, 2.3, 'liso', 0x3a3633);
    ventana('frente', 9.12, 12.15, s, h, 1.72, {vidrio: g, marco: MARCO, nx: 3});
    cuad([12.19, s, 1.7], [12.72, s, 2.3], [12.72, h, 2.3], [12.19, h, 1.7], 'vidrio', g);
    caja(12.12, 12.2, s, h, 1.66, 1.78, 'metal', MARCO);
    caja(12.66, 12.74, s, h, 2.24, 2.32, 'metal', MARCO);
  }

  // ---------- right side: vertical window strips, buttresses, windows ----------
  for (const z of [6.6, 10.4, 19.2, 27.2]) {
    pano('der', z, z + 0.95, 3.2, 22.9, XR + 0.015, 'liso', RED);
    for (let i = 1; i <= 7; i++) {
      ventana('der', z + 0.04, z + 0.91, sill(i) - 0.1, head(i), XR + 0.02,
        {vidrio: (i + Math.round(z)) % 3 === 0 ? DARK : MID, marco: MARCO, grosor: 0.05});
    }
  }
  for (const z of [12.2, 21.2, 29.2]) {
    caja(XR, 12.87, 0, YP, z, z + 1.5, 'ladrillo', BR2);
  }
  for (const z of [15.0, 23.9, 32.0]) {
    for (let i = 0; i <= 7; i++) {
      const s = i === 0 ? 1.2 : sill(i);
      ventana('der', z, z + 1.7, s, s + 1.5, XR,
        {vidrio: i % 3 === 1 ? DARK : MID, marco: MARCO, nx: 2});
    }
  }

  // ---------- left side: party walls and light well ----------
  for (let i = 5; i <= 7; i++) {
    ventana('izq', 5.0, 6.8, sill(i) + 0.1, head(i), 3.0, {vidrio: MID, marco: MARCO, nx: 2});
  }
  for (let i = 1; i <= 7; i++) {
    for (const z of [10.0, 13.3, 16.6]) {
      ventana('izq', z, z + 1.7, sill(i), head(i), 2.55, {vidrio: i % 2 ? MID : DARK, marco: MARCO, nx: 2});
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i <= 7; i++) {
    const s = i === 0 ? 1.0 : sill(i), h = i === 0 ? 2.8 : head(i);
    ventana('fondo', 1.3, 4.3, s, h, 35.2, {vidrio: i % 2 ? MID : DARK, marco: MARCO, nx: 3});
    ventana('fondo', 5.7, 7.5, s, h, 35.2, {vidrio: DARK, marco: MARCO, nx: 2});
    ventana('fondo', 8.9, 11.9, s, h, 35.2, {vidrio: i % 3 ? MID : LIGHT, marco: MARCO, nx: 3});
  }

  // ---------- fifth-storey terrace with dark pergola ----------
  techo(0.3, 3.0, 2.1, 8.4, 14.93, 'concreto', ROOF);
  caja(0.1, 3.0, 14.9, 15.6, 1.95, 2.15, 'ladrillo', BR);
  caja(0.1, 0.3, 14.9, 15.6, 2.15, 8.6, 'ladrillo', BR);
  caja(0.3, 3.0, 14.9, 15.6, 8.4, 8.6, 'ladrillo', BR);
  for (const z of [2.0, 4.5, 7.0]) {
    caja(0.13, 0.27, 15.6, 17.3, z, z + 0.14, 'metal', STEEL);
  }
  for (const x of [0.13, 1.5, 2.86]) {
    caja(x, x + 0.13, 17.2, 17.4, 1.9, 7.2, 'metal', STEEL);
  }
  for (let k = 0; k < 14; k++) {
    const z = 1.88 + k * 0.4;
    caja(0.12, 3.0, 17.4, 17.56, z, z + 0.12, 'metal', STEEL);
    cuad([0.12, 17.4, z], [3.0, 17.4, z], [3.0, 17.4, z + 0.12], [0.12, 17.4, z + 0.12], 'metal', STEEL);
  }
  ventana('izq', 2.5, 4.6, 15.0, 17.1, 3.0, {vidrio: DARK, marco: MARCO, nx: 2});

  // ---------- main roof and parapets ----------
  techo(3.2, 12.55, 2.4, 8.6, YR + 0.03, 'concreto', ROOF);
  techo(2.75, 12.55, 8.6, 19.7, YR + 0.03, 'concreto', ROOF);
  techo(0.75, 12.55, 19.7, 35.0, YR + 0.03, 'concreto', ROOF);
  caja(3.0, 6.7, YR, YP, 1.95, 2.15, 'ladrillo', BR);
  caja(3.0, 3.2, YR, YP, 2.15, 8.6, 'ladrillo', BR);
  caja(2.55, 2.75, YR, YP, 8.6, 19.7, 'ladrillo', BR);
  caja(2.75, 3.2, YR, YP, 8.6, 8.8, 'ladrillo', BR);
  caja(0.55, 2.75, YR, YP, 19.7, 19.9, 'ladrillo', BR);
  caja(0.55, 0.75, YR, YP, 19.9, 35.2, 'ladrillo', BR);
  caja(0.75, XR, YR, YP, 35.0, 35.2, 'ladrillo', BR);
  caja(12.55, XR, YR, YP, 2.3, 35.0, 'ladrillo', BR);
  baranda('frente', 3.05, 6.7, YP, 2.05, {alto: 0.6, color: MARCO, cada: 0.6});

  // glazed rooftop enclosure behind the right-hand parapet
  caja(7.4, 12.4, YR, 25.3, 2.6, 12.0, 'vidrio', 0x9fb0b6);
  ventana('frente', 7.4, 12.4, YP - 0.1, 25.3, 2.6, {vidrio: 0xa9b8bd, marco: MARCO, nx: 5});
  ventana('der', 2.6, 12.0, YP - 0.1, 25.3, 12.4, {vidrio: 0xa9b8bd, marco: MARCO, nx: 7});
  ventana('izq', 2.6, 12.0, YR + 0.1, 25.3, 7.4, {vidrio: 0x8d9ba0, marco: MARCO, nx: 6});
  ventana('fondo', 7.4, 12.4, YR + 0.1, 25.3, 12.0, {vidrio: 0x8d9ba0, marco: MARCO, nx: 4});
  caja(7.35, 12.45, 25.3, 25.38, 2.55, 12.05, 'metal', 0x4a4a48);

  // stair / lift housing and rooftop equipment
  caja(4.6, 8.2, YR, 25.5, 13.6, 18.0, 'ladrillo', BR2);
  techo(4.7, 8.1, 13.7, 17.9, 25.53, 'concreto', ROOF);
  ventana('frente', 5.2, 6.1, YR + 0.05, 25.1, 13.6, {vidrio: DARK, marco: MARCO});
  caja(4.0, 6.2, YR, 24.5, 24.0, 26.4, 'concreto', 0x9c978e);
  caja(8.6, 9.8, YR, 24.0, 28.0, 29.2, 'metal', 0x9a9d9e);
}
