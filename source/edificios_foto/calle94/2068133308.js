export const medidas = { ancho: 14.4, fondo: 28.9, alto: 28.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.4, D = 28.9;
  const BR = 0xa89a8d, BR2 = 0xb3a698, BAND = 0xa3a49b, CON = 0x8f8d86;
  const BLUE = 0x2b56a8, BLUE2 = 0x3c69b4, NAVY = 0x25344f, FR = 0x20252d, DARK = 0x25231f;
  const Y0 = 3.9, H = 2.75, N = 8, BH = 0.55, TOP = Y0 + H * N, FIN = 27.2;
  const ZF = 1.1, ZB = 12;

  // ---------- ground floor: open front on columns, solid behind ----------
  caja(0, W, 0, 3.3, 5, D - 0.1, 'concreto', 0x77736c);
  for (const x of [0.35, 4.2, 6.95, 9.7, 13.55]) {
    caja(x, x + 0.5, 0, 3.3, 0.1, 0.65, 'concreto', CON);
  }
  // perforated brick screens in the shade of the ground floor
  for (const x of [2.0, 7.7, 11.6]) {
    caja(x, x + 0.8, 0, 3.3, 2.2, 2.4, 'ladrillo', 0x6d5a4d);
    // concrete beam tying the screen back to the solid ground floor volume
    caja(x + 0.25, x + 0.55, 2.9, 3.3, 2.4, 5, 'concreto', 0x77736c);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++)
      pano('frente', x + 0.1 + c * 0.23, x + 0.22 + c * 0.23, 2.3 + r * 0.19, 2.4 + r * 0.19, 2.19, 'liso', DARK);
  }
  // yellow pipes hung under the slab
  caja(0.5, 13.9, 3.12, 3.3, 1.3, 1.42, 'metal', 0xb79a3c);
  caja(3.0, 11.5, 3.05, 3.3, 3.0, 3.12, 'metal', 0xa88c35);
  caja(5.6, 5.72, 3.1, 3.3, 0.8, 5, 'metal', 0xb79a3c);
  caja(10.8, 10.92, 3.1, 3.3, 0.8, 5, 'metal', 0xb79a3c);

  // ---------- site hoarding ----------
  const FEN = 0x596173;
  caja(0, W, 0, 2.4, 0.05, 0.1, 'metal', FEN);
  caja(0, 0.05, 0, 2.4, 0.1, 5, 'metal', FEN);
  caja(W - 0.05, W, 0, 2.4, 0.1, 5, 'metal', FEN);
  for (let i = 1; i < 6; i++) caja(i * 2.4 - 0.025, i * 2.4 + 0.025, 0, 2.45, 0.02, 0.05, 'metal', 0x3a3e48);
  // graffiti strokes
  const trazo = (x0, y0, x1, y1, w, col, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const letras = [
    [[0.3, 0.6, 0.3, 2.0], [0.3, 2.0, 0.95, 0.6], [0.95, 0.6, 0.95, 2.0]],
    [[1.35, 1.95, 2.25, 1.95], [2.2, 1.9, 1.4, 0.7], [1.35, 0.65, 2.25, 0.65]],
    [[3.0, 2.0, 3.4, 1.3], [3.85, 2.0, 3.3, 0.5]],
    [[4.2, 0.5, 4.2, 1.95], [4.2, 1.95, 4.75, 0.5], [4.75, 0.5, 4.75, 1.95]],
    [[5.2, 1.95, 5.9, 1.95], [5.25, 1.95, 5.25, 0.6], [5.2, 0.6, 5.9, 0.6]],
    [[6.3, 1.95, 7.0, 1.95], [6.3, 1.3, 7.0, 1.3], [6.9, 1.9, 6.4, 0.55]]
  ];
  for (const le of letras) {
    for (const s of le) trazo(s[0], s[1], s[2], s[3], 0.46, 0x15161b, 0.035);
    for (const s of le) trazo(s[0], s[1], s[2], s[3], 0.27, 0xa3a7ad, 0.02);
  }
  for (let i = 0; i < 4; i++) {
    trazo(8.3 + i * 0.6, 0.6, 8.5 + i * 0.6, 1.9, 0.44, 0xa9adb5, 0.035);
    trazo(8.3 + i * 0.6, 0.65, 8.5 + i * 0.6, 1.85, 0.32, 0x23252e, 0.02);
  }
  const verde = [[12.3, 0.4, 13.7, 0.4], [12.3, 0.4, 12.5, 1.7], [13.7, 0.4, 13.5, 1.7], [12.3, 1.7, 13.7, 1.7], [12.6, 1.7, 12.7, 2.2], [13.4, 1.7, 13.3, 2.2], [12.7, 2.2, 13.3, 2.2], [12.5, 1.2, 13.5, 1.2]];
  for (const s of verde) trazo(s[0], s[1], s[2], s[3], 0.08, 0x5fa078, 0.03);

  // ---------- main volumes ----------
  caja(0.45, W - 0.45, 3.3, TOP, ZF, ZB, 'concreto', CON);
  caja(1.3, W - 1.3, 3.3, TOP, ZB, D - 0.1, 'ladrillo', BR);
  // brick base beam above the open ground floor
  caja(0.45, W - 0.45, 3.3, Y0, 0, ZF, 'ladrillo', BR);
  // blank side walls, rising above the roof, with a vertical joint
  for (const x of [0, W - 0.45]) {
    caja(x, x + 0.45, 3.3, FIN, 0, 8.6, 'ladrillo', BR2);
    caja(x, x + 0.45, 3.3, FIN, 8.66, ZB, 'ladrillo', BR2);
  }

  // ---------- main facade: two mirrored halves around the brick lattice ----------
  for (let h = 0; h < 2; h++) {
    const X = x => h ? W - x : x;
    const S = (a, b) => h ? [W - b, W - a] : [a, b];
    const box = (a, b, y0, y1, z0, z1, m, c) => { const s = S(a, b); caja(s[0], s[1], y0, y1, z0, z1, m, c); };
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * H, yt = y + H - BH;
      const vid = k === 0 ? NAVY : BLUE;
      // concrete band
      box(0.45, 6.4, yt, y + H, -0.12, ZF, 'concreto', BAND);
      // projecting lip in front of the balcony bay
      box(2.3, 4.7, yt + 0.3, y + H, -0.24, -0.12, 'concreto', BAND);
      // piers beside the recess
      box(1.9, 2.2, y, yt, 0, ZF, 'ladrillo', BR);
      box(4.8, 5.1, y, yt, 0, ZF, 'ladrillo', BR);
      // splayed cheeks of the recess
      cuad([X(2.2), y, 0], [X(2.5), y, ZF], [X(2.5), yt, ZF], [X(2.2), yt, 0], 'ladrillo', BR2);
      cuad([X(4.8), y, 0], [X(4.3), y, ZF], [X(4.3), yt, ZF], [X(4.8), yt, 0], 'ladrillo', BR2);
      // recessed glazing
      const r = S(2.5, 4.3);
      ventana('frente', r[0], r[1], y, yt, ZF, { vidrio: k === 0 ? NAVY : BLUE2, marco: FR, nx: 3, ny: 1 });
      if (k === 0) {
        const b = S(2.2, 4.8);
        baranda('frente', b[0], b[1], y, 0.05, { alto: 1.0, color: 0x23262c, cada: 0.14 });
      }
      // flanking windows, each with a top-hung sash
      const wins = [[0.45, 1.9, 1], [5.1, 6.4, 0]];
      for (const w of wins) {
        box(w[0], w[1], y, yt, 0.25, ZF, 'concreto', CON);
        const s = S(w[0], w[1]);
        ventana('frente', s[0], s[1], y, yt, 0.25, { vidrio: vid, marco: FR, nx: 2, ny: 1 });
        const mid = (w[0] + w[1]) / 2;
        const q = w[2] ? S(mid, w[1] - 0.07) : S(w[0] + 0.07, mid);
        const ys = yt - 0.85;
        caja(q[0], q[1], ys - 0.04, ys + 0.04, 0.17, 0.25, 'metal', FR);
        const open = k > 0 && (k * 3 + h + w[2]) % 4 !== 0;
        if (open) {
          const zo = -0.08, yo = ys + 0.08;
          cuad([q[0], yt - 0.06, 0.18], [q[1], yt - 0.06, 0.18], [q[1], yo, zo], [q[0], yo, zo], 'vidrio', 0x4a78c8);
          caja(q[0], q[1], yo - 0.04, yo + 0.02, zo - 0.02, zo + 0.03, 'metal', FR);
        }
      }
    }
  }

  // ---------- central perforated brick lattice ----------
  caja(6.4, 8.0, Y0, TOP, 0.3, ZF, 'liso', DARK);
  const LT = TOP + 0.35;
  const tiras = [[6.4, 6.66, 1], [6.77, 7.63, 5], [7.74, 8.0, 1]];
  for (const t of tiras) {
    caja(t[0], t[1], Y0 - 0.05, LT, -0.16, 0.3, 'ladrillo', 0x9a8878);
    const paso = (t[1] - t[0]) / t[2];
    for (let r = 0; r < 87; r++) {
      const y = Y0 + 0.1 + r * 0.25;
      const off = r % 2 ? 0.02 : -0.02;
      for (let c = 0; c < t[2]; c++) {
        const cx = t[0] + paso * (c + 0.5) + off;
        pano('frente', cx - 0.055, cx + 0.055, y, y + 0.13, -0.17, 'liso', 0x332c27);
      }
    }
  }
  for (let k = 1; k <= N; k++) {
    const y = Y0 + k * H;
    caja(6.66, 6.77, y - 0.2, y, 0, 0.3, 'concreto', BAND);
    caja(7.63, 7.74, y - 0.2, y, 0, 0.3, 'concreto', BAND);
  }

  // ---------- rear wing: deep grid on both sides ----------
  const MZ = 3.9, Z1 = 13.0, ZE = D - 0.1;
  for (let h = 0; h < 2; h++) {
    const cara = h ? 'der' : 'izq';
    const S = (a, b) => h ? [W - b, W - a] : [a, b];
    const P = x => h ? W - x : x;
    const box = (a, b, y0, y1, z0, z1, m, c) => { const s = S(a, b); caja(s[0], s[1], y0, y1, z0, z1, m, c); };
    // vertical piers
    box(0.2, 1.3, 3.3, TOP, ZB, Z1, 'ladrillo', BR2);
    for (let i = 0; i < 4; i++) {
      const z = Z1 + i * MZ;
      box(0.2, 1.3, 3.3, TOP, z + 2.0, z + 2.5, 'ladrillo', BR2);
      box(0.2, 1.3, 3.3, TOP, z + 3.4, i === 3 ? ZE : z + MZ, 'ladrillo', BR2);
    }
    // floor bands
    box(0.2, 1.3, 3.3, Y0, Z1, ZE, 'ladrillo', BR2);
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * H, yt = y + H - BH;
      box(0.2, 1.3, yt, y + H, Z1, ZE, 'ladrillo', BR2);
      for (let i = 0; i < 4; i++) {
        const z = Z1 + i * MZ;
        box(0.65, 1.3, y, yt, z, z + 2.0, 'liso', 0x6d665e);
        ventana(cara, z, z + 2.0, y, yt, P(0.65), { vidrio: k === 0 ? NAVY : BLUE, marco: FR, nx: 2, ny: 1 });
        ventana(cara, z + 2.5, z + 3.4, y, yt, P(1.3), { vidrio: 0x1d2840, marco: FR });
        if (k === 0) baranda(cara, z + 2.5, z + 3.4, y, P(0.3), { alto: 1.0, color: 0x23262c, cada: 0.15 });
      }
    }
    // roof parapet of the wing
    box(0.2, 0.4, TOP, TOP + 0.5, ZB, ZE, 'ladrillo', BR2);
  }

  // ---------- back facade ----------
  rejilla(1.6, W - 1.6, Y0, TOP, 4, N, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.5, y0 + 2.2, D - 0.1, { vidrio: BLUE, marco: FR, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });

  // ---------- roof ----------
  techo(0.45, W - 0.45, ZF, ZB, TOP + 0.02, 'concreto', 0x86847e);
  techo(0.4, W - 0.4, ZB, ZE - 0.2, TOP + 0.02, 'concreto', 0x86847e);
  caja(0.2, W - 0.2, TOP, TOP + 0.5, ZE - 0.2, ZE, 'ladrillo', BR2);
  caja(0.45, 6.4, TOP, TOP + 0.35, 0, 0.2, 'concreto', BAND);
  caja(8.0, W - 0.45, TOP, TOP + 0.35, 0, 0.2, 'concreto', BAND);
  // step between the taller front block and the rear wing
  caja(0.45, W - 0.45, TOP, TOP + 0.6, ZB - 0.2, ZB, 'ladrillo', BR2);
  // stair and lift core
  caja(5.2, 9.2, TOP, 28.0, 13.5, 18.5, 'ladrillo', BR);
  caja(5.1, 9.3, 27.95, 28.1, 13.4, 18.6, 'concreto', BAND);
  pano('frente', 6.7, 7.6, TOP + 0.03, TOP + 1.95, 13.48, 'metal', 0x4a4d50);
  caja(10.2, 11.6, TOP, TOP + 0.9, 20, 21.6, 'metal', 0x9a9c9c);
}
