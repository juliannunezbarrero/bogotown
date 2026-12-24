export const medidas = { ancho: 12.1, fondo: 12.0, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb4704f, BR2 = 0xa96849, AZ = 0x2b3a82, GR = 0x74756e, TEJA = 0xb8b4aa;
  const FASC = 0x8b8c86, BL = 0xdedcd4, VID = 0x7f8a8e, MAR = 0xcfcdc5, GAR = 0x8f8d86;
  const Z0 = 0.1, Z1 = 11.9;
  const op = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 };

  // Gabled block with a single-slope roof: (xa, ya) to (xb, yb), left to right
  function bloque(xa, xb, ya, yb) {
    const base = Math.min(ya, yb) - 0.2;
    caja(xa, xb, 0, base, Z0, Z1, 'ladrillo', BR);
    for (const z of [Z0, Z1]) {
      cuad([xa, base, z], [xb, base, z], [xb, yb, z], [xa, ya, z], 'ladrillo', BR);
    }
    pano('izq', Z0, Z1, base, ya, xa, 'ladrillo', BR);
    pano('der', Z0, Z1, base, yb, xb, 'ladrillo', BR);
  }
  // Thin roof slab with fascias
  function cubierta(xa, xb, ya, yb) {
    const t = 0.13;
    cuad([xa, ya + t, 0], [xb, yb + t, 0], [xb, yb + t, 12], [xa, ya + t, 12], 'concreto', GR);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 12], [xa, ya, 12], 'concreto', GR);
    for (const z of [0, 12]) {
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + t, z], [xa, ya + t, z], 'liso', FASC);
    }
    pano('izq', 0, 12, ya, ya + t, xa, 'liso', FASC);
    pano('der', 0, 12, yb, yb + t, xb, 'liso', FASC);
  }

  // Main volumes: split-level, right half is about half a storey higher
  bloque(0.12, 4.5, 7.3, 8.5);
  cubierta(0, 4.58, 7.27, 8.52);
  bloque(7.55, 11.98, 9.8, 8.6);
  cubierta(7.47, 12.1, 9.82, 8.57);

  // Central recessed core, two levels
  function nucleo(xa, xb, ye, yr, col) {
    caja(xa, xb, 0, ye, 1.5, 10.5, 'ladrillo', col);
    for (const x of [xa, xb]) {
      cuad([x, ye, 1.5], [x, ye, 10.5], [x, yr, 6.05], [x, yr, 5.95], 'ladrillo', col);
    }
    inclinado(xa, xb, ye + 0.1, 1.2, yr + 0.1, 6, 'concreto', TEJA);
    inclinado(xa, xb, yr + 0.1, 6, ye + 0.1, 10.8, 'concreto', TEJA);
    caja(xa, xb, ye - 0.06, ye + 0.1, 1.2, 1.52, 'liso', TEJA);
    caja(xa, xb, ye - 0.06, ye + 0.1, 10.48, 10.8, 'liso', TEJA);
    // tile ribs
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x = xa + (i + 0.5) * (xb - xa) / n;
      caja(x - 0.06, x + 0.06, ye + 0.06, ye + 0.16, 1.18, 1.5, 'liso', 0xd0ccc2);
      caja(x - 0.06, x + 0.06, ye + 0.06, ye + 0.16, 10.5, 10.82, 'liso', 0xd0ccc2);
    }
  }
  nucleo(4.5, 6.02, 7.15, 8.2, BR2);
  nucleo(6.02, 7.55, 8.4, 9.4, BR);

  // Horizontal blue bands on front or back planes
  function banda(xa, xb, y, z, frente) {
    if (frente) caja(xa, xb, y - 0.09, y + 0.09, z - 0.03, z + 0.02, 'liso', AZ);
    else caja(xa, xb, y - 0.09, y + 0.09, z - 0.02, z + 0.03, 'liso', AZ);
  }

  // Front, and inferred matching back
  for (const f of [true, false]) {
    const cara = f ? 'frente' : 'fondo';
    const zp = f ? Z0 : Z1;
    const zr = f ? 1.5 : 10.5;
    for (const y of [2.5, 5.0]) banda(0.12, 4.5, y, zp, f);
    for (const y of [1.3, 3.8, 6.3]) banda(7.55, 11.98, y, zp, f);

    // recess: staggered windows, filling most of each narrow bay
    ventana(cara, 4.72, 5.86, 5.3, 6.9, zr, op);
    ventana(cara, 4.72, 5.86, 2.95, 4.7, zr, op);
    ventana(cara, 4.72, 5.86, 0.65, 2.25, zr, op);
    ventana(cara, 6.16, 7.42, 6.6, 8.2, zr, op);
    ventana(cara, 6.16, 7.42, 4.3, 6.0, zr, op);
    banda(4.5, 6.02, 5.0, zr, f);
    banda(4.5, 6.02, 2.5, zr, f);
    banda(6.02, 7.55, 6.3, zr, f);

    // low brick volume filling the right half of the recess
    const a = f ? Z0 + 0.02 : 10.45, b = f ? 1.55 : Z1 - 0.02;
    caja(5.9, 7.6, 0, 3.86, a, b, 'ladrillo', BR);
    techo(5.9, 7.6, a, b, 3.87, 'concreto', GR);
    banda(5.9, 7.55, 3.78, f ? a : b, f);
    banda(5.9, 7.55, 1.3, f ? a : b, f);
    ventana(cara, 6.17, 7.27, 1.8, 3.25, f ? a : b, op);

    // downpipe in the recess
    const p0 = f ? 1.4 : 10.49, p1 = f ? 1.51 : 10.6;
    caja(4.54, 4.63, 0, 7.12, p0, p1, 'liso', BL);
  }

  // Long side facades
  const cols = [[0.6, 1.85], [3.7, 4.95], [6.55, 7.8], [9.95, 11.0]];
  function lateral(cara, p, suelo, alero) {
    const der = cara === 'der';
    const saliente = (z0, z1, y0, y1, g, mat, col) => {
      if (der) caja(p - 0.02, p + g, y0, y1, z0, z1, mat, col);
      else caja(p - g, p + 0.02, y0, y1, z0, z1, mat, col);
    };
    // floor bands
    for (const h of [2.5, 5.0]) saliente(Z0, Z1, suelo + h - 0.09, suelo + h + 0.09, 0.03, 'liso', AZ);
    if (suelo > 0.5) saliente(Z0, Z1, suelo - 0.09, suelo + 0.09, 0.03, 'liso', AZ);
    // upper storeys
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      for (const h of [3.35, 5.85]) {
        const chica = i === 3;
        ventana(cara, c[0], c[1], suelo + h + (chica ? 0.15 : 0), suelo + h + 1.3, p,
          { vidrio: chica ? 0x4b5558 : VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: chica ? 2 : 3, ny: 1 });
        saliente(c[0] - 0.05, c[1] + 0.05, suelo + h - 0.07 + (chica ? 0.15 : 0), suelo + h + (chica ? 0.15 : 0), 0.08, 'concreto', GAR);
      }
    }
    // ground floor: paired white doors and windows
    const puertas = [[1.65, 2.45], [2.65, 3.45], [8.05, 8.85], [9.0, 9.8]];
    for (const d of puertas) {
      saliente(d[0] - 0.06, d[1] + 0.06, suelo + 0.05, suelo + 2.16, 0.04, 'liso', 0xb9b6ad);
      saliente(d[0], d[1], suelo + 0.08, suelo + 2.1, 0.06, 'liso', 0xe6e3db);
      saliente(d[0] - 0.08, d[1] + 0.08, suelo - 0.02, suelo + 0.08, 0.1, 'concreto', GAR);
    }
    ventana(cara, 3.7, 4.95, suelo + 0.85, suelo + 2.1, p, op);
    ventana(cara, 6.55, 7.8, suelo + 0.85, suelo + 2.1, p, op);
    // utility meter boxes
    saliente(5.3, 5.65, suelo + 1.0, suelo + 1.45, 0.08, 'metal', 0xc8c8c2);
    saliente(5.8, 6.15, suelo + 1.0, suelo + 1.45, 0.08, 'metal', 0xc8c8c2);
    // eave gutter and downpipes
    saliente(0.02, 11.98, alero - 0.13, alero, 0.11, 'metal', 0x9a9b96);
    saliente(0.14, 0.24, 0, alero - 0.1, 0.1, 'liso', BL);
    saliente(11.76, 11.86, 0, alero - 0.1, 0.1, 'liso', BL);
  }
  lateral('der', 11.98, 1.3, 8.58);
  lateral('izq', 0.12, 0, 7.28);
}
