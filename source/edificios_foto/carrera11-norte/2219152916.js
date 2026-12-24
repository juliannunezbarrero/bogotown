export const medidas = { ancho: 15.5, fondo: 25.4, alto: 17.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb8714f, L2 = 0xa4603f, SOF = 0x9a5d43, MARCO = 0x2a2624;
  const CLARO = 0xc3cac8, GRIS = 0x8b9a9f, OSC = 0x46525a, AZUL = 0x9fb4c2;
  const BASE = 2.85, TOP = 14.9, ROOF = 14.1;
  const F = [3.1, 5.85, 8.6, 11.35];
  const S = F.map(f => f + 0.85), H = F.map(f => f + 2.5);

  // brick box with its underside closed
  const B = (x0, x1, y0, y1, z0, z1, c = L) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', c);
    if (y0 > 0.01) cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'ladrillo', SOF);
  };
  // wall slab: outer plane p, thickness t inwards
  const bl = (cara, a0, a1, y0, y1, p, t) => {
    if (cara === 'frente') B(a0, a1, y0, y1, p, p + t);
    else if (cara === 'fondo') B(a0, a1, y0, y1, p - t, p);
    else if (cara === 'izq') B(p, p + t, y0, y1, a0, a1);
    else B(p - t, p, y0, y1, a0, a1);
  };
  const dentro = (cara, p, t) => (cara === 'frente' || cara === 'izq') ? p + t : p - t;
  const banda = (cara, a0, a1, y0, y1, p) =>
    pano(cara, a0, a1, y0, y1, dentro(cara, p, -0.015), 'ladrillo', L2);
  // continuous spandrels between the window rows
  const fajas = (cara, a0, a1, p, t, top, bandas) => {
    for (let i = 0; i <= 4; i++) {
      const y0 = i === 0 ? BASE : H[i - 1], y1 = i === 4 ? top : S[i];
      bl(cara, a0, a1, y0, y1, p, t);
      if (bandas) {
        if (i < 4) banda(cara, a0, a1, y1 - 0.22, y1, p);
        banda(cara, a0, a1, y0, y0 + 0.22, p);
      }
    }
  };
  // wall with recessed window columns
  const muro = (cara, a0, a1, p, t, cols, top, vid) => {
    let a = a0;
    cols.forEach((c, k) => {
      bl(cara, a, c[0], BASE, top, p, t);
      fajas(cara, c[0], c[1], p, t, top, true);
      for (let i = 0; i < 4; i++)
        ventana(cara, c[0], c[1], S[i], H[i], dentro(cara, p, t),
          { vidrio: vid[(i + k) % vid.length], marco: MARCO, nx: c[1] - c[0] > 2.5 ? 3 : 1, saliente: 0.08 });
      a = c[1];
    });
    bl(cara, a, a1, BASE, top, p, t);
  };
  // wide window: pane + narrow dark opening + pane
  const ancha = (z0, z1, y0, y1, p, va, vb) => {
    const w = z1 - z0, m0 = z0 + w * 0.56, m1 = z0 + w * 0.64;
    ventana('izq', z0, m0, y0, y1, p, { vidrio: va, marco: MARCO, nx: 2 });
    ventana('izq', m0, m1, y0, y1, p, { vidrio: 0x22282c, marco: MARCO });
    ventana('izq', m1, z1, y0, y1, p, { vidrio: vb, marco: MARCO });
  };

  // ---------- main masses ----------
  caja(1.3, 14.6, 0, BASE, 1.2, 25.2, 'ladrillo', L);
  B(1.2, 14.5, BASE, ROOF, 0.5, 25.2);
  techo(1.2, 14.5, 0.5, 25.2, ROOF + 0.02, 'concreto', 0x9b8f84);

  // ---------- main facade ----------
  muro('frente', 4.5, 11.9, 0.3, 0.2, [[5.7, 7.5], [8.9, 10.7]], TOP, [AZUL, GRIS, CLARO]);

  // left corner bay
  B(1.1, 4.5, BASE, ROOF, 0.2, 2.0);
  fajas('frente', 0.9, 4.5, 0, 0.2, 15.0, true);
  fajas('izq', 0.2, 2.0, 0.9, 0.2, 15.0, true);
  B(4.3, 4.5, ROOF, 15.0, 0.2, 0.5);
  // right corner bay
  B(11.9, 15.3, BASE, ROOF, 0.2, 2.6);
  fajas('frente', 11.9, 15.5, 0, 0.2, 15.0, true);
  fajas('der', 0.2, 2.6, 15.5, 0.2, 15.0, true);
  B(11.9, 12.1, ROOF, 15.0, 0.2, 0.5);
  B(14.5, 15.3, ROOF, 15.0, 2.4, 2.6);
  for (let i = 0; i < 4; i++) {
    const v = [GRIS, OSC, GRIS, CLARO][i], w = [CLARO, CLARO, AZUL, CLARO][i];
    // brick jambs beside the middle wall
    bl('frente', 4.2, 4.5, S[i], H[i], 0, 0.2);
    bl('frente', 11.9, 12.2, S[i], H[i], 0, 0.2);
    ventana('frente', 1.1, 3.75, S[i], H[i], 0.2, { vidrio: v, marco: MARCO });
    ventana('frente', 3.75, 4.2, S[i], H[i], 0.2, { vidrio: 0x30383d, marco: MARCO });
    ventana('izq', 0.2, 1.95, S[i], H[i], 1.1, { vidrio: CLARO, marco: MARCO });
    ventana('frente', 12.2, 12.6, S[i], H[i], 0.2, { vidrio: 0x30383d, marco: MARCO });
    ventana('frente', 12.6, 15.3, S[i], H[i], 0.2, { vidrio: w, marco: MARCO });
    ventana('der', 0.2, 2.5, S[i], H[i], 15.3, { vidrio: v, marco: MARCO, nx: 2 });
  }
  aviso('frente', 2.7, 3.5, S[1] + 0.75, S[1] + 1.35, 0.1, 'VENDO', { fondo: 0xe9e9ee, tinta: 0x4a3f8c });
  aviso('der', 0.4, 1.3, S[1] + 0.6, S[1] + 1.25, 15.4, 'VENDO', { fondo: 0xe6dfe6, tinta: 0x7a3a78 });

  // recessed ground floor, front
  ventana('frente', 1.7, 4.3, 0.75, 2.5, 1.2, { vidrio: OSC, marco: MARCO, nx: 3 });
  ventana('frente', 5.7, 7.5, 0.75, 2.5, 1.2, { vidrio: GRIS, marco: MARCO, nx: 2 });
  ventana('frente', 8.9, 10.7, 0.75, 2.5, 1.2, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('frente', 11.9, 14.3, 0.75, 2.5, 1.2, { vidrio: GRIS, marco: MARCO, nx: 6, ny: 5 });
  aviso('frente', 12.7, 13.8, 1.4, 2.1, 1.1, 'SE VENDE', { fondo: 0xe8e4dc, tinta: 0xb3202a });
  caja(11.7, 14.5, 0.6, 0.75, 1.08, 1.2, 'ladrillo', L2);

  // ---------- left side: stretch beside the corner bay ----------
  B(1.2, 1.4, ROOF, TOP, 2.0, 4.6);
  B(0.3, 1.2, BASE, 3.9, 2.0, 4.6);
  ventana('izq', 2.5, 4.2, 3.95, 5.3, 1.2, { vidrio: OSC, marco: MARCO, nx: 2 });
  baranda('izq', 2.05, 4.55, 3.9, 0.36, { alto: 0.45, color: MARCO, cada: 0.6 });
  B(0.03, 1.2, 5.4, 8.65, 2.0, 4.6);
  B(0.03, 0.23, 8.65, 9.3, 2.0, 4.6);
  B(0.23, 1.2, 8.65, 9.3, 2.0, 2.2);
  baranda('izq', 2.05, 4.55, 9.3, 0.12, { alto: 0.4, color: MARCO, cada: 1.2 });
  baranda('frente', 0.1, 0.9, 9.3, 2.1, { alto: 0.4, color: MARCO, cada: 0.8 });
  ventana('izq', 2.6, 4.1, 8.7, 11.0, 1.2, { vidrio: CLARO, marco: MARCO, nx: 2 });

  // ---------- left side: central projecting bay ----------
  B(0.25, 1.2, BASE, ROOF, 4.6, 11.6);
  fajas('izq', 4.6, 11.6, 0.03, 0.22, TOP, true);
  B(0.25, 1.4, ROOF, TOP, 4.6, 4.85);
  const va = [CLARO, GRIS, CLARO, CLARO], vb = [CLARO, OSC, OSC, CLARO];
  for (let i = 0; i < 4; i++) {
    const z0 = i === 1 ? 5.4 : 4.6;
    if (i === 1) bl('izq', 4.6, 5.4, S[i], H[i], 0.03, 0.22);
    else ventana('frente', 0.25, i === 0 ? 1.15 : 1.18, S[i], H[i], 4.6, { vidrio: OSC, marco: MARCO });
    bl('izq', 11.4, 11.6, S[i], H[i], 0.03, 0.22);
    ancha(z0, 11.4, S[i], H[i], 0.25, va[i], vb[i]);
  }
  aviso('izq', 5.9, 6.8, S[1] + 0.55, S[1] + 1.3, 0.15, 'VENDO', { fondo: 0xf0efea, tinta: 0x222222 });

  // brick pier, slightly taller than the parapet
  B(0.15, 1.4, BASE, 15.2, 11.6, 14.0);

  // ---------- left side: rear bay ----------
  B(0.5, 1.2, BASE, ROOF, 14.0, 21.5);
  fajas('izq', 14.0, 21.5, 0.3, 0.2, TOP, true);
  const vc = [CLARO, CLARO, GRIS, CLARO], vd = [CLARO, CLARO, CLARO, CLARO];
  for (let i = 0; i < 4; i++) {
    const abierta = i === 0 || i === 2;
    const z1 = abierta ? 21.5 : 21.2;
    if (!abierta) bl('izq', 21.2, 21.5, S[i], H[i], 0.3, 0.2);
    else ventana('fondo', 0.5, 1.18, S[i], H[i], 21.5, { vidrio: OSC, marco: MARCO });
    ancha(14.0, z1, S[i], H[i], 0.5, vc[i], vd[i]);
  }
  // rear end: alternating solid volumes and recessed loggias
  B(0.3, 1.2, BASE, 3.9, 21.5, 25.4);
  ventana('izq', 21.8, 24.6, 3.95, 5.3, 1.2, { vidrio: OSC, marco: MARCO, nx: 3 });
  B(0.3, 1.2, 5.4, 8.65, 21.5, 25.4);
  B(0.3, 0.5, 8.65, 9.2, 21.5, 25.4);
  B(0.5, 1.2, 8.65, 9.2, 25.2, 25.4);
  baranda('izq', 21.55, 25.3, 9.2, 0.4, { alto: 0.4, color: MARCO, cada: 1.2 });
  ventana('izq', 21.8, 24.6, 8.75, 11.0, 1.2, { vidrio: OSC, marco: MARCO, nx: 3 });
  B(0.3, 1.2, 11.1, ROOF, 21.5, 25.4);
  B(0.3, 0.5, ROOF, 14.6, 21.5, 25.4);
  B(0.5, 1.2, ROOF, 14.6, 25.2, 25.4);
  techo(0.5, 1.2, 14.0, 25.2, ROOF + 0.02, 'concreto', 0x9b8f84);

  // ground floor, left side, with the entrance
  ventana('izq', 2.2, 3.9, 0.75, 2.5, 1.3, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('izq', 5.2, 10.6, 0.75, 2.5, 1.3, { vidrio: GRIS, marco: MARCO, nx: 10, ny: 3 });
  caja(1.12, 1.3, 0, 2.6, 11.7, 11.9, 'ladrillo', L2);
  caja(1.12, 1.3, 0, 2.6, 13.9, 14.1, 'ladrillo', L2);
  caja(0.7, 1.3, 0, 0.15, 11.7, 14.1, 'ladrillo', L2);
  ventana('izq', 11.9, 13.9, 0.15, 2.55, 1.3, { vidrio: 0x3a332d, marco: 0x5b3a26, nx: 2, grosor: 0.1 });
  ventana('izq', 15.0, 17.2, 0.75, 2.5, 1.3, { vidrio: CLARO, marco: MARCO, nx: 2 });
  ventana('izq', 18.6, 21.4, 0.75, 2.5, 1.3, { vidrio: GRIS, marco: MARCO, nx: 3 });

  // ---------- right side and back (inferred) ----------
  muro('der', 2.6, 25.2, 14.7, 0.2, [[4.2, 6.0], [8.0, 11.5], [14.0, 15.8], [18.8, 22.3]], TOP, [GRIS, CLARO, AZUL]);
  muro('fondo', 1.2, 14.7, 25.4, 0.2, [[2.4, 5.4], [7.1, 8.8], [10.5, 13.5]], TOP, [CLARO, GRIS, AZUL]);
  ventana('der', 4.2, 6.0, 0.75, 2.5, 14.6, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('der', 8.0, 11.5, 0.75, 2.5, 14.6, { vidrio: GRIS, marco: MARCO, nx: 3 });
  ventana('der', 18.8, 22.3, 0.75, 2.5, 14.6, { vidrio: GRIS, marco: MARCO, nx: 3 });
  ventana('fondo', 2.4, 5.4, 0.75, 2.5, 25.2, { vidrio: GRIS, marco: MARCO, nx: 3 });
  ventana('fondo', 7.2, 8.7, 0.05, 2.4, 25.2, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('fondo', 10.5, 13.5, 0.75, 2.5, 25.2, { vidrio: GRIS, marco: MARCO, nx: 3 });

  // ---------- roof ----------
  // tall chimney near the front corner
  caja(1.4, 4.1, ROOF, 17.0, 3.6, 4.55, 'ladrillo', L);
  pano('frente', 1.75, 3.9, 16.2, 16.7, 3.58, 'liso', 0x2b2320);
  pano('fondo', 1.75, 3.9, 16.2, 16.7, 4.57, 'liso', 0x2b2320);
  // rear chimney
  caja(0.5, 3.0, ROOF, 16.5, 19.5, 20.6, 'ladrillo', L);
  pano('frente', 0.8, 2.8, 15.8, 16.2, 19.48, 'liso', 0x2b2320);
  pano('fondo', 0.8, 2.8, 15.8, 16.2, 20.62, 'liso', 0x2b2320);
  // low block over the central bay
  caja(0.25, 2.6, ROOF, 15.6, 7.4, 10.9, 'ladrillo', L);
  caja(0.7, 1.5, 15.6, 15.95, 7.5, 8.1, 'ladrillo', 0x9c3f33);
  // stair and lift head
  caja(6.4, 9.8, ROOF, 16.3, 11.5, 15.5, 'ladrillo', L);
  techo(6.4, 9.8, 11.5, 15.5, 16.32, 'concreto', 0x9b8f84);
  ventana('frente', 7.4, 8.4, ROOF + 0.05, 16.1, 11.5, { vidrio: OSC, marco: MARCO });
  // glass balustrade of the roof terrace
  const vb2 = { alto: 0.75, color: 0xb9c2c4, vidrio: 0xc4d6da };
  baranda('frente', 1.0, 4.4, 15.0, 0.1, vb2);
  baranda('frente', 4.5, 11.9, TOP, 0.4, vb2);
  baranda('frente', 12.0, 15.4, 15.0, 0.1, vb2);
  baranda('izq', 0.1, 2.0, 15.0, 1.0, vb2);
  baranda('izq', 2.0, 3.6, TOP, 1.3, vb2);
  baranda('der', 0.1, 2.6, 15.0, 15.4, vb2);
}
