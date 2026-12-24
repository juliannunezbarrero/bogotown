export const medidas = { ancho: 19.5, fondo: 33.4, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, NEGRO = 0x26272a, JUNTA = 0xa3a5a5, VID = 0x39444a,
        MARCO = 0xb9bdbd, ZOC = 0x2d2f31, GRIS = 0x8b8b87;
  const X0 = 4.2, X1 = 19.5, ZF = 33.4, YB = 7.03, YT = 8.3;
  const D0 = 11.3, D1 = 13.7, DY = 2.65, REC = 0.6;

  // ---- Main volume, with a recessed entrance ----
  caja(X0, X1, 0, YB, REC, ZF, 'liso', BLANCO);
  caja(X0, D0, 0, YB, 0, REC, 'liso', BLANCO);
  caja(D1, X1, 0, YB, 0, REC, 'liso', BLANCO);
  caja(D0, D1, DY, YB, 0, REC, 'liso', BLANCO);

  // Low dark return at the back left of the lot
  caja(0.05, X0, 0, 6.6, 31.85, ZF, 'liso', 0x303235);
  techo(0.05, X0, 31.85, ZF, 6.61, 'concreto', 0x6d6d6a);
  ventana('frente', 0.8, 3.4, 0.1, 2.7, 31.85, {vidrio: VID, marco: 0x1d1e20, nx: 2});

  // ---- Black parapet band around the roof ----
  caja(4.1, X1, YB, YT, -0.1, 0.25, 'liso', NEGRO);
  caja(4.1, 4.45, YB, YT, 0.25, ZF - 0.3, 'liso', NEGRO);
  caja(X1 - 0.3, X1, YB, YT, 0.25, ZF - 0.3, 'liso', NEGRO);
  caja(4.1, X1, YB, YT, ZF - 0.3, ZF, 'liso', NEGRO);
  techo(4.45, X1 - 0.3, 0.25, ZF - 0.3, YB + 0.03, 'concreto', 0x85857f);

  // Rooftop equipment
  caja(10.0, 11.2, YB, 8.9, 3.0, 4.1, 'metal', 0x9a9d9e);
  caja(12.0, 13.1, YB, 8.7, 3.2, 4.2, 'metal', 0x8d9192);
  caja(8.0, 10.2, YB, 8.5, 15, 17, 'metal', 0x9a9d9e);
  caja(14.0, 15.6, YB, 8.6, 22, 23.6, 'metal', 0x8d9192);

  // ---- Panel joints, main facade ----
  const jf = -0.012;
  pano('frente', X0, X1, 5.92, 5.95, jf, 'liso', JUNTA);
  pano('frente', X0, X1, 4.93, 4.96, jf, 'liso', JUNTA);
  [5.2, 7.65, 10.1, 11.25, 13.75, 14.65, 16.85, 19.05].forEach(function(x){
    pano('frente', x, x + 0.03, 4.96, YB, jf, 'liso', JUNTA);
  });
  [[X0, 5.15], [10.15, 11.25], [13.75, 14.6], [19.05, X1]].forEach(function(t){
    [1.25, 2.5, 3.75].forEach(function(y){
      pano('frente', t[0], t[1], y, y + 0.03, jf, 'liso', JUNTA);
    });
  });

  // ---- Shopfront windows, main facade ----
  function vitrina(cara, a0, a1, p, n){
    ventana(cara, a0, a1, 0.5, 3.35, p, {vidrio: VID, marco: MARCO, nx: n, ny: 1});
    ventana(cara, a0, a1, 3.35, 4.85, p, {vidrio: 0x4a565c, marco: MARCO, nx: n, ny: 2});
    // fine louvres in the upper lights
    const q = p - 0.035;
    for (let k = 0; k < 4; k++) {
      const y = 4.22 + k * 0.14;
      pano(cara, a0 + 0.07, a1 - 0.07, y, y + 0.035, q, 'metal', 0x7f8789);
    }
  }
  vitrina('frente', 5.2, 10.1, 0, 4);
  vitrina('frente', 14.65, 19.0, 0, 4);
  pano('frente', X0, D0, 0, 0.35, -0.02, 'liso', ZOC);
  pano('frente', D1, X1, 0, 0.35, -0.02, 'liso', ZOC);

  // Entrance bay: light above, recessed glazed door below
  ventana('frente', D0, D1, 2.8, 4.85, 0, {vidrio: 0x4a565c, marco: MARCO, nx: 3, ny: 3});
  ventana('frente', D0, D1, 0.02, DY, REC, {vidrio: 0x1d2224, marco: 0x55595b, nx: 3});
  caja(D0 - 0.08, D0, 0, DY + 0.1, -0.06, 0.02, 'metal', MARCO);
  caja(D1, D1 + 0.08, 0, DY + 0.1, -0.06, 0.02, 'metal', MARCO);
  caja(D0, D1, DY, DY + 0.1, -0.06, 0.02, 'metal', MARCO);
  pano('frente', 13.95, 14.2, 2.3, 2.62, -0.025, 'liso', 0xc3262d);

  // ---- Main sign ----
  aviso('frente', 5.5, 8.5, 6.1, 6.98, -0.04, 'Donut', {fondo: BLANCO, tinta: 0x1f5597});
  aviso('frente', 5.5, 9.3, 5.23, 6.1, -0.04, 'Factory.', {fondo: BLANCO, tinta: 0xdc8a2e});
  aviso('frente', 5.5, 8.5, 4.98, 5.21, -0.04, 'Coffee & donuts since 1986', {fondo: BLANCO, tinta: 0x24487c});

  // Round logo on the shop window
  const cx = 7.03, cy = 1.75, R = 0.8, r = 0.74, N = 24, zl = -0.04;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    cuad([cx + R * Math.cos(a), cy + R * Math.sin(a), zl],
         [cx + R * Math.cos(b), cy + R * Math.sin(b), zl],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), zl],
         [cx + r * Math.cos(a), cy + r * Math.sin(a), zl], 'liso', 0xc9cdcb);
  }
  aviso('frente', 6.52, 7.54, 1.95, 2.2, zl, 'Donut', {fondo: VID, tinta: 0xd5d8d6});
  aviso('frente', 6.45, 7.61, 1.65, 1.92, zl, 'Factory', {fondo: VID, tinta: 0xd5d8d6});
  aviso('frente', 6.6, 7.46, 1.25, 1.58, zl, 'NOW', {fondo: VID, tinta: 0xd5d8d6});

  // ---- Concrete planters against the facade ----
  function jardinera(a, b){
    caja(a, b, 0, 0.55, -0.75, 0, 'concreto', 0x99968c);
    const n = Math.round((b - a) / 0.45), w = (b - a - 0.2) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.7 + 0.09 * ((i * 7) % 4);
      caja(a + 0.1 + i * w, a + 0.1 + (i + 0.9) * w, 0.55, h, -0.62, -0.14, 'liso',
           i % 2 ? 0x4c6036 : 0x5b6d3e);
    }
  }
  jardinera(X0, 10.5);
  jardinera(14.7, 19.4);

  // ---- Left side facade, onto the side street ----
  const vs = [[1.6, 6.8, 4], [9.5, 13.5, 3], [16.0, 20.0, 3], [21.8, 24.2, 2], [25.8, 30.0, 3]];
  vs.forEach(function(v){ vitrina('izq', v[0], v[1], X0, v[2]); });
  const js = X0 - 0.012;
  pano('izq', 0, 31.8, 5.92, 5.95, js, 'liso', JUNTA);
  pano('izq', 0, 31.8, 4.93, 4.96, js, 'liso', JUNTA);
  vs.forEach(function(v){
    [v[0] - 0.06, (v[0] + v[1]) / 2, v[1] + 0.03].forEach(function(z){
      pano('izq', z, z + 0.03, 4.96, YB, js, 'liso', JUNTA);
    });
  });
  let prev = 0;
  vs.concat([[31.8, 31.8, 0]]).forEach(function(v){
    [1.25, 2.5, 3.75].forEach(function(y){
      pano('izq', prev, v[0], y, y + 0.03, js, 'liso', JUNTA);
    });
    prev = v[1];
  });
  pano('izq', 0, 31.8, 0, 0.42, X0 - 0.02, 'liso', ZOC);
  pano('izq', 0.65, 1.05, 2.9, 3.12, X0 - 0.025, 'liso', 0x2f7a4c);

  // Secondary sign at the far end of the side facade
  aviso('izq', 26.0, 29.4, 6.1, 6.98, X0 - 0.04, 'Donut', {fondo: BLANCO, tinta: 0x1f5597});
  aviso('izq', 25.6, 29.4, 5.2, 6.1, X0 - 0.04, 'Factory.', {fondo: BLANCO, tinta: 0xdc8a2e});

  // ---- Back: plain service wall ----
  pano('fondo', X0, X1, 0, YB, ZF, 'concreto', 0xc4c4bf);
  caja(8.0, 9.2, 0, 2.2, ZF - 0.05, ZF, 'metal', GRIS);
}
