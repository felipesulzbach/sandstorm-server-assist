# Guía de uso

[English](../GUIDE.md) · [Português](../pt-PT/GUIDE.md) · **Español** · [Français](../fr-FR/GUIDE.md) · [Русский](../ru/GUIDE.md) · [Українська](../uk/GUIDE.md)

> Traducción de la [guía en inglés](../GUIDE.md). Si hay diferencias, vale la versión en inglés.

Esta guía te lleva desde cero hasta un servidor de Insurgency: Sandstorm con mods en marcha. Cada pantalla de la app
también tiene consejos cortos y guías "¿Cómo conseguirlo?".

## 1. Instalar la app

1. Descarga el instalador (`…-windows-setup.exe`) en la
   [página de versiones](https://github.com/felipesulzbach/sandstorm-server-assist/releases/latest).
2. Ejecútalo. Se instala para tu usuario de Windows y no pide administrador. Si SmartScreen avisa, pulsa
   **Más información** › **Ejecutar de todas formas**.
3. Abre la app, elige el idioma y acepta los términos de uso y el aviso de privacidad (**Aceptar y continuar**).

La app busca versiones nuevas sola y solo instala actualizaciones firmadas por el proyecto.

La barra de arriba de la ventana muestra siempre la versión de la app y su fecha de publicación; púlsala para
abrir **Acerca de**, donde **Enlaces útiles** también tiene la página oficial del juego, las tiendas Steam y Epic y
mod.io.

## 2. Instalar el servidor

![Pantalla de instalación](../images/install.png)

1. Abre **Instalación** y elige la **Carpeta del servidor**. Necesita unos 25 GB libres, más los mods. Evita
   carpetas del sistema como `C:\Program Files`.
2. Pulsa **Descargar SteamCMD**. La app comprueba la firma digital de Valve antes de ejecutarlo. Una vez descargado, el botón pasa a ser **Comprobar SteamCMD**: SteamCMD se actualiza solo cada vez que la app lo usa.
3. Pulsa **Instalar servidor** y sigue el progreso. Más tarde, **Buscar actualizaciones** lo actualiza y
   **Verificar archivos** repara una instalación dañada.

**¿Ya tienes un servidor?** Elige su carpeta. La app lee la configuración que usó la última vez (de su registro y de
sus archivos de configuración) y rellena los campos. Cuando un valor de la app es distinto del servidor, pregunta
cuál mantener.

**¿Empiezas de nuevo?** Si moviste o borraste la carpeta del servidor, o elegiste otra, la app ofrece **Empezar
de cero** para borrar los ajustes del servidor anterior (eliges si las contraseñas también se borran).

Cuando sale una versión nueva del servidor dedicado, aparece un aviso arriba de la ventana, junto al **?**.
Púlsalo para abrir **Instalación**, detén los servidores y pulsa **Buscar actualizaciones**. La app pregunta a Steam
al abrirse y cada 6 horas.

## 3. Configurar el servidor

![Ajustes del servidor](../images/server-settings.png)

Abre **Servidor**. Las pestañas son:

- **General:** nombre del servidor, máximo de jugadores y puertos.
- **Mapas:** mapa inicial, mapa del mod (el mapa que abre el servidor tras cargar los mods), rotación de mapas, día o
  noche y mutators (la app encuentra los mutators de tus mods instalados).
  Si el servidor rechaza un mutator, el Panel y esta lista dicen cuál.
  Un mod de mutator que el servidor aún no puede usar aparece debajo de los mutators de los mods con el motivo:
  suscrito con tu cuenta de jugador (el servidor solo carga los mods de su propia cuenta de mod.io) o aún no
  descargado.
  Los mutators del juego que cambian el mismo ajuste (como All You Can Eat y Strapped, ambos en los
  puntos de suministro iniciales) se anulan, así que mientras uno esté marcado los demás quedan desactivados.
  La rotación de mapas aparece por mapa: **Añadir mapa** elige un mapa del juego o de un mod y sus
  escenarios, cada mapa tiene botones para añadir un escenario, subir, bajar y quitar, y cada escenario
  es de día o de noche (marca los dos para jugar el mapa de día y luego de noche). El archivo
  MapCycle.txt sigue con un escenario por línea; **Editar como texto**
  sigue ahí para lo demás.
  Un servidor nuevo empieza con la rotación predeterminada de los mapas del juego, en el modo del mapa inicial;
  **Usar la rotación predeterminada** la vuelve a rellenar cuando quieras. Solo aparecen los mods de la cuenta de
  mod.io del servidor.
- **Reglas del juego:** bots y dificultad, tiempos, fuego amigo, chat y voz, votaciones, cada modo de juego y las opciones de algunos mutators. Déjalo desactivado
  para mantener los archivos como están.
  Si el servidor ya define reglas, la pestaña ofrece **Usar las reglas del servidor**.
- **Administradores:** el SteamID64 de cada administrador (la guía muestra cómo encontrarlo).
- **Contraseñas y tokens:** contraseña de entrada, contraseña RCON, token de servidor de juego de Steam (GSLT) y token
  de GameStats. Se guardan en una caja fuerte cifrada por Windows, nunca en los archivos del servidor.
- **Red:** puertos, la IP que usan los jugadores, la regla del firewall y el diagnóstico de puertos (sección 5).
- **Mensajes:** mensaje del día (pantalla de carga) y mensajes en el chat cuando un jugador entra o sale.
- **Automatización:** mensajes programados, reinicio diario, reinicio tras un cierre inesperado y avisos en Discord.

En **Reglas del juego**, cada regla muestra su nombre y, entre paréntesis, su clave en Game.ini o Engine.ini (por
ejemplo `AIDifficulty`); el cuadro de búsqueda encuentra la regla por cualquiera de los dos. La lista de mutators
también tiene búsqueda. En la rotación, cada mapa empieza contraído: pulsa su nombre para ver sus modos de juego, o
**Expandir todos**.

Pulsa **Guardar** después de cambiar una pestaña. Cambiar de pestaña mantiene los cambios. Mientras haya algo sin
guardar, una barra al pie de la página deja **Guardar** y **Deshacer** a la vista, y salir de la página, elegir
otro servidor o cerrar la app pregunta antes: **Seguir editando**, **Salir sin guardar** o **Guardar y salir**.

## 4. Añadir mods

![Pantalla de mods](../images/mods.png)

El servidor descarga los mods a los que está suscrita su cuenta de mod.io.

1. Abre **Mods**. Usa una cuenta de mod.io solo para el servidor, no la personal. Escribe su correo y pulsa **Enviar
   código por correo**. La app usa la clave de mod.io del propio juego, leída del servidor instalado; no necesitas una
   clave propia.
2. Escribe el código de 5 caracteres y pulsa **Autorizar**. El servidor se autoriza una vez; la app vuelve sola al
   modo normal.
3. Suscríbete a mods en la [web de mod.io](https://mod.io/g/insurgencysandstorm) con esa cuenta. La lista muestra cada
   mod y su descarga cuando el servidor arranca.
   Los mods aún no descargados aparecen encima de la lista: **Descargar ahora** arranca el servidor (o lo reinicia,
   tras preguntar) para descargarlos.
   ¿Te suscribiste a más mods después? Pulsa **Buscar mods nuevos**: la app lee de nuevo las suscripciones y los
   mods nuevos se descargan enseguida (el servidor arranca, o se reinicia tras confirmar). Se puede buscar una vez
   cada 30 segundos.

Para empezar en un mapa de mod, elígelo en **Servidor › Mapas** (**Nombre del mapa del mod** y
**Escenario del mapa del mod**).

¿Un mod parece dañado o quieres una copia nueva? Pulsa la papelera junto a él. **Borrar y descargar de nuevo**
detiene y arranca el servidor por ti; **Solo borrar** (servidor detenido) deja la descarga para el próximo arranque.

## 5. Abrir los puertos

Los jugadores de internet llegan a tu servidor por dos puertos **UDP**: el **puerto de juego** y el **puerto de
consulta** (se ven en **Servidor › Red**).

1. En la página de tu router, redirige los dos puertos (UDP) a este PC. Si juegas con un programa de VPN, sáltate este
   paso y comparte la dirección de la VPN.
2. En **Servidor › Red**, pulsa **Crear la regla del firewall**. Windows pide confirmación de administrador.
3. **Nunca redirijas el puerto RCON.** Tiene que estar cerrado a internet.

![Diagnóstico de puertos](../images/port-check.png)

Después pulsa **Diagnosticar puertos**, mejor con el servidor en marcha. La app comprueba desde este PC:

- si el servidor responde en el puerto de consulta;
- las reglas del Firewall de Windows;
- las redirecciones de tu router (si el router permite UPnP);
- tu IP pública y si tu proveedor usa CGNAT (en ese caso la redirección de puertos no puede funcionar);
- si el servidor responde a través de tu IP pública y si Steam lo muestra.

### Probar con un amigo

Un PC no puede demostrar que sus propios puertos están abiertos a internet. Con el servidor en marcha, pide a un
amigo de otra red que:

1. Abra Steam › **Ver** › **Servidores de juego** › **Favoritos**.
2. Pulse **Añadir un servidor** (+), escriba `tu-IP-pública:puerto-de-consulta` y pulse
   **Buscar partidas en esta dirección**.
3. Si tu servidor aparece con su nombre y su mapa, los puertos están abiertos.

Consejos: no pruebes desde un PC de tu red (la mayoría de los routers lo bloquean); los datos móviles cuentan como
otra red; las webs que "comprueban puertos" suelen probar solo TCP, y el juego usa UDP.

## 6. Iniciar el servidor

![Panel](../images/dashboard.png)

1. Abre el **Panel** y pulsa **Iniciar servidor**.
2. Sigue las fases: proceso iniciado, mod.io conectado, mods activados, mapa cargado, listo para jugar.
3. Comparte con tus jugadores el comando para entrar que aparece en el Panel.

El servidor del juego sigue en marcha si cierras la app. Cuando vuelvas a abrirla, encuentra el servidor y lo sigue.

Con el servidor en marcha puedes **cambiar de mapa**, abrir el **panel de jugadores** (expulsar, banear, mensaje a
todos) y leer los **Registros** (el cajón de abajo; las contraseñas y los tokens se ocultan).

### Varios servidores

Puedes tener más de un servidor funcionando en el mismo PC, desde la misma instalación del servidor.

1. En **Servidor**, pulsa **Servidor nuevo** (marca **Copiar el servidor actual** para partir de sus ajustes). El
   servidor nuevo recibe puertos libres y sus propios archivos de configuración y registros.
2. El selector de arriba elige el servidor que muestran el Panel, Servidor, Mods y Registros. Puedes cambiarlo con
   servidores funcionando.
3. La lista **Servidores** del Panel inicia y detiene cada uno. Marca varios (o **Seleccionar todos**) y pulsa
   **Iniciar servidores**, **Detener servidores** o **Reiniciar servidores** para actuar en todos a la vez.

Cada servidor tiene sus contraseñas, su token GSLT (Steam acepta un token en un servidor a la vez) y su webhook de
Discord. La cuenta de mod.io y los mods descargados se comparten: un servidor con mods espera mientras otro se
inicia o carga los mods. Abre también los puertos nuevos en el router (sección 5).

## 7. Copia de seguridad

Abre **Copia de seguridad** para crear un archivo, protegido con contraseña, con tus ajustes, tus secretos y los
archivos de configuración del servidor. Úsalo para llevar el servidor a otro PC: allí, **Abrir copia**, escribe la
contraseña y elige la carpeta del servidor. Sin la contraseña la copia no se puede abrir.

## 8. Problemas y comentarios

- Cada error conocido muestra **qué pasó**, la **posible causa** y **cómo arreglarlo**.
- Abre el cajón **Registros** para ver qué está haciendo el servidor.
- **Mods › Mods con problemas** muestra los mods que traen los mismos archivos del juego en versiones distintas y
  encuentra el mod de un mensaje de error: pega el error que recibió un jugador (por ejemplo "Serial size mismatch")
  y la app indica el mod.

![Comentarios](../images/feedback.png)

Para informar de un problema o sugerir una mejora, abre **Comentarios**:

1. Elige **Informar de un problema** o **Sugerir una mejora**.
2. Escribe un título (obligatorio). La descripción es opcional; deja marcado **Incluir el registro de la app** y
   añade una captura de pantalla si quieres (hasta 5 MB).
3. Pulsa **Preparar y abrir GitHub**. La app guarda un `.zip` en tu PC y abre el formulario de GitHub ya rellenado.
4. Arrastra el `.zip` al formulario y pulsa **Create**. Necesitas una cuenta gratuita de GitHub.

La app no envía nada por sí sola. En el registro, las contraseñas, los tokens, las direcciones IP y los SteamIDs se
ocultan.
