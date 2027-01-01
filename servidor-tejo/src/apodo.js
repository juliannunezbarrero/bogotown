// Apodo del ranking: 2 a 18 letras, números y signos sencillos. Devuelve null si no sirve o si trae una grosería.
// Filtro básico, no infalible: lo que se cuele lo puede borrar quien administra.
const GROSERIAS=['hijueput','hijodeput','hp','hpta','puta','puto','malparid','gonorrea','gonorea','carechimba','marica','maricon','mamaguev','verga','pene','vagina','culo','culiar','violador','nazi','hitler',
 'fuck','shit','bitch','nigger','nigga','faggot','cunt','rape','rapist','whore','penis','pussy']
// Cortas o que aparecen dentro de palabras decentes («computador», «pena», «grape»): sólo enteras.
const ENTERAS=new Set(['hp','puta','puto','pene','culo','verga','rape','cunt','nazi'])
const LEET={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t'}
const plano=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[013457]/g,c=>LEET[c])
export function apodoLimpio(v){
  if(typeof v!=='string'||v.length>60)return null
  const s=v.normalize('NFC').replace(/\s+/gu,' ').trim()
  if([...s].length>18||!/^[\p{L}\p{N} ._-]{2,18}$/u.test(s)||!/[\p{L}\p{N}]/u.test(s))return null
  const p=plano(s),palabras=p.split(/[^\p{L}]+/u),junto=palabras.join('')
  return GROSERIAS.some(g=>ENTERAS.has(g)?palabras.includes(g)||junto===g:junto.includes(g))?null:s
}
