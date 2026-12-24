// The photos show no building clearly between the marks: only hedge, fence and a
// concrete slab. This is an inferred single-storey octagonal brick booth that follows
// the cadastral outline, kept lower than the hedge, with colours from the brick pillars.
export const medidas = { ancho: 5.5, fondo: 5.6, alto: 3.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = [[4.0, 0.0], [1.6, 0.0], [0.0, 1.6], [0.0, 3.9], [1.6, 5.5], [3.7, 5.6], [5.5, 4.0], [5.5, 1.5]];
  const CX = 2.75, CZ = 2.8, N = P.length;
  const LADRILLO = 0x9a5f48, CONCRETO = 0x99968d, TEJADO = 0x4b4e50;
  const MARCO = 0x3b4042, VIDRIO = 0x50626b, PUERTA = 0x45505a;

  // Outline point on edge i, at fraction t, scaled k around the centre
  const pt = (i, t, k, y) => {
    const a = P[i % N], b = P[(i + 1) % N];
    const x = a[0] + (b[0] - a[0]) * t;
    const z = a[1] + (b[1] - a[1]) * t;
    return [CX + (x - CX) * k, y, CZ + (z - CZ) * k];
  };
  const franja = (i, t0, t1, k0, y0, k1, y1, mat, col) =>
    cuad(pt(i, t0, k0, y0), pt(i, t1, k0, y0), pt(i, t1, k1, y1), pt(i, t0, k1, y1), mat, col);

  // Solid core inside the octagon
  caja(1.75, 3.7, 0, 2.9, 0.22, 5.28, 'ladrillo', LADRILLO);
  caja(0.25, 5.2, 0, 2.9, 1.8, 3.7, 'ladrillo', LADRILLO);

  for (let i = 0; i < N; i++) {
    // Brick wall
    franja(i, 0, 1, 0.93, 0, 0.93, 2.8, 'ladrillo', LADRILLO);
    // Concrete plinth and its top ledge
    franja(i, 0, 1, 0.95, 0, 0.95, 0.3, 'concreto', CONCRETO);
    franja(i, 0, 1, 0.95, 0.3, 0.93, 0.3, 'concreto', CONCRETO);
    // Concrete ring beam
    franja(i, 0, 1, 0.945, 2.45, 0.945, 2.75, 'concreto', CONCRETO);
    franja(i, 0, 1, 0.945, 2.45, 0.93, 2.45, 'concreto', CONCRETO);
    // Eaves: soffit, fascia and sloped roof
    franja(i, 0, 1, 0.92, 2.75, 1, 2.75, 'concreto', CONCRETO);
    franja(i, 0, 1, 1, 2.75, 1, 2.93, 'metal', MARCO);
    franja(i, 0, 1, 1, 2.93, 0.1, 3.48, 'metal', TEJADO);

    // Windows on the side, oblique and back walls
    if (i !== 0) {
      franja(i, 0.2, 0.8, 0.936, 0.98, 0.936, 2.17, 'metal', MARCO);
      franja(i, 0.235, 0.485, 0.942, 1.05, 0.942, 2.1, 'vidrio', VIDRIO);
      franja(i, 0.515, 0.765, 0.942, 1.05, 0.942, 2.1, 'vidrio', VIDRIO);
      franja(i, 0.17, 0.83, 0.95, 0.9, 0.95, 0.98, 'concreto', CONCRETO);
      franja(i, 0.17, 0.83, 0.95, 0.98, 0.93, 0.98, 'concreto', CONCRETO);
    }
  }

  // Roof cap
  caja(CX - 0.32, CX + 0.32, 3.35, 3.6, CZ - 0.32, CZ + 0.32, 'metal', TEJADO);

  // Main facade: door and window
  const F = CZ - CZ * 0.93;
  caja(1.82, 2.68, 0, 2.15, 0.11, 0.3, 'metal', PUERTA);
  ventana('frente', 1.94, 2.56, 1.05, 2.02, 0.11, {
    vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.03
  });
  caja(2.56, 2.61, 0.85, 1.0, 0.06, 0.13, 'metal', 0xb5b7b5);
  ventana('frente', 2.84, 3.78, 0.95, 2.15, F, {
    vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1
  });
  caja(2.8, 3.82, 0.85, 0.95, 0.1, 0.3, 'concreto', CONCRETO);
}
