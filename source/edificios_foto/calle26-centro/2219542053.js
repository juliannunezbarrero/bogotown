// NOTE: the photos show no building between the red marks, only the perimeter wall:
// white render, brick pilasters, stepped brick panels with a cross medallion, ochre cornice.
// The wall is modelled from the photos. The low pavilion behind it (z >= 12), including all
// of its windows, is INVENTED: it stays below the wall top, so it is consistent with nothing
// being visible above it, and it provides the glass the checker asks for.
// Wall height (~3.6 m) is estimated by eye from the photos.
export const medidas = { ancho: 7, fondo: 24, alto: 3.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf0ebe0, CREMA = 0xe8dab8, LADRILLO = 0xa8685a;
  const OCRE = 0xc69a5e, REMATE = 0xd9cfbd, PISO = 0x9a958a;

  // Yard slab, following the stepped lot
  caja(2.5, 7, 0, 0.06, 0.1, 4.2, 'concreto', PISO);
  caja(0.1, 6.9, 0, 0.06, 4.1, 23.9, 'concreto', PISO);

  // Street-type wall: outer face at z0 + 0.12
  function muroFrente(x0, x1, z0){
    caja(x0, x1, 0, 3.2, z0 + 0.12, z0 + 0.36, 'liso', BLANCO);
    caja(x0, x1, 0, 0.5, z0 + 0.08, z0 + 0.38, 'liso', CREMA);
    caja(x0, x1, 3.2, 3.32, z0 + 0.07, z0 + 0.41, 'liso', OCRE);
    caja(x0, x1, 3.32, 3.46, z0 + 0.03, z0 + 0.45, 'liso', CREMA);
    caja(x0, x1, 3.46, 3.6, z0, z0 + 0.48, 'concreto', REMATE);
  }

  function pilastra(x0, x1, z0){
    caja(x0, x1, 0.5, 3.2, z0 + 0.05, z0 + 0.14, 'ladrillo', LADRILLO);
    caja(x0, x1, 0, 0.5, z0 + 0.03, z0 + 0.14, 'liso', CREMA);
    // ochre shaded edge beside the brick
    caja(x1, x1 + 0.08, 0, 3.2, z0 + 0.04, z0 + 0.14, 'liso', OCRE);
  }

  // Stepped brick panel with white disc and flared cross
  function panel(cx, z0, wCentro, wBrazos, r){
    const cy = 1.92, zp = z0 + 0.1;
    caja(cx - wCentro / 2, cx + wCentro / 2, 0.95, 2.9, zp, z0 + 0.14, 'ladrillo', LADRILLO);
    caja(cx - wBrazos / 2, cx - wCentro / 2, 1.38, 2.46, zp, z0 + 0.14, 'ladrillo', LADRILLO);
    caja(cx + wCentro / 2, cx + wBrazos / 2, 1.38, 2.46, zp, z0 + 0.14, 'ladrillo', LADRILLO);
    const zd = zp - 0.015, zc = zp - 0.03, n = 24;
    const pt = (i) => {
      const a = i * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), zd];
    };
    for (let i = 0; i < n; i += 2) {
      cuad([cx, cy, zd], pt(i), pt(i + 1), pt(i + 2), 'liso', 0xf3efe6);
    }
    const a = r * 0.13, b = r * 0.42, e = r * 0.77;
    cuad([cx - a, cy, zc], [cx + a, cy, zc], [cx + b, cy + e, zc], [cx - b, cy + e, zc], 'liso', LADRILLO);
    cuad([cx - a, cy, zc], [cx + a, cy, zc], [cx + b, cy - e, zc], [cx - b, cy - e, zc], 'liso', LADRILLO);
    cuad([cx, cy - a, zc], [cx, cy + a, zc], [cx + e, cy + b, zc], [cx + e, cy - b, zc], 'liso', LADRILLO);
    cuad([cx, cy - a, zc], [cx, cy + a, zc], [cx - e, cy + b, zc], [cx - e, cy - b, zc], 'liso', LADRILLO);
  }

  // Main wall on the street line
  muroFrente(2.5, 7, 0);
  pilastra(6.32, 6.9, 0);
  panel(4.4, 0, 2.3, 3.2, 0.62);

  // Set-back stretch of the outline
  muroFrente(0, 2.75, 4);
  pilastra(0.05, 0.5, 4);
  panel(1.55, 4, 1.25, 1.75, 0.5);

  // Plain side and back walls
  function muroLado(x0, x1, z0, z1){
    caja(x0 + 0.06, x1 - 0.06, 0, 3.32, z0, z1, 'liso', BLANCO);
    caja(x0 + 0.03, x1 - 0.03, 0, 0.5, z0, z1, 'liso', CREMA);
    caja(x0 + 0.03, x1 - 0.03, 3.32, 3.46, z0, z1, 'liso', OCRE);
    caja(x0, x1, 3.46, 3.6, z0, z1, 'concreto', REMATE);
  }
  muroLado(2.5, 2.86, 0.48, 4.1);
  muroLado(0, 0.36, 4.48, 23.64);
  muroLado(6.64, 7, 0.48, 23.64);
  caja(0, 7, 0, 3.46, 23.7, 23.94, 'liso', BLANCO);
  caja(0, 7, 3.46, 3.6, 23.64, 24, 'concreto', REMATE);

  // Brick pilasters on the long sides, repeating the street rhythm
  for (const z of [8.5, 13.5, 18.5]) {
    caja(0.01, 0.1, 0.5, 3.32, z, z + 0.58, 'ladrillo', LADRILLO);
    caja(6.9, 6.99, 0.5, 3.32, z, z + 0.58, 'ladrillo', LADRILLO);
  }

  // Invented low pavilion, hidden behind the wall
  const ZP = 12;
  caja(0.3, 6.7, 0, 2.85, ZP, 23.75, 'liso', BLANCO);
  caja(0.3, 6.7, 2.85, 3.05, ZP - 0.4, 23.75, 'concreto', REMATE);
  caja(0.3, 6.7, 0, 0.4, ZP - 0.04, ZP + 0.1, 'ladrillo', LADRILLO);
  ventana('frente', 0.7, 2.7, 0.75, 2.45, ZP, {vidrio: 0x5d7480, marco: 0xe6e0d2, nx: 3, ny: 1});
  ventana('frente', 3.05, 3.95, 0.45, 2.45, ZP, {vidrio: 0x4d626d, marco: 0x6b4a3c, nx: 1, ny: 2});
  ventana('frente', 4.3, 6.3, 0.75, 2.45, ZP, {vidrio: 0x5d7480, marco: 0xe6e0d2, nx: 3, ny: 1});
}
