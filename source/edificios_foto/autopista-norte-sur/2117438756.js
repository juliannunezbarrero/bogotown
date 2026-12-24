export const medidas = { ancho: 35.2, fondo: 64.2, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c5b3e, BAND = 0x7c402c, GREY = 0x77725f, CAP = 0x8b8676;
  const DARK = 0x2b2a2a, ROOF = 0x6d6a66, FRAME = 0x3a3a38, SLATE = 0x3c4350;
  const N = 7, F = 2.7, B = 0.4, R = 19.4;
  const GLASS = [0x59666c, 0x8d999c, 0x46525a, 0x74838a, 0x9aa3a3];

  // box attached to a wall, projecting d metres outwards
  function pegado(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }
  // main volume with flat roof, parapet and coping
  function masa(x0, x1, z0, z1, h){
    const t = 0.2;
    caja(x0, x1, 0, R, z0, z1, 'ladrillo', BRICK);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, R + 0.03, 'concreto', ROOF);
    const lados = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const l of lados){
      caja(l[0], l[1], R, h - 0.1, l[2], l[3], 'ladrillo', BRICK);
      caja(l[0], l[1], h - 0.1, h, l[2], l[3], 'concreto', CAP);
    }
  }
  // grey projecting bay with one wide window per storey
  let k = 0;
  function mirador(cara, a0, a1, p, top, partida){
    const d = 0.32;
    pegado(cara, a0, a1, 0, top, p, d, 'concreto', GREY);
    const q = fuera(cara, p, d);
    for (let i = 0; i < N; i++){
      const y = B + i * F;
      const o = { vidrio: GLASS[(i * 3 + k * 2) % 5], marco: FRAME, grosor: 0.06, saliente: 0.05 };
      if (partida) o.nx = 2;
      ventana(cara, a0 + 0.12, a1 - 0.12, y + 0.95, y + 2.3, q, o);
    }
    k++;
  }
  // darker brick band crowning the brick panels
  function franja(cara, a0, a1, p, top){
    pegado(cara, a0, a1, top - 1.7, top - 0.12, p, 0.06, 'ladrillo', BAND);
  }

  // ---------- volumes ----------
  masa(0.4, 9.5, 0, 30, 20.3);        // left wing, front
  masa(9.5, 13, 4, 30, 19.95);        // left wing, stepped back
  caja(13, 18.8, 0, R, 10.5, 30, 'concreto', GREY); // recessed core
  techo(13, 18.8, 10.5, 30, R + 0.03, 'concreto', ROOF);
  masa(18.8, 29, 9, 30, 20.3);        // right wing
  masa(29, 34.8, 12, 28, 19.95);      // right end, lower and set back
  masa(12, 25, 30, 63.8, 20.3);       // rear wing

  // ---------- main facade ----------
  mirador('frente', 2, 4.6, 0, 20.05, true);
  mirador('frente', 6.7, 9.3, 0, 20.05, true);
  franja('frente', 0.4, 2, 0, 20.3);
  franja('frente', 4.6, 6.7, 0, 20.3);
  mirador('frente', 9.9, 12.5, 4, 19.7, true);
  mirador('frente', 19, 21.6, 9, 20.05, true);
  franja('frente', 21.6, 24.4, 9, 20.3);
  mirador('frente', 24.4, 27, 9, 20.05, true);
  franja('frente', 27, 29, 9, 20.3);
  mirador('frente', 30.8, 33.4, 12, 19.7, true);
  franja('frente', 29, 30.8, 12, 19.95);
  franja('frente', 33.4, 34.8, 12, 19.95);

  // ---------- brick stair tower in the recess ----------
  caja(14.3, 17.8, 0, R, 9, 10.5, 'ladrillo', BRICK);
  caja(14.3, 17.8, R, R + 0.12, 8.95, 10.5, 'concreto', CAP);
  for (let i = 0; i < N; i++){
    const y = B + i * F;
    if (i > 0){
      ventana('frente', 14.55, 15.8, y + 1.1, y + 1.95, 9, { vidrio: 0x39444a, marco: DARK, nx: 2 });
      ventana('frente', 16.3, 17.55, y + 1.1, y + 1.95, 9, { vidrio: 0x4c585d, marco: DARK, nx: 2 });
      pano('frente', 14.3, 17.8, y - 0.1, y + 0.08, 8.98, 'ladrillo', BAND);
    }
    ventana('frente', 13.2, 14.1, y + 1.0, y + 2.25, 10.5, { vidrio: 0x46525a, marco: FRAME });
    ventana('frente', 17.95, 18.65, y + 1.0, y + 2.25, 10.5, { vidrio: 0x59666c, marco: FRAME });
  }
  // dark vertical duct running past the roof
  caja(15.88, 16.22, 0, 22.7, 8.72, 9, 'metal', DARK);

  // entrance
  ventana('frente', 14.5, 15.8, 0.05, 2.4, 9, { vidrio: 0x3d484c, marco: DARK, nx: 2 });
  ventana('frente', 16.3, 17.6, 0.05, 2.4, 9, { vidrio: 0x3d484c, marco: DARK, nx: 2 });
  caja(14.1, 18, 2.6, 2.78, 7.7, 9, 'concreto', CAP);

  // ---------- side faces ----------
  // inner side of the left wing, seen from the right
  for (let i = 0; i < N; i++){
    const y = B + i * F;
    ventana('der', 1.4, 2.7, y + 0.95, y + 2.3, 9.5, { vidrio: GLASS[i % 5], marco: FRAME });
  }
  franja('der', 0, 4, 9.5, 20.3);
  mirador('der', 5.6, 8, 13, 19.7, true);
  franja('der', 4, 5.6, 13, 19.95);
  franja('der', 8, 10.4, 13, 19.95);
  // brick piers between windows
  pegado('der', 4.1, 4.9, 0, 19.95, 13, 0.25, 'ladrillo', BRICK);
  pegado('der', 8.6, 9.4, 0, 19.95, 13, 0.25, 'ladrillo', BRICK);
  // right outer side
  franja('der', 9, 12, 29, 20.3);
  for (let j = 0; j < 3; j++) mirador('der', 13.6 + j * 5, 16.2 + j * 5, 34.8, 19.7, true);
  // left outer side
  for (let j = 0; j < 4; j++) mirador('izq', 3 + j * 6.8, 5.6 + j * 6.8, 0.4, 20.05, false);
  // rear wing
  for (let j = 0; j < 4; j++){
    mirador('izq', 34 + j * 7.6, 36.6 + j * 7.6, 12, 20.05, false);
    mirador('der', 34 + j * 7.6, 36.6 + j * 7.6, 25, 20.05, false);
  }

  // ---------- back faces ----------
  mirador('fondo', 14, 16.6, 63.8, 20.05, false);
  mirador('fondo', 20.4, 23, 63.8, 20.05, false);
  franja('fondo', 16.6, 20.4, 63.8, 20.3);
  mirador('fondo', 2, 4.6, 30, 20.05, false);
  mirador('fondo', 6.4, 9, 30, 20.05, false);
  mirador('fondo', 25.8, 28.4, 30, 20.05, false);
  mirador('fondo', 30.6, 33.2, 28, 19.7, false);

  // ---------- glazed attic with dark hipped roof and brick tower ----------
  const ax0 = 13.2, ax1 = 24.6, az0 = 10.9, az1 = 18.4, ay = 21;
  caja(ax0, ax1, R, ay, az0, az1, 'concreto', GREY);
  rejilla(ax0 + 0.1, ax1 - 0.1, R + 0.3, ay - 0.12, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, az0, { vidrio: 0x93a0a5, marco: FRAME, nx: 2 });
  }, { margenX: 0.05, margenY: 0 });
  ventana('der', az0 + 0.5, az1 - 0.5, R + 0.95, ay - 0.12, ax1, { vidrio: 0x74838a, marco: FRAME, nx: 4 });
  caja(ax0 - 0.15, ax1 + 0.25, ay, ay + 0.12, az0 - 0.25, az1 + 0.1, 'metal', DARK);
  const e = ay + 0.12, t = 21.85;
  const ix0 = 14, ix1 = 22.8, iz0 = 12.4, iz1 = 17;
  inclinado(ix0, ix1, e, az0, t, iz0, 'metal', SLATE);
  cuad([ax0, e, az0], [ix0, e, az0], [ix0, t, iz0], [ix0, t, iz0], 'metal', SLATE);
  cuad([ix1, e, az0], [ax1, e, az0], [ix1, t, iz0], [ix1, t, iz0], 'metal', SLATE);
  cuad([ax1, e, az0], [ax1, e, az1], [ix1, t, iz1], [ix1, t, iz0], 'metal', SLATE);
  cuad([ax0, e, az1], [ax0, e, az0], [ix0, t, iz0], [ix0, t, iz1], 'metal', SLATE);
  cuad([ax1, e, az1], [ax0, e, az1], [ix0, t, iz1], [ix1, t, iz1], 'metal', SLATE);
  techo(ix0, ix1, iz0, iz1, t, 'metal', SLATE);
  // brick lift / tank tower
  caja(14.2, 18.8, ay, 22.85, 12.2, 16.6, 'ladrillo', BRICK);
  caja(14.1, 18.9, 22.85, 23.05, 12.1, 16.7, 'ladrillo', BAND);
  pano('frente', 14.2, 18.8, 22.3, 22.42, 12.18, 'ladrillo', BAND);

  // ---------- metal pergola over the left wing ----------
  const px0 = 0.6, px1 = 9.3, pz0 = 0.25, pz1 = 8.25, py = 22.3;
  for (let i = 0; i < 4; i++){
    const x = px0 + i * (px1 - px0 - 0.1) / 3;
    for (let j = 0; j < 3; j++){
      const z = pz0 + j * (pz1 - pz0 - 0.1) / 2;
      caja(x, x + 0.1, R, py, z, z + 0.1, 'metal', DARK);
    }
  }
  for (let j = 0; j < 3; j++){
    const z = pz0 + j * (pz1 - pz0 - 0.1) / 2;
    caja(px0, px1, py, py + 0.14, z, z + 0.1, 'metal', DARK);
  }
  for (let i = 0; i < 10; i++){
    const x = px0 + i * (px1 - px0 - 0.08) / 9;
    caja(x, x + 0.08, py + 0.1, py + 0.2, pz0, pz1, 'metal', DARK);
  }
  // glazed penthouse behind the pergola
  caja(1.4, 8.6, R, 21.9, 8.3, 14.5, 'ladrillo', BRICK);
  caja(1.2, 8.8, 21.9, 22.05, 8.1, 14.7, 'concreto', CAP);
  ventana('frente', 1.8, 8.2, R + 0.15, 21.6, 8.3, { vidrio: 0x74838a, marco: FRAME, nx: 5 });

  // ---------- terrace railings ----------
  baranda('frente', 0.5, 9.4, 20.3, 0.1, { alto: 0.5, color: DARK, cada: 1.1 });
  baranda('frente', 24.4, 28.9, 20.3, 9.1, { alto: 0.5, color: DARK, cada: 1.1 });
  baranda('der', 9.1, 18, 20.3, 28.9, { alto: 0.5, color: DARK, cada: 1.1 });

  // small rooftop box on the rear wing
  caja(16, 21, R, 22.2, 42, 47, 'ladrillo', BRICK);
  caja(15.9, 21.1, 22.2, 22.35, 41.9, 47.1, 'concreto', CAP);
}
