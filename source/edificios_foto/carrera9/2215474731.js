export const medidas = { ancho: 8, fondo: 21.6, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8765a, LAD2 = 0xa9694f, CON = 0xa89f92, CON2 = 0xbdb3a4, OSC = 0x6f6a64;
  const L = 0.04, R = 7.96, V = -0.45, F = 15;

  // ---- Main volumes ----
  caja(L, R, 0, 3.15, 0.3, F, 'ladrillo', LAD2);
  caja(L, R, 3.15, 6.6, V, F, 'ladrillo', LAD);
  caja(L, R, 0, 3.0, F, 21.56, 'ladrillo', LAD2);
  techo(L, R, V, F, 6.62, 'concreto', 0x8f8a82);
  // corrugated roof over the low rear part
  inclinado(L, R, 3.25, F, 3.03, 21.56, 'metal', 0x9a9d9d);
  caja(L, R, 3.0, 3.12, 21.4, 21.58, 'concreto', CON);

  // ---- Ground floor: piers, lintel, plinth ----
  caja(L, 0.45, 0, 3.15, 0, 0.35, 'concreto', CON);
  caja(4.1, 4.5, 0, 3.15, 0, 0.35, 'concreto', CON);
  caja(4.5, 4.95, 0, 3.15, 0.04, 0.35, 'ladrillo', LAD2);
  caja(7.8, R, 0, 3.15, 0, 0.35, 'concreto', CON);
  caja(0.45, 4.1, 2.95, 3.15, 0.03, 0.35, 'concreto', CON);
  caja(4.95, 7.8, 2.95, 3.15, 0.03, 0.35, 'concreto', CON2);
  caja(0.45, 4.1, 0, 0.06, 0.02, 0.35, 'concreto', 0x99938a);
  caja(4.95, 7.8, 0, 0.06, 0.02, 0.35, 'concreto', 0x99938a);

  // left garage door: dark grey horizontal louvres in two leaves
  pano('frente', 0.45, 4.1, 0.06, 2.95, 0.27, 'metal', 0x4d5257);
  for (let i = 0; i < 17; i++) {
    const y = 0.14 + i * 0.163;
    caja(0.5, 4.05, y, y + 0.105, 0.2, 0.29, 'metal', 0x8b9095);
  }
  const post = [0.45, 2.24, 4.02];
  for (let i = 0; i < 3; i++) caja(post[i], post[i] + 0.08, 0.06, 2.95, 0.15, 0.3, 'metal', 0x6d7277);

  // right garage door: light grey roller shutter
  pano('frente', 4.95, 7.8, 0.06, 2.95, 0.24, 'metal', 0xa9abab);
  for (let i = 0; i < 22; i++) {
    const y = 0.16 + i * 0.125;
    caja(5.02, 7.73, y, y + 0.03, 0.21, 0.26, 'metal', 0x8f9293);
  }
  caja(4.95, 5.03, 0.06, 2.95, 0.15, 0.3, 'metal', 0x85888a);
  caja(7.72, 7.8, 0.06, 2.95, 0.15, 0.3, 'metal', 0x85888a);
  caja(4.95, 7.8, 0.06, 0.16, 0.18, 0.3, 'metal', 0x777a7c);

  // ---- Projecting slab edge, slightly stepped between halves ----
  caja(0, 4.0, 3.08, 3.28, V - 0.08, 0.35, 'concreto', CON);
  caja(4.0, 8, 3.12, 3.36, V - 0.12, 0.35, 'concreto', CON2);

  // ---- Upper floor windows: white frames, curtains, grilles ----
  const vent = [[1.1, 3.2, 4.2, 6.0], [4.85, 6.85, 4.25, 6.12]];
  for (let k = 0; k < 2; k++) {
    const a = vent[k][0], b = vent[k][1], c = vent[k][2], d = vent[k][3];
    ventana('frente', a, b, c, d, V, {vidrio: 0xaeb4b8, marco: 0xe4e3de, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
    // white security grille
    for (let i = 1; i < 12; i++) {
      const x = a + (b - a) * i / 12;
      caja(x - 0.011, x + 0.011, c, d, V - 0.09, V - 0.065, 'metal', 0xdcdcd8);
    }
    for (let j = 1; j < 5; j++) {
      const y = c + (d - c) * j / 5;
      caja(a, b, y - 0.012, y + 0.012, V - 0.1, V - 0.06, 'metal', 0xdcdcd8);
    }
    caja(a - 0.08, b + 0.08, c - 0.1, c, V - 0.12, V + 0.05, 'concreto', CON2);
    caja(a - 0.12, b + 0.12, d, d + 0.12, V - 0.02, V + 0.05, 'concreto', 0xa58272);
  }

  // joint between the two halves, and mortar stains
  caja(3.96, 4.03, 3.36, 6.55, V - 0.015, V + 0.05, 'concreto', 0x75523f);
  caja(4.03, 4.18, 3.36, 6.55, V - 0.02, V + 0.05, 'ladrillo', 0xc58a6d);
  caja(7.78, R, 3.36, 6.55, V - 0.02, V + 0.05, 'ladrillo', LAD2);
  caja(L, 0.2, 3.28, 6.45, V - 0.02, V + 0.05, 'ladrillo', LAD2);

  // ---- Concrete roof band and brick parapets ----
  caja(0, 4.0, 6.42, 6.62, V - 0.1, 0.1, 'concreto', CON);
  caja(4.0, 8, 6.52, 6.74, V - 0.15, 0.1, 'concreto', CON2);
  caja(L, 4.0, 6.6, 7.08, V, V + 0.15, 'ladrillo', LAD);
  caja(4.0, R, 6.6, 7.3, V, V + 0.15, 'ladrillo', LAD);
  caja(L, L + 0.15, 6.6, 7.0, V + 0.15, F, 'ladrillo', LAD2);
  caja(R - 0.15, R, 6.6, 7.1, V + 0.15, F, 'ladrillo', LAD2);
  caja(L + 0.15, R - 0.15, 6.6, 7.0, F - 0.15, F, 'ladrillo', LAD2);

  // ---- Rooftop: corrugated-sheet shed, column stubs, rebar ----
  caja(1.5, 3.9, 6.6, 7.4, 1.2, 4.2, 'ladrillo', LAD2);
  inclinado(1.35, 4.05, 7.4, 1.0, 7.78, 4.3, 'metal', 0xa3a8a8);
  caja(1.4, 4.0, 7.32, 7.44, 1.05, 1.2, 'metal', 0x858a8a);
  caja(1.5, 3.9, 7.4, 7.74, 4.05, 4.2, 'ladrillo', LAD2);
  for (let i = 0; i < 13; i++) {
    const x = 1.45 + i * 0.205;
    caja(x, x + 0.06, 7.1, 7.42, 1.02, 1.21, 'metal', 0x8e9393);
  }
  const stub = [5.5, 5.85, 6.3];
  for (let i = 0; i < 3; i++)
    caja(stub[i], stub[i] + 0.17, 6.6, 8.1 - i * 0.06, 0.5 + i * 0.7, 0.7 + i * 0.7, 'concreto', 0x9a7562);
  const reb = [[4.25, 0.3], [4.5, 0.3], [4.25, 0.55], [4.5, 0.55], [0.35, 0.3], [0.6, 0.3], [0.35, 0.55], [0.6, 0.55]];
  for (let i = 0; i < reb.length; i++) {
    const x = reb[i][0], z = reb[i][1];
    caja(x, x + 0.03, 6.6, 8.75 - (i % 3) * 0.2, z, z + 0.03, 'metal', 0x5b4a42);
  }
  caja(4.2, 4.58, 6.6, 7.35, 0.25, 0.63, 'concreto', CON);
  caja(0.3, 0.68, 6.6, 7.2, 0.25, 0.63, 'concreto', CON);

  // ---- Side party walls: exposed concrete frame ----
  for (let k = 0; k < 4; k++) {
    const z = 0.6 + k * 4.6;
    pano('izq', z, z + 0.3, 0, 6.6, 0.02, 'concreto', CON);
    pano('der', z, z + 0.3, 0, 6.6, 7.98, 'concreto', CON);
  }
  pano('izq', 0.35, F, 3.08, 3.3, 0.015, 'concreto', CON);
  pano('der', 0.35, F, 3.08, 3.3, 7.985, 'concreto', CON);
  pano('izq', 0.1, F, 6.4, 6.6, 0.015, 'concreto', CON);
  pano('der', 0.1, F, 6.4, 6.6, 7.985, 'concreto', CON);

  // ---- Back ----
  pano('fondo', L, R, 6.4, 6.6, F + 0.02, 'concreto', CON);
  pano('fondo', 3.9, 4.15, 3.25, 6.4, F + 0.02, 'concreto', CON);
  ventana('fondo', 1.2, 3.0, 4.2, 5.9, F, {vidrio: 0x7d8a92, marco: 0xd8d8d4, nx: 2, ny: 1});
  ventana('fondo', 5.0, 6.8, 4.2, 5.9, F, {vidrio: 0x7d8a92, marco: 0xd8d8d4, nx: 2, ny: 1});
  pano('fondo', 3.85, 4.15, 0, 3.0, 21.58, 'concreto', OSC);
}
