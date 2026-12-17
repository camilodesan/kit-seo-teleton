# Instalar el kit SEO de Teletón

Esta guía explica cómo instalar el kit en Claude Code, cómo comprobar que funciona, cómo actualizarlo y desinstalarlo, y qué hacer si algo falla. No necesitas saber programar: basta con copiar y pegar.

En corto: el kit es un plugin de Claude Code llamado `seo-teleton`. Vive en un catálogo de plugins (Claude Code lo llama marketplace) llamado `kit-seo-teleton`, publicado en GitHub. Instalarlo tiene dos pasos: agregar el catálogo y después instalar el plugin. Se hace una sola vez en cada computador.

Lo que dice "(comprobar en tu equipo)" no lo pudimos confirmar en todos los computadores: si te pasa distinto, cuéntanos (ver "Cómo proponer mejoras" en el [README](../README.md)).

## Antes de empezar

### Una versión reciente de Claude Code

1. Abre la Terminal. En Mac, presiona Cmd + Espacio, escribe Terminal y presiona Enter. En Windows, abre PowerShell desde el menú Inicio.
2. Escribe `claude --version` y presiona Enter. Verás tu versión, por ejemplo `2.1.312 (Claude Code)`.
3. Si hace tiempo que no actualizas, escribe `claude update`, espera a que termine, cierra la terminal, ábrela de nuevo y vuelve a revisar la versión.

Si instalaste Claude Code con Homebrew, actualiza con `brew upgrade claude-code`. Si la versión no sube, `claude doctor` muestra un diagnóstico de la instalación sin cambiar nada.

### Conexión a GitHub

El kit se descarga desde [github.com/camilodesan/kit-seo-teleton](https://github.com/camilodesan/kit-seo-teleton). No necesitas cuenta de GitHub, porque el repositorio es público, pero tu red tiene que permitir entrar a github.com.

Claude Code usa Git para descargar el kit. En Mac, si Git no está instalado, el sistema puede ofrecerte instalar las herramientas de línea de comandos de Apple: acepta y vuelve a intentar (comprobar en tu equipo). En Windows, si aparece un error como `Command 'git' not found or is in an unsafe location`, instala Git for Windows desde [git-scm.com](https://git-scm.com/install/windows), abre una terminal nueva y vuelve a intentar.

### Claude en Chrome (recomendado, no obligatorio)

Algunas skills leen wp-admin, Search Console, GA4 o YouTube Studio a través de la extensión Claude en Chrome, con tu sesión ya iniciada. No hace falta para instalar el kit. Si no la tienes, igual puedes usar las skills pegando el texto o los datos. Cómo conectarla: [Chrome no conectado](#chrome-no-conectado). Cómo usarla en el día a día: [claude-en-chrome.md](claude-en-chrome.md).

## Opción 1: pídeselo a Claude

Es la forma más simple.

1. Abre Claude Code. En la terminal, escribe `claude` y presiona Enter. En la app de escritorio, abre la pestaña Code.
2. Copia este mensaje, pégalo y envíalo:

   ```text
   Instala el kit de SEO de Teletón para Claude Code. Corre en la terminal estos dos comandos, uno después del otro:

   claude plugin marketplace add camilodesan/kit-seo-teleton
   claude plugin install seo-teleton@kit-seo-teleton

   Después corre "claude plugin list" y confírmame que aparece seo-teleton@kit-seo-teleton.
   Si un comando falla, no pruebes otra solución por tu cuenta: muéstrame el error y explícame en palabras simples qué tengo que hacer.
   ```

3. Si Claude te pide permiso para ejecutar los comandos, revisa que sean los del mensaje y acepta.
4. Cuando Claude confirme que quedó instalado, cierra Claude Code y vuelve a abrirlo, o abre una sesión nueva. Las skills se cargan al empezar una sesión.
5. Comprueba que funciona: sección [Comprobar que funciona](#comprobar-que-funciona).

Si usas la app de escritorio y Claude responde que no encuentra el comando `claude`, revisa [El comando claude no se encuentra](#el-comando-claude-no-se-encuentra).

## Opción 2: desde la terminal

Escribe estos dos comandos en la terminal, fuera de Claude Code, uno después del otro:

```bash
claude plugin marketplace add camilodesan/kit-seo-teleton
claude plugin install seo-teleton@kit-seo-teleton
```

Si todo sale bien, verás mensajes como estos:

```text
✔ Successfully added marketplace: kit-seo-teleton (declared in user settings)
✔ Successfully installed plugin: seo-teleton@kit-seo-teleton (scope: user)
```

`scope: user` quiere decir que el kit quedó instalado para ti, en todas tus carpetas de trabajo de ese computador.

También puedes hacerlo dentro de una sesión de Claude Code en la terminal, con estos comandos:

```text
/plugin marketplace add camilodesan/kit-seo-teleton
/plugin install seo-teleton@kit-seo-teleton
```

Si aparece la ficha del plugin y te pregunta dónde instalarlo, elige la opción para ti (Install for you, user scope).

Ojo: los comandos que empiezan con `/` se escriben dentro de Claude Code, no en la terminal. Si la terminal responde algo como `no such file or directory: /plugin`, abre Claude Code con `claude` y escríbelos ahí.

Al terminar, reinicia Claude Code o abre una sesión nueva. En una sesión de la terminal también sirve escribir `/reload-plugins`.

## En la app de escritorio

- En una sesión local de la pestaña Code, el botón **+** junto a la caja de texto tiene la opción **Add plugins** (en algunas versiones dice **Plugins** y luego **Browse plugins**). Instala plugins de los marketplaces que ya agregaste: `seo-teleton` aparece ahí una vez que el marketplace `kit-seo-teleton` está agregado.
- Para agregar el marketplace, lo más simple es pedírselo a Claude con el mensaje de la opción 1, más arriba.
- Según la documentación de Claude Code, en un mismo computador la terminal y las sesiones locales de la app de escritorio comparten la configuración de plugins: lo que instalas en una queda disponible en la otra (comprobar en tu equipo).
- El kit funciona en sesiones locales, en tu computador. En una sesión en la nube las skills no aparecen.
- Después de instalar, abre una sesión nueva.

## Comprobar que funciona

1. En la terminal, escribe `claude plugin list`. Entre los plugins instalados tiene que aparecer:

   ```text
   ❯ seo-teleton@kit-seo-teleton
     Version: 1.0.0
     Scope: user
     Status: ✔ enabled
   ```

   La versión puede ser otra si el kit ya se actualizó.

2. Abre una sesión nueva de Claude Code y escribe `/seo-teleton:` sin enviarlo. Aparece la lista de skills del kit: `/seo-teleton:nota-seo`, `/seo-teleton:revisar-nota` y las demás. En la app de escritorio la lista puede verse distinta (comprobar en tu equipo).

Las skills también funcionan sin escribir el comando: si le pides a Claude "optimiza esta nota", reconoce la skill que corresponde y la usa.

## Actualizar

Para marketplaces como este, las actualizaciones automáticas vienen apagadas. Para traer la última versión, escribe en la terminal:

```bash
claude plugin marketplace update kit-seo-teleton
claude plugin update seo-teleton@kit-seo-teleton
```

El primero trae la lista nueva del catálogo y el segundo actualiza el plugin. Después reinicia Claude Code. Si el segundo comando responde `already at the latest version`, no hay una versión nueva.

Para que se actualice solo: en una sesión de Claude Code escribe `/plugin`, ve a la pestaña Marketplaces, elige `kit-seo-teleton` y activa la actualización automática (auto-update). Las versiones nuevas se cargan la próxima vez que abras Claude Code.

## Desinstalar

```bash
claude plugin uninstall seo-teleton@kit-seo-teleton
```

Verás `✔ Successfully uninstalled plugin: seo-teleton (scope: user)`. Si también quieres quitar el catálogo:

```bash
claude plugin marketplace remove kit-seo-teleton
```

Después reinicia Claude Code. Desinstalar el kit no toca tus notas ni nada de WordPress: solo quita las skills de Claude Code.

## Problemas comunes

### El comando claude no se encuentra

Lo que ves: la terminal responde `zsh: command not found: claude` (Mac) o que `claude` no se reconoce (Windows). O Claude, en la app de escritorio, te dice que no encuentra el comando.

Qué hacer:

1. Cierra la terminal, ábrela de nuevo y prueba otra vez `claude --version`. Una terminal que ya estaba abierta a veces no ve una instalación reciente.
2. Si usas solo la app de escritorio, puede que Claude Code para la terminal no esté instalado en tu computador (comprobar en tu equipo). Tienes dos caminos: instalarlo con la [guía oficial paso a paso](https://code.claude.com/docs/en/terminal-guide) (en inglés) o pedir ayuda a quien administra los computadores del área.
3. Si ya lo instalaste y sigue sin aparecer, la guía oficial [Troubleshoot installation](https://code.claude.com/docs/en/troubleshoot-install) explica cómo arreglarlo (en inglés). Si prefieres no tocar esa configuración, pide ayuda.

### Tu versión de Claude Code es antigua

Lo que ves: la terminal no reconoce `claude plugin` o alguno de los comandos de esta guía.

Qué hacer:

1. Escribe `claude update` y espera a que termine. Si lo instalaste con Homebrew, usa `brew upgrade claude-code`.
2. Cierra la terminal, ábrela de nuevo y revisa con `claude --version`.
3. Si la versión no cambia, `claude doctor` muestra qué pasa con la instalación. Copia lo que diga y pídele ayuda a Claude o a quien administra los computadores.

### El marketplace no aparece

Lo que ves: al instalar, Claude Code dice que no encuentra el marketplace (en inglés, algo como `Marketplace "kit-seo-teleton" not found`), o `claude plugin marketplace list` no lo muestra.

Qué hacer:

1. Corre de nuevo `claude plugin marketplace add camilodesan/kit-seo-teleton` y lee el mensaje. Revisa que esté escrito exacto, sin espacios de más.
2. Abre [github.com/camilodesan/kit-seo-teleton](https://github.com/camilodesan/kit-seo-teleton) en el navegador. Si no carga, el problema es la conexión o la red (por ejemplo, una red que no deja entrar a GitHub): prueba desde otra red o avisa a TI.
3. Escribe `claude plugin marketplace list`: tiene que aparecer `kit-seo-teleton`. Después instala con `claude plugin install seo-teleton@kit-seo-teleton`.
4. Si el mensaje dice que el plugin no está en el marketplace (`not found in marketplace`), actualiza el catálogo con `claude plugin marketplace update kit-seo-teleton` e instala de nuevo.
5. Si el mensaje dice que tu organización no permite ese marketplace, eso lo decide quien administra Claude en tu organización: pídele que lo habilite.

### Las skills no aparecen

Lo que ves: instalaste el kit, pero al escribir `/seo-teleton:` no aparece nada.

Qué hacer:

1. Reinicia Claude Code: sal con `/exit` y vuelve a entrar con `claude`, o abre una sesión nueva. Las skills se cargan al empezar la sesión, así que una sesión que ya estaba abierta no las ve. En la terminal también sirve `/reload-plugins`.
2. Revisa con `claude plugin list` que el plugin diga `Status: ✔ enabled`. Si aparece desactivado, actívalo con `claude plugin enable seo-teleton@kit-seo-teleton`.
3. Dentro de Claude Code, escribe `/plugin` y mira la pestaña Errors por si hay un aviso sobre el kit.

### Chrome no conectado

Lo que ves: Claude dice que no puede usar el navegador o que la extensión no está conectada (`Browser extension is not connected`), o no logra abrir wp-admin ni Search Console.

Qué hacer, con Claude Code en la terminal:

1. Revisa que Chrome esté abierto y que la extensión Claude en Chrome esté instalada y activada. Para verlo, escribe `chrome://extensions` en la barra de direcciones de Chrome. Si no la tienes, la [guía oficial de Claude Code con Chrome](https://code.claude.com/docs/en/chrome) (en inglés) enlaza a la extensión.
2. La extensión tiene que tener la sesión iniciada con la misma cuenta y la misma organización de Claude que usas en Claude Code. Para ver en qué organización está Claude Code, escribe `/status`.
3. Abre Claude Code con `claude --chrome`, o escribe `/chrome` dentro de la sesión: ahí ves el estado de la conexión y la opción Reconnect extension para reconectar. Desde `/chrome` también puedes dejar Chrome activado por defecto.
4. Si sigue sin funcionar, cierra Chrome y Claude Code y ábrelos de nuevo. La primera vez que se conectan, Chrome puede necesitar un reinicio.
5. En la app de escritorio, Claude también puede usar el navegador integrado de la app, que es aparte de tu Chrome y no tiene tus sesiones de WordPress ni de Google. Para wp-admin, Search Console, GA4 o YouTube Studio, pídele explícitamente: "usa Claude en Chrome" (comprobar en tu equipo).

Si Chrome está conectado pero Search Console o GA4 dicen que no tienes acceso, revisa con qué cuenta de Google entraste en ese Chrome: tiene que ser la que tiene permisos en las propiedades de teleton.cl. Si no los tienes, pídelos a quien las administra.

Si no logras conectarlo, igual puedes usar el kit: pega en Claude el texto de la nota, su HTML o los datos que necesite.

### Otro error

Copia el mensaje exacto (revisa que no tenga datos personales) y pídele a Claude que te lo explique, o búscalo en la guía oficial [Troubleshoot plugins](https://code.claude.com/docs/en/plugins/troubleshooting) (en inglés).

## Más información

Documentación oficial de Claude Code, en inglés:

- [Instalar y administrar plugins](https://code.claude.com/docs/en/plugins/install)
- [Problemas con plugins](https://code.claude.com/docs/en/plugins/troubleshooting)
- [Problemas al instalar Claude Code](https://code.claude.com/docs/en/troubleshoot-install)
- [Claude Code con Chrome](https://code.claude.com/docs/en/chrome)
