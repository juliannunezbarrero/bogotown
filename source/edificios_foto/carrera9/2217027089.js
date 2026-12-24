export const medidas = { ancho: 5.0, fondo: 11.9, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.0, D = 11.9;
  const blanco = 0xd6d5d0, sucio = 0xa9a59c, negro = 0x25262a;
  const rojo = 0x7d2026, rojoOsc = 0x571a1e, rojoVivo = 0x98242b;
  const gris = 0x92938f, grisOsc = 0x6d6f6d, ladrillo = 0x9a5a42;
  const zinc = 0x9d9b94, oxido = 0x593a30, azul = 0x34549c;

  // ---------- Main single-storey volume ----------
  caja(0, W, 0, 2.7, 0.15, D, 'concreto', 0xbdb9b0);
  // front wall, with a real opening for the gate
  const gx0 = 1.5, gx1 = 3.2, gy0 = 0.08, gy1 = 2.45;
  caja(0, gx0, 0, 3.0, 0, 0.15, 'liso', blanco);
  caja(gx1, W, 0, 3.0, 0, 0.15, 'liso', blanco);
  caja(gx0, gx1, gy1, 3.0, 0, 0.15, 'liso', blanco);
  caja(gx0, gx1, 0, gy0, 0, 0.15, 'concreto', sucio);
  // dirty base
  pano('frente', 0, gx0, 0, 0.2, -0.008, 'concreto', sucio);
  pano('frente', gx1, W, 0, 0.2, -0.008, 'concreto', sucio);

  // ---------- Gate: dark glass behind a steel grille ----------
  pano('frente', gx0, gx1, gy0, gy1, 0.14, 'vidrio', 0x4b5254);
  caja(gx0, gx0 + 0.07, gy0, gy1, -0.03, 0.1, 'metal', grisOsc);
  caja(gx1 - 0.07, gx1, gy0, gy1, -0.03, 0.1, 'metal', grisOsc);
  caja(gx0, gx1, gy1 - 0.07, gy1, -0.03, 0.1, 'metal', grisOsc);
  caja(gx0, gx1, gy0, gy0 + 0.08, -0.03, 0.1, 'metal', grisOsc);
  for (let i = 1; i < 12; i++) {
    const x = gx0 + (gx1 - gx0) * i / 12;
    const g = i === 6 ? 0.04 : 0.02;
    caja(x - g, x + g, gy0, gy1, 0.0, 0.05, 'metal', gris);
  }
  for (let j = 1; j < 11; j++) {
    const y = gy0 + (gy1 - gy0) * j / 11;
    caja(gx0, gx1, y - 0.022, y + 0.022, -0.02, 0.04, 'metal', gris);
  }
  caja(2.27, 2.43, 1.05, 1.25, -0.05, 0.03, 'metal', 0x555755);

  // ---------- White metal doors with black outlines ----------
  function puerta(a0, a1, y0, y1) {
    const t = 0.045;
    pano('frente', a0, a1, y0, y1, -0.012, 'liso', 0xdedfdb);
    caja(a0, a0 + t, y0, y1, -0.035, 0.02, 'metal', negro);
    caja(a1 - t, a1, y0, y1, -0.035, 0.02, 'metal', negro);
    caja(a0, a1, y1 - t, y1, -0.035, 0.02, 'metal', negro);
    caja(a0, a1, y0, y0 + t, -0.035, 0.02, 'metal', negro);
    caja(a1 - 0.17, a1 - 0.1, 1.0, 1.14, -0.05, 0.0, 'metal', 0x4a4a4a);
  }
  puerta(0.68, 1.4, 0.1, 2.35);
  puerta(3.36, 4.2, 0.14, 2.42);

  // ---------- Graffiti ----------
  function trazo(pts, ox, oy, sx, sy, color, g) {
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = ox + pts[i][0] * sx, ay = oy + pts[i][1] * sy;
      const bx = ox + pts[i + 1][0] * sx, by = oy + pts[i + 1][1] * sy;
      const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)) || 1;
      const nx = -(by - ay) / l * g / 2, ny = (bx - ax) / l * g / 2;
      const z = -0.018;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z],
           [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', color);
    }
  }
  const letras = [
    [[1, 1], [0, 1], [0, 0.5], [0.8, 0.5], [0, 0.5], [0, 0], [1, 0]],
    [[0, 0], [0.1, 1], [0.5, 0.4], [0.9, 1], [1, 0]],
    [[0, 1], [0, 0], [0, 0.45], [0.9, 1], [0.2, 0.5], [1, 0]],
    [[0.5, 0], [0.5, 1]],
    [[0, 1], [0.25, 0], [0.5, 0.7], [0.75, 0], [1, 1]],
    [[0, 0], [0.5, 1], [1, 0], [0.8, 0.4], [0.2, 0.4]],
    [[0, 1], [1, 1], [0, 0], [1.1, 0.1]]
  ];
  // blue tag above the gate
  for (let i = 0; i < letras.length; i++) {
    trazo(letras[i], 1.56 + i * 0.235, 2.56 + (i % 2) * 0.03, 0.19, 0.3, azul, 0.045);
  }
  const garabato = [[0, 0.2], [0.3, 1], [0.5, 0.1], [0.8, 0.9], [0.2, 0.6], [1, 0.4], [0.6, 0], [0.1, 0.5], [0.9, 0.75]];
  // left wall: stacked blue scribbles, yellow tag on the door
  trazo(garabato, 0.12, 1.65, 0.44, 0.4, azul, 0.035);
  trazo(garabato, 0.16, 1.22, 0.4, 0.4, 0x43619f, 0.035);
  trazo(garabato, 0.1, 0.85, 0.42, 0.32, azul, 0.03);
  trazo(garabato, 0.83, 1.6, 0.4, 0.42, 0xd3bd55, 0.04);
  trazo(letras[1], 0.85, 1.1, 0.35, 0.3, 0xa4a9ad, 0.025);
  // right wall: dark and green tags
  trazo(garabato, 3.5, 1.5, 0.52, 0.45, 0x2f3b3b, 0.035);
  trazo(letras[5], 3.5, 0.95, 0.3, 0.42, 0x3c6457, 0.035);
  trazo(letras[2], 3.83, 0.85, 0.24, 0.45, 0x3c6457, 0.035);
  trazo(garabato, 3.5, 0.4, 0.5, 0.32, 0x343638, 0.03);
  trazo(garabato, 4.35, 1.45, 0.48, 0.6, 0x35383c, 0.035);
  trazo(letras[4], 4.35, 0.8, 0.45, 0.4, 0x4a5a55, 0.035);

  // ---------- Red sheet-metal parapet ----------
  caja(0, 1.45, 2.95, 3.75, -0.06, 0.06, 'metal', rojoVivo);
  caja(1.45, W, 2.95, 4.0, -0.12, 0.06, 'metal', rojo);
  for (let i = 0; i < 9; i++) {
    const x = 0.06 + i * 0.16;
    caja(x, x + 0.04, 2.95, 3.75, -0.08, -0.05, 'metal', rojo);
  }
  for (let i = 0; i < 22; i++) {
    const x = 1.5 + i * 0.16;
    caja(x, x + 0.04, 2.95, 4.0, -0.14, -0.11, 'metal', rojoOsc);
  }
  caja(0, 1.45, 3.72, 3.77, -0.09, 0.08, 'metal', rojoOsc);
  caja(1.45, W, 3.97, 4.03, -0.15, 0.08, 'metal', rojoOsc);
  caja(1.45, W, 2.92, 2.98, -0.15, 0.02, 'metal', 0x3f2523);
  // side returns of the parapet
  caja(0, 0.05, 2.7, 3.6, 0.06, 1.5, 'metal', rojo);
  caja(W - 0.05, W, 2.7, 3.9, 0.06, 2.2, 'metal', rojo);
  // rusty posts and rear braces
  caja(3.2, 3.28, 2.5, 4.6, -0.2, -0.12, 'metal', oxido);
  caja(4.88, 4.96, 2.5, 4.7, -0.2, -0.12, 'metal', oxido);
  caja(3.2, 3.28, 2.5, 2.58, -0.2, 0.02, 'metal', oxido);
  caja(4.88, 4.96, 2.5, 2.58, -0.2, 0.02, 'metal', oxido);
  for (let i = 0; i < 4; i++) {
    const x = 0.4 + i * 1.35;
    caja(x, x + 0.05, 2.7, 3.7, 0.06, 0.12, 'metal', oxido);
  }

  // ---------- Small blue corrugated canopy at the left end ----------
  inclinado(0, 0.6, 2.5, -0.7, 2.85, 0.0, 'metal', 0x4778bd);
  for (let i = 0; i < 4; i++) {
    const x = 0.04 + i * 0.16;
    inclinado(x, x + 0.05, 2.515, -0.7, 2.865, 0.0, 'metal', 0x315c9e);
  }
  caja(0, 0.6, 2.46, 2.51, -0.7, -0.66, 'metal', oxido);
  caja(0, 0.04, 2.46, 2.51, -0.7, 0.02, 'metal', oxido);
  caja(0.56, 0.6, 2.46, 2.51, -0.7, 0.02, 'metal', oxido);

  // ---------- Sloped corrugated roof ----------
  inclinado(0, W, 3.0, 0.12, 2.73, D, 'metal', zinc);
  cuad([0, 2.68, 0.12], [0, 2.68, D], [0, 2.73, D], [0, 3.0, 0.12], 'liso', sucio);
  cuad([W, 2.68, 0.12], [W, 2.68, D], [W, 2.73, D], [W, 3.0, 0.12], 'liso', sucio);
  pano('fondo', 0, W, 2.68, 2.73, D, 'liso', sucio);
  for (let i = 0; i < 24; i++) {
    const x = 0.1 + i * 0.205;
    inclinado(x, x + 0.07, 3.015, 0.12, 2.745, D, 'metal', i % 5 === 2 ? 0x80766c : 0xb2b0a9);
  }

  // ---------- Rear brick room on the roof, with water tank ----------
  const bx0 = 0.3, bx1 = 3.1, bz0 = 7.2, bz1 = 11.4;
  caja(bx0, bx1, 2.65, 3.95, bz0, bz1, 'ladrillo', ladrillo);
  caja(bx0 - 0.08, bx1 + 0.08, 3.95, 4.07, bz0 - 0.08, bz1 + 0.08, 'concreto', 0x9b958b);
  ventana('frente', 1.9, 2.7, 3.1, 3.7, bz0, {vidrio: 0x4d5a60, marco: 0xb9b8b2, nx: 2});
  const cx = 2.3, cz = 8.1, r = 0.48, ty0 = 4.05, ty1 = 4.78;
  const oct = [];
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + i * Math.PI / 4;
    oct.push([Math.cos(a), Math.sin(a)]);
  }
  const pt = (i, rr, y) => [cx + oct[i % 8][0] * rr, y, cz + oct[i % 8][1] * rr];
  for (let i = 0; i < 8; i++) {
    cuad(pt(i, r * 0.9, ty0), pt(i + 1, r * 0.9, ty0), pt(i + 1, r, ty1), pt(i, r, ty1), 'liso', 0x1d1f22);
    cuad(pt(i, r, ty1), pt(i + 1, r, ty1), pt(i + 1, r * 0.4, 4.92), pt(i, r * 0.4, 4.92), 'liso', 0x292c30);
  }
  for (let k = 0; k < 3; k++) {
    cuad(pt(k, r * 0.4, 4.92), pt(k + 1, r * 0.4, 4.92),
         pt(6 - k, r * 0.4, 4.92), pt(7 - k, r * 0.4, 4.92), 'liso', 0x292c30);
  }

  // ---------- Party walls and back ----------
  for (let i = 1; i < 4; i++) {
    const z = i * D / 4;
    pano('izq', z - 0.1, z + 0.1, 0, 2.68, -0.0 + 0.0, 'concreto', 0x9f9a90);
    pano('der', z - 0.1, z + 0.1, 0, 2.68, W, 'concreto', 0x9f9a90);
  }
  pano('fondo', 0, W, 0, 2.68, D, 'ladrillo', ladrillo);
  // frames stay inside the lot: rear openings are flush panes
  pano('fondo', 0.7, 1.9, 1.1, 2.1, D, 'vidrio', 0x4d5a60);
  pano('fondo', 3.2, 4.1, 0, 2.1, D, 'metal', grisOsc);
}
