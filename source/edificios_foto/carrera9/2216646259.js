export const medidas = { ancho: 24.2, fondo: 16.3, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb87350, WHITE = 0xdddbd5, SLAB = 0xcfccc4, FRAME = 0x9aa09c;
  const GLASS = 0x7f8a8f, GLASS2 = 0x98a1a3, DARK = 0x5f5a55, STEEL = 0xa9adad;
  const H = 2.55, N = 5;
  const X0 = 1.6, X1 = 22.7, ZB = 16.0;

  // ---------- main volume, roof and parapet ----------
  caja(X0, X1, 0, 13.0, 0, ZB, 'ladrillo', BRICK);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, 13.02, 'concreto', 0x8f8b84);
  caja(X0, X1, 13.0, 13.44, 0, 0.2, 'ladrillo', BRICK);
  caja(X0, X1, 13.0, 13.44, ZB - 0.2, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.2, 13.0, 13.44, 0.2, ZB - 0.2, 'ladrillo', BRICK);
  caja(X1 - 0.2, X1, 13.0, 13.44, 0.2, ZB - 0.2, 'ladrillo', BRICK);
  // thin dark coping
  caja(X0 - 0.03, X1 + 0.03, 13.44, 13.5, -0.03, 0.23, 'metal', DARK);
  caja(X0 - 0.03, X1 + 0.03, 13.44, 13.5, ZB - 0.23, ZB + 0.03, 'metal', DARK);
  caja(X0 - 0.03, X0 + 0.23, 13.44, 13.5, 0.23, ZB - 0.23, 'metal', DARK);
  caja(X1 - 0.23, X1 + 0.03, 13.44, 13.5, 0.23, ZB - 0.23, 'metal', DARK);
  // low roof hatches, hidden behind the parapet
  caja(7.0, 8.2, 13.0, 13.35, 7.5, 8.7, 'concreto', 0xa5a199);
  caja(16.0, 17.2, 13.0, 13.35, 7.5, 8.7, 'concreto', 0xa5a199);

  // ---------- recessed side wings with glazed strips ----------
  function ala(x0, x1, pier0, pier1, w0, w1) {
    const zf = 3.62, zb = 12.8, top = 12.75;
    caja(x0, x1, 0, top, zf, zb, 'ladrillo', BRICK);
    techo(x0, x1, zf, zb, top + 0.01, 'concreto', 0x8f8b84);
    // brick piers beside the glazing
    caja(pier0, pier1, 0, top, 3.5, zf, 'ladrillo', BRICK);
    caja(pier0, pier1, 0, top, zb, zb + 0.12, 'ladrillo', BRICK);
    // white spandrels
    pano('frente', w0, w1, 0, top, zf - 0.02, 'liso', WHITE);
    pano('fondo', w0, w1, 0, top, zb + 0.02, 'liso', WHITE);
    for (let i = 0; i < N; i++) {
      const y0 = i * H + 0.6, y1 = i * H + 2.4;
      const g = i % 2 ? GLASS : GLASS2;
      ventana('frente', w0 + 0.03, w1 - 0.03, y0, y1, zf - 0.02, {vidrio: g, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
      caja(w0 + 0.05, w1 - 0.05, y0 + 0.5, y0 + 0.55, zf - 0.07, zf, 'metal', FRAME);
      ventana('fondo', w0 + 0.03, w1 - 0.03, y0, y1, zb + 0.02, {vidrio: g, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    }
    // metal cap
    caja(x0, x1, top, top + 0.07, 3.5, zf + 0.12, 'metal', DARK);
    caja(x0, x1, top, top + 0.07, zb - 0.12, zb + 0.12, 'metal', DARK);
  }
  ala(0, 1.6, 0, 0.25, 0.25, 1.6);
  ala(22.7, 24.2, 23.95, 24.2, 22.7, 23.95);

  // ---------- facades ----------
  function fachada(cara, p, s, fuera) {
    // s: outward direction in z; fuera: projection of slabs and fins
    const saca = (x0, x1, y0, y1, d, mat, col) =>
      caja(x0, x1, y0, y1, Math.min(p, p + s * d), Math.max(p, p + s * d), mat, col);
    const vent = (a0, a1, y0, y1, nx, g, m) =>
      ventana(cara, a0, a1, y0, y1, p, {vidrio: g, marco: m, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});

    for (let i = 0; i < N; i++) {
      const s0 = i * H + 0.85, s1 = s0 + 1.55;
      const top = i === N - 1;
      const g1 = i % 2 ? GLASS : GLASS2, g2 = i % 2 ? GLASS2 : GLASS;
      // left pair, joined by a white panel on floors 1 to 4
      vent(3.0, 4.4, s0, s1, 2, g1, FRAME);
      vent(5.55, 6.95, s0, s1, 2, g2, FRAME);
      if (!top) saca(4.4, 5.55, s0, s1, 0.03, 'liso', WHITE);
      // right pair, first column with white spandrels between floors 1 to 4
      const fr = top ? 0xd6d6d0 : FRAME;
      vent(17.35, 18.75, s0, s1, 2, GLASS2, fr);
      vent(19.9, 21.25, s0, s1, 2, g1, fr);
      if (i < 3) saca(17.35, 18.75, s1, s0 + H, 0.03, 'liso', WHITE);
      // thin projecting sills
      saca(2.97, 4.43, s0 - 0.05, s0, 0.07, 'concreto', 0xa8765c);
      saca(5.52, 6.98, s0 - 0.05, s0, 0.07, 'concreto', 0xa8765c);
      saca(19.87, 21.28, s0 - 0.05, s0, 0.07, 'concreto', 0xa8765c);
    }

    // two glazed balcony bays
    const bays = [[8.6, 11.3], [13.2, 15.9]];
    for (let b = 0; b < 2; b++) {
      const a0 = bays[b][0], a1 = bays[b][1];
      for (let i = 0; i < N; i++) {
        const y = i * H + 0.35;
        const d = fuera;
        // slab (the lowest one reaches the ground)
        saca(a0 - 0.1, a1 + (b ? 0.1 : 0), i ? y - 0.25 : 0, y, d, 'concreto', SLAB);
        vent(a0, a1, y, i * H + 2.6, 4, (i + b) % 2 ? GLASS : GLASS2, 0xb4b8b5);
        // railing with horizontal bars
        const q = p + s * (d - 0.06);
        baranda(cara, a0 - 0.05, a1 + (b ? 0.05 : 0), y, q, {alto: 0.8, color: STEEL, cada: 1.35});
        for (let k = 1; k < 3; k++) {
          caja(a0 - 0.05, a1 + (b ? 0.05 : 0), y + k * 0.26, y + k * 0.26 + 0.03, q - 0.015, q + 0.015, 'metal', STEEL);
        }
        // side returns of the railing
        const za = Math.min(p, q), zb = Math.max(p, q);
        for (let k = 1; k < 4; k++) {
          const yy = y + k * 0.26;
          caja(a0 - 0.07, a0 - 0.04, yy, yy + 0.03, za, zb, 'metal', STEEL);
          if (b) caja(a1 + 0.04, a1 + 0.07, yy, yy + 0.03, za, zb, 'metal', STEEL);
        }
      }
    }
    // white frames: tall fin plus top slab
    const f = fuera + 0.03;
    saca(11.3, 11.75, 0, 12.65, f, 'concreto', WHITE);
    saca(8.5, 11.75, 12.65, 12.9, f, 'concreto', WHITE);
    saca(12.2, 12.62, 0, 12.65, f, 'concreto', WHITE);
    saca(12.2, 16.0, 12.65, 12.9, f, 'concreto', WHITE);
    // thin fin at the left of the second bay, floors 2 to 4
    saca(12.98, 13.1, H + 0.1, 4 * H + 0.35, fuera, 'concreto', WHITE);
  }
  fachada('frente', 0, -1, 0.55);
  fachada('fondo', ZB, 1, 0.24);
}
