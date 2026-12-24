export const medidas = { ancho: 23.2, fondo: 18.5, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb8976a, BROWN = 0x69493b, WHITE = 0xd9d6cc, GRAY = 0x747a84,
        FIN = 0x626973, GLASS = 0x66737b, FRAME = 0xd6d1c4, DARK = 0x3f4448,
        RAIL = 0x596065, ROOF = 0x85827b, SHADE = 0x8d8b85;
  const H = 2.65, B = 2.5, TOP = 13.1;
  const floors = [0, 1, 2, 3].map(k => B + k * H);

  const box = (x0, x1, y0, y1, z0, z1, m, c) =>
    caja(Math.min(x0, x1), Math.max(x0, x1), y0, y1, Math.min(z0, z1), Math.max(z0, z1), m, c);

  // Central mass; the balcony bays are recessed back to this volume
  caja(1.3, 21.2, 0, TOP, 1.5, 16.3, 'liso', SHADE);
  techo(1.4, 21.1, 0.3, 17.5, TOP + 0.02, 'concreto', ROOF);

  // ---------- Front and back facades ----------
  function fachada(back) {
    const cara = back ? 'fondo' : 'frente';
    const Z = z => back ? 17.8 - z : z;
    const seg = (x0, x1, y0, y1, z0, z1, m, c) => box(x0, x1, y0, y1, Z(z0), Z(z1), m, c);

    // Vertical strips
    seg(1.3, 2.7, 0, TOP, 0, 1.5, 'ladrillo', BROWN);
    seg(2.7, 4.9, 0, TOP, 0.04, 1.5, 'ladrillo', TAN);
    seg(6.9, 7.5, 0, 13.4, -0.35, 1.5, 'concreto', FIN);
    seg(7.5, 11.3, 0, 14.0, 0.4, 1.5, 'ladrillo', TAN);
    seg(14.0, 15.1, 0, TOP, 0, 1.5, 'ladrillo', BROWN);
    seg(15.1, 18.4, 0, TOP, 0.04, 1.5, 'ladrillo', TAN);
    seg(18.4, 21.2, 0, TOP, 0, 1.5, 'ladrillo', BROWN);

    // Grey roof slabs
    seg(1.2, 6.9, 12.9, 13.4, -0.5, 1.6, 'concreto', GRAY);
    seg(11.3, 21.4, 12.9, 13.4, -0.5, 1.6, 'concreto', GRAY);

    // Brick parapets
    seg(1.3, 6.9, 13.4, 14.4, 0, 0.28, 'ladrillo', BROWN);
    seg(13.6, 21.2, 13.4, 14.4, 0, 0.28, 'ladrillo', BROWN);
    seg(11.3, 13.6, 13.4, 14.0, 0.05, 0.4, 'ladrillo', TAN);
    seg(6.9, 7.5, 13.4, 14.0, 0.05, 0.6, 'ladrillo', TAN);
    // Parapet returns at the corners
    seg(1.3, 1.55, 13.1, 14.4, 0.28, 2.5, 'ladrillo', BROWN);
    seg(20.95, 21.2, 13.1, 14.4, 0.28, 2.5, 'ladrillo', BROWN);

    // Paired windows separated by a pale mullion panel
    const par = (a, b, y0, y1, z) => {
      const m = (a + b) / 2, g = 0.11;
      pano(cara, m - g, m + g, y0, y1, Z(z - 0.02), 'liso', WHITE);
      ventana(cara, a, m - g, y0, y1, Z(z), {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      ventana(cara, m + g, b, y0, y1, Z(z), {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    };
    floors.forEach(F => {
      par(2.85, 4.75, F + 0.8, F + 2.35, 0.04);
      par(7.65, 11.0, F + 0.7, F + 2.35, 0.4);
      par(15.2, 18.3, F + 0.8, F + 2.35, 0.04);
    });
    // Ground floor
    par(2.85, 4.75, 0.8, 2.1, 0.04);
    par(15.2, 18.3, 0.8, 2.1, 0.04);
    if (back) {
      par(7.65, 11.0, 0.8, 2.1, 0.4);
    } else {
      ventana(cara, 8.3, 10.5, 0.05, 2.2, Z(0.4), {vidrio: GLASS, marco: DARK, nx: 3, ny: 1});
      seg(8.0, 10.8, 2.28, 2.42, -0.5, 0.45, 'concreto', GRAY);
    }

    // Recessed bays with projecting balconies
    [[4.9, 6.9], [11.3, 14.0]].forEach(([a, b]) => {
      ventana(cara, a + 0.15, b - 0.15, 0.05, 2.1, Z(1.5), {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
      floors.forEach(F => {
        ventana(cara, a + 0.15, b - 0.15, F + 0.05, F + 2.3, Z(1.5), {vidrio: GLASS, marco: DARK, nx: 3, ny: 1});
        seg(a, b, F - 0.3, F, -0.6, 1.5, 'liso', WHITE);
        seg(a, b, F - 0.3, F + 0.62, -0.7, -0.58, 'liso', WHITE);
        seg(a, a + 0.1, F, F + 0.62, -0.58, 0.4, 'liso', WHITE);
        seg(b - 0.1, b, F, F + 0.62, -0.58, 0.4, 'liso', WHITE);
        baranda(cara, a + 0.04, b - 0.04, F + 0.62, Z(-0.62), {alto: 0.45, color: RAIL, cada: 0.45});
      });
    });
  }
  fachada(false);
  fachada(true);

  // ---------- Side facades ----------
  function lado(right) {
    const cara = right ? 'der' : 'izq';
    const s = right ? 1 : -1;
    const wall = right ? 21.2 : 1.3;
    const out = right ? 23.12 : 0.17;
    const inner = right ? 19.2 : 3.3;

    // White rendered walls beside the brick corners
    pano(cara, 0.35, 5.2, 0, 12.9, wall + s * 0.02, 'liso', WHITE);
    pano(cara, 13.2, 17.45, 0, 12.9, wall + s * 0.02, 'liso', WHITE);
    box(wall - s * 0.25, wall, TOP, 14.1, 2.5, 5.2, 'liso', WHITE);
    box(wall - s * 0.25, wall, TOP, 14.1, 13.2, 15.3, 'liso', WHITE);

    // Projecting brick wing with its dark central strip
    box(wall, out, 0, TOP, 5.2, 13.2, 'ladrillo', TAN);
    box(out - s * 0.25, out, TOP, 14.9, 5.2, 13.2, 'ladrillo', TAN);
    box(inner, out - s * 0.25, TOP, 14.9, 5.2, 5.45, 'ladrillo', TAN);
    box(inner, out - s * 0.25, TOP, 14.9, 12.95, 13.2, 'ladrillo', TAN);
    box(inner, inner + s * 0.25, TOP, 14.9, 5.45, 12.95, 'ladrillo', TAN);
    box(out - s * 0.1, out + s * 0.05, 0, 14.92, 8.2, 10.2, 'ladrillo', BROWN);
    techo(Math.min(inner, out) + 0.25, Math.max(inner, out) - 0.25, 5.45, 12.95, TOP + 0.04, 'concreto', ROOF);

    // Wing windows: one wide and one narrow on each side of the strip
    floors.forEach(F => {
      ventana(cara, 5.55, 6.85, F + 0.8, F + 2.2, out, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      ventana(cara, 7.3, 7.85, F + 0.8, F + 2.2, out, {vidrio: GLASS, marco: FRAME});
      ventana(cara, 10.55, 11.1, F + 0.8, F + 2.2, out, {vidrio: GLASS, marco: FRAME});
      ventana(cara, 11.55, 12.85, F + 0.8, F + 2.2, out, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    });
    // Ground-level service door and vents
    box(out, out + s * 0.04, 0, 2.1, 10.6, 11.5, 'metal', 0x77736b);
    ventana(cara, 5.7, 6.3, 0.7, 2.0, out, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 4});

    // Corner balconies
    const zones = right ? [[2.85, 5.2, 0], [13.2, 15.5, 1]] : [[3.45, 5.2, 0], [13.2, 15.0, 1]];
    zones.forEach(([a, b, rear]) => {
      box(wall, out, 0, 2.2, a, b, 'ladrillo', TAN);
      box(wall - s * 0.3, out, 12.9, 13.4, a, b, 'concreto', GRAY);
      floors.forEach(F => {
        ventana(cara, a + 0.12, b - 0.12, F + 0.05, F + 2.25, wall + s * 0.03,
          {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
        box(wall, out - s * 0.12, F - 0.3, F, a, b, 'liso', WHITE);
        box(out - s * 0.12, out, F - 0.3, F + 0.62, a, b, 'liso', WHITE);
        const e0 = rear ? b - 0.1 : a, e1 = rear ? b : a + 0.1;
        box(wall, out - s * 0.12, F, F + 0.62, e0, e1, 'liso', WHITE);
        baranda(cara, a + 0.05, b - 0.05, F + 0.62, out - s * 0.06, {alto: 0.45, color: RAIL, cada: 0.45});
        baranda(rear ? 'fondo' : 'frente', Math.min(wall, out) + 0.08, Math.max(wall, out) - 0.08,
          F + 0.62, (e0 + e1) / 2, {alto: 0.45, color: RAIL, cada: 0.45});
      });
    });

    // Slab returns along the side of the corners
    box(wall - s * 0.3, wall + s * 0.15, 12.9, 13.35, 1.6, zones[0][0], 'concreto', GRAY);
    box(wall - s * 0.3, wall + s * 0.15, 12.9, 13.35, zones[1][1], 16.2, 'concreto', GRAY);
  }
  lado(true);
  lado(false);

  // Stair and lift housing on the roof
  caja(9.2, 13.2, TOP, 14.8, 7.4, 11.0, 'ladrillo', TAN);
  caja(9.05, 13.35, 14.8, 14.98, 7.25, 11.15, 'concreto', GRAY);
  caja(10.2, 11.1, TOP, 15.0 - 0.3, 7.34, 7.42, 'metal', 0x77736b);
}
