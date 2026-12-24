export const medidas = { ancho: 18.2, fondo: 60.1, alto: 14.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa3664a, B2 = 0x97593f, B3 = 0x8a5039, TRIM = 0x6f4232;
  const TEJA = 0x964936, GLASS = 0x5d6b74, DARK = 0x2f373c, MARCO = 0x4a4644, BLANCO = 0xd9dcda;
  const X0 = 1.6, X1 = 12.6, XM = 7.1, ZF = 4, ZB = 60;
  const EAVE = 12.8, APEX = 14.9;

  // triangular gable on a z plane, made of two quads
  function triZ(x0, x1, xm, y0, y1, z, col){
    const h = (y0 + y1) / 2;
    cuad([x0, y0, z], [xm, y0, z], [xm, y1, z], [(x0 + xm) / 2, h, z], 'ladrillo', col);
    cuad([xm, y0, z], [x1, y0, z], [(x1 + xm) / 2, h, z], [xm, y1, z], 'ladrillo', col);
  }
  // triangular gable on an x plane
  function triX(z0, z1, y0, y1, x, col){
    const zm = (z0 + z1) / 2, h = (y0 + y1) / 2;
    cuad([x, y0, z0], [x, y0, zm], [x, y1, zm], [x, h, (z0 + zm) / 2], 'ladrillo', col);
    cuad([x, y0, zm], [x, y0, z1], [x, h, (z1 + zm) / 2], [x, y1, zm], 'ladrillo', col);
  }
  // small pointed parapet crowning a side bay
  function frontoncito(xa, xb, z0, z1, y0, y1, col){
    const zm = (z0 + z1) / 2;
    triX(z0, z1, y0, y1, xa, col);
    triX(z0, z1, y0, y1, xb, col);
    cuad([xa, y0, z0], [xb, y0, z0], [xb, y1, zm], [xa, y1, zm], 'ladrillo', TRIM);
    cuad([xa, y0, z1], [xb, y0, z1], [xb, y1, zm], [xa, y1, zm], 'ladrillo', TRIM);
  }

  // ---------- main five-storey bar ----------
  caja(X0, X1, 0, EAVE, ZF, ZB, 'ladrillo', B);
  triZ(X0, X1, XM, EAVE, APEX, ZF, B);
  triZ(X0, X1, XM, EAVE, APEX, ZB, B);
  cuad([X0, EAVE, ZF], [X0, EAVE, ZB], [XM, APEX, ZB], [XM, APEX, ZF], 'liso', TEJA);
  cuad([X1, EAVE, ZF], [X1, EAVE, ZB], [XM, APEX, ZB], [XM, APEX, ZF], 'liso', TEJA);
  // brick copings along both gables
  for (const [za, zb] of [[ZF - 0.05, ZF + 0.35], [ZB - 0.35, ZB + 0.05]]) {
    cuad([X0, EAVE + 0.04, za], [X0, EAVE + 0.04, zb], [XM, APEX + 0.04, zb], [XM, APEX + 0.04, za], 'ladrillo', TRIM);
    cuad([X1, EAVE + 0.04, za], [X1, EAVE + 0.04, zb], [XM, APEX + 0.04, zb], [XM, APEX + 0.04, za], 'ladrillo', TRIM);
  }

  // ---------- street gable: projecting blind bay with its own little gable ----------
  const bx0 = 5.8, bx1 = 9.4, bxm = 7.6, bz = 3.65, by0 = 4.6, by1 = 12.7, by2 = 13.5;
  caja(bx0, bx1, by0, by1, bz, ZF + 0.1, 'ladrillo', B);
  triZ(bx0, bx1, bxm, by1, by2, bz, B);
  cuad([bx0 - 0.06, by1, bz - 0.06], [bx0 - 0.06, by1, ZF], [bxm, by2 + 0.05, ZF], [bxm, by2 + 0.05, bz - 0.06], 'ladrillo', TRIM);
  cuad([bx1 + 0.06, by1, bz - 0.06], [bx1 + 0.06, by1, ZF], [bxm, by2 + 0.05, ZF], [bxm, by2 + 0.05, bz - 0.06], 'ladrillo', TRIM);
  const filas = [6.65, 9.25, 11.85];
  for (let i = 0; i < 3; i++) {
    const y = filas[i], m = i === 0 ? BLANCO : MARCO;
    ventana('frente', 6.5, 7.2, y - 0.27, y + 0.27, bz, {vidrio: GLASS, marco: m, grosor: 0.06, nx: 2});
    ventana('frente', 7.75, 8.45, y - 0.27, y + 0.27, bz, {vidrio: GLASS, marco: m, grosor: 0.06, nx: 2});
  }
  ventana('frente', 6.5, 7.2, 3.98, 4.42, ZF, {vidrio: GLASS, marco: BLANCO, grosor: 0.06, nx: 2});
  ventana('frente', 7.75, 8.45, 3.98, 4.42, ZF, {vidrio: DARK, marco: MARCO, grosor: 0.06, nx: 2});

  // ---------- single-storey brick annex toward the street ----------
  caja(3.6, 12.5, 0, 3.6, 1.2, ZF + 0.05, 'ladrillo', B2);
  caja(3.55, 12.5, 3.6, 3.72, 1.15, 1.45, 'ladrillo', TRIM);
  caja(3.3, 3.75, 0, 3.85, 0.9, ZF, 'ladrillo', B);
  // projecting volume with the barred window
  caja(12.5, 18.2, 0, 3.75, 0, 5.2, 'ladrillo', B);
  caja(12.45, 18.2, 3.75, 3.88, 0, 0.3, 'ladrillo', TRIM);
  caja(12.45, 12.75, 3.75, 3.88, 0.3, 5.2, 'ladrillo', TRIM);
  caja(17.9, 18.2, 3.75, 3.88, 0.3, 5.2, 'ladrillo', TRIM);
  caja(12.75, 17.9, 3.75, 3.88, 4.9, 5.2, 'ladrillo', TRIM);
  ventana('frente', 14.2, 15.6, 0.9, 2.85, 0, {vidrio: DARK, marco: 0x25282a, grosor: 0.08, nx: 5, ny: 3});
  caja(14.1, 15.7, 0.78, 0.9, -0.08, 0.05, 'ladrillo', TRIM);

  // ---------- entrance porch at the left corner ----------
  caja(0.9, 1.3, 0, 2.6, 1.6, ZF, 'ladrillo', B2);
  caja(0.9, 3.35, 2.6, 3.45, 1.6, ZF + 0.05, 'ladrillo', B);
  caja(0.85, 3.35, 3.45, 3.55, 1.55, ZF, 'ladrillo', TRIM);
  ventana('frente', 1.7, 3.25, 0.05, 2.5, ZF, {vidrio: DARK, marco: 0x35302d, grosor: 0.08, nx: 3, ny: 2});

  // ---------- long side facades: stepped bays with pointed parapets ----------
  const H = 2.56, M = 14, MODS = 4;
  function lateral(cara, muro, s, detalle){
    const q = d => muro + s * d;
    const bloque = (d, y0, y1, z0, z1, col) => {
      const a = q(d), b = q(-0.1);
      caja(Math.min(a, b), Math.max(a, b), y0, y1, z0, z1, 'ladrillo', col);
    };
    for (let m = 0; m < MODS; m++) {
      const z = ZF + m * M;
      // window bays, mirrored about the tall central bay
      bloque(0.35, 0, EAVE + 0.15, z + 1.45, z + 3.1, B);
      bloque(0.25, 0, EAVE, z + 3.1, z + 5.6, B2);
      bloque(1.0, 0, 13.35, z + 5.6, z + 8.4, B);
      bloque(0.25, 0, EAVE, z + 8.4, z + 10.9, B2);
      bloque(0.35, 0, EAVE + 0.15, z + 10.9, z + 12.55, B);
      frontoncito(q(0.35), q(-0.5), z + 1.45, z + 3.1, EAVE + 0.15, EAVE + 0.8, B);
      frontoncito(q(0.35), q(-0.5), z + 10.9, z + 12.55, EAVE + 0.15, EAVE + 0.8, B);
      // body behind the tall parapet, then its point
      const a = q(0), b = q(-1.2);
      caja(Math.min(a, b), Math.max(a, b), EAVE - 0.1, 13.35, z + 5.6, z + 8.4, 'ladrillo', B);
      frontoncito(q(1.0), q(-1.2), z + 5.6, z + 8.4, 13.35, 14.5, B);
      // pilaster edges framing the central bay
      bloque(1.12, 0, 13.35, z + 5.6, z + 5.9, B3);
      bloque(1.12, 0, 13.35, z + 8.1, z + 8.4, B3);

      for (let k = 0; k < 5; k++) {
        const y = k * H;
        for (const c of [z + 2.28, z + 11.72]) {
          ventana(cara, c - 0.5, c + 0.5, y + 0.85, y + 2.2, q(0.35), {vidrio: GLASS, marco: MARCO});
        }
        for (const c of [z + 4.35, z + 9.65]) {
          ventana(cara, c - 1.08, c + 1.08, y + 0.95, y + 2.3, q(0.25),
            detalle ? {vidrio: GLASS, marco: MARCO, nx: 2} : {vidrio: GLASS, marco: MARCO});
          // lower glazed panel of the picture windows
          const pa = q(0.33), pb = q(0.2);
          caja(Math.min(pa, pb), Math.max(pa, pb), y + 0.4, y + 0.92, c - 1.08, c + 1.08, 'vidrio', 0x7f8a8e);
        }
        ventana(cara, z + 6.2, z + 7.8, y + 0.85, y + 2.2, q(1.0),
          detalle ? {vidrio: GLASS, marco: MARCO, nx: 2} : {vidrio: GLASS, marco: MARCO});
      }
    }
    // downpipe close to the street gable
    const da = q(0.12), db = q(-0.02);
    caja(Math.min(da, db), Math.max(da, db), 3.9, EAVE, ZF + 0.7, ZF + 0.82, 'metal', 0x5a3b30);
  }
  lateral('izq', X0, -1, true);
  lateral('der', X1, 1, false);

  // ---------- rear gable (inferred, same small paired windows) ----------
  for (let k = 0; k < 5; k++) {
    const y = k * H + 1.35;
    ventana('fondo', 5.9, 6.7, y, y + 0.6, ZB, {vidrio: GLASS, marco: MARCO, grosor: 0.06});
    ventana('fondo', 7.5, 8.3, y, y + 0.6, ZB, {vidrio: GLASS, marco: MARCO, grosor: 0.06});
  }
}
