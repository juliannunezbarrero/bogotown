export const medidas = { ancho: 82.9, fondo: 8.0, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b9bd, GRIS2 = 0xa6abae, BLANCO = 0xc9ccce, LAD = 0xa3583a, LAD2 = 0x96502f;
  const PUERTA = 0x4a2a20, OSC = 0x33373a, VID = 0x55626b, MARCO = 0xd9dcde, LOSA = 0x8f9496;
  const X0 = 9.5, X1 = 82.9, ZB = 6.4;
  const N = 13, paso = (X1 - X0 - 1) / N;
  const c = i => X0 + 0.5 + i * paso;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 12.6, 1.4, ZB, 'liso', GRIS);            // core, back wall of the galleries
  caja(X0, X1, 0, 0.7, 0, 1.4, 'concreto', 0x9a9d9e);      // plinth
  caja(X0, X1, 2.9, 3.15, -0.08, 1.4, 'concreto', BLANCO); // slab over ground gallery
  caja(X0, X1, 3.15, 5.3, 0, 1.4, 'ladrillo', LAD);        // brick storey
  caja(X0, X1, 5.3, 5.6, -0.08, 1.4, 'concreto', BLANCO);  // access gallery slab
  caja(X0, X1, 7.95, 8.12, 0.15, 1.4, 'concreto', LOSA);   // ledge over gallery
  caja(X0, X1, 8.12, 10.4, 0.55, 1.4, 'liso', GRIS);       // 4th storey
  caja(X0, X1, 10.4, 12.9, 0.4, 0.7, 'concreto', GRIS2);   // projecting top panel and parapet
  caja(X0, X1, 10.4, 12.6, 0.7, 1.4, 'liso', GRIS2);

  // ---------- roof ----------
  techo(X0, X1, 0.7, ZB, 12.63, 'concreto', 0x7d8080);
  caja(X0, X1, 12.6, 12.9, ZB - 0.2, ZB, 'concreto', GRIS2);
  caja(X1 - 0.2, X1, 12.6, 12.9, 0.7, ZB - 0.2, 'concreto', GRIS2);
  caja(X0, X0 + 0.2, 12.6, 12.9, 0.7, ZB - 0.2, 'concreto', GRIS2);
  caja(X0, X1, 12.9, 12.96, 0.36, 0.74, 'metal', 0x8b9092);

  // ---------- brick piers, alternating wide and narrow ----------
  for (let i = 0; i <= N; i++) {
    const w = (i % 2 === 0 || i === N) ? 0.5 : 0.35;
    const a = Math.max(X0, c(i) - w), b = Math.min(X1, c(i) + w);
    caja(a, b, 8.12, 13.1, 0.2, 0.9, 'ladrillo', LAD);
    caja(a, b, 5.6, 7.95, 0.75, 1.4, 'ladrillo', LAD2);
    caja(a, b, 0.7, 2.9, 0.75, 1.4, 'ladrillo', LAD2);
    if (i % 2 === 1) {
      const x = i === N ? c(i) - 0.3 : c(i);
      caja(x - 0.1, x + 0.1, 13.05, 14.05, 0.45, 0.65, 'metal', OSC);
      caja(x - 0.15, x + 0.15, 14.05, 14.2, 0.4, 0.7, 'metal', OSC);
    }
  }

  // ---------- bays, mirrored about the narrow piers ----------
  for (let i = 0; i < N; i++) {
    const izq = i % 2 === 0;
    const ref = izq ? c(i) : c(i + 1);
    const r = (d0, d1) => izq ? [ref + d0, ref + d1] : [ref - d1, ref - d0];
    const v = (d0, d1, y0, y1, p, nx) => {
      const q = r(d0, d1);
      ventana('frente', q[0], q[1], y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1});
    };
    // 5th storey
    v(0.6, 1.1, 12.0, 12.5, 0.4, 1);
    v(3.4, 4.65, 11.95, 12.5, 0.4, 2);
    // 4th storey
    v(0.6, 1.1, 9.72, 10.2, 0.55, 1);
    v(3.35, 4.7, 9.1, 10.25, 0.55, 2);
    // 3rd storey, access gallery
    v(0.6, 1.1, 7.3, 7.75, 1.4, 1);
    v(3.4, 4.65, 7.12, 7.78, 1.4, 2);
    // 2nd storey, brick
    v(0.4, 0.88, 4.72, 5.18, 0, 1);
    v(3.35, 4.75, 4.0, 5.22, 0, 2);
    // ground gallery
    v(0.6, 1.1, 2.3, 2.75, 1.4, 1);
    v(3.4, 4.65, 2.1, 2.75, 1.4, 2);
    // doors
    const d = r(1.75, 2.7);
    caja(d[0], d[1], 5.6, 7.75, 1.34, 1.42, 'liso', PUERTA);
    caja(d[0], d[1], 0.7, 2.8, 1.34, 1.42, 'liso', PUERTA);
    // gallery wall lamps
    const l = r(2.95, 3.1);
    pano('frente', l[0], l[1], 7.35, 7.55, 1.38, 'liso', 0xf0ead8);
    // semi-basement openings
    const s = r(1.4, 4.6);
    pano('frente', s[0], s[1], 0.15, 0.5, -0.015, 'liso', 0x25282a);
  }

  // ---------- gallery fronts: solid at wide piers, railing between ----------
  for (let i = 0; i <= N; i += 2) {
    const a = Math.max(X0, c(i) - 1.75), b = Math.min(X1, c(i) + 1.75);
    caja(a, b, 5.6, 6.7, -0.08, 0.06, 'liso', BLANCO);
    caja(a, b, 0.7, 1.6, 0, 0.14, 'liso', BLANCO);
    if (i < N) {
      const e = i + 2 <= N ? c(i + 2) - 1.75 : X1 - 0.05;
      if (e > b + 0.3) {
        baranda('frente', b, e, 5.6, 0, {alto: 1.05, color: 0xa9adaf, cada: 0.5});
        baranda('frente', b, e, 0.7, 0.08, {alto: 0.9, color: 0xa9adaf, cada: 0.8});
      }
    }
  }
  // closing walls at the ends of the galleries
  caja(X1 - 0.18, X1, 5.6, 7.95, 0.2, 1.4, 'liso', BLANCO);
  caja(X1 - 0.18, X1, 0.7, 2.9, 0.2, 1.4, 'liso', BLANCO);

  // ---------- lower set-back wing at the left end ----------
  caja(0.1, X0, 0, 3.0, 1.15, 5.35, 'liso', GRIS);
  caja(0.1, X0, 3.0, 5.4, 1.15, 5.35, 'ladrillo', LAD);
  caja(0.1, X0, 5.4, 8.0, 1.15, 5.35, 'liso', GRIS);
  caja(0.05, X0, 2.9, 3.15, 1.11, 5.39, 'concreto', BLANCO);
  caja(0.05, X0, 5.3, 5.6, 1.11, 5.39, 'concreto', BLANCO);
  caja(0.05, X0, 7.95, 8.15, 1.11, 5.39, 'concreto', LOSA);
  techo(0.1, X0, 1.2, 5.3, 8.17, 'concreto', 0x7d8080);
  for (let k = 0; k < 2; k++) {
    const x = 1.5 + k * 4.3;
    const o = {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1};
    ventana('frente', x, x + 1.4, 1.5, 2.65, 1.15, o);
    ventana('frente', x, x + 1.4, 4.0, 5.2, 1.15, o);
    ventana('frente', x, x + 1.4, 6.5, 7.65, 1.15, o);
    ventana('fondo', x, x + 1.4, 4.0, 5.2, 5.35, o);
    ventana('fondo', x, x + 1.4, 6.5, 7.65, 5.35, o);
  }

  // ---------- back: stair tower, brick strips and windows ----------
  caja(48.0, 55.3, 0, 13.1, ZB - 0.1, 7.88, 'ladrillo', LAD);
  techo(48.05, 55.25, ZB, 7.83, 13.12, 'concreto', 0x7d8080);
  for (let f = 0; f < 5; f++) {
    const y = [1.6, 4.0, 6.5, 9.1, 11.3][f];
    ventana('fondo', 51.0, 52.3, y, y + 0.8, 7.88, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  }
  for (let i = 0; i <= N; i++) {
    const a = Math.max(X0, c(i) - 0.35), b = Math.min(X1, c(i) + 0.35);
    if (b > 48 && a < 55.3) continue;
    pano('fondo', a, b, 0, 12.9, ZB + 0.02, 'ladrillo', LAD);
  }
  for (let i = 0; i < N; i++) {
    const m = (c(i) + c(i + 1)) / 2;
    if (m + 0.9 > 47.9 && m - 0.9 < 55.4) continue;
    for (let f = 0; f < 5; f++) {
      const y = [1.4, 4.0, 6.5, 9.1, 11.3][f];
      ventana('fondo', m - 0.8, m + 0.8, y, y + 1.15, ZB, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    }
  }
  const tramos = [[X0, 48.0], [55.3, X1]];
  for (const t of tramos) {
    for (const y of [2.9, 5.35, 7.95, 10.35]) {
      pano('fondo', t[0], t[1], y, y + 0.18, ZB + 0.035, 'concreto', LOSA);
    }
  }
}
