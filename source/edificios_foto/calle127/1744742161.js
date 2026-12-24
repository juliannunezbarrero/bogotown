export const medidas = { ancho: 18, fondo: 44.4, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, GRIS = 0xb4b8ba, PERFIL = 0xc3c8ca, VID = 0x46565c, VIDOSC = 0x35444a;
  const ROJO = 0xc8242b, AZUL = 0x1d3f9e, OSC = 0x5d6165, CHAPA = 0xdcdedd;
  const X0 = 3.7, X1 = 18, ZA = 1.2, ZB = 30, YS = 8.5, FL = 4.1;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YS, 0.5, ZB, 'liso', BLANCO);
  caja(X0, X1, 0, 3.9, 0.1, 0.5, 'liso', 0x8d9496);
  caja(X0, X1, 3.9, 4.7, 0, 0.5, 'liso', 0xc9cccd);
  caja(X0, X1, 4.62, 4.72, -0.06, 0.5, 'metal', GRIS);
  // white sign band projecting over the recessed upper glazing
  caja(X0 - 0.1, X1, 7.6, 10.6, 0, 2.2, 'liso', BLANCO);
  caja(X0 - 0.2, X1, 10.6, 10.8, -0.14, 2.3, 'liso', 0xf3f3f2);
  caja(X0 - 0.15, X1, 7.6, 7.76, -0.07, 2.2, 'liso', 0xd6d8d8);
  // rear volume
  caja(X0, X1, 0, 7, ZB, 44.4, 'concreto', 0xcfcfcb);
  caja(X0, X1, 7, 7.3, 44.15, 44.4, 'concreto', 0xbdbdb8);
  caja(X0, X0 + 0.25, 7, 7.3, ZB, 44.15, 'concreto', 0xbdbdb8);
  caja(X1 - 0.25, X1, 7, 7.3, ZB, 44.15, 'concreto', 0xbdbdb8);
  techo(X0 + 0.25, X1 - 0.25, ZB, 44.15, 7.02, 'concreto', 0x9b9b96);
  for (let i = 0; i < 3; i++) {
    const x = 5.6 + i * 4.2;
    caja(x, x + 2, 7, 7.35, 34, 40, 'metal', GRIS);
    techo(x + 0.1, x + 1.9, 34.1, 39.9, 7.37, 'vidrio', 0x8fa3a8);
  }

  // ---------- vaulted metal roof, ridge parallel to the street ----------
  const N = 18, zm = (ZA + ZB) / 2, rz = (ZB - ZA) / 2;
  const P = [];
  for (let i = 0; i <= N; i++) {
    const t = Math.PI * i / N;
    P.push([zm - rz * Math.cos(t), YS + FL * Math.sin(t)]);
  }
  const strips = [[X0, 7.6, 0], [7.6, 8.3, 1], [8.3, 13, 0], [13, 13.7, 1], [13.7, X1, 0]];
  for (let i = 0; i < N; i++) {
    const a = P[i], b = P[i + 1];
    for (const s of strips) {
      cuad([s[0], a[1], a[0]], [s[1], a[1], a[0]], [s[1], b[1], b[0]], [s[0], b[1], b[0]],
        s[2] ? 'liso' : 'metal', s[2] ? 0xa99f7c : CHAPA);
    }
    // gable ends
    for (const x of [X0, X1]) {
      cuad([x, YS, a[0]], [x, YS, b[0]], [x, b[1], b[0]], [x, a[1], a[0]], 'metal', 0xe2e4e3);
    }
    // standing seams
    for (let k = 0; k <= 20; k++) {
      const x = X0 + (X1 - X0) * k / 20;
      cuad([x, a[1] - 0.02, a[0]], [x, b[1] - 0.02, b[0]], [x, b[1] + 0.13, b[0]], [x, a[1] + 0.13, a[0]], 'metal', 0xc4c8c8);
    }
    // edge trim of the arch on the visible gable
    cuad([X0 - 0.1, a[1] - 0.2, a[0]], [X0 - 0.1, b[1] - 0.2, b[0]], [X0 - 0.1, b[1] + 0.13, b[0]], [X0 - 0.1, a[1] + 0.13, a[0]], 'metal', 0xf0f0ef);
    cuad([X0 - 0.1, a[1] + 0.13, a[0]], [X0 - 0.1, b[1] + 0.13, b[0]], [X0 + 0.05, b[1] + 0.13, b[0]], [X0 + 0.05, a[1] + 0.13, a[0]], 'metal', 0xf0f0ef);
  }
  // corrugated cladding on the left gable
  for (let z = 2.5; z < 29.7; z += 0.45) {
    const c = (z - zm) / rz;
    const top = YS + FL * Math.sqrt(Math.max(0, 1 - c * c)) - 0.12;
    caja(X0 - 0.07, X0 + 0.02, z < 7 ? 7.75 : 6.6, top, z, z + 0.16, 'metal', 0xcfd3d3);
  }
  caja(X0 - 0.09, X0 + 0.02, 7.6, 7.75, 2.2, 7, 'metal', GRIS);
  caja(X0 - 0.09, X0 + 0.02, 6.45, 6.6, 7, 29.9, 'metal', GRIS);
  caja(X0 - 0.09, X0 + 0.02, 4.3, 7.6, 6.75, 7, 'liso', 0xd6d8d8);

  // ---------- upper glazing ----------
  ventana('frente', 4.0, 10.25, 4.76, 7.56, 0.5, {vidrio: VID, marco: PERFIL, nx: 4, ny: 3, grosor: 0.07});
  ventana('frente', 10.65, 17.7, 4.76, 7.56, 0.5, {vidrio: VID, marco: PERFIL, nx: 4, ny: 3, grosor: 0.07});
  for (const c of [[X0, 4.0], [10.25, 10.65], [17.7, X1]]) {
    caja(c[0], c[1], 4.7, 7.6, 0.3, 0.55, 'liso', 0xe4e6e6);
  }
  ventana('izq', 0.75, 6.7, 4.75, 7.5, X0, {vidrio: VID, marco: PERFIL, nx: 4, ny: 3});

  // ---------- ground floor shopfront ----------
  ventana('frente', 3.78, 10.3, 0.12, 3.85, 0.1, {vidrio: VIDOSC, marco: 0x9da6a8, nx: 4, ny: 1, grosor: 0.05});
  ventana('frente', 13.2, 17.95, 0.12, 3.85, 0.1, {vidrio: VIDOSC, marco: 0x9da6a8, nx: 3, ny: 1, grosor: 0.05});
  caja(X0, X1, 0, 0.12, 0.02, 0.2, 'concreto', 0x8a8c8a);
  caja(10.3, 10.6, 0, 3.9, 0.02, 0.2, 'liso', 0xdfe1e1);
  // entrance with double glass doors
  ventana('frente', 10.6, 13.2, 2.6, 3.85, 0.1, {vidrio: VIDOSC, marco: 0x9da6a8, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 10.6, 11.9, 0.12, 2.6, 0.1, {vidrio: 0x3f5559, marco: PERFIL, grosor: 0.08});
  ventana('frente', 11.9, 13.2, 0.12, 2.6, 0.1, {vidrio: 0x3f5559, marco: PERFIL, grosor: 0.08});
  caja(11.72, 11.77, 0.8, 1.7, -0.03, 0.11, 'metal', 0xdddddd);
  caja(12.03, 12.08, 0.8, 1.7, -0.03, 0.11, 'metal', 0xdddddd);
  aviso('frente', 5.6, 6.8, 2.6, 3.05, 0.01, '19-74', {fondo: 0x35444a, tinta: 0xffffff});

  // ---------- fascia signs ----------
  function suzuki(cx, cy, w, h, z, col) {
    const q = (a, b, c, d) => cuad(
      [cx + a[0] * w, cy + a[1] * h, z], [cx + b[0] * w, cy + b[1] * h, z],
      [cx + c[0] * w, cy + c[1] * h, z], [cx + d[0] * w, cy + d[1] * h, z], 'liso', col);
    q([0, 1], [-1, 0.36], [-0.2, 0.3], [0.62, 0.6]);
    q([-1, 0.36], [-0.2, 0.3], [1, -0.36], [0.2, -0.3]);
    q([0, -1], [1, -0.36], [0.2, -0.3], [-0.62, -0.6]);
  }
  function citroen(cx, cy, r, z, col) {
    const M = 16;
    for (let i = 0; i < M; i++) {
      const a = 2 * Math.PI * i / M, b = 2 * Math.PI * (i + 1) / M;
      const p = (t, k) => [cx + Math.cos(t) * r * 0.85 * k, cy + Math.sin(t) * r * k, z];
      cuad(p(a, 1), p(b, 1), p(b, 0.88), p(a, 0.88), 'liso', col);
    }
    for (const d of [0.12, -0.36]) {
      for (const s of [-1, 1]) {
        cuad([cx, cy + (d + 0.42) * r, z], [cx + s * 0.55 * r, cy + (d - 0.1) * r, z],
          [cx + s * 0.55 * r, cy + (d - 0.34) * r, z], [cx, cy + (d + 0.18) * r, z], 'liso', col);
      }
    }
  }
  // louvred metal backing, wrapping the left corner
  caja(3.6, 10.25, 8.75, 10.2, -0.06, 0.05, 'metal', 0x8d9397);
  caja(3.52, 3.65, 8.75, 10.2, -0.06, 2.1, 'metal', 0x8d9397);
  for (let i = 0; i < 10; i++) {
    const y = 8.8 + i * 0.14;
    caja(3.48, 3.56, y, y + 0.06, -0.1, 2.1, 'metal', 0xb3b8bb);
    caja(3.48, 10.25, y, y + 0.06, -0.1, -0.03, 'metal', 0xb3b8bb);
  }
  // Dercocenter panel
  caja(3.85, 5.75, 8.72, 10.23, -0.18, 0, 'liso', ROJO);
  aviso('frente', 3.95, 5.7, 9.5, 10.05, -0.2, 'DERCOCENTER', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 4.7, 5.7, 8.95, 9.4, -0.2, 'ALCALA', {fondo: ROJO, tinta: 0xffffff});
  // Suzuki panel
  caja(6.25, 9.95, 8.72, 10.23, -0.18, 0, 'liso', 0xa7acaf);
  suzuki(6.8, 9.48, 0.44, 0.52, -0.2, 0xd8262c);
  aviso('frente', 7.35, 9.85, 8.95, 10.0, -0.2, 'SUZUKI', {fondo: 0xa7acaf, tinta: AZUL});
  // Citroen panel
  caja(10.45, 17.7, 8.05, 10.4, -0.18, 0, 'liso', OSC);
  citroen(11.5, 9.25, 0.62, -0.2, 0xf2f2f2);
  aviso('frente', 12.35, 17.2, 8.75, 9.75, -0.2, 'CITROËN', {fondo: OSC, tinta: 0xf2f2f2});

  // ---------- left annex: service entrance ----------
  caja(0, 0.32, 0, 5.4, 0, 3.5, 'liso', BLANCO);
  caja(3.42, X0, 0, 5.4, 0, 3.5, 'liso', BLANCO);
  caja(0.32, 3.42, 3.1, 5.4, 0, 0.5, 'liso', BLANCO);
  caja(0.32, 3.42, 4.1, 4.3, 0.5, 3.5, 'concreto', 0xa3a39f);
  caja(0, X0, 0, 4.3, 3.5, 44.4, 'concreto', 0xc5c5c0);
  techo(0, X0, 3.5, 44.4, 4.32, 'metal', 0x9fa3a3);
  pano('frente', 0.32, 3.42, 0, 4.1, 3.47, 'liso', 0x2c2f31);
  caja(0.4, 1.75, 0, 2.9, 3.35, 3.5, 'metal', 0x858a8c);
  ventana('frente', 1.9, 3.35, 0.05, 2.9, 3.46, {vidrio: VIDOSC, marco: 0x8d9496, nx: 2, ny: 1});
  caja(0.32, 3.42, 2.95, 3.1, 0.05, 0.4, 'metal', 0x6d7173);
  // red service sign
  caja(0.25, 3.5, 3.42, 4.5, -0.1, 0, 'liso', ROJO);
  aviso('frente', 0.4, 3.4, 3.93, 4.42, -0.12, 'SERVICIO TECNICO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 0.45, 1.75, 3.52, 3.82, -0.12, 'DERCOCENTER', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.3, 3.4, 3.55, 3.8, -0.12, 'ALCALA 127', {fondo: ROJO, tinta: 0xffffff});
  caja(1.1, 3.5, 3.2, 3.42, -0.08, 0, 'liso', 0xe8e8e8);
  aviso('frente', 1.15, 2.25, 3.22, 3.4, -0.1, 'SUZUKI', {fondo: 0xf0f0f0, tinta: AZUL});
  aviso('frente', 2.3, 3.48, 3.22, 3.4, -0.1, 'CITROËN', {fondo: OSC, tinta: 0xffffff});
  // Suzuki service sign box above the portal
  caja(2.85, 3.85, 4.75, 6.1, -0.28, 0.02, 'metal', 0xb9bec1);
  caja(3.55, 3.75, 5.3, 6.0, 0, 0.55, 'metal', 0x8d9397);
  suzuki(3.35, 5.68, 0.3, 0.33, -0.3, 0xd8262c);
  aviso('frente', 2.95, 3.75, 5.06, 5.28, -0.3, 'SUZUKI', {fondo: 0xb9bec1, tinta: AZUL});
  aviso('frente', 3.05, 3.65, 4.84, 5.02, -0.3, 'Servicio', {fondo: 0xb9bec1, tinta: 0x33383c});

  // small brand directory on the glass corner
  caja(3.9, 4.6, 2.95, 4.4, -0.12, 0.1, 'liso', 0xf0f0f0);
  citroen(4.25, 4.16, 0.17, -0.14, 0x4a4d50);
  aviso('frente', 3.95, 4.55, 3.74, 3.92, -0.14, 'CITROËN', {fondo: 0xf0f0f0, tinta: 0x4a4d50});
  pano('frente', 3.9, 4.6, 3.66, 3.69, -0.13, 'liso', 0x9a9da0);
  suzuki(4.25, 3.42, 0.16, 0.17, -0.14, 0xd8262c);
  aviso('frente', 3.95, 4.55, 3.02, 3.2, -0.14, 'SUZUKI', {fondo: 0xf0f0f0, tinta: AZUL});
  caja(3.9, 5.4, 2.7, 2.95, -0.12, 0.1, 'liso', 0x5a5e61);
  pano('frente', 3.9, 4.12, 2.7, 2.95, -0.13, 'liso', ROJO);
  aviso('frente', 4.15, 5.38, 2.73, 2.92, -0.14, 'PARQUEADERO CLIENTES', {fondo: 0x5a5e61, tinta: 0xffffff});

  // ---------- inferred sides and back ----------
  for (let i = 0; i < 4; i++) {
    const z = 31.2 + i * 3.2;
    ventana('izq', z, z + 2.2, 5.0, 6.3, X0, {vidrio: VID, marco: PERFIL, nx: 2, ny: 1});
  }
  rejilla(X0 + 0.4, X1 - 0.4, 4.4, 6.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 44.34, {vidrio: VID, marco: PERFIL, nx: 2, ny: 2, saliente: 0.05});
  }, {margenX: 0.35, margenY: 0.1});
  pano('fondo', 6, 10, 0, 3.4, 44.4, 'metal', 0x8b9092);
  pano('fondo', 0.6, 3.1, 0, 3, 44.4, 'metal', 0x8b9092);
}
