export const medidas = { ancho: 27.7, fondo: 16.1, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xcac3b5, CON2 = 0xbdb5a6, OSC = 0x2b2624, VID = 0x3d4852, VID2 = 0x4a4540;
  const NEG = 0x1d1e20, LAD = 0x8a5540, GRA = 0x8f8a82, MAD = 0xa8481f, MAD2 = 0x54301f, BLA = 0xe6e6e2;

  // horizontal strip of panes, with a heavier mullion every three
  function tira(cara, a0, a1, y0, y1, p, n, vidrio, signo){
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      ventana(cara, a0 + i * w, a0 + (i + 1) * w, y0, y1, p, {vidrio: vidrio, marco: OSC, grosor: 0.05, saliente: 0.05});
      if (i > 0 && i % 3 === 0){
        const c = a0 + i * w, q0 = signo < 0 ? p - 0.09 : p - 0.02, q1 = signo < 0 ? p + 0.02 : p + 0.09;
        if (cara === 'frente' || cara === 'fondo') caja(c - 0.08, c + 0.08, y0, y1, q0, q1, 'metal', OSC);
        else caja(q0, q1, y0, y1, c - 0.08, c + 0.08, 'metal', OSC);
      }
    }
  }

  // ---------- CORE AND ROOF ----------
  caja(1.9, 27.2, 0, 13.9, 1.5, 12.0, 'liso', OSC);
  caja(1.9, 26.1, 0, 13.9, 12.0, 14.2, 'liso', OSC);
  techo(1.95, 27.1, 1.55, 12.0, 13.92, 'concreto', 0x8d8a84);
  techo(1.95, 26.0, 12.0, 14.0, 13.92, 'concreto', 0x8d8a84);
  caja(22.6, 25.8, 13.85, 14.2, 5, 8.5, 'concreto', 0xa39d92);
  caja(9, 11, 13.85, 14.15, 6, 8, 'metal', 0x9a9c9c);
  caja(14, 16, 13.85, 14.15, 6, 8, 'metal', 0x9a9c9c);

  // top parapet
  caja(1.6, 27.4, 12.7, 14.3, 0.9, 1.6, 'concreto', CON);
  caja(1.6, 2.0, 12.7, 14.3, 1.6, 12.8, 'concreto', CON);
  caja(27.0, 27.4, 12.7, 14.3, 1.6, 12.1, 'concreto', CON);
  caja(1.6, 26.3, 12.7, 14.3, 14.0, 14.6, 'concreto', CON);

  // full height concrete piers
  caja(26.0, 27.4, 0, 12.7, 0.9, 3.2, 'concreto', CON);
  caja(26.0, 27.4, 0, 14.3, 11.3, 12.1, 'concreto', CON);
  caja(24.0, 26.3, 0, 14.3, 12.0, 14.6, 'concreto', CON);
  caja(1.6, 3.4, 0, 14.3, 12.8, 14.6, 'concreto', CON);

  // ---------- PROJECTING BANDS ----------
  const bandas = [[4.0, 5.0], [6.5, 8.2], [9.7, 11.4]];
  for (const b of bandas){
    caja(1.1, 21.9, b[0], b[1], 0.5, 1.6, 'concreto', CON);
    caja(1.1, 2.0, b[0], b[1], 1.6, 12.8, 'concreto', CON);
    caja(27.0, 27.65, b[0], b[1], 3.2, 11.3, 'concreto', CON);
    caja(3.4, 24.0, b[0], b[1], 14.1, 14.6, 'concreto', CON);
  }

  // ---------- STRIP WINDOWS ----------
  const pisos = [[5.0, 6.5], [8.2, 9.7]];
  for (const f of pisos){
    const g = f[0] < 6 ? VID2 : VID;
    caja(1.3, 21.85, f[0], f[1], 0.7, 1.6, 'liso', OSC);
    caja(1.3, 2.0, f[0], f[1], 1.6, 12.8, 'liso', OSC);
    tira('frente', 1.36, 21.8, f[0], f[1], 0.7, 16, g, -1);
    tira('izq', 0.76, 12.75, f[0], f[1], 1.3, 10, g, -1);
    tira('der', 3.25, 11.25, f[0], f[1], 27.2, 7, g, 1);
    tira('fondo', 3.45, 23.95, f[0], f[1], 14.2, 15, g, 1);
  }
  // top floor, set back behind its band
  tira('frente', 1.95, 21.85, 11.4, 12.7, 1.5, 15, VID, -1);
  tira('izq', 1.55, 12.0, 11.4, 12.7, 1.9, 9, VID, -1);
  caja(1.6, 2.0, 11.4, 12.7, 12.0, 12.8, 'concreto', CON);
  tira('der', 3.25, 11.25, 11.4, 12.7, 27.2, 7, VID, 1);
  tira('fondo', 3.45, 23.95, 11.4, 12.7, 14.2, 15, VID, 1);

  // weather stains on the upper band
  const manchas = [[3.9, 0.35, 1.3], [4.4, 0.2, 0.9], [7.1, 0.45, 1.4], [7.8, 0.25, 1.0], [10.1, 0.4, 1.2]];
  for (const m of manchas) pano('izq', m[0], m[0] + m[1], 11.38 - m[2], 11.38, 1.09, 'concreto', 0x8f887c);

  // rental signs
  aviso('izq', 11.65, 12.65, 8.4, 9.3, 1.235, 'SE ARRIENDA', {fondo: 0xcfcac6, tinta: 0xb02a2a});
  aviso('izq', 1.8, 2.8, 12.05, 12.4, 1.835, 'SE ARRIENDA', {fondo: 0xd8d8d4, tinta: 0x30343a});

  // ---------- GLAZED STAIR BAY ----------
  caja(21.9, 26.0, 0, 12.7, 1.3, 1.6, 'metal', OSC);
  const filas = [[4.1, 5.0, 0], [5.0, 6.5, 1], [6.5, 8.2, 0], [8.2, 9.7, 1], [9.7, 11.3, 0], [11.3, 12.7, 1]];
  for (const f of filas){
    const cortes = f[2] ? [21.95, 22.95, 23.95, 24.95, 25.97] : [21.95, 22.95, 24.95, 25.97];
    for (let i = 0; i < cortes.length - 1; i++)
      ventana('frente', cortes[i], cortes[i + 1], f[0], f[1], 1.3, {vidrio: VID, marco: OSC, grosor: 0.05});
    caja(21.9, 26.0, f[0] - 0.06, f[0] + 0.06, 1.18, 1.32, 'metal', OSC);
  }
  caja(23.88, 24.02, 5.05, 6.45, 1.2, 1.32, 'metal', MAD2);
  ventana('frente', 21.95, 22.5, 0.5, 4.05, 1.3, {vidrio: VID, marco: OSC, grosor: 0.05, ny: 3});
  ventana('frente', 25.68, 25.98, 0.5, 4.05, 1.3, {vidrio: 0x7d8788, marco: 0x8d8f8e, grosor: 0.04, ny: 2});

  // ---------- "EL PARQUE" STONE PORTAL ----------
  caja(22.5, 23.05, 0.5, 3.4, 0.5, 1.35, 'concreto', GRA);
  caja(25.15, 25.7, 0.5, 3.4, 0.5, 1.35, 'concreto', GRA);
  caja(22.5, 25.7, 3.4, 4.1, 0.5, 1.35, 'concreto', GRA);
  for (const y of [1.95, 3.38]){
    pano('frente', 22.5, 23.05, y, y + 0.03, 0.49, 'liso', 0x5e5a55);
    pano('frente', 25.15, 25.7, y, y + 0.03, 0.49, 'liso', 0x5e5a55);
  }
  aviso('frente', 23.3, 24.9, 3.58, 3.92, 0.485, 'EL PARQUE', {fondo: GRA, tinta: 0x25221f});
  // timber doors
  caja(23.05, 25.15, 0.5, 3.0, 1.2, 1.35, 'liso', MAD);
  caja(23.05, 25.15, 3.0, 3.4, 1.15, 1.35, 'liso', 0x2a211c);
  rejilla(23.1, 25.1, 2.72, 2.95, 7, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.19, 'vidrio', VID);
  }, {margenX: 0.03, margenY: 0.01});
  for (const x of [23.09, 24.93]){
    rejilla(x, x + 0.18, 0.7, 2.65, 1, 6, (a0, a1, y0, y1) => {
      pano('frente', a0, a1, y0, y1, 1.19, 'vidrio', VID);
    }, {margenX: 0.02, margenY: 0.03});
  }
  for (const x of [23.32, 24.12]){
    caja(x, x + 0.77, 0.52, 2.65, 1.14, 1.22, 'liso', 0xb8542a);
    rejilla(x + 0.1, x + 0.67, 1.65, 2.52, 3, 3, (a0, a1, y0, y1) => {
      pano('frente', a0, a1, y0, y1, 1.13, 'vidrio', VID);
    }, {margenX: 0.025, margenY: 0.025});
    pano('frente', x + 0.12, x + 0.65, 0.7, 1.05, 1.13, 'liso', 0x96401c);
    pano('frente', x + 0.12, x + 0.65, 1.15, 1.52, 1.13, 'liso', 0x96401c);
  }
  caja(24.03, 24.07, 1.35, 1.75, 1.08, 1.16, 'metal', 0xc0a060);
  caja(24.15, 24.19, 1.35, 1.75, 1.08, 1.16, 'metal', 0xc0a060);
  // alarm box and joint on the right pier
  caja(26.75, 26.92, 2.35, 2.7, 0.8, 0.92, 'metal', 0x9a3a30);
  pano('frente', 26.0, 27.4, 4.05, 4.09, 0.89, 'liso', 0x8f887c);

  // ---------- PLINTH AND STEPS ----------
  caja(0.6, 26.0, 0, 0.5, 0.45, 1.6, 'ladrillo', LAD);
  caja(14.2, 26.8, 0, 0.34, 0.1, 0.92, 'ladrillo', 0x9a654c);
  caja(14.2, 26.8, 0, 0.17, -0.25, 0.12, 'ladrillo', 0x9a654c);

  // ---------- FRONT GROUND FLOOR ----------
  tira('frente', 2.0, 21.8, 0.5, 3.9, 1.5, 12, 0x2e3032, -1);
  caja(8.9, 9.3, 0.5, 4.0, 1.3, 1.55, 'ladrillo', 0x6a3c30);
  caja(14.0, 14.4, 0.5, 4.0, 1.3, 1.55, 'ladrillo', 0x6a3c30);
  // concrete planters and terrace screens
  for (let i = 0; i < 6; i++){
    const x = 1.9 + i * 2.05;
    caja(x, x + 0.75, 0.5, 1.4, 0.5, 1.05, 'concreto', 0xaaa59a);
    caja(x + 0.06, x + 0.69, 1.38, 1.75, 0.56, 1.0, 'liso', 0x3f6335);
    if (i < 5){
      caja(x + 0.75, x + 2.05, 0.5, 0.62, 0.62, 0.7, 'metal', 0x9a9c9c);
      ventana('frente', x + 0.75, x + 2.05, 0.6, 1.55, 0.66, {vidrio: 0x6b4c3a, marco: MAD2, grosor: 0.05});
    }
  }
  for (let i = 0; i < 3; i++){
    const x = 14.7 + i * 2.35;
    caja(x, x + 1.8, 0.5, 0.62, 0.62, 0.72, 'liso', MAD2);
    ventana('frente', x, x + 1.8, 0.6, 1.95, 0.66, {vidrio: 0x4a4644, marco: MAD2, grosor: 0.07});
    aviso('frente', x + 0.5, x + 1.3, 1.15, 1.45, 0.59, 'ORSO', {fondo: 0x3a3634, tinta: 0xb9c4c6});
  }

  // front awnings
  const toldos = [[1.1, 7.6], [7.7, 14.1], [14.3, 21.5]];
  toldos.forEach((t, i) => {
    const xi = i === 0 ? 0.45 : t[0];
    cuad([xi, 3.2, -1.1], [t[1], 3.2, -1.1], [t[1], 4.25, 0.52], [t[0], 4.25, 0.52], 'liso', 0x2a2b2e);
    caja(xi, t[1], 3.12, 3.22, -1.16, -1.06, 'metal', BLA);
    caja(xi, t[1], 2.8, 3.13, -1.13, -1.09, 'liso', NEG);
    caja(t[0], t[1], 4.2, 4.38, 0.28, 0.52, 'liso', 0x34353a);
    // folding arms
    for (const x of [t[0] + 0.6, t[1] - 0.6])
      cuad([x, 3.12, -1.08], [x + 0.06, 3.12, -1.08], [x + 0.06, 4.02, 0.52], [x, 4.02, 0.52], 'metal', 0x55575a);
  });
  aviso('frente', 17.3, 20.3, 2.83, 3.1, -1.14, 'ORSO HELADERÍA', {fondo: NEG, tinta: 0xe8e8e8});
  aviso('frente', 9.4, 12.4, 2.83, 3.1, -1.14, 'CERVECERÍA', {fondo: NEG, tinta: 0xd8c79a});
  // BBC corner sign
  caja(1.2, 3.4, 4.3, 4.95, 0.36, 0.52, 'metal', 0x3a3a3c);
  aviso('frente', 1.22, 3.38, 4.32, 4.93, 0.35, 'BBC', {fondo: 0x2c2c2e, tinta: 0xd0d0d0});

  // ---------- LEFT FACADE: BEER TERRACE ----------
  caja(0.5, 1.95, 0, 0.5, 2.9, 8.9, 'ladrillo', LAD);
  caja(0.9, 1.95, 0, 0.5, 1.5, 2.9, 'ladrillo', 0x7b5a4c);
  caja(0.65, 0.95, 0, 0.33, 0.45, 2.9, 'concreto', 0x77706a);
  caja(0.4, 0.67, 0, 0.17, 0.45, 2.9, 'concreto', 0x77706a);
  tira('izq', 1.6, 5.2, 0.5, 3.9, 1.9, 3, 0x2e3032, -1);
  caja(1.8, 1.95, 0.5, 4.0, 5.2, 6.9, 'ladrillo', 0x6a3c30);
  tira('izq', 6.9, 8.85, 0.5, 3.9, 1.9, 2, 0x2e3032, -1);
  const pant = [[3.1, 4.8, 'CERVEZAS ARTESANALES'], [5.4, 6.9, 'CALIDAD MUNDIAL'], [7.4, 8.8, 'CERVEZAS ARTESANALES']];
  for (const s of pant){
    caja(0.55, 0.65, 0.48, 0.6, s[0], s[1], 'liso', MAD2);
    ventana('izq', s[0], s[1], 0.55, 2.1, 0.6, {vidrio: 0x55504a, marco: MAD2, grosor: 0.07});
    aviso('izq', s[0] + 0.15, s[1] - 0.15, 1.5, 1.9, 0.53, s[2], {fondo: 0x39322c, tinta: 0xd9c79c});
  }
  // barrels with flowers between the screens
  for (const z of [4.85, 6.93]){
    caja(0.62, 1.05, 0.5, 1.4, z, z + 0.44, 'liso', 0x5a3527);
    caja(0.6, 1.07, 0.7, 0.76, z - 0.02, z + 0.46, 'metal', 0x777777);
    caja(0.6, 1.07, 1.15, 1.21, z - 0.02, z + 0.46, 'metal', 0x777777);
    caja(0.6, 1.07, 1.4, 1.8, z - 0.02, z + 0.46, 'liso', 0x47703a);
    caja(0.68, 1.0, 1.78, 1.92, z + 0.06, z + 0.38, 'liso', 0xb8433f);
  }
  // side awning, mitred with the front one
  cuad([1.12, 4.25, 0.52], [1.12, 4.25, 8.8], [0.45, 3.2, 8.8], [0.45, 3.2, -1.1], 'liso', 0x2a2b2e);
  caja(0.42, 0.5, 3.12, 3.22, -1.1, 8.8, 'metal', BLA);
  caja(0.44, 0.48, 2.8, 3.13, -1.1, 8.8, 'liso', NEG);
  caja(0.92, 1.12, 4.2, 4.38, 0.5, 8.8, 'liso', 0x34353a);

  // ---------- LEFT FACADE: BLACK-FRAMED SHOPS ----------
  caja(0.8, 1.95, 0, 3.8, 8.9, 16.0, 'metal', NEG);
  caja(0.76, 1.95, 0, 0.45, 8.9, 16.0, 'ladrillo', LAD);
  caja(0.72, 1.95, 3.8, 3.98, 8.85, 16.05, 'metal', 0x6d7173);
  ventana('izq', 9.0, 10.3, 0.5, 3.65, 0.8, {vidrio: 0x59605f, marco: NEG, grosor: 0.08});
  ventana('izq', 10.3, 11.2, 0.45, 3.65, 0.8, {vidrio: 0x4c5252, marco: NEG, grosor: 0.1, ny: 2});
  ventana('izq', 11.2, 12.3, 0.5, 3.65, 0.8, {vidrio: 0x59605f, marco: NEG, grosor: 0.08});
  caja(0.76, 0.84, 0.5, 1.1, 9.1, 10.2, 'liso', 0xd5d8d4);
  ventana('izq', 12.35, 14.8, 1.15, 3.65, 0.8, {vidrio: 0x4b4744, marco: NEG, grosor: 0.07, nx: 4, ny: 4});
  caja(0.75, 0.84, 0.5, 1.12, 12.4, 14.75, 'liso', 0xa5483d);
  rejilla(12.45, 14.7, 0.54, 1.08, 8, 2, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 0.74, 'liso', 0x6e2f2a);
  }, {margenX: 0.07, margenY: 0.06});
  ventana('izq', 14.85, 15.9, 0.45, 3.1, 0.8, {vidrio: 0x3a3a3a, marco: NEG, grosor: 0.1, nx: 2, ny: 4});
  ventana('izq', 14.85, 15.9, 3.15, 3.65, 0.8, {vidrio: 0x59605f, marco: NEG, grosor: 0.06});
  aviso('izq', 9.6, 11.6, 4.1, 4.65, 1.085, 'GOGURT', {fondo: 0xb9b2a4, tinta: 0xffffff});

  // ---------- REAR GROUND FLOOR AND TERRACE ----------
  caja(1.9, 26.3, 0, 4.2, 14.1, 16.0, 'concreto', CON2);
  techo(2.0, 26.2, 14.6, 15.9, 4.22, 'ladrillo', 0x8d6a58);
  caja(1.9, 26.3, 4.2, 4.7, 15.8, 16.0, 'concreto', CON);
  caja(1.9, 2.1, 4.2, 4.7, 14.5, 15.8, 'concreto', CON);
  caja(26.1, 26.3, 4.2, 4.7, 14.5, 15.8, 'concreto', CON);
  baranda('fondo', 2.0, 26.2, 4.7, 15.9, {alto: 0.8, color: NEG, cada: 0.4});
  baranda('izq', 14.6, 15.8, 4.7, 2.0, {alto: 0.8, color: NEG, cada: 0.3});
  for (let i = 0; i < 6; i++)
    ventana('fondo', 4 + i * 3.4, 5.8 + i * 3.4, 2.2, 3.3, 16.0, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  pano('fondo', 24.3, 25.4, 0, 2.3, 16.02, 'metal', 0x4a4b4c);

  // ---------- RIGHT FACADE GROUND FLOOR ----------
  caja(26.8, 27.4, 0, 4.0, 3.2, 11.3, 'concreto', CON2);
  for (let i = 0; i < 4; i++)
    ventana('der', 3.7 + i * 1.5, 4.9 + i * 1.5, 1.6, 3.2, 27.4, {vidrio: VID2, marco: OSC, nx: 2});
  caja(27.35, 27.46, 0, 2.4, 9.9, 10.9, 'metal', 0x2c2c2e);
  caja(27.35, 27.6, 2.5, 2.62, 9.7, 11.1, 'concreto', CON);
}
