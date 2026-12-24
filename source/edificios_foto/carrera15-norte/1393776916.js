export const medidas = { ancho: 16.7, fondo: 29.6, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf0f1f2, GRIS = 0x687280, NEGRO = 0x1e2127, ZOC = 0x5d6470;
  const MARCO = 0x3a3e44, BRONCE = 0x5b4a42, CORT = 0xa9b2b8, OSC = 0x39434d, LOSA = 0x8b8f94;
  const X1 = 13.2, ZF = 0.7, YS = 3.4, YP = 12.4, YA = 13.7;
  const pisos = [4.65, 7.25, 9.85], HV = 1.3;

  // window split at irregular mullion positions
  const vent = (cara, cortes, y0, y1, p, vidrios) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana(cara, cortes[i], cortes[i + 1], y0, y1, p,
        { vidrio: vidrios[i % vidrios.length], marco: MARCO, grosor: 0.05, saliente: 0.06 });
    }
  };

  // ---------- Ground floor (recessed below the overhang) ----------
  caja(0.8, X1, 0, YS, ZF, 10, 'concreto', ZOC);
  caja(2.2, X1, 0, YS, 10, 16.8, 'concreto', ZOC);
  caja(0.8, X1, 0, YS, 16.8, 29.3, 'concreto', ZOC);

  // black painted band, front and left
  pano('frente', 0.8, 12.95, 1.95, YS, ZF - 0.02, 'liso', NEGRO);
  pano('frente', 3.45, 4.6, 1.75, 1.95, ZF - 0.02, 'liso', NEGRO);
  pano('frente', 7.15, 8.1, 1.75, 1.95, ZF - 0.02, 'liso', NEGRO);
  pano('frente', 11.3, 12.95, 1.75, 1.95, ZF - 0.02, 'liso', NEGRO);
  pano('izq', ZF, 10, 1.75, YS, 0.78, 'liso', NEGRO);

  // ground floor windows with barred side lights
  const bajos = [[1.0, 3.3], [4.7, 7.0], [8.57, 11.14]];
  for (const [a, b] of bajos) {
    const l = 0.32;
    ventana('frente', a, a + l, 1.95, 3.22, ZF - 0.02, { vidrio: 0x8d979c, marco: MARCO, grosor: 0.05, nx: 1, ny: 5 });
    ventana('frente', a + l, b - l, 1.95, 3.22, ZF - 0.02, { vidrio: 0x23282d, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1 });
    ventana('frente', b - l, b, 1.95, 3.22, ZF - 0.02, { vidrio: 0x8d979c, marco: MARCO, grosor: 0.05, nx: 1, ny: 5 });
    caja(a - 0.08, b + 0.08, 1.84, 1.95, ZF - 0.14, ZF, 'concreto', LOSA);
  }

  // ---------- Right-hand annex, two storeys high ----------
  caja(X1, 16.3, 0, 6.0, ZF, 29.3, 'concreto', GRIS);
  caja(X1, 16.3, 6.0, 6.12, ZF, ZF + 0.2, 'concreto', 0x4d545e);
  caja(16.1, 16.3, 6.0, 6.12, ZF + 0.2, 29.3, 'concreto', 0x4d545e);
  techo(X1, 16.1, ZF + 0.2, 29.3, 6.02, 'concreto', 0x7d7f80);
  ventana('frente', 13.55, 13.87, 1.95, 3.22, ZF, { vidrio: 0x8d979c, marco: MARCO, grosor: 0.05, nx: 1, ny: 5 });
  ventana('frente', 13.87, 15.63, 1.95, 3.22, ZF, { vidrio: 0x4a4038, marco: MARCO, grosor: 0.05, nx: 5, ny: 5 });
  ventana('frente', 15.63, 15.95, 1.95, 3.22, ZF, { vidrio: 0x8d979c, marco: MARCO, grosor: 0.05, nx: 1, ny: 5 });
  caja(13.45, 16.05, 1.84, 1.95, ZF - 0.12, ZF, 'concreto', LOSA);
  caja(16.16, 16.26, 0, 6.0, ZF - 0.1, ZF, 'metal', 0x25282c); // downpipe

  // ---------- Upper storeys ----------
  caja(0.4, X1, YS, YP, 0, 10, 'liso', BLANCO);
  caja(2.2, X1, YS, YP, 10, 16.8, 'liso', 0x353a42);
  caja(0.3, X1, YS, YP, 16.8, 29.3, 'liso', BLANCO);
  // dark line at the base of the overhang
  caja(0.38, X1, YS - 0.07, YS, -0.02, ZF, 'liso', 0x6a6c6c);
  caja(0.38, 0.8, YS - 0.07, YS, ZF, 10, 'liso', 0x6a6c6c);

  // textured grey tower and right-hand bay
  caja(6.67, 8.13, YS - 0.05, YP + 0.05, -0.14, 0.1, 'concreto', GRIS);
  pano('frente', 6.67, 8.13, 5.98, 6.01, -0.15, 'liso', 0x4c545f);
  caja(11.04, X1 + 0.03, YS - 0.03, YP, -0.04, 3.2, 'concreto', GRIS);

  // wall lamps
  for (const [x, z] of [[7.4, -0.14], [11.95, -0.04]]) {
    caja(x - 0.05, x + 0.05, 4.05, 4.35, z - 0.1, z, 'metal', 0x20242a);
    caja(x - 0.07, x + 0.07, 4.45, 4.58, z - 0.16, z, 'metal', 0x3b3a30);
    caja(x - 0.02, x + 0.02, 4.35, 4.45, z - 0.06, z, 'metal', 0x20242a);
  }

  // front windows: three storeys, three openings
  pisos.forEach((y, i) => {
    const claro = i === 1 ? 0x6f7e8b : CORT;
    vent('frente', [0.85, 1.2, 2.15, 2.95, 3.35], y, y + HV, 0, [claro, CORT, claro]);
    vent('frente', [4.75, 5.08, 6.3, 6.65], y, y + HV, 0, [claro]);
    vent('frente', [8.15, 8.43, 9.62, 10.87], y, y + HV, 0, [0xb7bfc4, 0xb7bfc4, i === 0 ? 0x7b8b9b : 0xb7bfc4]);
  });

  // ---------- Left side, front block ----------
  caja(0.29, 0.5, YS - 0.05, YP + 0.05, 2.65, 4.85, 'concreto', GRIS);
  for (const y of pisos) {
    vent('izq', [0.6, 1.0, 2.2, 2.6], y, y + HV, 0.4, [OSC, CORT, OSC]);
    vent('izq', [4.9, 5.3, 6.7], y, y + HV, 0.4, [OSC, CORT]);
  }
  ventana('izq', 4.6, 7.8, 2.65, 3.2, 0.78, { vidrio: 0x7d8a90, marco: 0xb9bcbd, nx: 3, ny: 1 });

  // ---------- Left recess with the entrance portico ----------
  for (const y of pisos) {
    ventana('izq', 11.0, 12.4, y, y + HV, 2.2, { vidrio: OSC, marco: NEGRO, nx: 2, ny: 1 });
    ventana('izq', 13.8, 15.6, y, y + HV, 2.2, { vidrio: OSC, marco: NEGRO, nx: 2, ny: 1 });
  }
  caja(1.1, 2.2, 0, 3.0, 12.4, 12.75, 'liso', BLANCO);
  caja(1.1, 2.2, 0, 3.0, 16.0, 16.35, 'liso', BLANCO);
  caja(1.1, 2.2, 2.6, 3.0, 12.75, 16.0, 'liso', BLANCO);
  caja(1.7, 2.2, 0, 0.15, 12.75, 16.0, 'concreto', LOSA);
  ventana('izq', 12.75, 16.0, 0.15, 2.6, 2.2, { vidrio: 0x2c343a, marco: MARCO, nx: 4, ny: 1 });
  caja(1.1, 1.3, 0, 2.2, 10, 12.4, 'liso', BLANCO);

  // ---------- Left side, rear block ----------
  caja(0.2, 0.4, YS - 0.05, YP + 0.05, 21.6, 23.8, 'concreto', GRIS);
  for (const y of pisos) {
    vent('izq', [18.2, 18.6, 20.0, 21.5], y, y + HV, 0.3, [OSC, CORT, OSC]);
    vent('izq', [23.9, 24.3, 25.7], y, y + HV, 0.3, [OSC, CORT]);
    ventana('izq', 26.8, 28.5, y, y + HV, 0.3, { vidrio: CORT, marco: MARCO, nx: 2, ny: 1 });
  }
  pano('izq', 16.8, 29.3, 1.75, YS, 0.78, 'liso', NEGRO);
  for (const z of [18.2, 21.8, 25.4]) {
    ventana('izq', z, z + 2.3, 1.95, 3.2, 0.78, { vidrio: OSC, marco: MARCO, nx: 3, ny: 1 });
  }

  // ---------- Right side, above the annex ----------
  pano('der', 9, 17.5, 6.0, YP, X1 + 0.02, 'liso', 0x353a42);
  for (const y of [pisos[1], pisos[2]]) {
    for (const z of [5.2, 10.0, 13.8, 19.2, 24.2]) {
      ventana('der', z, z + 2.4, y, y + HV, X1 + 0.02, { vidrio: z > 9 && z < 17 ? OSC : CORT, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // ---------- Back ----------
  caja(6.0, 7.5, YS, YP, 29.3, 29.4, 'concreto', GRIS);
  for (const y of pisos) {
    for (const [a, b] of [[1.2, 3.2], [3.9, 5.8], [7.7, 9.7], [10.4, 12.6]]) {
      ventana('fondo', a, b, y, y + HV, 29.3, { vidrio: CORT, marco: MARCO, nx: 3, ny: 1 });
    }
  }
  for (const [a, b] of [[1.4, 3.4], [4.6, 6.6], [8.2, 10.4], [13.8, 15.6]]) {
    ventana('fondo', a, b, 1.6, 3.0, 29.3, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- Glazed attic with bronze frames ----------
  const vA = 0x8a8f96;
  caja(0.5, X1 - 0.05, YP, YA, 0.1, 9.9, 'liso', BRONCE);
  caja(0.36, X1 + 0.05, YP - 0.02, YP + 0.08, -0.06, 10, 'metal', 0x4a4d52);
  caja(0.4, X1 + 0.03, YA, YA + 0.1, 0, 10, 'metal', 0x4a4340);
  techo(0.55, X1 - 0.1, 0.15, 9.85, YA + 0.12, 'concreto', 0x85827d);
  const fr = { vidrio: vA, marco: BRONCE, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 };
  ventana('frente', 0.55, 3.6, YP + 0.1, YA - 0.02, 0.1, fr);
  ventana('frente', 3.6, 6.6, YP + 0.1, YA - 0.02, 0.1, fr);
  ventana('frente', 8.2, 10.9, YP + 0.1, YA - 0.02, 0.1, fr);
  pano('frente', 10.9, X1 - 0.05, YP + 0.1, YA, 0.08, 'liso', 0x7a5038);
  for (let i = 0; i < 3; i++) {
    ventana('izq', 0.2 + i * 3.2, 3.4 + i * 3.2, YP + 0.1, YA - 0.02, 0.5, fr);
    ventana('der', 0.2 + i * 3.2, 3.4 + i * 3.2, YP + 0.1, YA - 0.02, X1 - 0.05, fr);
  }
  ventana('fondo', 1.5, 6.0, YP + 0.1, YA - 0.02, 9.9, fr);
  ventana('fondo', 7.0, 12.0, YP + 0.1, YA - 0.02, 9.9, fr);
  // glazed bay crowning the grey tower
  caja(6.6, 8.2, YP + 0.03, YA + 0.08, -0.18, 0.2, 'liso', BRONCE);
  caja(6.55, 8.25, YA + 0.08, YA + 0.18, -0.24, 0.3, 'metal', 0x4a4340);
  caja(6.6, 8.2, YP - 0.08, YP + 0.05, -0.2, 0.1, 'metal', 0x4a4d52);
  ventana('frente', 6.63, 8.17, YP + 0.1, YA + 0.04, -0.18, { vidrio: vA, marco: BRONCE, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1 });

  // ---------- Rear roofs, parapets and rooftop elements ----------
  techo(2.2, X1, 10, 16.8, YP + 0.02, 'concreto', 0x85827d);
  techo(0.3, X1, 16.8, 29.3, YP + 0.02, 'concreto', 0x85827d);
  caja(0.3, 0.5, YP, YP + 0.5, 16.8, 29.3, 'liso', BLANCO);
  caja(X1 - 0.2, X1, YP, YP + 0.5, 10, 29.3, 'liso', BLANCO);
  caja(0.5, X1 - 0.2, YP, YP + 0.5, 29.1, 29.3, 'liso', BLANCO);
  caja(0.5, 2.4, YP, YP + 0.5, 16.8, 17.0, 'liso', BLANCO);
  caja(2.2, 2.4, YP, YP + 0.5, 10, 16.8, 'liso', BLANCO);
  caja(5.2, 9.2, YP, 14.6, 12.0, 16.2, 'concreto', 0xb9babb); // stair and lift housing
  caja(5.1, 9.3, 14.6, 14.72, 11.9, 16.3, 'concreto', 0x77797b);
  ventana('izq', 13.2, 14.8, 13.1, 14.1, 5.2, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  caja(3.4, 4.2, YA + 0.1, 14.7, 4.2, 5.0, 'concreto', 0x9a9088); // chimney
  caja(3.3, 4.3, 14.7, 14.85, 4.1, 5.1, 'concreto', 0x5b5653);
}
