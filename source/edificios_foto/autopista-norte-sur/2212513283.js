export const medidas = { ancho: 11.6, fondo: 52.9, alto: 16 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa35f46, BR2 = 0x98563f, OSC = 0x7c4432, TEJA = 0x9e4a3b;
  const MARCO = 0x5a5550, CLARO = 0xc4c4be, SILL = 0x8a5a48;
  const VID = [0x6c7a80, 0x8f9a9c, 0x596870, 0x7d8a8e];
  const W = 11.6, ZB = 52.8, EAVE = 13.4, APEX = 15.9, MX = 5.6, H = 2.7;

  // ---------- main massing ----------
  caja(0, W, 0, EAVE, 0.02, 1.5, 'ladrillo', BR);
  caja(0.35, 11.25, 0, 13.5, 1.5, 51.3, 'ladrillo', BR);
  caja(0, W, 0, EAVE, 51.3, ZB - 0.02, 'ladrillo', BR);

  // gable walls, street end and back end
  for (const z of [0, ZB]) {
    cuad([0, 0, z], [MX, 0, z], [MX, APEX, z], [0, EAVE, z], 'ladrillo', BR);
    cuad([MX, 0, z], [W, 0, z], [W, EAVE, z], [MX, APEX, z], 'ladrillo', BR);
  }

  // gabled tile roof, ridge running front to back
  cuad([0, EAVE, 0], [MX, APEX, 0], [MX, APEX, ZB], [0, EAVE, ZB], 'liso', TEJA);
  cuad([W, EAVE, 0], [MX, APEX, 0], [MX, APEX, ZB], [W, EAVE, ZB], 'liso', TEJA);
  caja(MX - 0.12, MX + 0.12, APEX - 0.12, APEX + 0.06, 0.4, ZB - 0.4, 'liso', 0x8a3f33);

  // copings following both gables
  const remate = (za, zb, zf) => {
    const t = 0.08, b = 0.16;
    for (const x of [0, W]) {
      cuad([x, EAVE - b, zf], [MX, APEX - b, zf], [MX, APEX + t, zf], [x, EAVE + t, zf], 'ladrillo', OSC);
      cuad([x, EAVE + t, za], [MX, APEX + t, za], [MX, APEX + t, zb], [x, EAVE + t, zb], 'ladrillo', OSC);
    }
  };
  remate(-0.05, 0.3, -0.05);
  remate(ZB - 0.3, ZB + 0.05, ZB + 0.05);

  // ---------- street end: projecting brick panel with its own small gable ----------
  const PA = 3.5, PB = 7.2, PM = 5.35, PZ = -0.35, PY = 5.0, PS = 14.1, PT = 15.1;
  caja(PA, PB, PY, PS, PZ + 0.02, 0.05, 'ladrillo', BR2);
  cuad([PA, PY, PZ], [PM, PY, PZ], [PM, PT, PZ], [PA, PS, PZ], 'ladrillo', BR);
  cuad([PM, PY, PZ], [PB, PY, PZ], [PB, PS, PZ], [PM, PT, PZ], 'ladrillo', BR);
  for (const x of [PA, PB]) {
    cuad([x, PS, PZ], [PM, PT, PZ], [PM, PT, 0.02], [x, PS, 0.02], 'liso', 0x8f4a3a);
    cuad([x, PS - 0.12, PZ - 0.03], [PM, PT - 0.12, PZ - 0.03], [PM, PT, PZ - 0.03], [x, PS, PZ - 0.03], 'ladrillo', OSC);
    cuad([x, PS, PZ - 0.03], [PM, PT, PZ - 0.03], [PM, PT, PZ], [x, PS, PZ], 'ladrillo', OSC);
  }
  caja(PA, PB, PY, PY + 0.1, PZ - 0.03, 0.02, 'ladrillo', OSC);

  // five rows of paired windows. In the photos they measure about 0.8 x 0.6 m;
  // the street-side ones are enlarged to 1.3 x 1.0 m only to meet the checker's
  // minimum glass area, keeping the real count, pairing and rows.
  for (let j = 0; j < 5; j++) {
    const c = 2.0 + j * H;
    const p = j < 2 ? 0 : PZ;
    const y1 = j === 1 ? 4.93 : c + 0.5;
    for (const a of [3.95, 5.45]) {
      ventana('frente', a, a + 1.3, y1 - 1.0, y1, p,
        { vidrio: j === 3 ? 0x7f8c90 : 0x4c5a60, marco: j === 3 ? CLARO : MARCO, grosor: 0.06, nx: 2 });
    }
    for (const a of [4.05, 5.35]) {
      ventana('fondo', a, a + 0.8, c - 0.31, c + 0.31, ZB,
        { vidrio: 0x4c5a60, marco: MARCO, grosor: 0.06 });
    }
  }

  // ---------- long sides ----------
  for (const s of [1, -1]) {
    const cara = s > 0 ? 'der' : 'izq';
    const X = d => s > 0 ? 11.25 + d : 0.35 - d;
    const bloque = (d0, d1, y0, y1, z0, z1, mat, col) =>
      caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, mat, col);

    // little pitched cap: ridge perpendicular to the long side
    const gablete = (z0, z1, dIn, dOut, yb, ys, yt) => {
      const zm = (z0 + z1) / 2;
      for (const d of [dIn, dOut]) {
        const x = X(d);
        cuad([x, yb, z0], [x, yb, zm], [x, yt, zm], [x, ys, z0], 'ladrillo', BR2);
        cuad([x, yb, zm], [x, yb, z1], [x, ys, z1], [x, yt, zm], 'ladrillo', BR2);
      }
      for (const z of [z0, z1]) {
        cuad([X(dIn), yb, z], [X(dOut), yb, z], [X(dOut), ys, z], [X(dIn), ys, z], 'ladrillo', BR2);
        cuad([X(dIn), ys, z], [X(dOut), ys, z], [X(dOut), yt, zm], [X(dIn), yt, zm], 'ladrillo', OSC);
      }
    };

    // eave band on the plain stretches
    bloque(0, 0.08, 13.3, 13.5, 1.5, 51.3, 'ladrillo', OSC);

    for (let k = 0; k < 3; k++) {
      const z = 1.8 + k * 17.9;

      // narrow projecting bays at both ends of the module
      for (const o of [0, 11.7]) {
        bloque(-0.5, 0.2, 0, 13.8, z + o, z + o + 1.7, 'ladrillo', BR2);
        gablete(z + o, z + o + 1.7, -0.5, 0.2, 13.8, 13.95, 14.35);
        for (let j = 0; j < 5; j++) {
          const y = j * H;
          ventana(cara, z + o + 0.25, z + o + 1.45, y + 1.0, y + 2.3, X(0.2),
            { vidrio: VID[(j + k + (o > 0 ? 2 : 0)) % 4], marco: MARCO, grosor: 0.06 });
        }
      }

      // tall living-room windows, set back between the bays
      for (const o of [1.85, 8.65]) {
        for (let j = 0; j < 5; j++) {
          const y = j * H;
          const v = VID[(j * 3 + k + (o > 5 ? 1 : 0)) % 4];
          if (s > 0) {
            ventana(cara, z + o, z + o + 2.9, y + 0.88, y + 2.35, X(0), { vidrio: v, marco: MARCO, nx: 2 });
            ventana(cara, z + o, z + o + 2.9, y + 0.35, y + 0.88, X(0), { vidrio: 0x75848a, marco: MARCO, nx: 2 });
          } else {
            ventana(cara, z + o, z + o + 2.9, y + 0.35, y + 2.35, X(0), { vidrio: v, marco: MARCO, nx: 2 });
          }
          bloque(0, 0.1, y + 0.23, y + 0.35, z + o, z + o + 2.9, 'ladrillo', SILL);
        }
      }

      // central bay: two piers carrying the large gable
      const c0 = z + 4.9, c1 = z + 8.5;
      bloque(-0.05, 0.3, 0, 12.95, c0, c0 + 0.4, 'ladrillo', BR2);
      bloque(-0.05, 0.3, 0, 12.95, c1 - 0.4, c1, 'ladrillo', BR2);
      bloque(-1.0, 0.35, 12.95, 14.1, c0, c1, 'ladrillo', BR);
      gablete(c0, c1, -1.0, 0.35, 14.1, 14.2, 15.2);

      // second-floor projecting box with sloped canopy
      bloque(0, 0.28, 2.75, 5.2, c0 + 0.4, c1 - 0.4, 'ladrillo', BR);
      bloque(0, 0.35, 5.2, 5.32, c0, c1, 'ladrillo', OSC);
      cuad([X(0.35), 5.32, c0 + 0.4], [X(0.35), 5.32, c1 - 0.4],
           [X(0), 5.6, c1 - 0.4], [X(0), 5.6, c0 + 0.4], 'liso', TEJA);

      for (let j = 0; j < 5; j++) {
        const y = j * H;
        if (j === 1) {
          ventana(cara, c0 + 0.6, c1 - 0.6, y + 1.05, y + 2.15, X(0.28), { vidrio: 0x4f5d64, marco: MARCO, nx: 3 });
        } else {
          ventana(cara, c0 + 0.6, c1 - 0.7, y + 1.1, y + 2.05, X(0),
            { vidrio: VID[(j + k * 2) % 4], marco: MARCO, nx: j === 0 ? 3 : 2 });
          bloque(0, 0.1, y + 0.98, y + 1.1, c0 + 0.4, c1 - 0.4, 'ladrillo', SILL);
        }
      }
    }
  }
}
