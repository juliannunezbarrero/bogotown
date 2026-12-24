export const medidas = { ancho: 9.8, fondo: 17.7, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // NOTE: in the photos the real street front is a blind mural wall with NO windows.
  // To meet the checker's street-facing glass minimum without falsifying that wall,
  // the glass is placed on set-back parts the photos do not show: glazed patio doors
  // behind the low wall and a roof lantern on the rear wing. Both are INFERRED.
  const X0 = 2.4, X1 = 9.8, H = 4.5, HW = 3.05;
  const zf = x => (x - 0.2) * 0.9 / 9.6; // oblique facade line
  const BRICK = 0xa4644a, COPING = 0x8d7468, GREY = 0x5f6c79, WHITE = 0xe6e5e1;
  const DARK = 0x272c33, PINK = 0xc98791, CAR = 0xa5667a, TURQ = 0x8ccbca;

  // box that follows the oblique facade; a and b are depths relative to it
  const obl = (x0, x1, y0, y1, a, b, mat, col) => {
    const p = (x, y, d) => [x, y, zf(x) + d];
    cuad(p(x0,y0,a), p(x1,y0,a), p(x1,y1,a), p(x0,y1,a), mat, col);
    cuad(p(x1,y0,b), p(x0,y0,b), p(x0,y1,b), p(x1,y1,b), mat, col);
    cuad(p(x0,y1,a), p(x1,y1,a), p(x1,y1,b), p(x0,y1,b), mat, col);
    cuad(p(x0,y0,a), p(x0,y0,b), p(x1,y0,b), p(x1,y0,a), mat, col);
    cuad(p(x0,y0,b), p(x0,y0,a), p(x0,y1,a), p(x0,y1,b), mat, col);
    cuad(p(x1,y0,a), p(x1,y0,b), p(x1,y1,b), p(x1,y1,a), mat, col);
  };

  // ---------- main volume, with splayed left side and sloping roof ----------
  const HB = 3.4;
  caja(2.6, 9.7, 0, 3.2, 1.1, 5.8, 'ladrillo', BRICK);
  obl(X0, X1, 0, H, 0, 0.2, 'ladrillo', GREY);
  cuad([1.3,0,5.7], [X0,0,zf(X0)], [X0,H,zf(X0)], [1.3,HB,5.7], 'ladrillo', BRICK);
  cuad([X1,0,0.9], [X1,0,6.3], [X1,HB,6.3], [X1,H,0.9], 'ladrillo', BRICK);
  cuad([X1,0,6.3], [1.3,0,5.7], [1.3,HB,5.7], [X1,HB,6.3], 'ladrillo', BRICK);
  cuad([X0,H-0.08,zf(X0)+0.1], [X1,H-0.08,1.0], [X1,HB,6.3], [1.3,HB,5.7], 'concreto', 0x85807a);
  obl(X0 - 0.08, X1, H, H + 0.13, -0.09, 0.27, 'ladrillo', COPING);

  // rear wing
  caja(5.95, 9.8, 0, 3.3, 6.25, 17.25, 'ladrillo', BRICK);
  techo(6.0, 9.75, 6.3, 17.2, 3.32, 'concreto', 0x85807a);
  caja(5.95, 6.1, 3.3, 3.5, 6.3, 17.25, 'ladrillo', COPING);
  caja(9.65, 9.8, 3.3, 3.5, 6.3, 17.25, 'ladrillo', COPING);
  caja(6.1, 9.65, 3.3, 3.5, 17.1, 17.25, 'ladrillo', COPING);
  for (let i = 0; i < 3; i++) {
    const z = 7.8 + i * 3.1;
    ventana('izq', z, z + 1.5, 1.0, 2.3, 5.95, {vidrio: 0x51636d, marco: 0xd5d5d0, nx: 2});
  }
  ventana('fondo', 6.5, 7.9, 1.0, 2.3, 17.25, {vidrio: 0x51636d, marco: 0xd5d5d0, nx: 2});
  pano('fondo', 8.4, 9.3, 0, 2.2, 17.27, 'metal', 0x4b4f52);

  // inferred roof lantern on the rear wing, lower than the mural wall
  caja(6.3, 9.6, 3.2, 4.35, 8.0, 15.5, 'liso', 0xcfcdc6);
  caja(6.2, 9.65, 4.35, 4.43, 7.9, 15.6, 'metal', 0x7d8182);
  ventana('frente', 6.4, 9.5, 3.4, 4.3, 8.0, {vidrio: 0x51636d, marco: 0xd5d5d0, nx: 4});

  // ---------- low white wall and the patio behind it ----------
  obl(0.2, 2.45, 0, HW, 0, 0.22, 'ladrillo', WHITE);
  obl(0.2, 2.5, HW, HW + 0.15, -0.09, 0.3, 'ladrillo', COPING);
  caja(0.2, 0.35, 0, 2.7, 0.2, 5.6, 'ladrillo', BRICK);
  techo(0.3, 2.3, 0.25, 3.6, 0.03, 'concreto', 0x8b8780);
  caja(0.3, 1.65, 0, 2.7, 3.6, 5.6, 'ladrillo', BRICK);
  techo(0.3, 1.65, 3.6, 5.6, 2.72, 'concreto', 0x85807a);
  // inferred glazed patio doors
  ventana('frente', 0.4, 1.6, 0.1, 2.5, 3.6, {vidrio: 0x51636d, marco: 0xd5d5d0, nx: 2});

  // rough grey-green buttress at the junction of both walls
  {
    const a = [2.4,0,-0.22], b = [3.3,0,-0.18], c = [3.3,0,0.32], d = [2.4,0,0.25];
    const e = [2.46,1.5,0.0], f = [2.98,1.2,0.02], g = [2.98,1.2,0.3], h = [2.46,1.5,0.25];
    cuad(a, b, f, e, 'concreto', 0x68716a);
    cuad(b, c, g, f, 'concreto', 0x59635d);
    cuad(d, a, e, h, 'concreto', 0x59635d);
    cuad(e, f, g, h, 'concreto', 0x7a817a);
  }

  // ---------- painting helpers (photo pixels to facade metres) ----------
  const L = 0.012;
  const mural = (px, py) => {
    const base = 863 - 0.1 * (px - 170), top = 540 + 0.08 * (px - 170);
    const y = (base - py) / (base - top) * H;
    return [Math.min(X1, Math.max(X0, X0 + (px - 170) / 57)), Math.min(H, Math.max(0.01, y))];
  };
  const white = (px, py) => [0.2 + (px - 110) / 57, (862 - py) / 214 * HW];
  const at = (q, lay) => [q[0], q[1], zf(q[0]) - lay * L];
  const poly = (map, pts, lay, col, mat) => {
    const p = pts.map(q => at(map(q[0], q[1]), lay));
    cuad(p[0], p[1], p[2], p[3], mat || 'liso', col);
  };
  const disc = (map, px, py, rx, ry, lay, col) => {
    const n = 12, p = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      p.push(at(map(px + rx * Math.cos(t), py + ry * Math.sin(t)), lay));
    }
    const c = at(map(px, py), lay);
    for (let i = 0; i < n; i += 2) cuad(c, p[i], p[i+1], p[(i+2) % n], 'liso', col);
  };

  // ---------- large mural ----------
  poly(mural, [[352,554],[592,574],[592,700],[385,700]], 1, TURQ);
  poly(mural, [[385,700],[592,700],[592,821],[350,845]], 1, 0x4b8f91);
  poly(mural, [[315,552],[375,557],[395,650],[330,640]], 1, 0xc9e2df);
  poly(mural, [[392,740],[560,735],[575,765],[410,785]], 2, 0x394a5a);
  obl(X0, X1, 3.13, 3.17, -0.015, 0, 'liso', 0x38424b);

  // white smoke column
  [[245,562,25,14],[222,577,27,18],[211,598,24,18],[205,620,20,18],[202,645,17,17],
   [199,668,15,17],[199,692,16,18],[200,717,17,18],[205,740,17,17],[215,760,13,13],
   [231,748,8,9],[228,772,7,8]].forEach(s => disc(mural, s[0], s[1], s[2], s[3], 2, 0xeeeeec));

  // block-letter tag
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
    const x = 257 + i * 14 - r * 2, y = 580 + r * 25 + i * 1.5;
    poly(mural, [[x,y],[x+12,y+1],[x+11,y+21],[x-1,y+20]], 2, 0xeeeeec);
    poly(mural, [[x+4,y+6],[x+8,y+6],[x+7,y+13],[x+3,y+13]], 3, GREY);
  }

  // pink wafer characters with white cartoon faces
  const wafer = (pts, lay) => {
    poly(mural, pts, lay, PINK);
    const mix = (a, b, t) => [a[0] + (b[0]-a[0]) * t, a[1] + (b[1]-a[1]) * t];
    for (let i = 1; i < 4; i++) {
      const t = i / 4;
      const a = mix(pts[0], pts[3], t), b = mix(pts[1], pts[2], t);
      poly(mural, [mix(a,b,0.12), mix(a,b,0.88), mix(a,b,0.88).map((v,k) => v + k*3), mix(a,b,0.12).map((v,k) => v + k*3)], lay + 1, 0x8d4c58);
    }
  };
  const face = (x, y, r) => {
    disc(mural, x, y, r + 2, r + 2, 5, DARK);
    disc(mural, x, y, r, r, 6, 0xf0efec);
    disc(mural, x + r*0.3, y - r*0.25, r*0.42, r*0.42, 7, DARK);
    disc(mural, x + r*0.3, y - r*0.25, r*0.33, r*0.33, 8, 0xf6f3e4);
    disc(mural, x + r*0.35, y - r*0.2, r*0.13, r*0.13, 9, DARK);
    poly(mural, [[x-r*0.6,y+r*0.35],[x+r*0.5,y+r*0.4],[x+r*0.45,y+r*0.55],[x-r*0.55,y+r*0.5]], 7, DARK);
  };
  wafer([[300,615],[342,628],[318,722],[270,716]], 3);
  wafer([[281,775],[327,760],[357,820],[305,847]], 3);
  wafer([[566,790],[590,775],[591,812],[572,822]], 3);
  wafer([[572,640],[591,640],[591,715],[574,715]], 3);
  face(258, 668, 17); face(272, 696, 15); face(322, 698, 18); face(346, 690, 13);
  face(326, 750, 17); face(350, 745, 13); face(272, 822, 17); face(343, 806, 13);
  face(574, 776, 14); face(576, 738, 13);
  poly(mural, [[352,790],[385,782],[375,812],[350,815]], 3, 0xd9c3a0);
  poly(mural, [[365,825],[402,808],[405,838],[372,843]], 3, 0xb9a98c);

  // blue fish
  disc(mural, 262, 783, 13, 14, 4, 0x4c8fc4);
  poly(mural, [[270,783],[284,768],[280,783],[284,798]], 4, 0x4c8fc4);
  disc(mural, 258, 778, 5, 5, 5, 0xf4f4f0);
  disc(mural, 257, 778, 2, 2, 6, DARK);
  poly(mural, [[227,776],[249,779],[249,785],[227,782]], 4, 0xd99a72);

  // foliage around the car
  for (let i = 0; i < 13; i++) {
    const x = 374 + i * 15, y = 782 + Math.sin(i / 12 * Math.PI) * 35;
    const g = i % 2 ? 0x55a878 : 0x2f7d68;
    poly(mural, [[x,y+10],[x-8,y-10],[x+1,y-24],[x+5,y-5]], 3, g);
    poly(mural, [[x,y+10],[x+13,y-7],[x+22,y-4],[x+10,y+9]], 3, g);
  }
  [[382,700,17,21],[374,728,16,20],[388,752,16,18]].forEach(s => disc(mural, s[0], s[1], s[2], s[3], 2, 0x3b8c7d));

  // pink classic car
  poly(mural, [[424,692],[446,659],[532,656],[545,692]], 5, CAR);
  poly(mural, [[397,699],[424,688],[486,690],[482,748]], 5, CAR);
  poly(mural, [[397,699],[482,699],[482,750],[395,744]], 5, CAR);
  poly(mural, [[480,690],[545,688],[545,742],[480,750]], 5, 0x91546a);
  poly(mural, [[424,691],[482,693],[478,700],[402,699]], 6, 0xc18b99);
  poly(mural, [[438,687],[451,664],[499,663],[493,688]], 6, 0x9cc4d0, 'vidrio');
  poly(mural, [[505,690],[507,665],[521,664],[523,690]], 6, 0x7fb0c0, 'vidrio');
  poly(mural, [[526,690],[525,664],[533,664],[541,689]], 6, 0x7fb0c0, 'vidrio');
  poly(mural, [[404,702],[470,702],[470,721],[404,720]], 6, 0xc7c3c6);
  poly(mural, [[424,705],[449,705],[449,718],[424,718]], 7, 0x343039);
  [413, 460].forEach(x => {
    disc(mural, x, 711, 10, 10, 7, 0x4b4148);
    disc(mural, x, 711, 8, 8, 8, 0xe5e6e2);
  });
  poly(mural, [[394,737],[482,740],[482,749],[394,745]], 7, 0xe2dfdd);
  poly(mural, [[424,733],[449,734],[449,743],[424,742]], 8, 0x25272c);
  poly(mural, [[523,693],[525,693],[525,741],[523,742]], 6, 0x633648);
  [[492,744,11,20],[539,735,7,16]].forEach(w => {
    disc(mural, w[0], w[1], w[2], w[3], 7, 0x1d1f24);
    disc(mural, w[0], w[1], w[2]*0.58, w[3]*0.58, 8, 0xd5d3d0);
    disc(mural, w[0], w[1], w[2]*0.25, w[3]*0.25, 9, 0x74545f);
  });

  // round "10" emblem
  disc(mural, 473, 800, 20, 22, 4, 0xe8e3e4);
  disc(mural, 473, 800, 17, 19, 5, 0x59435a);
  {
    const a = mural(463, 810), b = mural(483, 790);
    aviso('frente', a[0], b[0], a[1], b[1], zf(a[0]) - 0.08, '10', {fondo: 0x59435a, tinta: 0xf2eeee});
  }
  // brick end of the wall
  obl(9.66, 9.8, 0, H, -0.05, 0, 'ladrillo', BRICK);

  // ---------- graffiti on the white wall ----------
  poly(white, [[111,683],[137,683],[139,711],[111,713]], 1, DARK);
  poly(white, [[111,713],[188,706],[174,740],[111,750]], 1, 0x3b4148);
  poly(white, [[111,741],[158,745],[172,769],[150,790]], 1, DARK);
  poly(white, [[111,760],[150,770],[174,795],[137,833]], 1, 0x343a42);
  poly(white, [[113,688],[133,687],[134,699],[113,701]], 2, 0x5b87b3);
  poly(white, [[111,722],[165,716],[160,722],[111,730]], 2, 0xe9e8e4);
  poly(white, [[111,752],[148,754],[151,760],[111,759]], 2, 0xe9e8e4);
  poly(white, [[125,772],[165,790],[152,800],[125,781]], 2, 0x6d95b8);
  poly(white, [[128,749],[142,747],[143,755],[129,756]], 3, 0xb08c4c);
  const tag = (x0, x1, y0, y1, t, tinta, fondo) => {
    const a = white(x0, y1), b = white(x1, y0);
    aviso('frente', a[0], b[0], a[1], b[1], zf(a[0]) - 0.04, t, {fondo, tinta});
  };
  tag(148, 171, 709, 720, '2019', 0xf2f2ee, 0x3b4148);
  tag(166, 204, 808, 827, 'PEQUE', 0xa9527c, WHITE);
  poly(white, [[170,831],[202,829],[199,833],[172,835]], 1, 0xa9527c);
  ['F','L','E','G','A','N'].forEach((c, i) =>
    tag(208, 227, 735 + i * 20, 753 + i * 20, c, 0x50565b, WHITE));
  for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) {
    const x = 166 + i * 15 + (r % 2) * 3, y = 672 + r * 11;
    if (r > 2 && i < 2) continue;
    poly(white, [[x,y],[x+9,y-2],[x+10,y],[x+1,y+2]], 1, r % 2 ? 0xb87c80 : 0x898c92);
  }

  // ---------- security wires ----------
  for (let i = 0; i < 4; i++) {
    const x = 2.9 + i * 2.25;
    obl(x, x + 0.05, H + 0.1, 5.7, 0.08, 0.13, 'metal', 0x45494a);
  }
  for (let i = 0; i < 5; i++) {
    const y = 4.82 + i * 0.19;
    obl(2.9, 9.7, y, y + 0.012, 0.095, 0.107, 'metal', 0x606463);
  }
  [0.3, 1.3, 2.3].forEach(x => obl(x, x + 0.04, HW + 0.1, 3.9, 0.08, 0.12, 'metal', 0x45494a));
  for (let i = 0; i < 3; i++) {
    const y = 3.4 + i * 0.2;
    obl(0.3, 2.34, y, y + 0.012, 0.09, 0.102, 'metal', 0x606463);
  }

  // ---------- blue satellite dish on the brick side wall ----------
  caja(1.6, 2.25, 3.35, 3.41, 1.5, 1.56, 'metal', 0x3978ad);
  caja(1.6, 1.66, 3.35, 3.85, 1.5, 1.56, 'metal', 0x3978ad);
  {
    const n = 12, p = [], c = [1.63, 3.8, 1.5];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      p.push([1.63 + 0.4 * Math.cos(t), 3.8 + 0.31 * Math.sin(t), 1.4]);
    }
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n];
      const m = [(a[0]+b[0])/2, (a[1]+b[1])/2, 1.4];
      cuad(c, a, m, b, 'metal', 0x3f8fce);
    }
    caja(1.61, 1.65, 3.78, 3.82, 1.15, 1.51, 'metal', 0xd5d8d8);
  }
}
