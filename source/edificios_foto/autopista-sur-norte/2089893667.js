export const medidas = { ancho: 49.3, fondo: 31.4, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6650, LAD2 = 0x85543f, CON = 0xb9ab98, TEJA = 0x8d5f4b, TEJA2 = 0x74503f;
  const MARCO = 0xdedbd2, VID = 0x35424a, HIERRO = 0x2b2b2b;
  const PISO = 2.8, ALERO = 11.25, NP = 4;

  // Wall-local frame: s along the wall, o outwards, y up
  function marco(p, q){
    const dx = q[0] - p[0], dz = q[1] - p[1];
    const len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    return {
      len, nx: uz, nz: -ux,
      P: (s, o, y) => [p[0] + ux * s + uz * o, y, p[1] + uz * s - ux * o]
    };
  }
  function plano(m, s0, s1, y0, y1, o, mat, col){
    cuad(m.P(s0, o, y0), m.P(s1, o, y0), m.P(s1, o, y1), m.P(s0, o, y1), mat, col);
  }
  function bloque(m, s0, s1, y0, y1, o, mat, col, lados){
    plano(m, s0, s1, y0, y1, o, mat, col);
    cuad(m.P(s0, 0, y1), m.P(s1, 0, y1), m.P(s1, o, y1), m.P(s0, o, y1), mat, col);
    cuad(m.P(s0, 0, y0), m.P(s1, 0, y0), m.P(s1, o, y0), m.P(s0, o, y0), mat, col);
    if (lados) {
      cuad(m.P(s0, 0, y0), m.P(s0, o, y0), m.P(s0, o, y1), m.P(s0, 0, y1), mat, col);
      cuad(m.P(s1, 0, y0), m.P(s1, o, y0), m.P(s1, o, y1), m.P(s1, 0, y1), mat, col);
    }
  }
  function hueco(m, c, w, y0, y1, panel){
    const a = c - w / 2, b = c + w / 2;
    plano(m, a - 0.08, b + 0.08, y0 - 0.08, y1 + 0.08, 0.04, 'liso', MARCO);
    plano(m, a, b, y0, y1, 0.075, 'vidrio', VID);
    if (panel) plano(m, a, a + w * 0.2, y0, y1, 0.1, 'liso', MARCO);
    plano(m, c - 0.03, c + 0.03, y0, y1, 0.1, 'metal', MARCO);
  }
  function balcon(m, c, w, y){
    const a = c - w / 2, b = c + w / 2;
    bloque(m, a, b, y - 0.12, y + 0.06, 0.32, 'concreto', CON, true);
    bloque(m, a, b, y + 0.95, y + 1.02, 0.3, 'metal', HIERRO, true);
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const s = a + 0.03 + (w - 0.06) * i / n;
      plano(m, s - 0.02, s + 0.02, y + 0.05, y + 0.96, 0.29, 'metal', HIERRO);
    }
  }

  // tipo: 0 = hidden junction, 1 = windows, 2 = windows with a balcony bay
  function muro(p, q, tipo, bahias, entrada){
    const m = marco(p, q);
    plano(m, 0, m.len, 0, ALERO, 0, 'ladrillo', LAD);
    if (!tipo) return;
    bloque(m, 0, m.len, 0, 0.45, 0.08, 'concreto', 0x9c9284, true);
    bloque(m, 0, m.len, ALERO - 0.25, ALERO, 0.28, 'concreto', CON, true);
    for (let f = 1; f < NP; f++)
      plano(m, 0, m.len, f * PISO - 0.13, f * PISO + 0.07, 0.025, 'ladrillo', LAD2);
    const n = bahias || Math.max(1, Math.floor((m.len - 0.6) / 3.5));
    const paso = m.len / n;
    const medio = Math.floor(n / 2);
    for (let i = 1; i < n; i++)
      bloque(m, i * paso - 0.2, i * paso + 0.2, 0, ALERO - 0.25, 0.18, 'ladrillo', LAD2, true);
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * paso;
      const w = Math.min(2.3, paso - 1);
      for (let f = 0; f < NP; f++) {
        const y = f * PISO;
        if (entrada && i === medio && f === 0) continue;
        if (tipo === 2 && i === medio && f > 0) {
          hueco(m, c, w, y + 0.15, y + 2.3, false);
          balcon(m, c, w + 0.3, y);
        } else {
          hueco(m, c, w, y + 0.95, y + 2.3, (i + f) % 2 === 0);
          bloque(m, c - w / 2 - 0.12, c + w / 2 + 0.12, y + 0.75, y + 0.87, 0.14, 'concreto', CON, false);
        }
      }
    }
  }

  function tri(a, b, c, col){
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], 'liso', col);
  }
  function cubierta(pts, cumb, asig, yc){
    const n = pts.length, e = [];
    for (let i = 0; i < n; i++) {
      const a = marco(pts[(i + n - 1) % n], pts[i]);
      const b = marco(pts[i], pts[(i + 1) % n]);
      const k = 0.35 / (1 + a.nx * b.nx + a.nz * b.nz);
      e.push([pts[i][0] + (a.nx + b.nx) * k, ALERO, pts[i][1] + (a.nz + b.nz) * k]);
    }
    const R = cumb.map(r => [r[0], yc, r[1]]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const col = i % 2 ? TEJA2 : TEJA;
      tri(e[i], e[j], R[asig[j]], col);
      if (asig[i] !== asig[j]) tri(e[i], R[asig[j]], R[asig[i]], col);
    }
    // ridge cap
    const r0 = R[0], r1 = R[1], g = marco([r0[0], r0[2]], [r1[0], r1[2]]);
    for (const o of [-0.2, 0.2])
      cuad(g.P(0, 0, yc + 0.06), g.P(g.len, 0, yc + 0.06), g.P(g.len, o, yc - 0.08), g.P(0, o, yc - 0.08), 'liso', TEJA2);
  }

  // Outline, slightly inside the lot so that eaves fit
  const N = [0.5, 2.4], M = [13.5, 4.2], L = [20.1, 8.2], K = [15.7, 20.1];
  const B = [13.9, 23.5], A = [0.5, 19.9], C = [21.6, 30.9], D = [34.5, 23.4];
  const J = [33.2, 20.1], I = [29.2, 2.1], H = [35.7, 3.9], G = [47.3, 0.9];
  const F = [45.4, 6.9], E = [48.5, 19.2];

  // Left wing
  muro(N, M, 2);
  muro(M, L, 1);
  muro(L, K, 2);
  muro(K, B, 0);
  muro(B, A, 1);
  muro(A, N, 1);
  cubierta([N, M, L, K, B, A], [[6.5, 11.6], [13, 13]], [0, 1, 1, 1, 1, 0], 14.3);

  // Central rear body, facing the courtyard
  muro(K, J, 2, 5, true);
  muro(J, D, 0);
  muro(D, C, 1);
  muro(C, B, 1);
  muro(B, K, 0);
  cubierta([K, J, D, C, B], [[20.5, 24.4], [28.5, 23.2]], [0, 1, 1, 0, 0], 14.0);

  // Right wing
  muro(I, H, 1);
  muro(H, G, 2);
  muro(G, F, 1);
  muro(F, E, 1);
  muro(E, D, 1);
  muro(D, J, 0);
  muro(J, I, 2);
  cubierta([I, H, G, F, E, D, J], [[37, 12.5], [42.5, 11.5]], [0, 0, 1, 1, 1, 0, 0], 14.5);

  // Courtyard entrance
  const cx = 24.45;
  ventana('frente', cx - 1.1, cx + 1.1, 0.05, 2.3, 20.08, {vidrio: VID, marco: 0x4a3528, grosor: 0.1, nx: 2, ny: 1});
  caja(cx - 1.55, cx - 1.25, 0, 2.45, 19.8, 20.15, 'concreto', CON);
  caja(cx + 1.25, cx + 1.55, 0, 2.45, 19.8, 20.15, 'concreto', CON);
  caja(cx - 1.55, cx + 1.55, 2.4, 2.65, 19.75, 20.15, 'concreto', CON);

  // Brick chimneys rising through the tiled roofs
  const chim = [[5.2, 9.2], [14.4, 14.2], [25, 25.2], [36, 14.2], [42.8, 9.6]];
  for (const [x, z] of chim) {
    caja(x - 0.5, x + 0.5, 11, 15.05, z - 0.4, z + 0.4, 'ladrillo', LAD);
    caja(x - 0.6, x + 0.6, 15.05, 15.25, z - 0.5, z + 0.5, 'concreto', CON);
  }
}
