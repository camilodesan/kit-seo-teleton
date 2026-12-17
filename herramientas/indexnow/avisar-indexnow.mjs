#!/usr/bin/env node
/*
 * avisar-indexnow.mjs
 *
 * Avisa a IndexNow qué páginas de un sitio son nuevas, cambiaron o se
 * borraron, para que Bing y los demás buscadores que participan en IndexNow
 * las revisen pronto. Google no participa en IndexNow: para Google se usa
 * Search Console.
 *
 * No instala nada: necesita Node 18 o más nuevo, que ya trae fetch.
 *
 * Ejemplo con un sitio FICTICIO (ejemplo.cl), en modo prueba (no envía nada):
 *
 *   node avisar-indexnow.mjs --sitio https://www.ejemplo.cl \
 *     --archivo-clave ~/claves/ejemplo-cl.key --prueba /noticias/nota-ficticia/
 *
 * Todas las opciones: node avisar-indexnow.mjs --ayuda
 * Guía paso a paso: README.md, en esta misma carpeta.
 *
 * La clave nunca va escrita en este archivo ni dentro del repositorio: se
 * entrega con la variable INDEXNOW_KEY o en un archivo local que no se sube.
 */

import { existsSync, readFileSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { gunzipSync } from "node:zlib";

const ENDPOINT_POR_DEFECTO = "https://api.indexnow.org/indexnow";
const MAXIMO_POR_ENVIO = 10000; // tope de direcciones por envío según IndexNow
const UMBRAL_SITEMAP_SIN_FILTRO = 100; // sobre esto, pedir --todas o un filtro
const MAXIMO_SITEMAPS_HIJOS = 50; // tope de sitemaps que se leen desde un índice
const PROFUNDIDAD_MAXIMA_SITEMAP = 3;
const ESPERA_MAXIMA_MS = 20000;
const ARCHIVO_CLAVE_POR_DEFECTO = "indexnow.key";
const AGENTE = "avisar-indexnow/1.0";
const FORMATO_CLAVE = /^[A-Za-z0-9-]{8,128}$/;
const ESTADOS_DE_BLOQUEO = [401, 403, 429, 503];

// Qué significa cada respuesta de IndexNow, en palabras simples.
const RESPUESTAS = {
  200: "Recibido. IndexNow aceptó el aviso y lo comparte con los demás buscadores que participan. " +
    "Eso no garantiza que las páginas se indexen ni cuándo: revísalo en unos días en Bing Webmaster Tools.",
  202: "Aceptado, pero la clave todavía se está validando. Es normal la primera vez o después de cambiar la clave. " +
    "Si se repite por varios días, revisa que el archivo de la clave siga publicado.",
  400: "Pedido mal formado: algo del envío no tiene el formato correcto. " +
    "Revisa que las direcciones estén completas y bien escritas, y que la lista no esté vacía.",
  403: "Clave no válida: el buscador no encontró el archivo de la clave, o el archivo no contiene la clave. " +
    "Revisa que esté publicado en la raíz del sitio con la clave como único contenido. " +
    "Si en tu navegador se ve bien, puede que la protección antibots del sitio frene a los buscadores: coordínalo con el equipo web.",
  422: "Direcciones o clave que no calzan: alguna dirección no pertenece al sitio de la clave, o la clave no cumple el formato. " +
    "Revisa que todas usen el mismo dominio exacto que el sitio (con o sin www) y que estén dentro de la carpeta del archivo de la clave.",
  429: "Demasiados avisos seguidos: el buscador lo considera posible spam. " +
    "Espera al menos 10 minutos antes de reintentar, avisa solo lo que de verdad cambió y no repitas la misma dirección varias veces al día.",
};

const AYUDA = `
Avisa a IndexNow las páginas nuevas, cambiadas o borradas de un sitio.
IndexNow lo usan Bing y otros buscadores. Google no lo usa.

Uso:
  node avisar-indexnow.mjs --sitio <url> [opciones] [direcciones o rutas...]

Sitio (obligatorio, no tiene valor por defecto):
  --sitio <url>              Dominio del sitio, por ejemplo https://www.ejemplo.cl
                             También sirve la variable de entorno SITE_URL.

Clave (se usa la primera que exista, en este orden):
  --archivo-clave <ruta>     Archivo local que contiene solo la clave.
  INDEXNOW_KEY               Variable de entorno con la clave.
  INDEXNOW_KEY_FILE          Variable de entorno con la ruta del archivo de la clave.
  indexnow.key               Archivo en la carpeta desde donde corres el comando.
  Nunca guardes la clave dentro del repositorio.

Qué direcciones avisar (se pueden combinar):
  <direcciones o rutas>      Direcciones completas o rutas como /noticias/mi-nota/
  --archivo-urls <ruta>      Archivo de texto con una dirección o ruta por línea.
                             Las líneas vacías o que empiezan con # se ignoran.
  --sitemap [url]            Toma las direcciones del sitemap publicado.
                             Sin url, usa <sitio>/sitemap.xml. También acepta
                             una ruta, como /sitemap_index.xml
  --sitemap-archivo <ruta>   Lo mismo, desde un sitemap guardado en tu computador.
                             Sirve si la protección antibots del sitio frena al script.
  --desde <AAAA-MM-DD>       Del sitemap, solo las páginas modificadas desde esa fecha.
  --contiene <texto>         Del sitemap, solo las direcciones que contienen ese texto.
  --todas                    Confirma que quieres avisar más de ${UMBRAL_SITEMAP_SIN_FILTRO} páginas del
                             sitemap sin filtro (por ejemplo, después de mover el sitio).

Otras opciones:
  --prueba                   Revisa todo y muestra lo que enviaría, sin enviar nada.
  --sin-comprobar            No revisa si el archivo de la clave está publicado.
  --ubicacion-clave <url>    Dirección del archivo de la clave, si no está en la raíz.
  --endpoint <url>           Servicio que recibe el aviso.
                             Por defecto ${ENDPOINT_POR_DEFECTO}
  --ayuda                    Muestra esta ayuda.

Ejemplos con un sitio FICTICIO:
  node avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key --prueba /noticias/nota-ficticia/
  node avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key --archivo-urls cambios.txt
  node avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key --sitemap --desde 2026-12-01

Qué significa cada respuesta de IndexNow: README.md, en la carpeta de este script.
`;

// Error esperable: se muestra el mensaje en español, sin el detalle técnico.
class Problema extends Error {}

function aviso(texto) {
  console.warn(`Aviso: ${texto}`);
}

function expandirInicio(ruta) {
  if (ruta === "~") return homedir();
  if (ruta.startsWith("~/") || ruta.startsWith("~\\")) return join(homedir(), ruta.slice(2));
  return ruta;
}

function ocultarClave(texto, clave) {
  return clave ? String(texto).split(clave).join(`${clave.slice(0, 4)}…`) : String(texto);
}

function cantidad(numero, singular, plural) {
  return `${numero} ${numero === 1 ? singular : plural}`;
}

// ---------------------------------------------------------------------------
// Argumentos
// ---------------------------------------------------------------------------

function leerArgumentos(argv) {
  const opciones = {
    rutas: [],
    prueba: false,
    sinComprobar: false,
    todas: false,
    ayuda: false,
    usarSitemap: false,
    sitemap: null,
  };
  const conValor = new Map([
    ["--sitio", "sitio"],
    ["--archivo-clave", "archivoClave"],
    ["--ubicacion-clave", "ubicacionClave"],
    ["--archivo-urls", "archivoUrls"],
    ["--sitemap-archivo", "sitemapArchivo"],
    ["--desde", "desde"],
    ["--contiene", "contiene"],
    ["--endpoint", "endpoint"],
  ]);
  const banderas = new Map([
    ["--prueba", "prueba"],
    ["--sin-comprobar", "sinComprobar"],
    ["--todas", "todas"],
    ["--ayuda", "ayuda"],
    ["--help", "ayuda"],
    ["-h", "ayuda"],
  ]);

  for (let i = 0; i < argv.length; i++) {
    let argumento = argv[i];
    let valorEnLinea = null;
    if (argumento.startsWith("--") && argumento.includes("=")) {
      const posicion = argumento.indexOf("=");
      valorEnLinea = argumento.slice(posicion + 1);
      argumento = argumento.slice(0, posicion);
    }
    if (banderas.has(argumento)) {
      opciones[banderas.get(argumento)] = true;
      continue;
    }
    if (argumento === "--sitemap") {
      opciones.usarSitemap = true;
      if (valorEnLinea !== null) {
        opciones.sitemap = valorEnLinea;
      } else if (argv[i + 1] && /^https?:\/\/|\.xml(\.gz)?$/i.test(argv[i + 1])) {
        opciones.sitemap = argv[i + 1];
        i++;
      }
      continue;
    }
    if (conValor.has(argumento)) {
      const valor = valorEnLinea ?? argv[i + 1];
      if (valorEnLinea === null) i++;
      if (valor === undefined || valor === "" || valor.startsWith("--")) {
        throw new Problema(`Falta el valor de ${argumento}. Usa --ayuda para ver un ejemplo.`);
      }
      opciones[conValor.get(argumento)] = valor;
      continue;
    }
    if (argumento.startsWith("-")) {
      throw new Problema(`Opción desconocida: ${argumento}. Usa --ayuda para ver las opciones.`);
    }
    opciones.rutas.push(argumento);
  }
  return opciones;
}

function leerSitio(valor) {
  if (!valor || !valor.trim()) {
    throw new Problema(
      "Falta el sitio. Indícalo con --sitio https://www.ejemplo.cl o con la variable SITE_URL. " +
        "No tiene valor por defecto, para no avisar por error a otro sitio.",
    );
  }
  let texto = valor.trim();
  if (!/^https?:\/\//i.test(texto)) {
    texto = `https://${texto}`;
    aviso(`el sitio no traía http:// ni https://, se usará ${texto}`);
  }
  let url;
  try {
    url = new URL(texto);
  } catch {
    throw new Problema(`El sitio no es una dirección válida: ${valor}`);
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    aviso(`del sitio solo se usa el dominio: ${url.origin}`);
  }
  if (url.protocol === "http:") {
    aviso("el sitio usa http://. Si el sitio real usa https://, corrígelo: las rutas se completan con ese comienzo.");
  }
  return { origen: url.origin, host: url.host, protocolo: url.protocol };
}

function leerEndpoint(valor) {
  const texto = valor ?? ENDPOINT_POR_DEFECTO;
  let url;
  try {
    url = new URL(texto);
  } catch {
    throw new Problema(`--endpoint no es una dirección válida: ${texto}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Problema("--endpoint tiene que empezar con https://");
  }
  if (url.protocol === "http:") {
    aviso("el servicio de destino usa http:// (sin cifrar). Úsalo solo para pruebas en tu computador.");
  }
  return url.toString();
}

function leerFecha(texto) {
  const valida = /^\d{4}-\d{2}-\d{2}$/.test(texto) ? Date.parse(`${texto}T00:00:00`) : Number.NaN;
  if (Number.isNaN(valida)) {
    throw new Problema(`--desde necesita una fecha como 2026-12-01 (año-mes-día). Recibí: ${texto}`);
  }
  return valida;
}

// ---------------------------------------------------------------------------
// Clave
// ---------------------------------------------------------------------------

function leerClave(opciones) {
  let clave = null;
  let archivo = null;
  let origen = null;

  if (opciones.archivoClave) {
    archivo = opciones.archivoClave;
    origen = "el archivo indicado con --archivo-clave";
  } else if (process.env.INDEXNOW_KEY && process.env.INDEXNOW_KEY.trim()) {
    clave = process.env.INDEXNOW_KEY.trim();
    origen = "la variable INDEXNOW_KEY";
  } else if (process.env.INDEXNOW_KEY_FILE && process.env.INDEXNOW_KEY_FILE.trim()) {
    archivo = process.env.INDEXNOW_KEY_FILE.trim();
    origen = "el archivo indicado en INDEXNOW_KEY_FILE";
  } else if (existsSync(ARCHIVO_CLAVE_POR_DEFECTO)) {
    archivo = ARCHIVO_CLAVE_POR_DEFECTO;
    origen = `el archivo ${ARCHIVO_CLAVE_POR_DEFECTO} de esta carpeta`;
  } else {
    throw new Problema(
      "Falta la clave de IndexNow. Entrégala con --archivo-clave <ruta>, con la variable INDEXNOW_KEY " +
        `o en un archivo ${ARCHIVO_CLAVE_POR_DEFECTO} en la carpeta desde donde corres el comando. ` +
        "Cómo crearla y publicarla: README.md de esta carpeta.",
    );
  }

  if (archivo) {
    const ruta = resolve(expandirInicio(archivo));
    if (!existsSync(ruta)) {
      throw new Problema(`No encuentro el archivo de la clave: ${ruta}`);
    }
    const contenido = readFileSync(ruta, "utf8").replace(/^﻿/, "");
    clave = contenido
      .split(/\r?\n/)
      .map((linea) => linea.trim())
      .find((linea) => linea && !linea.startsWith("#")) ?? "";
    revisarQueNoSeSuba(ruta);
  }

  if (!FORMATO_CLAVE.test(clave)) {
    throw new Problema(
      "La clave no tiene el formato de IndexNow: de 8 a 128 caracteres, solo letras, números y guiones. " +
        "Revisa que el archivo contenga solo la clave.",
    );
  }
  return { clave, origen };
}

// Si el archivo de la clave está dentro de un repositorio git, avisa cuando
// git no lo ignora o cuando ya quedó guardado en el repositorio.
function revisarQueNoSeSuba(ruta) {
  let rutaReal = ruta;
  try {
    rutaReal = realpathSync(ruta);
  } catch {
    // se usa la ruta tal cual
  }
  let carpeta = dirname(rutaReal);
  let raiz = null;
  for (;;) {
    if (existsSync(join(carpeta, ".git"))) {
      raiz = carpeta;
      break;
    }
    const arriba = dirname(carpeta);
    if (arriba === carpeta) break;
    carpeta = arriba;
  }
  if (!raiz) return; // fuera de un repositorio: así debe ser

  const seguido = spawnSync("git", ["-C", raiz, "ls-files", "--error-unmatch", rutaReal], { stdio: "ignore" });
  if (seguido.error || (seguido.status !== 0 && seguido.status !== 1)) {
    aviso("el archivo de la clave está dentro de un repositorio git y no pude comprobar si git lo ignora. Muévelo fuera del repositorio.");
    return;
  }
  if (seguido.status === 0) {
    aviso(
      "ATENCIÓN: el archivo de la clave YA ESTÁ guardado en el repositorio git. Sácalo del repositorio, " +
        "agrégalo a .gitignore y, si ya lo subiste a GitHub, crea y publica una clave nueva.",
    );
    return;
  }
  const ignorado = spawnSync("git", ["-C", raiz, "check-ignore", "-q", rutaReal], { stdio: "ignore" });
  if (ignorado.status === 1) {
    aviso(
      "ATENCIÓN: el archivo de la clave está dentro de un repositorio git y git NO lo ignora. " +
        "Muévelo fuera del repositorio o agrégalo a .gitignore antes de hacer commit.",
    );
  } else if (ignorado.status !== 0) {
    aviso("el archivo de la clave está dentro de un repositorio git y no pude comprobar si git lo ignora. Muévelo fuera del repositorio.");
  }
}

function leerUbicacionClave(valor, sitio, clave) {
  if (!valor) return `${sitio.origen}/${clave}.txt`;
  let url;
  try {
    url = new URL(valor, sitio.origen);
  } catch {
    throw new Problema(`--ubicacion-clave no es una dirección válida: ${valor}`);
  }
  if (url.host !== sitio.host) {
    throw new Problema(`El archivo de la clave tiene que estar en el mismo dominio que el sitio (${sitio.host}).`);
  }
  if (url.pathname !== `/${clave}.txt`) {
    aviso("el archivo de la clave no está en la raíz: IndexNow solo considera las direcciones que están dentro de la carpeta de ese archivo.");
  }
  return url.toString();
}

// ---------------------------------------------------------------------------
// Red
// ---------------------------------------------------------------------------

function describirErrorDeRed(error) {
  if (error?.name === "TimeoutError" || error?.name === "AbortError") {
    return `no respondió en ${ESPERA_MAXIMA_MS / 1000} segundos`;
  }
  const codigo = error?.cause?.code;
  return codigo ? `error de conexión (${codigo})` : `error de conexión (${error?.message ?? error})`;
}

async function descargar(url) {
  try {
    const respuesta = await fetch(url, {
      headers: { "User-Agent": AGENTE, Accept: "*/*" },
      redirect: "follow",
      signal: AbortSignal.timeout(ESPERA_MAXIMA_MS),
    });
    const contenido = Buffer.from(await respuesta.arrayBuffer());
    return {
      estado: respuesta.status,
      contenido,
      redirigida: respuesta.redirected,
      urlFinal: respuesta.url,
    };
  } catch (error) {
    return { estado: null, error: describirErrorDeRed(error) };
  }
}

function aTexto(contenido) {
  const comprimido = contenido.length > 2 && contenido[0] === 0x1f && contenido[1] === 0x8b;
  return (comprimido ? gunzipSync(contenido) : contenido).toString("utf8").replace(/^﻿/, "");
}

function explicarFalloLectura(url, estado, que) {
  if (estado === 404 || estado === 410) return `${que} no existe en ${url} (respuesta ${estado}).`;
  if (ESTADOS_DE_BLOQUEO.includes(estado)) {
    return `El sitio no dejó leer ${que} en ${url} (respuesta ${estado}). ` +
      "Suele pasar cuando la protección antibots del sitio frena a los programas que no son navegadores.";
  }
  return `No pude leer ${que} en ${url} (respuesta ${estado}).`;
}

async function comprobarClavePublicada(ubicacionClave, clave) {
  const mostrar = ocultarClave(ubicacionClave, clave);
  const respuesta = await descargar(ubicacionClave);
  if (respuesta.estado === null) {
    return { tipo: "duda", mensaje: `no pude abrir ${mostrar}: ${respuesta.error}. Ábrelo en tu navegador y confirma que muestra la clave.` };
  }
  if (respuesta.estado === 200) {
    const contenido = aTexto(respuesta.contenido).trim();
    if (contenido === clave) {
      if (respuesta.redirigida) {
        aviso(`el archivo de la clave redirige a ${ocultarClave(respuesta.urlFinal, clave)}. Lo ideal es que responda directo, sin redirección.`);
      }
      return { tipo: "ok", mensaje: `archivo de la clave publicado y correcto: ${mostrar}` };
    }
    return {
      tipo: "error",
      mensaje: `${mostrar} responde, pero su contenido no es la clave. El archivo debe tener solo la clave.`,
    };
  }
  if (respuesta.estado === 404 || respuesta.estado === 410) {
    return {
      tipo: "error",
      mensaje: `el archivo de la clave no está publicado: ${mostrar} responde ${respuesta.estado}. Pide al equipo web que lo suba a la raíz del sitio.`,
    };
  }
  if (ESTADOS_DE_BLOQUEO.includes(respuesta.estado)) {
    return {
      tipo: "duda",
      mensaje: `no pude comprobar ${mostrar} (respuesta ${respuesta.estado}). Suele ser la protección antibots del sitio, ` +
        "que frena a los programas. Ábrelo en tu navegador: si ves la clave, está bien.",
    };
  }
  return { tipo: "duda", mensaje: `${mostrar} respondió ${respuesta.estado}. Ábrelo en tu navegador y confirma que muestra la clave.` };
}

async function enviar(endpoint, cuerpo) {
  try {
    const respuesta = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8", "User-Agent": AGENTE },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(ESPERA_MAXIMA_MS * 3),
    });
    const detalle = (await respuesta.text()).trim().slice(0, 500);
    return { estado: respuesta.status, detalle, esperar: respuesta.headers.get("retry-after") };
  } catch (error) {
    return { estado: null, detalle: describirErrorDeRed(error) };
  }
}

// ---------------------------------------------------------------------------
// Sitemap
// ---------------------------------------------------------------------------

function decodificarXml(texto) {
  return texto
    .trim()
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, hexadecimal) => String.fromCodePoint(parseInt(hexadecimal, 16)))
    .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

function bloques(xml, nombre) {
  const patron = new RegExp(`<${nombre}(?:\\s[^>]*)?>([\\s\\S]*?)</${nombre}>`, "gi");
  return [...xml.matchAll(patron)].map((coincidencia) => coincidencia[1]);
}

function etiqueta(bloque, nombre) {
  const patron = new RegExp(`<${nombre}(?:\\s[^>]*)?>([\\s\\S]*?)</${nombre}>`, "i");
  const coincidencia = bloque.match(patron);
  return coincidencia ? decodificarXml(coincidencia[1]) : null;
}

// Devuelve [{ loc, lastmod }]. Si es un índice de sitemaps, lee cada sitemap hijo.
async function leerSitemap(fuente, esArchivo, profundidad, visitados) {
  let xml;
  let nombre = fuente;
  if (esArchivo) {
    const ruta = resolve(expandirInicio(fuente));
    if (!existsSync(ruta)) throw new Problema(`No encuentro el sitemap guardado: ${ruta}`);
    xml = aTexto(readFileSync(ruta));
    nombre = ruta;
  } else {
    if (visitados.has(fuente)) return [];
    visitados.add(fuente);
    const respuesta = await descargar(fuente);
    if (respuesta.estado === null) throw new Problema(`No pude leer el sitemap ${fuente}: ${respuesta.error}.`);
    if (respuesta.estado !== 200) {
      let mensaje = explicarFalloLectura(fuente, respuesta.estado, "el sitemap");
      if (respuesta.estado === 404 && profundidad === 0) {
        mensaje += " En WordPress prueba con <sitio>/sitemap_index.xml (Yoast) o <sitio>/wp-sitemap.xml.";
      } else if (ESTADOS_DE_BLOQUEO.includes(respuesta.estado)) {
        mensaje += " Guarda el sitemap desde tu navegador y usa --sitemap-archivo.";
      }
      throw new Problema(mensaje);
    }
    xml = aTexto(respuesta.contenido);
  }

  if (/<sitemapindex[\s>]/i.test(xml)) {
    if (profundidad >= PROFUNDIDAD_MAXIMA_SITEMAP) {
      aviso(`se dejó de leer ${nombre}: hay demasiados niveles de índices de sitemaps.`);
      return [];
    }
    const hijos = bloques(xml, "sitemap").map((bloque) => etiqueta(bloque, "loc")).filter(Boolean);
    if (hijos.length > MAXIMO_SITEMAPS_HIJOS) {
      aviso(`el índice ${nombre} trae ${hijos.length} sitemaps. Se leen solo los primeros ${MAXIMO_SITEMAPS_HIJOS}.`);
    }
    const entradas = [];
    for (const hijo of hijos.slice(0, MAXIMO_SITEMAPS_HIJOS)) {
      try {
        entradas.push(...(await leerSitemap(hijo, false, profundidad + 1, visitados)));
      } catch (error) {
        if (!(error instanceof Problema)) throw error;
        aviso(`${error.message} Se sigue con los demás.`);
      }
    }
    return entradas;
  }

  if (/<urlset[\s>]/i.test(xml)) {
    return bloques(xml, "url")
      .map((bloque) => ({ loc: etiqueta(bloque, "loc"), lastmod: etiqueta(bloque, "lastmod") }))
      .filter((entrada) => entrada.loc);
  }

  throw new Problema(
    `${nombre} no parece un sitemap (no tiene <urlset> ni <sitemapindex>). ` +
      "Si es una página de verificación, la protección antibots del sitio frenó al script: " +
      "guarda el sitemap desde tu navegador y usa --sitemap-archivo.",
  );
}

// ---------------------------------------------------------------------------
// Direcciones
// ---------------------------------------------------------------------------

function normalizarDireccion(entrada, sitio) {
  const texto = entrada.trim();
  let url;
  try {
    if (/^https?:\/\//i.test(texto)) {
      url = new URL(texto);
    } else if (texto.toLowerCase().startsWith(sitio.host.toLowerCase()) || /^www\./i.test(texto)) {
      url = new URL(`${sitio.protocolo}//${texto}`);
    } else {
      url = new URL(texto.startsWith("/") ? texto : `/${texto}`, sitio.origen);
    }
  } catch {
    return { error: "no es una dirección válida" };
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { error: "solo se aceptan direcciones http o https" };
  }
  url.hash = "";
  if (url.host !== sitio.host) {
    return { error: `es de otro dominio (${url.host}): cada dominio o subdominio se avisa por separado, con su propio archivo de clave` };
  }
  return { url: url.toString() };
}

function leerArchivoDeDirecciones(archivo) {
  const ruta = resolve(expandirInicio(archivo));
  if (!existsSync(ruta)) throw new Problema(`No encuentro el archivo de direcciones: ${ruta}`);
  return readFileSync(ruta, "utf8")
    .replace(/^﻿/, "")
    .split(/\r?\n/)
    .map((linea) => linea.trim())
    .filter((linea) => linea && !linea.startsWith("#"));
}

// ---------------------------------------------------------------------------
// Programa principal
// ---------------------------------------------------------------------------

async function principal() {
  const opciones = leerArgumentos(process.argv.slice(2));
  if (opciones.ayuda) {
    console.log(AYUDA);
    return 0;
  }
  if (typeof fetch !== "function") {
    throw new Problema("Necesitas Node 18 o más nuevo. Revisa tu versión con: node --version");
  }

  const sitio = leerSitio(opciones.sitio ?? process.env.SITE_URL);
  const { clave, origen } = leerClave(opciones);
  const ubicacionClave = leerUbicacionClave(opciones.ubicacionClave, sitio, clave);
  const endpoint = leerEndpoint(opciones.endpoint);
  const limiteDesde = opciones.desde ? leerFecha(opciones.desde) : null;
  let hayErrores = false;

  // 1. Juntar las direcciones
  const entradas = [...opciones.rutas];
  if (opciones.archivoUrls) entradas.push(...leerArchivoDeDirecciones(opciones.archivoUrls));

  const conSitemap = opciones.usarSitemap || Boolean(opciones.sitemapArchivo);
  if (conSitemap) {
    const visitados = new Set();
    let delSitemap = [];
    if (opciones.sitemapArchivo) {
      delSitemap.push(...(await leerSitemap(opciones.sitemapArchivo, true, 0, visitados)));
    }
    if (opciones.usarSitemap) {
      const direccionSitemap = opciones.sitemap
        ? new URL(opciones.sitemap, sitio.origen).toString()
        : `${sitio.origen}/sitemap.xml`;
      delSitemap.push(...(await leerSitemap(direccionSitemap, false, 0, visitados)));
    }
    console.log(`Sitemap: ${cantidad(delSitemap.length, "dirección encontrada", "direcciones encontradas")}.`);

    if (limiteDesde !== null) {
      const sinFecha = delSitemap.filter((e) => !e.lastmod || Number.isNaN(Date.parse(e.lastmod))).length;
      delSitemap = delSitemap.filter((e) => e.lastmod && Date.parse(e.lastmod) >= limiteDesde);
      console.log(`Modificadas desde ${opciones.desde}: ${delSitemap.length}.`);
      if (sinFecha) aviso(`quedan fuera las del sitemap que no traen fecha de modificación: ${sinFecha}.`);
    }
    if (opciones.contiene) {
      delSitemap = delSitemap.filter((e) => e.loc.includes(opciones.contiene));
      console.log(`Que contienen "${opciones.contiene}": ${delSitemap.length}.`);
    }
    const sinFiltro = !opciones.desde && !opciones.contiene;
    if (sinFiltro && delSitemap.length > UMBRAL_SITEMAP_SIN_FILTRO && !opciones.todas) {
      const mensaje =
        `El sitemap trae ${delSitemap.length} direcciones. IndexNow pide avisar solo lo que cambió: ` +
        "filtra con --desde AAAA-MM-DD o --contiene <texto>. Si de verdad cambiaron todas " +
        "(por ejemplo, después de mover el sitio), agrega --todas.";
      if (!opciones.prueba) throw new Problema(mensaje);
      aviso(mensaje);
    }
    entradas.push(...delSitemap.map((e) => e.loc));
  } else if (opciones.desde || opciones.contiene) {
    aviso("--desde y --contiene solo filtran direcciones del sitemap. Aquí no hay sitemap, así que se ignoran.");
  }

  if (!entradas.length) {
    throw new Problema(
      "No hay direcciones para avisar. Escríbelas al final del comando, usa --archivo-urls o --sitemap. Más ayuda: --ayuda",
    );
  }

  // 2. Revisar que cada dirección sea del sitio y quitar repetidas
  const aceptadas = [];
  const vistas = new Set();
  const descartadas = [];
  for (const entrada of entradas) {
    const resultado = normalizarDireccion(entrada, sitio);
    if (resultado.error) {
      descartadas.push(`${entrada}: ${resultado.error}`);
      continue;
    }
    if (vistas.has(resultado.url)) continue;
    vistas.add(resultado.url);
    aceptadas.push(resultado.url);
  }
  if (descartadas.length) {
    console.warn(`Direcciones descartadas: ${descartadas.length}`);
    for (const linea of descartadas.slice(0, 20)) console.warn(`  - ${linea}`);
    if (descartadas.length > 20) console.warn(`  ... y ${descartadas.length - 20} más.`);
  }
  if (!aceptadas.length) {
    throw new Problema(`Ninguna dirección pertenece a ${sitio.host}. Revisa el sitio indicado (con o sin www).`);
  }

  console.log("");
  console.log(`Sitio: ${sitio.origen}`);
  console.log(`Clave: ${clave.slice(0, 4)}… (${clave.length} caracteres), leída desde ${origen}`);
  console.log(`Archivo de la clave: ${ocultarClave(ubicacionClave, clave)}`);
  console.log(`Servicio: ${endpoint}`);
  console.log(`Direcciones a avisar: ${aceptadas.length}`);

  // 3. Comprobar que el archivo de la clave esté publicado
  if (opciones.sinComprobar) {
    console.log("No se comprobó el archivo de la clave (--sin-comprobar).");
  } else {
    const resultado = await comprobarClavePublicada(ubicacionClave, clave);
    const salida =
      "Si al abrirlo en tu navegador ves la clave, la protección antibots del sitio pudo frenar al script: repite con --sin-comprobar.";
    if (resultado.tipo === "ok") {
      console.log(`OK: ${resultado.mensaje}`);
    } else if (resultado.tipo === "duda") {
      aviso(resultado.mensaje);
    } else if (opciones.prueba) {
      console.error(`Error: ${resultado.mensaje} ${salida}`);
      hayErrores = true;
    } else {
      throw new Problema(`${resultado.mensaje} Corrígelo antes de enviar. ${salida}`);
    }
  }

  console.log("");
  for (const url of aceptadas.slice(0, 50)) console.log(`  ${url}`);
  if (aceptadas.length > 50) console.log(`  ... y ${aceptadas.length - 50} más.`);
  console.log("");

  // 4. Modo prueba: mostrar lo que se enviaría, sin enviar
  if (opciones.prueba) {
    const muestra = {
      host: sitio.host,
      key: `${clave.slice(0, 4)}…`,
      keyLocation: ocultarClave(ubicacionClave, clave),
      urlList: aceptadas.length > 3 ? [...aceptadas.slice(0, 3), `... y ${aceptadas.length - 3} más`] : aceptadas,
    };
    console.log(`Se enviaría a ${endpoint}:`);
    console.log(JSON.stringify(muestra, null, 2));
    console.log("");
    console.log("Modo prueba: no se envió nada a IndexNow.");
    return hayErrores ? 1 : 0;
  }

  // 5. Enviar, en grupos de hasta 10.000 direcciones
  const grupos = [];
  for (let i = 0; i < aceptadas.length; i += MAXIMO_POR_ENVIO) grupos.push(aceptadas.slice(i, i + MAXIMO_POR_ENVIO));

  for (const [numero, grupo] of grupos.entries()) {
    const cual = grupos.length > 1 ? ` (envío ${numero + 1} de ${grupos.length})` : "";
    const respuesta = await enviar(endpoint, {
      host: sitio.host,
      key: clave,
      keyLocation: ubicacionClave,
      urlList: grupo,
    });
    if (respuesta.estado === null) {
      console.error(`No pude conectar con ${endpoint}${cual}: ${respuesta.detalle}.`);
      return 1;
    }
    const exito = respuesta.estado >= 200 && respuesta.estado < 300;
    console.log(`IndexNow respondió ${respuesta.estado}${cual} para ${cantidad(grupo.length, "dirección", "direcciones")}.`);
    console.log(
      RESPUESTAS[respuesta.estado] ??
        (exito
          ? "Respuesta de éxito no habitual: el aviso parece recibido."
          : "Respuesta que IndexNow no documenta. Lee el detalle y vuelve a intentar más tarde."),
    );
    if (!exito) {
      if (respuesta.detalle) console.error(`Detalle del servicio: ${ocultarClave(respuesta.detalle, clave)}`);
      if (respuesta.estado === 429 && respuesta.esperar) console.error(`El servicio pide esperar: ${respuesta.esperar}`);
      if (grupos.length > 1 && numero < grupos.length - 1) console.error("No se enviaron los grupos que faltaban.");
      return 1;
    }
  }
  return 0;
}

try {
  process.exitCode = await principal();
} catch (error) {
  if (error instanceof Problema) {
    console.error(`Error: ${error.message}`);
  } else {
    console.error("Error inesperado:", error);
  }
  process.exitCode = 1;
}
