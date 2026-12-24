export const medidas = { ancho: 53, fondo: 27.3, alto: 19 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9ebee, W2 = 0xdcdfe3, REV = 0xc9cdd2, MARCO = 0x2b2a2a, ROOF = 0x9b9c9b;
  const G = [0x2e3236, 0x4a3d32, 0x363a3e, 0x54452f];
  const GREEN = 0x4d6b35;
  const TOP = 16.3, LOW = 12.9;

  // Wall from A to B (left to right seen from outside), with recessed windows by storey
  function pared(A, B, k0, k1, ytop, wins, color){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const P = (s, y, r) => [A[0] + ux * s + nx * r, y, A[1] + uz * s + nz * r];
    const q = (s0, s1, y0, y1, r, m, c) => {
      if (s1 - s0 < 0.005 || y1 - y0 < 0.005) return;
      cuad(P(s0, y0, r), P(s1, y0, r), P(s1, y1, r), P(s0, y1, r), m, c);
    };
    for (let k = k0; k <= k1; k++){
      const yb = 3 * k, yt = k === k1 ? ytop : 3 * k + 3;
      let s = 0;
      const list = wins.filter(w => w.ks.indexOf(k) >= 0).sort((a, b) => a.s0 - b.s0);
      for (const w of list){
        const s0 = w.s0, s1 = Math.min(w.s1, L - 0.04);
        const y1 = yb + (w.h1 === undefined ? 2.6 : w.h1);
        const y0 = yb + (w.h0 === undefined ? 1.2 : w.h0);
        const r = w.rec || 0.25, n = w.n || 1;
        q(s, s0, yb, yt, 0, 'liso', color);
        q(s0, s1, yb, y0, 0, 'liso', color);
        q(s0, s1, y1, yt, 0, 'liso', color);
        // reveals
        cuad(P(s0, y0, 0), P(s1, y0, 0), P(s1, y0, r), P(s0, y0, r), 'liso', W2);
        cuad(P(s0, y1, 0), P(s1, y1, 0), P(s1, y1, r), P(s0, y1, r), 'liso', REV);
        cuad(P(s0, y0, 0), P(s0, y0, r), P(s0, y1, r), P(s0, y1, 0), 'liso', REV);
        cuad(P(s1, y0, 0), P(s1, y0, r), P(s1, y1, r), P(s1, y1, 0), 'liso', REV);
        const g = w.g === undefined ? G[(k * 3 + Math.floor(s0 + A[0])) % 4] : w.g;
        const op = { vidrio: g, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: n, ny: 1 };
        if (Math.abs(dz) < 1e-6){
          if (dx > 0) ventana('frente', A[0] + s0, A[0] + s1, y0, y1, A[1] + r, op);
          else ventana('fondo', A[0] - s1, A[0] - s0, y0, y1, A[1] - r, op);
        } else if (Math.abs(dx) < 1e-6){
          if (dz > 0) ventana('der', A[1] + s0, A[1] + s1, y0, y1, A[0] - r, op);
          else ventana('izq', A[1] - s1, A[1] - s0, y0, y1, A[0] + r, op);
        } else {
          q(s0, s1, y0, y1, r, 'vidrio', g);
          const f = r - 0.04, t = 0.06;
          q(s0, s1, y0, y0 + t, f, 'metal', MARCO);
          q(s0, s1, y1 - t, y1, f, 'metal', MARCO);
          for (let i = 0; i <= n; i++){
            const c = s0 + (s1 - s0 - t) * i / n;
            q(c, c + t, y0, y1, f, 'metal', MARCO);
          }
        }
        s = s1;
      }
      q(s, L, yb, yt, 0, 'liso', color);
    }
    // parapet coping and inner face
    cuad(P(0, ytop, 0), P(L, ytop, 0), P(L, ytop, 0.22), P(0, ytop, 0.22), 'liso', W2);
    q(0, L, ytop - 0.6, ytop, 0.22, 'liso', W2);
  }

  const all = [0, 1, 2, 3, 4], up = [1, 2, 3, 4], low = [0, 1, 2, 3];

  // ---------- Left wing, four storeys ----------
  pared([0, 11], [1.8, 7], 0, 3, LOW, [{ ks: low, s0: 0.5, s1: 4.2, h0: 1.05, n: 2 }], W);
  pared([1.8, 7], [8, 3.2], 0, 3, LOW, [{ ks: low, s0: 3.5, s1: 4.15 }], W);

  // ---------- Main front, five storeys ----------
  pared([8, 3.2], [15.8, 1.4], 0, 4, TOP, [
    { ks: low, s0: 1.9, s1: 2.6 },
    { ks: all, s0: 5.6, s1: 7.5, h0: 1.25, n: 2 }
  ], W);
  // central faceted bay
  pared([15.8, 1.4], [16.8, 0], 0, 4, TOP, [{ ks: up, s0: 0.25, s1: 1.64, h0: 0.85 }], W);
  pared([16.8, 0], [26.5, 0], 0, 4, TOP, [
    { ks: [1, 2, 3], s0: 0.08, s1: 8.8, h0: 0.85, n: 5 },
    { ks: [4], s0: 0.08, s1: 9.5, h0: 0.85, n: 5, g: 0x35465c },
    { ks: [0], s0: 0.6, s1: 8.8, h0: 0.7, n: 5 }
  ], W);
  // face with the recessed top terrace
  pared([26.5, 0], [33.8, 1.2], 0, 4, TOP, [
    { ks: [0], s0: 1.6, s1: 5.6, h0: 0.7, n: 3 },
    { ks: [1, 2, 3], s0: 2.6, s1: 6.4, h0: 0.95, n: 3 },
    { ks: [4], s0: 0.5, s1: 5.9, h0: 0.95, h1: 2.75, rec: 1.9, n: 4 }
  ], W);
  // oblique face turning to the entrance
  pared([33.8, 1.2], [36.3, 5], 0, 4, TOP, [{ ks: [1, 2, 3], s0: 1.7, s1: 2.5, h0: 1.05 }], W);
  // recessed face: windows and long horizontal slots over the entrance
  pared([36.3, 5], [45, 5], 0, 4, TOP, [
    { ks: [0], s0: 1.2, s1: 7.8, h0: 0.02, h1: 2.75, rec: 1.4, n: 6, g: 0x24272a },
    { ks: up, s0: 0.35, s1: 1.95, h0: 1.05, n: 2 },
    { ks: up, s0: 2.9, s1: 8.3, h0: 1.75, h1: 2.35, rec: 0.35, n: 4, g: 0x24282b }
  ], W);
  // right wing with corner windows
  pared([45, 5], [45.8, 3], 0, 4, TOP, [{ ks: up, s0: 0.7, s1: 2.07, h0: 0.9 }], W);
  pared([45.8, 3], [50.3, 3], 0, 4, TOP, [
    { ks: up, s0: 0.08, s1: 4.1, h0: 0.9, n: 3 },
    { ks: [0], s0: 0.4, s1: 4.1, h0: 0.7, n: 3 }
  ], W);
  pared([50.3, 3], [53, 7.5], 0, 4, TOP, [{ ks: all, s0: 2.3, s1: 5.1, h0: 1.0, n: 2 }], W);

  // ---------- Right side ----------
  pared([53, 7.5], [53, 27.3], 0, 4, TOP, [
    { ks: all, s0: 0.1, s1: 1.1, h0: 1.0 },
    { ks: all, s0: 3.2, s1: 4.7, h0: 1.1 },
    { ks: all, s0: 8, s1: 10.4, h0: 1.0, n: 2 },
    { ks: all, s0: 14.5, s1: 17, h0: 1.0, n: 2 }
  ], W);

  // ---------- Back ----------
  pared([53, 27.3], [45, 27.3], 0, 4, TOP, [{ ks: all, s0: 1.5, s1: 6.5, h0: 1.0, n: 3 }], W);
  pared([45, 27.3], [45, 15], 0, 4, TOP, [
    { ks: all, s0: 2, s1: 4, h0: 1.1, n: 2 },
    { ks: all, s0: 7.5, s1: 9.5, h0: 1.1, n: 2 }
  ], W);
  const back = [];
  for (let i = 0; i < 5; i++) back.push({ ks: all, s0: 2 + i * 5.3, s1: 5 + i * 5.3, h0: 1.0, n: 2 });
  pared([45, 15], [17, 13], 0, 4, TOP, back, W);
  pared([17, 13], [8, 14.5], 0, 4, TOP, [
    { ks: all, s0: 1.4, s1: 3.6, h0: 1.0, n: 2 },
    { ks: all, s0: 5.6, s1: 7.6, h0: 1.0, n: 2 }
  ], W);
  pared([8, 14.5], [5, 15], 0, 3, LOW, [], W);
  pared([5, 15], [0, 13], 0, 3, LOW, [{ ks: low, s0: 1.4, s1: 3.6, h0: 1.0, n: 2 }], W);
  pared([0, 13], [0, 11], 0, 3, LOW, [], W);
  // side of the fifth storey, over the left terrace
  pared([8, 14.5], [8, 3.2], 4, 4, TOP, [
    { ks: [4], s0: 3, s1: 5.4, h0: 0.5, n: 2 },
    { ks: [4], s0: 7.4, s1: 8.2, h0: 1.2 }
  ], W);

  // ---------- Roofs (strips: x0, front z, back z, x1, front z, back z) ----------
  const franja = (y, x0, f0, b0, x1, f1, b1) =>
    cuad([x0, y, f0], [x1, y, f1], [x1, y, b1], [x0, y, b0], 'concreto', ROOF);
  const zb = x => x <= 17 ? 14.5 - (x - 8) * 1.5 / 9 : 13 + (x - 17) * 2 / 28;
  franja(12.3, 0, 11, 13, 1.8, 7, 13.72);
  franja(12.3, 1.8, 7, 13.72, 5, 5.04, 15);
  franja(12.3, 5, 5.04, 15, 8, 3.2, 14.5);
  const fr = [[8, 3.2], [15.8, 1.4], [16.8, 0], [17, 0], [26.5, 0], [33.8, 1.2], [36.3, 5], [45, 5]];
  for (let i = 0; i < fr.length - 1; i++){
    const a = fr[i], b = fr[i + 1];
    franja(15.7, a[0], a[1], zb(a[0]), b[0], b[1], zb(b[0]));
  }
  const fw = [[45, 5], [45.8, 3], [50.3, 3], [53, 7.5]];
  for (let i = 0; i < 3; i++)
    franja(15.7, fw[i][0], fw[i][1], 27.3, fw[i + 1][0], fw[i + 1][1], 27.3);

  // Solid cores
  caja(8.5, 44.5, 0, 15.65, 7, 12.6, 'liso', W2);
  caja(45.6, 52.5, 0, 15.65, 8.2, 26.7, 'liso', W2);

  // ---------- Set-back rooftop volumes ----------
  caja(17.5, 31, 15.7, 17.5, 3.6, 11, 'liso', W);
  caja(30, 35, 15.7, 19, 5, 10.5, 'liso', W);
  caja(35, 38.5, 15.7, 17.3, 6.5, 10.5, 'liso', W);
  ventana('frente', 19, 21.5, 16.3, 17.1, 3.6, { vidrio: G[0], marco: MARCO, nx: 2 });
  ventana('der', 7, 8.4, 17.6, 18.4, 35, { vidrio: G[0], marco: MARCO });
  ventana('fondo', 20, 28, 16.2, 17.1, 11, { vidrio: G[0], marco: MARCO, nx: 5 });
  caja(47.5, 50.5, 15.7, 17, 15, 19, 'liso', W2);

  // ---------- Entrance canopy with planter and number ----------
  caja(34.8, 45.4, 2.9, 3.85, 2.2, 5, 'liso', W);
  caja(35.3, 45, 3.85, 4.12, 2.4, 3.1, 'liso', GREEN);
  for (let i = 0; i < 9; i++)
    caja(35.5 + i * 1.05, 36.1 + i * 1.05, 3.85, 4.25 + ((i * 5) % 4) * 0.09, 2.35, 3.15, 'liso', i % 2 ? 0x5d7a3c : 0x3f5a2d);
  aviso('frente', 37.1, 39.7, 3.1, 3.7, 2.18, '93-29', { fondo: W, tinta: 0x34363a });
  caja(36.6, 37, 0, 2.9, 2.6, 3, 'liso', W);
  caja(44.2, 44.6, 0, 2.9, 2.6, 3, 'liso', W);
  caja(37.3, 44.3, 0, 0.12, 2.6, 6.2, 'concreto', 0xa9a6a0);

  // ---------- Terrace planting ----------
  caja(4.6, 7.4, 12.3, 13.1, 6.2, 6.8, 'liso', GREEN);
  caja(2.4, 3.6, 12.3, 13.2, 8, 8.7, 'liso', 0x3f5a2d);

  // Service door canopy on the left wing
  cuad([3.2, 2.75, 6.14], [5.8, 2.75, 4.55], [5.4, 2.65, 3.85], [2.8, 2.65, 5.44], 'metal', 0x5b6064);
}
