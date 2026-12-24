export const medidas = { ancho: 76.6, fondo: 18.5, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab8163, LAD2 = 0xa0765a, PANEL = 0x54432f, NEGRO = 0x1d1e1f;
  const LAMA = 0x98a29c, OSCURO = 0x24282a, REMATE = 0x80604c, BAJANTE = 0x9a6c5a;
  const VID = [0x9eabb0, 0x7c898f, 0xb0babd, 0x68767d];
  const H = 16.7, HT = 16.1;
  const ZA = 4, ZB = 0;           // facade planes: left block set back, right block forward
  const XA = 2.8, XB = 36.4, XC = 73.7;
  const sill = j => 1.9 + 2.5 * j;
  const HV = 1.3;

  // ---------- massing ----------
  function volumen(x0, x1, z0, z1, col){
    caja(x0, x1, 0, HT, z0, z1, 'ladrillo', col);
    const t = 0.25;
    caja(x0, x1, HT, H - 0.08, z0, z0 + t, 'ladrillo', col);
    caja(x0, x1, HT, H - 0.08, z1 - t, z1, 'ladrillo', col);
    caja(x0, x0 + t, HT, H - 0.08, z0 + t, z1 - t, 'ladrillo', col);
    caja(x1 - t, x1, HT, H - 0.08, z0 + t, z1 - t, 'ladrillo', col);
    caja(x0, x1, H - 0.08, H, z0 - 0.03, z0 + t, 'ladrillo', REMATE);
    caja(x0, x1, H - 0.08, H, z1 - t, z1 + 0.03, 'ladrillo', REMATE);
    caja(x0, x0 + t, H - 0.08, H, z0 + t, z1 - t, 'ladrillo', REMATE);
    caja(x1 - t, x1, H - 0.08, H, z0 + t, z1 - t, 'ladrillo', REMATE);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, HT + 0.02, 'concreto', 0x77736c);
  }
  volumen(XA, XB, ZA, 18.3, LAD);
  volumen(XB, XC, ZB, 14, LAD);
  volumen(0.1, XA, ZA + 3.5, 16.5, LAD2);
  volumen(XC, 76.5, ZB + 3.5, 12.5, LAD2);

  // ---------- facade pieces ----------
  function vent(cara, a0, a1, j, p, nx, k){
    ventana(cara, a0, a1, sill(j), sill(j) + HV, p,
      {vidrio: VID[k % 4], marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: nx, ny: 1});
  }

  function celosia(a0, a1, j, p){
    const y0 = sill(j) + 0.05, y1 = sill(j) + HV - 0.05;
    pano('frente', a0, a1, y0, y1, p - 0.02, 'liso', OSCURO);
    caja(a0, a1, y0 - 0.05, y0, p - 0.12, p, 'metal', 0x4a4f4d);
    caja(a0, a1, y1, y1 + 0.05, p - 0.12, p, 'metal', 0x4a4f4d);
    const n = a1 - a0 > 1.8 ? 8 : 6, paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const c = a0 + paso * (i + 0.5);
      caja(c - 0.065, c + 0.065, y0, y1, p - 0.16, p, 'metal', LAMA);
    }
  }

  function reja(a0, a1, j, p){
    const nx = Math.round((a1 - a0) / 0.33);
    rejilla(a0, a1, sill(j), sill(j) + HV, nx, 4, (b0, b1, c0, c1, i, k) => {
      const z = p - 0.065, g = 0.025;
      if ((i + k) % 2 === 0)
        cuad([b0, c0, z], [b0 + g, c0, z], [b1, c1, z], [b1 - g, c1, z], 'liso', 0xd5d7d3);
      else
        cuad([b0, c1, z], [b0 + g, c1, z], [b1, c0, z], [b1 - g, c0, z], 'liso', 0xd5d7d3);
    });
  }

  // bay: wide window on alternate floors; below it, brown panel + half window + louvres
  function modulo(a0, a1, izquierda, p, conReja, s){
    const m = (a0 + a1) / 2, grande = a1 - a0 > 5;
    const n0 = izquierda ? a0 : m, n1 = izquierda ? m : a1;
    const nPan = grande ? 4 : 3, oPan = grande ? 3 : 4;
    const largo = grande ? 2.2 : 1.45;
    const l0 = izquierda ? a1 + 0.15 - largo : a0 - 0.05;
    for (let j = 0; j < 6; j++){
      if (j % 2 === 1){
        vent('frente', a0, m, j, p, izquierda ? nPan : oPan, s + j);
        vent('frente', m, a1, j, p, izquierda ? oPan : nPan, s + j + 1);
        pano('frente', n0, n1, sill(j - 1) + HV, sill(j), p - 0.02, 'liso', PANEL);
      } else {
        vent('frente', n0, n1, j, p, nPan, s + j + 1);
        celosia(l0, l0 + largo, j, p);
      }
    }
    if (conReja) reja(n0, n1, 0, p);
    // basement vents
    pano('frente', n0 + 0.1, n1 - 0.1, 0.55, 0.9, p - 0.02, 'liso', OSCURO);
    pano('frente', l0 + 0.1, l0 + largo - 0.1, 0.55, 0.9, p - 0.02, 'liso', OSCURO);
  }

  function chica(a0, p, s, conReja){
    for (let j = 0; j < 6; j += 2) vent('frente', a0, a0 + 1.35, j, p, 2, s + j);
    if (conReja) reja(a0, a0 + 1.35, 0, p);
  }

  function bajante(x, p, col){
    caja(x - 0.05, x + 0.05, 0, H - 0.5, p - 0.1, p, 'metal', col);
  }
  function junta(x, p){
    pano('frente', x, x + 0.035, 0, H - 0.1, p - 0.012, 'liso', 0x5c483a);
  }

  // ---------- left block (set back) ----------
  modulo(XA + 1.0, XA + 5.1, true, ZA, true, 0);
  bajante(XA + 5.65, ZA, 0x77675a);
  chica(XA + 7.1, ZA, 1, true);
  modulo(XA + 9.1, XA + 15.2, true, ZA, true, 2);
  bajante(XA + 15.65, ZA, BAJANTE);
  junta(XA + 16.6, ZA);
  modulo(XA + 18.3, XA + 24.4, false, ZA, true, 1);
  chica(XA + 25.5, ZA, 3, true);
  modulo(XA + 28.4, XA + 32.5, true, ZA, true, 0);

  // ---------- right block (forward) ----------
  modulo(XB + 1.0, XB + 7.1, false, ZB, false, 1);
  bajante(XB + 7.5, ZB, BAJANTE);
  junta(XB + 8.7, ZB);
  modulo(XB + 11.0, XB + 17.1, true, ZB, false, 3);
  chica(XB + 18.6, ZB, 0, false);
  modulo(XB + 21.2, XB + 27.3, false, ZB, false, 2);
  bajante(XB + 27.75, ZB, BAJANTE);
  chica(XB + 29.0, ZB, 2, false);
  modulo(XB + 32.1, XB + 36.2, false, ZB, false, 1);

  // roof drain outlets under the parapet
  for (let i = 0; i < 6; i++){
    const xa = XA + 3.4 + i * 5.4, xb = XB + 3.2 + i * 6.1;
    caja(xa, xa + 0.14, 16.15, 16.27, ZA - 0.12, ZA, 'liso', 0x3a332d);
    caja(xb, xb + 0.14, 16.15, 16.27, ZB - 0.12, ZB, 'liso', 0x3a332d);
  }
  // raised brick caps at the party joints
  caja(XA + 16.3, XA + 16.9, HT, 17.2, ZA, ZA + 1.2, 'ladrillo', REMATE);
  caja(XB + 8.4, XB + 9.0, HT, 17.2, ZB, ZB + 1.2, 'ladrillo', REMATE);

  // ---------- recessed end wings: slit windows ----------
  for (let j = 0; j < 6; j += 2){
    vent('frente', 1.75, 2.4, j, ZA + 3.5, 2, j + 1);
    vent('frente', XC + 0.6, XC + 1.25, j, ZB + 3.5, 2, j + 1);
    vent('izq', 11.6, 12.3, j, 0.1, 2, j);
    vent('der', 5.0, 5.7, j, 76.5, 2, j);
  }
  // windows toward the rear of the right side
  for (let j = 0; j < 6; j++) vent('der', 9.0, 11.6, j, 76.5, 3, j + 2);

  // ---------- back ----------
  function trasera(x0, x1, p, n){
    const paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const c = x0 + paso * (i + 0.5);
      if (i === 2){
        // stair core with entrance
        for (let j = 1; j < 6; j++) vent('fondo', c - 0.7, c + 0.7, j, p, 2, j);
        ventana('fondo', c - 1.0, c + 1.0, 0.05, 2.35, p,
          {vidrio: 0x5d6a70, marco: NEGRO, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1});
        caja(c - 1.4, c + 1.4, 2.55, 2.7, p, p + 0.18, 'concreto', 0x9a9489);
      } else {
        for (let j = 0; j < 6; j++){
          vent('fondo', c - 1.5, c + 1.5, j, p, 3, i + j);
          if (j % 2 === 1)
            pano('fondo', c - 1.5, c + 1.5, sill(j - 1) + HV, sill(j), p + 0.02, 'liso', PANEL);
        }
      }
    }
  }
  trasera(XA, XB, 18.3, 5);
  trasera(XB, XC, 14, 5);
}
