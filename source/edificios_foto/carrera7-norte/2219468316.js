export const medidas = { ancho: 22.7, fondo: 7.5, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x43474c, GRIS2 = 0x3b3f44, JUNTA = 0x24272a, NEGRO = 0x17181b;
  const MARCO = 0xb9bec0, VID = 0x5f6f72, BLANCO = 0xf2f3f3, PLATA = 0xc9cdd0;
  const H = 7.8, F = 0.2, G = 0.5;
  const L = z => 0.24 * z;
  const R = z => 20.8 + 0.26 * (z - 0.2);

  // vertical prism over a quadrilateral plan
  function prisma(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
  }
  // strip following the oblique left side, o0..o1 = inward offset
  function lado(z0, z1, y0, y1, o0, o1, mat, col){
    prisma([[L(z0) + o0, z0], [L(z0) + o1, z0], [L(z1) + o1, z1], [L(z1) + o0, z1]], y0, y1, mat, col);
  }

  // ---------- lettering made of strokes ----------
  const FU = {
    P: [[0,0,0,1,1,1,1,.42,0,.42]],
    E: [[1,0,0,0,0,1,1,1],[0,.5,.9,.5]],
    U: [[0,1,0,0,1,0,1,1]],
    G: [[1,1,0,1,0,0,1,0,1,.48,.5,.48]],
    O: [[.15,0,0,.15,0,.85,.15,1,.85,1,1,.85,1,.15,.85,0,.15,0]],
    T: [[0,1,1,1],[.5,1,.5,0]],
    D: [[0,0,0,1,.75,1,1,.75,1,.25,.75,0,0,0]],
    M: [[0,0,0,1,.5,.35,1,1,1,0]],
    C: [[1,1,.2,1,0,.8,0,.2,.2,0,1,0]],
    A: [[0,0,.5,1,1,0],[.2,.35,.8,.35]],
    S: [[1,1,.1,1,0,.85,0,.55,1,.45,1,.12,.9,0,0,0]],
    R: [[0,0,0,1,1,1,1,.48,0,.48],[.45,.48,1,0]],
    F: [[0,0,0,1,1,1],[0,.52,.85,.52]],
    I: [[.5,0,.5,1]],
    J: [[.9,1,.9,.12,.75,0,.1,0,0,.25]],
    e: [[0,.35,1,.35,1,.6,.85,.7,.15,.7,0,.55,0,.15,.15,0,.95,0]],
    p: [[0,-.32,0,.7,.85,.7,1,.55,1,.15,.85,0,0,0]]
  };
  function trazo(map, x1, y1, x2, y2, t, col){
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 1e-6) return;
    const h = t / 2, ux = dx / l * h, uy = dy / l * h;
    cuad(map(x1 - ux * .8 - uy, y1 - uy * .8 + ux), map(x1 - ux * .8 + uy, y1 - uy * .8 - ux),
         map(x2 + ux * .8 + uy, y2 + uy * .8 - ux), map(x2 + ux * .8 - uy, y2 + uy * .8 + ux), 'liso', col);
  }
  function texto(s, map, w, h, t, gap, col){
    const n = s.length, cw = (w - (n - 1) * gap) / n;
    for (let i = 0; i < n; i++){
      const x0 = i * (cw + gap) + t / 2, a = cw - t, b = h - t;
      FU[s[i]].forEach(q => {
        for (let k = 0; k + 3 < q.length; k += 2)
          trazo(map, x0 + q[k] * a, t / 2 + q[k + 1] * b, x0 + q[k + 2] * a, t / 2 + q[k + 3] * b, t, col);
      });
    }
  }
  const frente = (x, y, z) => (u, v) => [x + u, y + v, z];

  // heraldic shield: centre cx, bottom y, width w, height h
  function escudo(cx, y, w, h, z, leon){
    const capa = (k, zz, col) => {
      const a = w / 2 * k, m = y + h / 2, b = h / 2 * k;
      cuad([cx - a, m + b * .82, zz], [cx, m + b, zz], [cx, m - b * .25, zz], [cx - a * .92, m - b * .25, zz], 'liso', col);
      cuad([cx + a, m + b * .82, zz], [cx, m + b, zz], [cx, m - b * .25, zz], [cx + a * .92, m - b * .25, zz], 'liso', col);
      cuad([cx - a * .92, m - b * .25, zz], [cx, m - b * .25, zz], [cx, m - b, zz], [cx - a * .55, m - b * .7, zz], 'liso', col);
      cuad([cx + a * .92, m - b * .25, zz], [cx, m - b * .25, zz], [cx, m - b, zz], [cx + a * .55, m - b * .7, zz], 'liso', col);
    };
    capa(1, z, PLATA);
    capa(.9, z - .015, NEGRO);
    const m = (u, v) => [cx + u * w, y + v * h, z - .03], t = .045;
    const S = leon
      ? [[-.28,.52,-.12,.64],[-.12,.64,.1,.66],[.1,.66,.26,.52],[.26,.52,.28,.34],[.28,.34,.1,.16],
         [-.28,.52,-.3,.44],[-.3,.44,-.12,.42],[-.12,.42,-.2,.32],[-.2,.32,-.04,.28],[-.04,.56,.1,.46],[.1,.46,.08,.26],[.2,.48,.17,.28]]
      : [[-.3,.7,-.12,.78],[.3,.7,.12,.78],[-.3,.7,-.3,.45],[.3,.7,.3,.45],[-.3,.45,-.18,.42],[.3,.45,.18,.42],
         [-.12,.78,-.08,.25],[.12,.78,.08,.25],[-.08,.25,.08,.25]];
    S.forEach(s => trazo(m, s[0], s[1], s[2], s[3], t, PLATA));
    if (leon) texto('PEUGEOT', (u, v) => [cx - w * .36 + u, y + h * .76 + v, z - .03], w * .72, h * .08, h * .018, w * .025, PLATA);
  }

  // ---------- massing ----------
  prisma([[L(G) + .25, G], [R(G) - .04, G], [R(7.48) - .04, 7.48], [L(7.48) + .25, 7.48]], 0, 7.1, 'liso', GRIS2);
  cuad([L(G) + .25, 7.13, G], [R(G) - .05, 7.13, G], [R(7.4) - .05, 7.13, 7.4], [L(7.4) + .25, 7.13, 7.4], 'concreto', 0x8b8c8a);
  // front fascia
  prisma([[L(F), F], [R(F), F], [R(G), G], [L(G), G]], 6.1, H, 'liso', GRIS);
  // front piers
  prisma([[L(F), F], [1.9, F], [1.9, G], [L(G), G]], 0, 6.1, 'liso', GRIS);
  caja(5.0, 7.7, 0, 6.1, F, G, 'liso', GRIS);
  prisma([[18.6, F], [R(F), F], [R(G), G], [18.6, G]], 0, 6.1, 'liso', GRIS);
  // left side: corner return, fascia, end column, plinth
  lado(G, 1.15, 0, H, 0, .26, 'liso', GRIS);
  lado(1.15, 7.5, 6.7, 7.55, .03, .27, 'liso', GRIS);
  lado(6.95, 7.5, 0, 6.7, .03, .27, 'liso', GRIS);
  lado(1.15, 6.95, 0, .2, .03, .27, 'liso', GRIS2);
  // right and back parapets
  prisma([[R(G) - .25, G], [R(G), G], [R(7.5), 7.5], [R(7.5) - .25, 7.5]], 7.05, 7.7, 'liso', GRIS);
  prisma([[L(7.28) + .05, 7.28], [R(7.28) - .1, 7.28], [R(7.49) - .1, 7.49], [L(7.49) + .05, 7.49]], 7.05, 7.5, 'liso', GRIS2);
  // back party wall
  pano('fondo', 2.1, 22.6, 0, 7.05, 7.5, 'concreto', 0x85868a);

  // ---------- cladding joints ----------
  const zj = F - .012;
  [1.35, 2.65, 3.95, 5.2].forEach(y => {
    pano('frente', .06, 1.9, y - .012, y + .012, zj, 'liso', JUNTA);
    pano('frente', 5.0, 7.7, y - .012, y + .012, zj, 'liso', JUNTA);
    pano('frente', 18.6, 20.78, y - .012, y + .012, zj, 'liso', JUNTA);
    cuad([R(G) - .02, y - .012, G], [R(7.4) - .02, y - .012, 7.4], [R(7.4) - .02, y + .012, 7.4], [R(G) - .02, y + .012, G], 'liso', JUNTA);
  });
  pano('frente', .06, 20.78, 6.3, 6.325, zj, 'liso', JUNTA);
  [1.6, 5.55, 19.6].forEach(x => pano('frente', x - .01, x + .01, 0, 6.3, zj, 'liso', JUNTA));
  for (let i = 1; i < 8; i++) pano('frente', i * 2.6 - .01, i * 2.6 + .01, 6.32, H, zj, 'liso', JUNTA);
  for (let i = 1; i < 5; i++){
    const z = G + i * 1.4;
    cuad([R(z) - .02, 0, z], [R(z + .02) - .02, 0, z + .02], [R(z + .02) - .02, 7.05, z + .02], [R(z) - .02, 7.05, z], 'liso', JUNTA);
  }

  // ---------- main facade glazing ----------
  const op = { vidrio: VID, marco: MARCO, grosor: .07, saliente: .08 };
  const V = (a, b, y0, y1, nx) => ventana('frente', a, b, y0, y1, G - .01, Object.assign({ nx: nx || 1, ny: 1 }, op));
  // tall entrance bay
  V(1.9, 5.0, 4.45, 6.1, 1);
  V(1.9, 5.0, 3.6, 4.45, 1);
  V(1.9, 3.05, .3, 3.6, 1);
  V(3.05, 5.0, .3, 3.6, 1);
  caja(1.9, 5.0, 0, .3, .3, G, 'liso', GRIS2);
  caja(4.86, 5.0, .3, 6.1, .27, G, 'metal', MARCO);
  caja(1.9, 4.86, 3.55, 3.66, .34, G, 'metal', MARCO);
  caja(1.9, 4.86, 4.4, 4.5, .34, G, 'metal', MARCO);
  // large showroom window
  const cols = [7.7, 10.4, 13.1, 15.8, 18.6];
  for (let i = 0; i < 4; i++){
    V(cols[i], cols[i + 1], 4.3, 6.1, 1);
    V(cols[i], cols[i + 1], 3.55, 4.3, 1);
    if (i < 3) V(cols[i], cols[i + 1], .4, 3.55, 1);
  }
  V(15.8, 17.3, .4, 3.55, 2);
  V(17.3, 18.6, .4, 3.55, 1);
  caja(7.7, 18.6, 0, .4, .25, G, 'liso', GRIS2);
  caja(7.7, 18.46, 3.5, 3.61, .34, G, 'metal', MARCO);
  caja(7.7, 18.46, 4.25, 4.35, .34, G, 'metal', MARCO);
  caja(18.46, 18.6, .4, 6.1, .27, G, 'metal', MARCO);
  caja(10.34, 10.46, .4, 4.3, .36, G, 'metal', MARCO);
  caja(15.74, 15.86, .4, 4.3, .36, G, 'metal', MARCO);
  // door pulls
  caja(2.88, 2.92, 1.1, 1.9, .33, G, 'metal', 0xdadddd);
  caja(16.42, 16.46, 1.1, 1.9, .33, G, 'metal', 0xdadddd);
  caja(16.64, 16.68, 1.1, 1.9, .33, G, 'metal', 0xdadddd);
  // notice stickers
  pano('frente', 4.15, 4.72, 1.75, 2.15, .4, 'liso', 0xe8e9ea);
  for (let j = 0; j < 3; j++) pano('frente', 4.2, 4.67, 1.82 + j * .11, 1.86 + j * .11, .392, 'liso', 0x55585c);

  // ---------- steps ----------
  caja(1.35, 4.3, 0, .15, -.9, .32, 'concreto', 0x4b4d50);
  caja(1.65, 3.95, .15, .3, -.5, .32, 'concreto', 0x55575a);
  caja(15.6, 18.8, 0, .14, -.8, .27, 'concreto', 0x4b4d50);
  caja(15.6, 18.8, .14, .27, -.45, .27, 'concreto', 0x515356);
  caja(15.6, 18.8, .27, .4, -.1, .27, 'concreto', 0x585a5d);

  // ---------- oblique left side ----------
  lado(1.15, 6.95, .2, 6.7, .17, .26, 'vidrio', VID);
  [[.2, .28], [3.0, 3.1], [3.85, 3.95], [6.05, 6.13], [6.62, 6.7]].forEach(q =>
    lado(1.15, 6.95, q[0], q[1], .09, .24, 'metal', MARCO));
  [[1.15, 1.23], [6.87, 6.95]].forEach(q => lado(q[0], q[1], .2, 6.7, .09, .24, 'metal', MARCO));
  [2.9, 4.9].forEach(z => lado(z, z + .07, .28, 3.0, .1, .24, 'metal', MARCO));
  lado(4.0, 4.05, 3.1, 3.85, .1, .24, 'metal', MARCO);
  lado(4.0, 4.05, 6.13, 6.62, .1, .24, 'metal', MARCO);
  // advertising banner: u runs from the back to the front corner
  const lona = o => (u, v) => { const z = 6.85 - u; return [L(z) + o, 3.97 + v, z]; };
  const poli = (o, q, col) => { const m = lona(o); cuad(m(q[0], q[1]), m(q[2], q[3]), m(q[4], q[5]), m(q[6], q[7]), 'liso', col); };
  lado(1.25, 6.85, 3.97, 6.05, .075, .2, 'liso', 0x6a6da8);
  poli(.065, [0, 0, 5.6, 0, 5.6, .65, 0, .5], 0xc34a68);
  poli(.065, [2.6, .58, 5.6, .65, 5.6, 2.08, 3.5, 2.08], 0xb8749c);
  poli(.065, [0, .5, 1.3, .53, .9, 1.3, 0, 1.5], 0x3e5da0);
  poli(.055, [2.0, .5, 5.0, .5, 5.1, 1.05, 1.95, 1.0], 0x20242e);
  poli(.055, [2.5, 1.0, 4.95, 1.04, 4.5, 1.5, 3.1, 1.5], 0x2b3140);
  poli(.045, [2.75, 1.05, 4.6, 1.07, 4.35, 1.42, 3.15, 1.42], 0x6f7f99);
  poli(.045, [2.4, .32, 2.95, .32, 2.95, .8, 2.4, .8], 0x0e0f12);
  poli(.045, [4.2, .32, 4.75, .32, 4.75, .8, 4.2, .8], 0x0e0f12);
  poli(.045, [2.0, .82, 2.4, .8, 2.4, .88, 2.0, .92], 0xf0f0f0);
  const ml = lona(.04);
  texto('PEUGEOT', (u, v) => ml(.95 + u, 1.68 + v), 2.1, .22, .045, .08, BLANCO);
  trazo((u, v) => ml(u, v), .3, .22, 2.6, .22, .08, BLANCO);
  // side fascia lettering
  texto('CARCAICE', (u, v) => { const z = 5.6 - u; return [L(z) + .005, 6.95 + v, z]; }, 3.3, .36, .07, .1, PLATA);

  // ---------- fascia signs ----------
  escudo(1.05, 6.42, 1.02, 1.22, F - .04, true);
  function rotulo(s, x, y, w, h, t, gap){
    texto(s, frente(x + .025, y - .03, F - .025), w, h, t, gap, 0x1f2124);
    texto(s, frente(x, y, F - .07), w, h, t, gap, BLANCO);
  }
  rotulo('PEUGEOT', 1.95, 6.8, 4.95, .5, .095, .2);
  rotulo('Jeep', 8.1, 6.75, 2.2, .85, .17, .08);
  escudo(12.45, 6.55, .85, 1.0, F - .04, false);
  rotulo('RAM', 13.1, 6.82, 2.3, .5, .15, .1);
  rotulo('FIAT', 17.0, 6.5, 1.75, 1.08, .13, .07);
  // white lettering on the glass
  texto('DEMCAUTOS', frente(9.7, 4.85, .4), 6.5, .75, .13, .13, BLANCO);

  // ---------- totems and small elements ----------
  caja(.3, 1.3, 0, 2.7, -.3, F, 'liso', NEGRO);
  caja(.25, .3, 0, 2.7, -.3, F, 'liso', 0xe4e5e5);
  escudo(.8, 1.95, .5, .6, -.32, true);
  caja(19.1, 20.1, 0, 2.55, .05, F, 'liso', NEGRO);
  texto('Jeep', frente(19.18, 2.12, .035), .4, .17, .032, .02, BLANCO);
  texto('FIAT', frente(19.68, 2.1, .035), .32, .24, .03, .02, BLANCO);
  escudo(19.6, 1.5, .28, .34, .04, false);
  // yellow test-drive block
  caja(5.6, 7.4, 0, .46, 0, F, 'liso', NEGRO);
  aviso('frente', 5.95, 7.05, .24, .42, -.012, 'TEST DRIVE', { fondo: 0xd9b13a, tinta: 0x1a1a1a });
  pano('frente', 5.62, 5.93, .24, .42, -.012, 'liso', 0xd9b13a);
  pano('frente', 7.07, 7.38, .24, .42, -.012, 'liso', 0xd9b13a);
  // junction box and cameras
  caja(1.66, 1.9, 5.85, 6.15, .04, F, 'metal', 0x54585d);
  caja(1.45, 1.53, 4.82, 4.9, 0, F, 'metal', 0xe6e6e6);
  caja(18.85, 18.93, 3.5, 3.58, 0, F, 'metal', 0xe6e6e6);

  // floodlights on arms from the parapet
  [4.9, 11.7].forEach(x => {
    caja(x - .06, x + .06, 7.75, 7.86, .24, .44, 'metal', 0x25272a);
    cuad([x - .025, 7.82, .34], [x + .025, 7.82, .34], [x + .025, 8.32, -.8], [x - .025, 8.32, -.8], 'metal', 0x25272a);
    cuad([x, 7.79, .34], [x, 7.85, .34], [x, 8.35, -.8], [x, 8.29, -.8], 'metal', 0x25272a);
    caja(x - .17, x + .17, 8.2, 8.45, -1.0, -.76, 'metal', 0x2c2f33);
    caja(x - .2, x + .2, 8.45, 8.55, -1.02, -.74, 'metal', 0x2c2f33);
  });

  // ---------- roof equipment (below the parapet line from the street) ----------
  [[6, 4.6], [8, 4.6], [16.5, 4.9]].forEach(q => {
    caja(q[0], q[0] + 1.2, 7.1, 7.72, q[1], q[1] + .9, 'metal', 0xa9adae);
    techo(q[0] + .25, q[0] + .95, q[1] + .12, q[1] + .78, 7.735, 'metal', 0x4a4d50);
  });
  caja(11, 14, 7.1, 7.3, 3, 4.6, 'metal', 0x8f9496);
  techo(11.1, 13.9, 3.1, 4.5, 7.32, 'vidrio', 0x7f9096);
}
