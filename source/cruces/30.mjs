// Carrera 30, de la 63 al sur, sin la caja de la 26 (la hace 26.mjs). Datos en datos/30.json.
//   node source/cruces/30.mjs            (escribe dist/cruces30.js; después, node source/rasante_tableros.mjs)
process.argv[2]='30'
await import('./motor.mjs')
