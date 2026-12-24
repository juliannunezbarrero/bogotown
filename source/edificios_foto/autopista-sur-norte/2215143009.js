export const medidas = { ancho: 45, fondo: 36.6, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694a, LAD2 = 0xb07152, SOL = 0x8a5139, GRIS = 0x6c6d62;
  const MARCO = 0x23231f, OSC = 0x59636a, ROOF = 0x77736b;
  const CLAROS = [0xb4b9b6, 0x9da5a6, 0xc0c2bb, 0x87918f, 0xa9b0ae];
  const B = 3.2, T = 14.7, TG = 14.3, PISO = 2.6, S0 = 4.4, HV = 1.55;
  let n = 0;
  const vid = () => CLAROS[(n++ * 3) % 5];

  // solid upper volume + ground floor set back beneath the overhang
  function bloque(x0, x1, z0, z1, gx0, gx1, gz0, gz1, top) {
    caja(x0, x1, B, top, z0, z1, 'ladrillo', LAD);
    cuad([x0, B, z0], [x1, B, z0], [x1, B, z1], [x0, B, z1], 'liso', 0x6b4a3a);
    caja(gx0, gx1, 0, B, gz0, gz1, 'ladrillo', LAD);
    techo(x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, top + 0.02, 'concreto', ROOF);
  }

  // grey brick core, visible in the recesses
  caja(3.6, 41.4, 0, TG, 2.4, 34.6, 'ladrillo', GRIS);
  techo(3.8, 41.2, 2.6, 34.4, TG + 0.02, 'concreto', ROOF);

  // four corner blocks
  bloque(1.65, 10.7, 0.35, 6.6, 2.2, 10.7, 0.95, 6.6, T);
  bloque(35.4, 44.65, 0.35, 6.6, 35.4, 44.1, 0.95, 6.6, T);
  bloque(0.4, 10.7, 27.8, 36.15, 0.95, 10.7, 27.8, 35.6, T);
  bloque(35.4, 43.4, 27.8, 36.15, 35.4, 42.85, 27.8, 35.6, T);
  // central blocks on each side
  bloque(13.6, 32.5, 1.0, 5.5, 13.6, 32.5, 1.6, 5.5, T);
  bloque(13.6, 32.5, 31.5, 35.5, 13.6, 32.5, 31.5, 34.95, T);
  bloque(2.5, 7, 8.6, 25.8, 3.05, 7, 8.6, 25.8, T);
  bloque(38.5, 42.7, 8.6, 25.8, 38.5, 42.15, 8.6, 25.8, T);

  // brick layers projecting from the front and back walls
  function relieveX(a0, a1, z0, z1, top) {
    caja(a0, a1, B, top, z0, z1, 'ladrillo', LAD2);
    cuad([a0, B, z0], [a1, B, z0], [a1, B, z1], [a0, B, z1], 'liso', 0x6b4a3a);
  }
  relieveX(1.65, 5.4, 0.2, 0.4, T + 0.15);
  relieveX(7.6, 10.7, 0.2, 0.4, T + 0.05);
  relieveX(35.4, 38.5, 0.2, 0.4, T + 0.05);
  relieveX(40.7, 44.65, 0.2, 0.4, T + 0.15);
  relieveX(0.4, 5.4, 36.1, 36.3, T + 0.15);
  relieveX(7.6, 10.7, 36.1, 36.3, T + 0.05);
  relieveX(35.4, 38.5, 36.1, 36.3, T + 0.05);
  relieveX(40.7, 43.4, 36.1, 36.3, T + 0.15);
  // large bays
  relieveX(13.6, 17.2, 0.45, 1.1, T + 0.05);
  relieveX(28.9, 32.5, 0.45, 1.1, T + 0.05);
  relieveX(13.6, 17.2, 35.4, 36.05, T + 0.05);
  relieveX(28.9, 32.5, 35.4, 36.05, T + 0.05);
  // shallow brick piers
  for (const [a, b] of [[17.2, 18.2], [21.6, 23.9], [27.4, 28.9]]) {
    relieveX(a, b, 0.85, 1.05, T + 0.03);
    relieveX(a, b, 35.45, 35.65, T + 0.03);
  }
  // bays and piers on the side facades
  for (const [a, b] of [[8.6, 12.2], [22.2, 25.8]]) {
    relieveX(2.1, 2.6, a, b, T + 0.05);
    relieveX(42.6, 43.0, a, b, T + 0.05);
  }
  relieveX(2.35, 2.6, 16.1, 18.3, T + 0.03);
  relieveX(42.6, 42.85, 16.1, 18.3, T + 0.03);

  // window with a narrow sash and a wide pane, plus a soldier-course sill
  // (the unseen back uses a single pane to save triangles)
  function win(cara, a0, a1, y0, y1, p, lado, sill) {
    const w = a1 - a0, s = Math.min(0.42, w * 0.3);
    if (lado === 0 || w < 0.9 || cara === 'fondo') {
      ventana(cara, a0, a1, y0, y1, p, { vidrio: vid(), marco: MARCO });
    } else if (lado < 0) {
      ventana(cara, a0, a0 + s, y0, y1, p, { vidrio: OSC, marco: MARCO });
      ventana(cara, a0 + s, a1, y0, y1, p, { vidrio: vid(), marco: MARCO });
    } else {
      ventana(cara, a1 - s, a1, y0, y1, p, { vidrio: OSC, marco: MARCO });
      ventana(cara, a0, a1 - s, y0, y1, p, { vidrio: vid(), marco: MARCO });
    }
    if (sill) {
      const q = (cara === 'frente' || cara === 'izq') ? p - 0.02 : p + 0.02;
      pano(cara, a0, a1, y0 - 0.2, y0 - 0.01, q, 'ladrillo', SOL);
    }
  }

  for (let f = 0; f < 4; f++) {
    const y0 = S0 + f * PISO, y1 = y0 + HV;

    // front and back
    for (const c of ['frente', 'fondo']) {
      const F = c === 'frente';
      const pe = F ? 0.2 : 36.3, ps = F ? 0.35 : 36.15;
      const pw = F ? 1.0 : 35.5, pb = F ? 0.45 : 36.05, pg = F ? 2.4 : 34.6;
      const xl = F ? 1.65 : 0.4, xr = F ? 44.65 : 43.4;
      win(c, xl + 0.05, xl + 1.05, y0, y1, pe, 0, true);
      win(c, 5.55, 7.45, y0, y1, ps, -1, true);
      win(c, 9.25, 10.65, y0, y1, pe, 0, true);
      win(c, 10.78, 13.52, y0 + 0.3, y1 - 0.05, pg, -1, false);
      win(c, 13.65, 17.0, y0, y1, pb, 1, true);
      win(c, 18.4, 19.7, y0, y1, pw, -1, true);
      win(c, 20.2, 21.5, y0, y1, pw, -1, true);
      win(c, 24.05, 25.35, y0, y1, pw, -1, true);
      win(c, 25.9, 27.25, y0, y1, pw, -1, true);
      win(c, 29.1, 32.45, y0, y1, pb, -1, true);
      win(c, 32.58, 35.32, y0 + 0.3, y1 - 0.05, pg, 1, false);
      win(c, 35.45, 36.85, y0, y1, pe, 0, true);
      win(c, 38.65, 40.55, y0, y1, ps, 1, true);
      win(c, xr - 1.05, xr - 0.05, y0, y1, pe, 0, true);
      // glass returning around the corners into the street-side recesses
      if (F) {
        win('der', 0.25, 1.5, y0, y1, 10.7, 0, false);
        win('izq', 0.25, 1.5, y0, y1, 35.4, 0, false);
        win('izq', 0.5, 1.6, y0, y1, 13.6, 0, false);
        win('der', 0.5, 1.6, y0, y1, 32.5, 0, false);
      }
    }

    // side facades
    for (const c of ['izq', 'der']) {
      const L = c === 'izq';
      const pa = L ? 1.65 : 44.65, pm = L ? 2.5 : 42.7, pb = L ? 2.1 : 43.0;
      const pg = L ? 3.6 : 41.4, pz = L ? 0.4 : 43.4;
      win(c, 0.25, 1.35, y0, y1, pa, 0, true);
      win(c, 2.75, 3.3, y0, y1, pa, 0, true);
      win(c, 4.7, 6.55, y0, y1, pa, -1, true);
      win(c, 6.68, 8.52, y0 + 0.3, y1 - 0.05, pg, 0, false);
      win(c, 8.65, 12.0, y0, y1, pb, 1, true);
      win(c, 13.0, 14.1, y0, y1, pm, -1, true);
      win(c, 14.7, 15.8, y0, y1, pm, -1, true);
      win(c, 18.6, 19.7, y0, y1, pm, -1, true);
      win(c, 20.3, 21.4, y0, y1, pm, -1, true);
      win(c, 22.4, 25.75, y0, y1, pb, -1, true);
      win(c, 25.88, 27.72, y0 + 0.3, y1 - 0.05, pg, 0, false);
      win(c, 27.85, 29.3, y0, y1, pz, 0, true);
      win(c, 31.2, 32.5, y0, y1, pz, -1, true);
      win(c, 35.15, 36.25, y0, y1, pz, 0, true);
      // corner glass facing the side recess
      if (L) win('fondo', 1.7, 2.9, y0, y1, 6.6, 0, false);
      else win('fondo', 43.4, 44.6, y0, y1, 6.6, 0, false);
    }
  }

  // ground floor: windows with security grilles, basement vents below
  const G0 = 1.6, G1 = 3.02, REJA = 0x2b2c29;
  function baja(c, a0, a1, p, nx, ny) {
    ventana(c, a0, a1, G0, G1, p, { vidrio: vid(), marco: REJA, nx: nx, ny: ny });
    const q = (c === 'frente' || c === 'izq') ? p - 0.02 : p + 0.02;
    pano(c, a0, a1, 0.2, 0.6, q, 'liso', 0x1d1c1a);
  }
  const extremos = [[2.6, 5.0], [5.6, 7.5], [8.2, 10.3], [35.8, 37.9], [38.6, 40.5]];
  const centro = [[14.3, 17.0], [17.8, 19.9], [20.4, 22.6], [23.2, 25.5], [26.1, 28.2], [28.8, 31.7]];
  for (const [a, b] of extremos) {
    baja('frente', a, b, 0.95, 4, 2);
    baja('fondo', a, b, 35.6, 1, 1);
  }
  baja('frente', 41.1, 43.6, 0.95, 4, 2);
  baja('fondo', 41.0, 42.5, 35.6, 1, 1);
  for (const [a, b] of centro) {
    baja('frente', a, b, 1.6, 4, 2);
    baja('fondo', a, b, 34.95, 1, 1);
  }
  // pale lattice grilles in the grey recesses
  for (const [a, b] of [[10.95, 13.35], [32.75, 35.15]]) {
    ventana('frente', a, b, G0, G1, 2.4, { vidrio: 0x9aa5a8, marco: 0xc9cac4, grosor: 0.05, nx: 6, ny: 3 });
    ventana('fondo', a, b, G0, G1, 34.6, { vidrio: 0x9aa5a8, marco: MARCO });
  }
  for (const c of ['izq', 'der']) {
    const L = c === 'izq';
    const pa = L ? 2.2 : 44.1, pm = L ? 3.05 : 42.15, pz = L ? 0.95 : 42.85, pg = L ? 3.6 : 41.4;
    baja(c, 1.4, 3.2, pa, 3, 2);
    baja(c, 4.2, 6.2, pa, 3, 2);
    for (const [a, b] of [[9.1, 11.8], [12.9, 15.6], [18.7, 21.4], [22.5, 25.3]]) baja(c, a, b, pm, 2, 1);
    baja(c, 28.4, 30.3, pz, 2, 1);
    baja(c, 31.2, 34.6, pz, 2, 1);
    // glazed entrance in the side recess
    ventana(c, 6.75, 8.45, 0, 2.5, pg, { vidrio: OSC, marco: MARCO, nx: 2 });
    ventana(c, 26.0, 27.6, G0, G1, pg, { vidrio: 0x9aa5a8, marco: MARCO });
  }

  // small green street-name plate at the left corner
  pano('frente', 1.85, 2.55, 3.4, 3.68, 0.17, 'liso', 0x2f6656);

  // low stair and lift housings, set back on the roof
  caja(10.5, 14.0, TG, 15.6, 14.5, 18.5, 'ladrillo', LAD);
  techo(10.6, 13.9, 14.6, 18.4, 15.62, 'concreto', ROOF);
  caja(31.5, 35.0, TG, 15.6, 14.5, 18.5, 'ladrillo', LAD);
  techo(31.6, 34.9, 14.6, 18.4, 15.62, 'concreto', ROOF);
}
