// Pruebas de las reglas de Firestore de GRNT contra el emulador. Datos SIMULADOS. Solo usa fetch de Node (sin dependencias).
// Uso: zsh pruebas/ejecutar.sh   (desde la carpeta del repo)
const HOST = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8089';
const PROJECT = 'demo-grnt';
const BASE = `http://${HOST}/v1/projects/${PROJECT}/databases/(default)/documents`;
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (email, verified = true) => `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ iss: 'x', aud: PROJECT, sub: email, user_id: email, email, email_verified: verified, firebase: { sign_in_provider: 'google.com', identities: {} } })}.`;
const DIEGO = jwt('diego@ejemplo.test'), BRUNO = jwt('bruno@ejemplo.test'), AJENO = jwt('otro@ejemplo.test'), NOVERIF = jwt('diego@ejemplo.test', false);
const val = v => typeof v === 'string' ? { stringValue: v } : Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
const fields = o => ({ fields: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, val(v)])) });
async function call(method, path, token, body) {
  const r = await fetch(`${BASE}/${path}`, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return r.status;
}
const seed = (path, o) => call('PATCH', path, 'owner', fields(o));
const G = '2027-01-10_RIL';
const asis = (m, st = 'voy', km = 0, extra = {}) => ({ g: G, m, st, km, t: Date.now(), ...extra });
const tests = [];
const T = (nombre, esperado, fn) => tests.push({ nombre, esperado, fn });
const R = s => s === 200 || s === 404 ? 'ALLOW' : 'DENY';

T('sin sesión no lee asistencia', 'DENY', async () => R(await call('GET', 'asistencia/x', null)));
T('cuenta no miembro no lee asistencia', 'DENY', async () => R(await call('GET', 'asistencia/x', AJENO)));
T('correo sin verificar no lee', 'DENY', async () => R(await call('GET', 'asistencia/x', NOVERIF)));
T('miembro lee asistencia', 'ALLOW', async () => R(await call('GET', 'asistencia/x', DIEGO)));
T('miembro lista asistencia', 'ALLOW', async () => R(await call('GET', 'asistencia', DIEGO)));
T('miembro lee su documento de miembro', 'ALLOW', async () => R(await call('GET', 'miembros/diego@ejemplo.test', DIEGO)));
T('miembro NO lee el documento de otro', 'DENY', async () => R(await call('GET', 'miembros/bruno@ejemplo.test', DIEGO)));
T('nadie lista miembros', 'DENY', async () => R(await call('GET', 'miembros', DIEGO)));
T('nadie escribe miembros (ni siquiera el suyo)', 'DENY', async () => R(await call('PATCH', 'miembros/diego@ejemplo.test', DIEGO, fields({ k: 'diego' }))));
T('no miembro escribe asistencia', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__diego`, AJENO, fields(asis('diego')))));
T('diego escribe su asistencia', 'ALLOW', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego')))));
T('diego marca tal vez con meta numérica', 'ALLOW', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego', 'tal', 400)))));
T('diego marca meta con etiqueta (XCM)', 'ALLOW', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego', 'voy', 'XCM')))));
T('diego NO escribe en el documento de bruno', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__bruno`, DIEGO, fields(asis('bruno')))));
T('diego NO se hace pasar por bruno dentro de su documento', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('bruno')))));
T('id que no coincide con g + __ + clave', 'DENY', async () => R(await call('PATCH', `asistencia/otro__diego`, DIEGO, fields(asis('diego')))));
T('estado inválido', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego', 'quizas')))));
T('campo extra', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego', 'voy', 0, { admin: 'si' })))));
T('meta numérica fuera de rango', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego', 'voy', 5000)))));
T('meta con etiqueta demasiado larga', 'DENY', async () => R(await call('PATCH', `asistencia/${G}__diego`, DIEGO, fields(asis('diego', 'voy', 'x'.repeat(21))))));
T('diego NO borra la asistencia de bruno', 'DENY', async () => R(await call('DELETE', `asistencia/${G}__bruno`, DIEGO)));
T('diego borra la suya', 'ALLOW', async () => R(await call('DELETE', `asistencia/${G}__diego`, DIEGO)));
T('miembro escribe una ficha válida', 'ALLOW', async () => R(await call('PATCH', 'fichas/' + G, BRUNO, fields({ precio: '$30.000', lugar: 'Illapel', nota: 'ok', t: Date.now() }))));
T('ficha con campo extra', 'DENY', async () => R(await call('PATCH', 'fichas/' + G, BRUNO, fields({ precio: 'x', rol: 'admin', t: Date.now() }))));
T('ficha con nota de 601 caracteres', 'DENY', async () => R(await call('PATCH', 'fichas/' + G, BRUNO, fields({ nota: 'x'.repeat(601), t: Date.now() }))));
T('no miembro escribe ficha', 'DENY', async () => R(await call('PATCH', 'fichas/' + G, AJENO, fields({ nota: 'x', t: Date.now() }))));
T('nadie borra fichas', 'DENY', async () => R(await call('DELETE', 'fichas/' + G, BRUNO)));
T('miembro lee perfiles', 'ALLOW', async () => R(await call('GET', 'perfiles/bruno', DIEGO)));
T('diego edita su perfil', 'ALLOW', async () => R(await call('PATCH', 'perfiles/diego', DIEGO, fields({ obj: 'Brevet 1000', bici: 'Gravel', nota: '', t: Date.now() }))));
T('diego NO edita el perfil de bruno', 'DENY', async () => R(await call('PATCH', 'perfiles/bruno', DIEGO, fields({ obj: 'x', t: Date.now() }))));
T('perfil con campo extra', 'DENY', async () => R(await call('PATCH', 'perfiles/diego', DIEGO, fields({ obj: 'x', rol: 'admin', t: Date.now() }))));
T('perfil con objetivo de 401 caracteres', 'DENY', async () => R(await call('PATCH', 'perfiles/diego', DIEGO, fields({ obj: 'x'.repeat(401), t: Date.now() }))));
T('colección desconocida cerrada', 'DENY', async () => R(await call('PATCH', 'otra/a', DIEGO, fields({ x: 'y' }))));

(async () => {
  await seed('miembros/diego@ejemplo.test', { k: 'diego' });
  await seed('miembros/bruno@ejemplo.test', { k: 'bruno' });
  await seed(`asistencia/${G}__bruno`, asis('bruno'));
  await seed('fichas/' + G, { nota: 'semilla', t: 1 });
  let fallas = 0;
  for (const t of tests) {
    const got = await t.fn();
    const ok = got === t.esperado; if (!ok) fallas++;
    console.log(`${ok ? 'OK  ' : 'FALLA'}  esperado ${t.esperado.padEnd(5)} obtenido ${got.padEnd(5)}  ${t.nombre}`);
  }
  console.log(`\n${tests.length - fallas} de ${tests.length} coinciden`);
  process.exit(fallas ? 1 : 0);
})();
