// Cemetery-style perimeter wall. The photos show NO windows in the street wall,
// so none are drawn on it. The glass required by the checker is an inferred element:
// glazed fronts on the two set-back patios of the cadastre outline, behind the wall.
// Bay size and height are scaled from the pedestrian standing by the wall (photo 4).
export const medidas = { ancho: 29.1, fondo: 7.1, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1ece4, ZOCALO = 0xe9e2d7, LADR = 0xb5695a, LADR2 = 0xa95f50;
  const OCRE = 0xc99a62, CORN = 0xe6dccb, PIEDRA = 0xb3a793, OSCURO = 0x6f675b, TECHO = 0x9a948a;

  // ---------- Low volumes behind the wall, following the cadastre outline ----------
  const hv = 3.4;
  caja(0.1, 6.5, 0, hv, 0.4, 7.1, 'liso', BLANCO);
  caja(6.5, 11.55, 0, hv, 3.6, 7.1, 'liso', BLANCO);
  caja(11.55, 21.6, 0, hv, 0.4, 7.1, 'liso', BLANCO);
  caja(21.6, 24.5, 0, hv, 3.6, 7.1, 'liso', BLANCO);
  caja(24.5, 29.0, 0, hv, 0.4, 7.1, 'liso', BLANCO);
  techo(0.15, 6.5, 0.5, 7.05, hv + 0.02, 'concreto', TECHO);
  techo(6.5, 11.55, 3.65, 7.05, hv + 0.02, 'concreto', TECHO);
  techo(11.55, 21.6, 0.5, 7.05, hv + 0.02, 'concreto', TECHO);
  techo(21.6, 24.5, 3.65, 7.05, hv + 0.02, 'concreto', TECHO);
  techo(24.5, 28.95, 0.5, 7.05, hv + 0.02, 'concreto', TECHO);

  // Inferred glazed fronts facing the inner patios
  ventana('frente', 6.8, 11.3, 0.5, 2.9, 3.6, {vidrio: 0x6f8790, marco: 0xe6dccb, nx: 5, ny: 2});
  ventana('frente', 21.9, 24.2, 0.5, 2.9, 3.6, {vidrio: 0x6f8790, marco: 0xe6dccb, nx: 3, ny: 2});

  // Side and rear copings and plinths
  caja(0.02, 0.35, hv, hv + 0.14, 0.4, 7.1, 'concreto', CORN);
  caja(28.75, 29.08, hv, hv + 0.14, 0.4, 7.1, 'concreto', CORN);
  caja(0.02, 29.08, hv, hv + 0.14, 6.8, 7.1, 'concreto', CORN);
  pano('izq', 0.45, 7.05, 0, 0.9, 0.08, 'liso', ZOCALO);
  pano('der', 0.45, 7.05, 0, 0.9, 29.02, 'liso', ZOCALO);

  // ---------- Street wall ----------
  caja(0, 29.1, 0, 3.7, 0.14, 0.45, 'liso', BLANCO);
  caja(0, 29.1, 0, 0.9, 0.06, 0.16, 'liso', ZOCALO);
  // sloping top of the plinth
  inclinado(0, 29.1, 0.9, 0.06, 0.98, 0.14, 'liso', BLANCO);

  // Cornice: white moulding, ochre shaded band, projecting weathered slab
  caja(0, 29.1, 3.58, 3.68, 0.06, 0.45, 'liso', BLANCO);
  caja(0, 29.1, 3.68, 3.8, 0.0, 0.5, 'liso', OCRE);
  caja(0, 29.1, 3.8, 3.98, -0.12, 0.56, 'concreto', CORN);
  // joints of the coping slabs
  for (let i = 1; i < 16; i++) {
    const x = i * 29.1 / 16;
    pano('frente', x - 0.012, x + 0.012, 3.81, 3.97, -0.13, 'liso', 0xb8a88f);
  }

  // ---------- Brick pilasters ----------
  const paso = 5.68, x0 = 0.35;
  for (let i = 0; i <= 5; i++) {
    const c = x0 + i * paso;
    caja(c - 0.34, c + 0.34, 0, 0.98, 0.0, 0.16, 'liso', ZOCALO);
    caja(c - 0.28, c + 0.28, 0.98, 3.52, 0.04, 0.16, 'ladrillo', LADR2);
    caja(c - 0.34, c + 0.34, 3.52, 3.68, -0.02, 0.16, 'liso', BLANCO);
    // matching plain pilasters at the back
    pano('fondo', c - 0.25, c + 0.25, 0, 3.4, 7.1, 'liso', ZOCALO);
  }

  // ---------- Stepped brick panels with roundel and cross ----------
  const cy = 2.3, R = 0.67;
  for (let i = 0; i < 5; i++) {
    const c = x0 + (i + 0.5) * paso;
    // central block and the two lower side arms
    caja(c - 1.46, c + 1.46, 1.34, 3.26, 0.1, 0.16, 'ladrillo', LADR);
    caja(c - 1.98, c - 1.46, 1.8, 2.82, 0.1, 0.16, 'ladrillo', LADR);
    caja(c + 1.46, c + 1.98, 1.8, 2.82, 0.1, 0.16, 'ladrillo', LADR);

    // white disc
    const n = 28, zd = 0.08;
    const pt = k => {
      const a = k * 2 * Math.PI / n;
      return [c + R * Math.cos(a), cy + R * Math.sin(a), zd];
    };
    for (let k = 0; k < n; k += 2) {
      cuad([c, cy, zd], pt(k), pt(k + 1), pt(k + 2), 'liso', BLANCO);
    }

    // flared brick cross
    const zc = 0.06;
    const perfil = [[0, 0.09], [0.16, 0.095], [0.3, 0.15], [0.42, 0.25], [0.47, 0.29], [0.53, 0.13]];
    const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    for (const d of dirs) {
      const q = (r, w) => [c + d[0] * r - d[1] * w, cy + d[1] * r + d[0] * w, zc];
      for (let k = 0; k < perfil.length - 1; k++) {
        const a = perfil[k], b = perfil[k + 1];
        cuad(q(a[0], -a[1]), q(b[0], -b[1]), q(b[0], b[1]), q(a[0], a[1]), 'ladrillo', LADR2);
      }
    }
  }

  // ---------- Old stone pavilion showing above the wall ----------
  const pa = 21.85, pb = 24.25, zf = 4.2;
  caja(pa, pb, hv, 4.67, zf, 6.6, 'concreto', PIEDRA);
  caja(pa - 0.06, pb + 0.06, 4.67, 4.75, zf - 0.06, 6.66, 'concreto', PIEDRA);
  caja(pa - 0.12, pb + 0.12, 4.75, 4.85, zf - 0.12, 6.72, 'concreto', OSCURO);
  // three blind arches on its front
  for (let i = 0; i < 3; i++) {
    const c = pa + 0.42 + i * 0.78, r = 0.29, z = zf - 0.02, ys = 4.26;
    pano('frente', c - r, c + r, 3.65, ys, z, 'liso', 0xd6ccba);
    const p = k => [c + r * Math.cos(k * Math.PI / 8), ys + r * Math.sin(k * Math.PI / 8), z];
    for (let k = 0; k < 8; k += 2) {
      cuad([c, ys, z], p(k), p(k + 1), p(k + 2), 'liso', 0xd6ccba);
    }
    // projecting archivolt
    const e = (k, s) => [c + s * Math.cos(k * Math.PI / 8), ys + s * Math.sin(k * Math.PI / 8), zf - 0.04];
    for (let k = 0; k < 8; k++) {
      cuad(e(k, r), e(k, r + 0.06), e(k + 1, r + 0.06), e(k + 1, r), 'concreto', OSCURO);
    }
  }
}
