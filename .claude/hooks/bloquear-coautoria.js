// Hook PreToolUse (Bash y PowerShell): impide que Claude figure como coautor.
// Bloquea un `git commit` cuyo mensaje (-m, heredoc o archivo con -F/--file)
// atribuya el trabajo a Claude o a Anthropic. No afecta a otros comandos ni a
// coautores humanos. Regla: CLAUDE.md, sección 6.
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

// Un argumento de shell: con comillas dobles, simples o sin comillas.
const ARG = `(?:"[^"]*"|'[^']*'|[^\\s"';|&])+`;

// `git commit`, admitiendo opciones globales como -C <ruta> o -c clave=valor.
const GIT_COMMIT = new RegExp(
  `\\bgit(?:\\.exe)?["']?(?:\\s+(?:-[Cc]\\s+${ARG}|--(?:git-dir|work-tree|namespace)\\s+${ARG}|--?[\\w-]+(?:=${ARG})?))*\\s+commit(?![\\w-])`,
  'i'
);

const ATRIBUCIONES = [
  /co-authored-by\s*[:=][^\r\n]*anthropic/i,
  // "Claude" solo o seguido de un modelo; "Claude Dupont" es una persona.
  /co-authored-by\s*[:=]\s*["']?claude\s*(?:$|[\r\n<"'`\\(\[\d]|(?:code|ai|opus|sonnet|haiku|fable)\b)/i,
  /claude-session\s*[:=]/i,
  /generated with\s+\[?claude code/i,
];

const tieneAtribucion = (texto) => ATRIBUCIONES.some((patron) => patron.test(texto));

const sinComillas = (texto) => texto.replace(/["']/g, '');

// Traduce rutas de Git Bash (/c/..., /tmp/..., ~) a rutas de este equipo.
function rutaLocal(ruta) {
  let r = sinComillas(ruta).replace(/^~(?=[\\/]|$)/, os.homedir());
  if (process.platform === 'win32') {
    r = r.replace(/^\/tmp(?=\/|$)/, os.tmpdir()).replace(/^\/([a-z])\//i, '$1:/');
  }
  return r;
}

function leerTexto(archivo) {
  try {
    const datos = fs.readFileSync(archivo);
    const esUtf16 = datos[0] === 0xff && datos[1] === 0xfe;
    return datos.toString(esUtf16 ? 'utf16le' : 'utf8');
  } catch {
    return ''; // No existe todavía o no se puede leer.
  }
}

function capturas(texto, patron) {
  return [...texto.matchAll(patron)].map((c) => rutaLocal(c[1]));
}

// Contenido de los archivos de mensaje indicados con -F o --file.
function mensajesEnArchivo(comando, cwd) {
  const archivos = capturas(
    comando.slice(comando.search(GIT_COMMIT)),
    new RegExp(`\\s(?:-[a-zA-Z]*F\\s*|--file(?:=|\\s+))(${ARG})`, 'g')
  );
  const carpetas = [
    ...capturas(comando, new RegExp(`\\s-C\\s+(${ARG})`, 'g')),
    ...capturas(comando, new RegExp(`(?:^|[\\s;&])(?:cd|Set-Location)\\s+(${ARG})`, 'gi')),
  ].map((carpeta) => path.resolve(cwd, carpeta));

  return archivos.flatMap((archivo) =>
    [cwd, ...carpetas].map((base) => leerTexto(path.resolve(base, archivo)))
  );
}

function main() {
  const entrada = JSON.parse(fs.readFileSync(0, 'utf8'));
  const comando = String(entrada.tool_input?.command ?? '');
  if (!GIT_COMMIT.test(comando)) return;

  const cwd = entrada.cwd || process.cwd();
  if (![comando, ...mensajesEnArchivo(comando, cwd)].some(tieneAtribucion)) return;

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason:
          'Claude no puede ser coautor de los commits de este repositorio (CLAUDE.md, sección 6). ' +
          'Repite el commit sin la línea de atribución a Claude o Anthropic.',
      },
    })
  );
}

main();
