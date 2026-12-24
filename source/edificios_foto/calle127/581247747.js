export const medidas = { ancho: 68.7, fondo: 56, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb27c5e, BR2 = 0xa87357, COP = 0x8a6552, DARK = 0x4b463d;
  const MARCO = 0x2b2a28, V1 = 0x8d999e, V2 = 0xb4bbbc, V3 = 0x74828a, BARRA = 0xc9c8c0;
  const ROOF = 0x77736c;
  const H = 2.55, Y0 = 0.4, YR = 15.9, YP = 16.4;
  const sill = r => Y0 + (5 - r) * H + 0.85;   // r = 0 is the top storey
  const head = r => Y0 + (5 - r) * H + 2.3;
  const out = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // brick volume with a flat roof, parapet and coping
  function bloque(x0, x1, z0, z1){
    caja(x0, x1, 0, YR, z0, z1, 'ladrillo', BR);
    techo(x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, YR + 0.02, 'concreto', ROOF);
    const t = 0.25;
    const muros = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const m of muros){
      caja(m[0], m[1], YR, YP - 0.08, m[2], m[3], 'ladrillo', BR);
      caja(m[0], m[1], YP - 0.08, YP, m[2], m[3], 'ladrillo', COP);
    }
  }

  // vertical security bars in front of a window
  function barras(cara, a, b, y0, y1, p, n){
    const s = out(cara), w = (b - a) / n;
    const d0 = Math.min(p, p + s * 0.08), d1 = Math.max(p, p + s * 0.08);
    for (let i = 0; i < n; i++){
      const c = a + (i + 0.5) * w;
      if (cara === 'frente' || cara === 'fondo') caja(c - 0.05, c + 0.05, y0, y1, d0, d1, 'metal', BARRA);
      else caja(d0, d1, y0, y1, c - 0.05, c + 0.05, 'metal', BARRA);
    }
  }

  // 17.5 m facade module, clipped to lo..hi. det: 2 street, 1 side, 0 rear
  function modulo(cara, base, lo, hi, p, det){
    const s = out(cara);
    const clip = (a, b) => {
      const c = Math.max(base + a, lo + 0.5), d = Math.min(base + b, hi - 0.6);
      return d - c < 0.8 ? null : [c, d];
    };
    const bandas = [[0.8, 7.2], [10.4, 16.6]];
    const medias = [[4.3, 7.2], [10.4, 13.7]];
    const rejas = [[0.8, 3.5], [14.6, 16.6]];
    for (let r = 0; r < 6; r++){
      const y0 = sill(r), y1 = head(r);
      if (r % 2 === 0){
        bandas.forEach((q, k) => {
          const c = clip(q[0], q[1]);
          if (!c) return;
          const n = det === 2 ? Math.max(2, Math.round((c[1] - c[0]) / 1.05))
                  : det === 1 ? Math.max(2, Math.round((c[1] - c[0]) / 1.6)) : 2;
          ventana(cara, c[0], c[1], y0, y1, p, {vidrio: (r / 2 + k) % 2 ? V2 : V1, marco: MARCO, nx: n, ny: 1});
        });
      } else {
        medias.forEach((q, k) => {
          const c = clip(q[0], q[1]);
          if (!c) return;
          ventana(cara, c[0], c[1], y0, y1, p, {vidrio: k ? V1 : V2, marco: MARCO, nx: det === 2 ? 3 : 1, ny: 1});
          // dark spandrel joining this window to the band above
          pano(cara, c[0], c[1], y1, sill(r - 1), p + s * 0.03, 'liso', DARK);
        });
        const w = clip(8.6, 9.8);
        if (w) ventana(cara, w[0], w[1], y0, y1, p, {vidrio: V3, marco: MARCO});
        rejas.forEach(q => {
          const c = clip(q[0], q[1]);
          if (!c) return;
          const a = y0 + 0.2;
          ventana(cara, c[0], c[1], a, y1, p, {vidrio: 0x4c5558, marco: MARCO});
          if (det === 2) barras(cara, c[0], c[1], a + 0.05, y1 - 0.05, p, 6);
        });
      }
    }
  }

  // ---- massing: stepped bar along the street plus a rear wing ----
  const X0 = 0.1, X1 = 68.6;
  bloque(X0, 14, 0, 13);        // A
  bloque(14, 31.5, 3, 16);      // B
  bloque(31.5, 49, 6, 19);      // C
  bloque(49, 63, 9, 22);        // D
  bloque(63, X1, 14, 25.5);     // E
  bloque(X0, 10, 13, 33);       // wing 1
  bloque(2, 12, 33, 55.8);      // wing 2

  // E: lower rear end with a terrace on the top storey
  const yT = Y0 + 5 * H;
  caja(63, X1, 0, yT, 25.5, 27.5, 'ladrillo', BR);
  techo(63, X1, 25.5, 27.5, yT + 0.02, 'concreto', ROOF);
  baranda('der', 25.5, 27.45, yT, X1 - 0.08, {alto: 0.95, color: MARCO, cada: 0.3});
  baranda('fondo', 63.05, X1 - 0.08, yT, 27.42, {alto: 0.95, color: MARCO, cada: 0.3});

  // ---- raised brick stubs on the parapet ----
  const resaltos = [[21.1, 22.6, 3], [38.6, 40.1, 6], [56.1, 57.6, 9]];
  for (const q of resaltos){
    caja(q[0], q[1], YP, 17.0, q[2], q[2] + 0.25, 'ladrillo', BR);
    caja(q[0], q[1], YR, 17.0, q[2] + 0.25, q[2] + 3, 'ladrillo', BR);
    caja(q[0], q[1], 17.0, 17.08, q[2], q[2] + 3, 'ladrillo', COP);
  }

  // ---- street facades ----
  modulo('frente', -3.4, 0.8, 14, 0, 2);
  modulo('frente', 14, 14, 31.5, 3, 2);
  modulo('frente', 31.5, 31.5, 49, 6, 2);
  modulo('frente', 49, 49, 63, 9, 2);

  // dark damp course at the foot of the walls
  const zoc = [[X0, 14, 0], [14, 31.5, 3], [31.5, 49, 6], [49, 63, 9], [63, X1, 14]];
  for (const q of zoc) pano('frente', q[0], q[1], 0, 0.22, q[2] - 0.02, 'concreto', 0x51483f);

  // downpipes beside the steps
  for (const q of [[13.7, 0], [31.2, 3], [48.7, 6]])
    caja(q[0] - 0.05, q[0] + 0.05, 0, 13.0, q[1] - 0.08, q[1], 'metal', BR2);

  // ---- step walls facing right ----
  ventana('der', 7.7, 8.5, sill(1), head(1), 49, {vidrio: V3, marco: MARCO});
  ventana('der', 7.7, 8.5, sill(3), head(3), 49, {vidrio: V3, marco: MARCO});
  for (let r = 1; r < 6; r++)
    ventana('der', 11.9, 13.6, sill(r), head(r), 63, {vidrio: r % 2 ? V3 : V1, marco: MARCO, nx: 2, ny: 1});

  // ---- block E: narrow front and right end ----
  for (let r = 1; r < 6; r++)
    ventana('frente', 64.3, 65.2, sill(r), head(r), 14, {vidrio: V3, marco: MARCO});
  ventana('der', 21.4, 25.3, sill(0) - 0.3, head(0), X1, {vidrio: V2, marco: MARCO, nx: 4, ny: 1});
  for (let r = 1; r < 6; r++){
    if (r % 2){
      ventana('der', 22.6, 25.6, sill(r) + 0.2, head(r), X1, {vidrio: 0x4c5558, marco: MARCO});
      barras('der', 22.6, 25.6, sill(r) + 0.25, head(r) - 0.05, X1, 7);
    } else {
      ventana('der', 22.4, 26.8, sill(r), head(r), X1, {vidrio: V2, marco: MARCO, nx: 4, ny: 1});
    }
  }
  pano('der', 14, 27.5, 0, 0.22, X1 + 0.02, 'concreto', 0x51483f);
  // terrace door and rear windows
  ventana('fondo', 64.2, 67.4, yT + 0.1, head(0), 25.5, {vidrio: V1, marco: MARCO, nx: 3, ny: 1});
  for (let r = 1; r < 6; r++)
    ventana('fondo', 64.2, 67.4, sill(r), head(r), 27.5, {vidrio: r % 2 ? V1 : V2, marco: MARCO, nx: 2, ny: 1});

  // ---- left side ----
  modulo('izq', -0.4, 0, 17, X0, 1);
  modulo('izq', 16.2, 16.2, 33, X0, 1);
  modulo('izq', 35.6, 33, 55.8, 2, 1);
  pano('izq', 0, 33, 0, 0.22, X0 - 0.02, 'concreto', 0x51483f);
  pano('izq', 33, 55.8, 0, 0.22, 1.98, 'concreto', 0x51483f);

  // ---- rear and courtyard faces ----
  modulo('fondo', 14, 14, 31.5, 16, 0);
  modulo('fondo', 31.5, 31.5, 49, 19, 0);
  modulo('fondo', 49, 49, 63, 22, 0);
  modulo('fondo', 1, 2, 12, 55.8, 0);
  modulo('der', 14.2, 13, 33, 10, 0);
  modulo('der', 35.6, 33, 55.8, 12, 0);

  // courtyard entrances with small concrete canopies
  for (const q of [[14, 16], [31.5, 19], [49, 22]]){
    ventana('fondo', q[0] + 7.35, q[0] + 8.45, 0.05, 2.3, q[1], {vidrio: V3, marco: MARCO, nx: 2, ny: 1});
    caja(q[0] + 7.25, q[0] + 8.55, 2.45, 2.6, q[1], q[1] + 1.1, 'concreto', 0x9a948a);
  }
}
