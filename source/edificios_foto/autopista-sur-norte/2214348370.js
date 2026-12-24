export const medidas = { ancho: 10.2, fondo: 26.5, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad8, BLANCO2 = 0xc9cbca, GRIS = 0x55585d, OSCURO = 0x34373c;
  const VID = 0x51677a, MARCO = 0xe4e6e6, NEGRO = 0x24262a;
  const F = 4;          // upper facade plane, set back behind the fence
  const B = 26.3;       // back plane
  const X0 = 0.15, X1 = 10.05, XC = 5.1;
  const h = x => 12.65 + (1 - Math.abs(x - XC) / 5.1) * 1.05;

  // ---------- Massing ----------
  caja(0, 10.2, 0, 0.08, 0, 5.2, 'concreto', 0x8d8b86);
  caja(X0, X1, 0, 3.7, F + 1, B, 'liso', BLANCO2);
  caja(X0, X1, 3.7, 12.5, F, B, 'liso', BLANCO);
  caja(X0, 0.65, 0, 3.7, F, F + 1, 'liso', BLANCO);
  caja(9.65, X1, 0, 3.7, F, F + 1, 'liso', BLANCO);

  // ---------- White spandrel bands on the front ----------
  const bandas = [[3.7, 4.75], [7.5, 8.55], [10.4, 11.35]];
  for (const [a, b] of bandas) {
    caja(X0, X1, a, b, F - 0.1, F, 'liso', BLANCO);
    caja(X0, X1, b, b + 0.05, F - 0.14, F, 'metal', MARCO);
    if (a > 4) caja(X0, X1, a - 0.08, a, F - 0.06, F, 'liso', OSCURO);
  }
  caja(X0, 0.4, 4.75, 12.5, F - 0.1, F, 'liso', BLANCO);

  // ---------- Second and third floor glazing ----------
  const W0 = 0.42, W1 = 10.0;
  ventana('frente', W0, W1, 5.6, 7.4, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', W0, W1, 4.82, 5.6, F, {vidrio: VID, marco: MARCO, nx: 8, ny: 1});
  ventana('frente', W0, W1, 9.0, 10.3, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', W0, W1, 8.62, 9.0, F, {vidrio: VID, marco: MARCO, nx: 8, ny: 1});

  // ---------- Fourth floor: glazing that follows the gable ----------
  ventana('frente', W0, W1, 11.42, 11.82, F, {vidrio: VID, marco: MARCO, nx: 8, ny: 1});
  const cortes = [W0, 2.76, XC, 7.55, W1];
  for (let i = 0; i < 4; i++) {
    const a = cortes[i], b = cortes[i + 1];
    cuad([a, 11.82, F - 0.03], [b, 11.82, F - 0.03], [b, h(b) - 0.12, F - 0.03], [a, h(a) - 0.12, F - 0.03], 'vidrio', VID);
    cuad([a, h(a) - 0.24, F - 0.07], [b, h(b) - 0.24, F - 0.07], [b, h(b) - 0.12, F - 0.07], [a, h(a) - 0.12, F - 0.07], 'metal', MARCO);
  }
  for (let i = 0; i < 5; i++) {
    const x = Math.min(Math.max(cortes[i], W0 + 0.04), W1 - 0.04);
    caja(x - 0.04, x + 0.04, 11.8, h(x) - 0.17, F - 0.08, F, 'metal', MARCO);
  }
  // white corner piece closing the gable at the left end
  cuad([X0, 12.4, F - 0.03], [W0, 12.4, F - 0.03], [W0, h(W0) - 0.1, F - 0.03], [X0, h(X0) - 0.1, F - 0.03], 'liso', BLANCO);

  // ---------- Gable roof with dark fascia ----------
  const RZ0 = F - 0.35, RZ1 = 26.45;
  for (const [a, b] of [[0, XC], [XC, 10.2]]) {
    const ha = h(a), hb = h(b);
    cuad([a, ha + 0.08, RZ0], [b, hb + 0.08, RZ0], [b, hb + 0.08, RZ1], [a, ha + 0.08, RZ1], 'metal', 0x4a4e54);
    cuad([a, ha - 0.15, RZ0], [b, hb - 0.15, RZ0], [b, hb - 0.15, RZ1], [a, ha - 0.15, RZ1], 'liso', OSCURO);
    for (const z of [RZ0, RZ1])
      cuad([a, ha - 0.15, z], [b, hb - 0.15, z], [b, hb + 0.08, z], [a, ha + 0.08, z], 'metal', OSCURO);
    cuad([a, 12.4, B], [b === 10.2 ? X1 : b, 12.4, B], [b === 10.2 ? X1 : b, hb - 0.15, B], [a, ha - 0.15, B], 'liso', BLANCO2);
  }
  for (const x of [0, 10.2])
    cuad([x, 12.5, RZ0], [x, 12.5, RZ1], [x, 12.73, RZ1], [x, 12.73, RZ0], 'metal', OSCURO);
  caja(XC - 0.12, XC + 0.12, 13.68, 13.82, RZ0, RZ1, 'metal', OSCURO);

  // ---------- Side walls: charcoal panels, white floor bands ----------
  for (const [a, b, p, cara] of [[0.1, X0, 0.1, 'izq'], [X1, 10.1, 10.1, 'der']]) {
    caja(a, b, 3.7, 7.4, F + 0.35, B, 'liso', GRIS);
    caja(a, b, 7.8, 10.25, F + 0.35, B, 'liso', GRIS);
    caja(a, b, 10.65, 11.4, F + 0.35, B, 'liso', GRIS);
    caja(a, b, 7.4, 7.8, F, B, 'liso', BLANCO);
    caja(a, b, 10.25, 10.65, F, B, 'liso', BLANCO);
    caja(a, b, 11.4, 12.5, F + 0.1, B, 'liso', BLANCO);
    // continuous top-floor strip windows
    for (let k = 0; k < 5; k++) {
      const z = F + 0.4 + k * 4.3;
      ventana(cara, z, z + 4.0, 11.5, 12.42, p, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }
  // white vertical joint on the left side
  caja(0.07, 0.1, 3.7, 11.4, F + 4.6, F + 4.85, 'liso', BLANCO);
  // third-floor windows on the right side
  for (let k = 0; k < 3; k++) {
    const z = F + 3.2 + k * 6;
    ventana('der', z, z + 3.2, 8.9, 10.15, 10.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- Recessed ground floor ----------
  const G = F + 1;
  caja(0.65, 9.65, 3.1, 3.7, G - 0.08, G, 'liso', BLANCO);
  caja(0.65, 9.65, 0.08, 0.4, G - 0.05, G, 'liso', 0x8c8f91);
  ventana('frente', 0.85, 2.6, 1.05, 2.75, G, {vidrio: 0x46545e, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 2.8, 4.55, 1.05, 2.75, G, {vidrio: 0x46545e, marco: MARCO, nx: 3, ny: 2});
  for (let i = 1; i < 12; i++) {
    const x = 0.85 + i * 3.7 / 12;
    caja(x - 0.012, x + 0.012, 1.05, 2.75, G - 0.09, G, 'metal', 0xc4c6c6);
  }
  caja(4.75, 4.95, 0.08, 3.1, G - 0.14, G, 'liso', BLANCO);
  caja(8.45, 8.65, 0.08, 3.1, G - 0.14, G, 'liso', BLANCO);
  // glazed entrance doors with transom
  ventana('frente', 4.98, 6.68, 0.1, 2.3, G - 0.05, {vidrio: 0x53636e, marco: MARCO, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 6.72, 8.42, 0.1, 2.3, G - 0.05, {vidrio: 0x53636e, marco: MARCO, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 4.98, 8.42, 2.34, 3.06, G - 0.05, {vidrio: 0x53636e, marco: MARCO, nx: 4, ny: 1});
  caja(6.52, 6.57, 0.9, 1.4, G - 0.17, G - 0.05, 'metal', 0x8a8d90);
  caja(6.83, 6.88, 0.9, 1.4, G - 0.17, G - 0.05, 'metal', 0x8a8d90);

  // ---------- Street fence enclosing the forecourt ----------
  baranda('frente', 0.08, 10.12, 0.08, 0.15, {alto: 2.1, color: NEGRO, cada: 0.15});
  for (let i = 0; i <= 5; i++) {
    const x = 0.1 + i * 2;
    caja(x - 0.05, x + 0.05, 0, 2.3, 0.1, 0.2, 'metal', NEGRO);
  }
  caja(0.05, 10.15, 0.25, 0.31, 0.12, 0.18, 'metal', NEGRO);
  caja(0.05, 10.15, 1.85, 1.91, 0.12, 0.18, 'metal', NEGRO);

  // ---------- Back facade ----------
  for (const [a, b] of [[5.0, 6.9], [8.7, 10.2], [11.0, 12.3]])
    rejilla(0.7, 9.5, a, b, 3, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0.05});
  ventana('fondo', 1.2, 3.6, 1.1, 2.5, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(6.2, 7.3, 0, 2.3, B, B + 0.05, 'metal', 0x6d7175);

  // ---------- Rooftop water-tank tower ----------
  const TX0 = 0.3, TX1 = 4.3, TZ0 = 7, TZ1 = 10.6, TY = 14.5;
  caja(TX0, TX1, 12.4, TY - 0.15, TZ0, TZ1, 'concreto', 0xc9c8c2);
  caja(TX0 - 0.1, TX1 + 0.1, TY - 0.15, TY, TZ0 - 0.1, TZ1 + 0.1, 'concreto', 0xb5b4ae);
  baranda('frente', TX0, TX1, TY, TZ0, {alto: 0.9, color: OSCURO, cada: 0.5});
  baranda('fondo', TX0, TX1, TY, TZ1, {alto: 0.9, color: OSCURO, cada: 0.5});
  baranda('izq', TZ0, TZ1, TY, TX0, {alto: 0.9, color: OSCURO, cada: 0.5});
  baranda('der', TZ0, TZ1, TY, TX1, {alto: 0.9, color: OSCURO, cada: 0.5});

  const N = 12;
  const anillo = (cx, cz, r, y) => {
    const pts = [];
    for (let i = 0; i < N; i++) {
      const t = i * 2 * Math.PI / N;
      pts.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]);
    }
    return pts;
  };
  const tanque = (cx, cz, r, alto) => {
    const y1 = TY + alto;
    const niveles = [
      anillo(cx, cz, r * 0.8, TY),
      anillo(cx, cz, r * 0.97, y1 - 0.14),
      anillo(cx, cz, r, y1 - 0.14),
      anillo(cx, cz, r, y1),
      anillo(cx, cz, r * 0.35, y1 + 0.1)
    ];
    for (let k = 0; k < niveles.length - 1; k++)
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N;
        cuad(niveles[k][i], niveles[k][j], niveles[k + 1][j], niveles[k + 1][i], 'liso', k === 1 || k === 2 ? 0x3a3d42 : 0x25282d);
      }
    const c = r * 0.36;
    caja(cx - c, cx + c, y1 - 0.02, y1 + 0.13, cz - c, cz + c, 'liso', 0x25282d);
  };
  tanque(1.2, 9.4, 0.72, 1.25);
  tanque(2.2, 7.95, 0.82, 1.5);
  tanque(3.4, 9.5, 0.68, 1.15);
}
