export const medidas = { ancho: 19.1, fondo: 25.9, alto: 31.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6350, BR2 = 0x8a5445, OSC = 0x2a2523, VID = 0x59666b;
  const BLANCO = 0xe4e6e4, CLARO = 0xc9c5bd, TECHO = 0x8b857c;
  const H = 28.0, P = 2.9;
  const base = f => 1.9 + P * f;
  const V = { vidrio: VID, marco: OSC, grosor: 0.08, saliente: 0.05 };
  const op = (nx, ny) => ({ vidrio: V.vidrio, marco: V.marco, grosor: V.grosor, saliente: V.saliente, nx: nx, ny: ny });

  // ---------- main volumes ----------
  caja(0, 4.1, 0, H, 3.0, 24.6, 'ladrillo', BR);
  caja(4.1, 13.2, 0, H, 2.0, 25.8, 'ladrillo', BR);
  caja(13.2, 17.3, 0, H, 2.6, 25.8, 'ladrillo', BR);
  caja(17.3, 18.3, 0, H - P, 6.5, 24.6, 'ladrillo', BR);
  // tall pier between the centre and the right bay
  caja(11.9, 13.2, 0, 29.5, 1.75, 4.2, 'ladrillo', BR2);

  // ---------- roof and parapets ----------
  techo(0.2, 4.1, 3.2, 24.4, H + 0.03, 'concreto', TECHO);
  techo(4.1, 13.2, 2.2, 25.6, H + 0.03, 'concreto', TECHO);
  techo(13.2, 17.1, 2.8, 25.6, H + 0.03, 'concreto', TECHO);
  techo(17.3, 18.1, 6.7, 24.4, H - P + 0.03, 'concreto', TECHO);
  const pt = 28.7;
  caja(0, 4.1, H, pt, 3.0, 3.25, 'ladrillo', BR);
  caja(4.1, 11.9, H, pt, 2.0, 2.25, 'ladrillo', BR);
  caja(13.2, 17.3, H, pt, 2.6, 2.85, 'ladrillo', BR);
  caja(0, 0.25, H, pt, 3.25, 24.35, 'ladrillo', BR);
  caja(17.05, 17.3, H, pt, 2.85, 25.55, 'ladrillo', BR);
  caja(0, 4.1, H, pt, 24.35, 24.6, 'ladrillo', BR);
  caja(4.1, 17.3, H, pt, 25.55, 25.8, 'ladrillo', BR);
  caja(4.1, 4.35, H, pt, 2.25, 3.0, 'ladrillo', BR);
  caja(4.1, 4.35, H, pt, 24.6, 25.55, 'ladrillo', BR);
  caja(18.1, 18.3, H - P, H - P + 0.8, 6.5, 24.6, 'ladrillo', BR);
  // lift and stair housing
  caja(6.2, 11.4, H, 30.6, 11.5, 17.0, 'ladrillo', BR2);
  caja(6.0, 11.6, 30.6, 30.8, 11.3, 17.2, 'concreto', 0xa59d8e);
  caja(12.2, 14.0, H, 29.6, 13.0, 15.0, 'concreto', 0xa59d8e);

  // ---------- white rooftop pergola ----------
  const yp = 30.0;
  for (const z of [2.45, 4.1, 5.8]) caja(0.3, 16.9, yp, yp + 0.12, z, z + 0.1, 'metal', BLANCO);
  for (let i = 0; i <= 20; i++) {
    const x = 0.3 + i * 0.826;
    caja(x, x + 0.08, yp + 0.12, yp + 0.22, 2.2, 6.1, 'metal', BLANCO);
  }
  for (let i = 0; i <= 5; i++) {
    const x = 0.35 + i * 3.26;
    caja(x, x + 0.1, H, yp, 5.8, 5.9, 'metal', BLANCO);
    caja(x, x + 0.1, H, yp, 4.1, 4.2, 'metal', BLANCO);
  }
  for (const x of [14.0, 15.4, 16.8]) caja(x, x + 0.1, yp, yp + 0.12, 5.8, 22.0, 'metal', BLANCO);
  for (let i = 0; i <= 16; i++) {
    const z = 6.9 + i * 0.93;
    caja(13.8, 17.1, yp + 0.12, yp + 0.22, z, z + 0.08, 'metal', BLANCO);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 9.6 + i * 3.05;
    caja(16.8, 16.9, H, yp, z, z + 0.1, 'metal', BLANCO);
    caja(14.0, 14.1, H, yp, z, z + 0.1, 'metal', BLANCO);
  }
  // raised gable frame over the pier
  for (const z of [2.45, 4.1, 5.8]) {
    cuad([10.4, yp + 0.05, z], [12.55, 31.4, z], [12.55, 31.52, z], [10.4, yp + 0.17, z], 'metal', BLANCO);
    cuad([12.55, 31.4, z], [14.7, yp + 0.05, z], [14.7, yp + 0.17, z], [12.55, 31.52, z], 'metal', BLANCO);
    caja(12.5, 12.6, yp, 31.45, z, z + 0.08, 'metal', BLANCO);
  }
  caja(12.5, 12.6, 31.4, 31.52, 2.4, 5.9, 'metal', BLANCO);
  for (const x of [11.45, 13.6]) caja(x, x + 0.08, 30.68, 30.8, 2.4, 5.9, 'metal', BLANCO);

  // ---------- main facade: left recessed strip ----------
  for (let f = 0; f < 9; f++) {
    const b = base(f);
    ventana('frente', 2.0, 3.9, b + 0.35, b + 2.55, 3.0, op(2, 2));
    pano('frente', 1.9, 4.0, b + 0.2, b + 0.33, 2.98, 'ladrillo', BR2);
  }
  // ---------- main facade: centre, paired windows ----------
  for (let f = 0; f < 8; f++) {
    const b = base(f);
    ventana('frente', 5.95, 8.4, b + 0.85, b + 2.5, 2.0, op(2, 1));
    ventana('frente', 8.7, 11.2, b + 0.85, b + 2.5, 2.0, op(2, 1));
    caja(5.85, 11.3, b + 0.7, b + 0.82, 1.93, 2.02, 'ladrillo', BR2);
  }
  pano('frente', 4.4, 11.6, base(8) + 0.2, base(8) + 0.3, 1.98, 'liso', 0x5b372d);
  ventana('frente', 10.5, 11.2, base(8) + 1.2, base(8) + 1.9, 2.0, op(1, 1));
  // basement vents
  for (const v of [[2.0, 3.9, 3.0], [6.0, 8.4, 2.0], [8.7, 11.2, 2.0], [13.7, 17.0, 2.6]]) {
    pano('frente', v[0], v[1], 1.0, 1.55, v[2] - 0.02, 'liso', 0x211d1b);
    for (let i = 1; i < 6; i++) {
      const x = v[0] + (v[1] - v[0]) * i / 6;
      caja(x - 0.02, x + 0.02, 1.0, 1.55, v[2] - 0.05, v[2], 'metal', OSC);
    }
  }

  // ---------- right corner: projecting glazed bays ----------
  ventana('frente', 13.6, 17.0, base(0) + 0.55, base(0) + 2.5, 2.6, op(3, 1));
  baranda('frente', 13.6, 17.0, base(0) + 0.55, 2.52, { alto: 1.95, color: OSC, cada: 0.28 });
  ventana('der', 3.0, 5.6, base(0) + 0.55, base(0) + 2.5, 17.3, op(2, 1));
  for (let f = 1; f < 6; f++) {
    const b = base(f);
    caja(13.35, 17.7, b - 0.2, b + 0.65, 1.65, 4.8, 'ladrillo', BR);
    caja(13.5, 17.55, b + 0.65, b + 2.45, 1.8, 4.65, 'liso', 0x3a322e);
    caja(13.4, 17.65, b + 2.45, b + 2.58, 1.7, 4.75, 'ladrillo', BR2);
    ventana('frente', 13.52, 17.53, b + 0.67, b + 2.43, 1.8, op(3, 1));
    ventana('der', 1.82, 4.63, b + 0.67, b + 2.43, 17.55, op(2, 1));
  }
  // upper floors, flush glazing and terrace slot
  ventana('frente', 13.5, 17.0, base(6) + 0.6, base(6) + 2.5, 2.6, op(3, 1));
  ventana('der', 3.0, 5.6, base(6) + 0.6, base(6) + 2.5, 17.3, op(2, 1));
  caja(13.35, 17.5, base(7) - 0.1, base(7) + 0.95, 2.2, 4.8, 'ladrillo', BR);
  ventana('frente', 13.5, 17.0, base(7) + 1.0, base(7) + 2.4, 2.6, op(3, 1));
  ventana('der', 3.0, 5.6, base(7) + 1.0, base(7) + 2.4, 17.3, op(2, 1));
  ventana('frente', 13.7, 17.0, base(8) + 0.7, base(8) + 2.4, 2.6, op(3, 1));
  ventana('der', 3.0, 5.6, base(8) + 0.7, base(8) + 2.4, 17.3, op(2, 1));

  // ---------- right side: stepped columns of bays ----------
  const zs = [[6.0, 9.4], [11.8, 15.2], [17.6, 21.0]];
  for (let f = 0; f < 8; f++) {
    const b = base(f);
    for (let k = 0; k < 3; k++) {
      const a = zs[k][0], c = zs[k][1];
      if (f === 0) {
        if (k !== 1) ventana('der', a + 0.7, c - 0.2, b + 0.6, b + 2.45, 18.3, op(2, 1));
        continue;
      }
      caja(17.4, 19.0, b - 0.2, b + 0.65, a, c, 'ladrillo', BR);
      caja(17.4, 18.85, b + 0.65, b + 2.45, a + 0.12, c - 0.12, 'liso', 0x3a322e);
      caja(17.4, 18.95, b + 2.45, b + 2.58, a + 0.05, c - 0.05, 'ladrillo', BR2);
      ventana('der', a + 0.15, c - 0.15, b + 0.67, b + 2.43, 18.85, op(3, 1));
      if (k === 0) ventana('frente', 17.75, 18.83, b + 0.67, b + 2.43, a + 0.12, op(1, 1));
    }
    ventana('der', 9.95, 11.25, b + 0.95, b + 2.35, 18.3, op(1, 1));
    ventana('der', 15.75, 17.05, b + 0.95, b + 2.35, 18.3, op(1, 1));
    ventana('der', 21.8, 23.6, b + 0.95, b + 2.35, 18.3, op(2, 1));
  }
  // penthouse, set back on the right side
  for (let i = 0; i < 4; i++) {
    ventana('der', 7.2 + i * 4.4, 10.4 + i * 4.4, base(8) + 0.4, base(8) + 2.5, 17.3, op(3, 1));
  }
  // side entrance
  ventana('der', 12.4, 14.6, 0.05, 2.6, 18.3, op(2, 1));
  caja(18.2, 19.05, 2.7, 2.95, 11.9, 15.1, 'concreto', 0xa59d8e);

  // ---------- left side: pale party wall with brick corner ----------
  caja(0, 0.06, 0, 0.3, 3.0, 24.6, 'concreto', 0x8f8a82);
  pano('izq', 5.2, 24.5, 0.3, 27.6, -0.02, 'liso', CLARO);
  for (let f = 1; f < 9; f++) pano('izq', 5.2, 24.5, base(f) - 0.12, base(f) + 0.08, -0.04, 'concreto', 0xaaa59c);

  // ---------- back ----------
  for (let f = 0; f < 9; f++) {
    const b = base(f);
    rejilla(4.7, 16.8, b + 0.85, b + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 25.8, op(2, 1));
    }, { margenX: 0.4, margenY: 0 });
    ventana('fondo', 1.2, 3.1, b + 0.85, b + 2.4, 24.6, op(2, 1));
  }

  // ---------- raised planter, low brick wall and fence ----------
  caja(0, 17.3, 0, 0.8, 0.25, 3.05, 'liso', 0x50603a);
  caja(17.3, 18.85, 0, 0.8, 0.25, 6.55, 'liso', 0x50603a);
  caja(0, 19.1, 0, 1.35, 0, 0.25, 'ladrillo', 0xa35a43);
  caja(18.85, 19.1, 0, 1.35, 0.25, 6.6, 'ladrillo', 0xa35a43);
  baranda('frente', 0.05, 19.05, 1.35, 0.12, { alto: 2.1, color: OSC, cada: 0.24 });
  baranda('der', 0.15, 6.5, 1.35, 18.97, { alto: 2.1, color: OSC, cada: 0.24 });
}
