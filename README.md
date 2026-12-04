# LÍDER 360° — Base editable
Juego de preguntas y decisiones para Cátedra IV. Incluye 26 situaciones organizadas en tres niveles progresivos: 12 básicas, 7 intermedias y 7 avanzadas. El contenido aborda liderazgo personal, competencias empresariales, sostenibilidad y la misión Código Sostenible. Las decisiones afectan confianza, motivación, resultados y puntuación.

## Archivos
- `index.html`: pantallas y textos.
- `css/styles.css`: colores y diseño.
- `js/missions.js`: situaciones, respuestas, puntuación, efectos y explicaciones. Las preguntas se basan en las presentaciones de `pdf/`.
- `js/game.js`: lógica del juego.

## Editar contenido
Abre `js/missions.js`. Cada misión incluye `level`, categoría, situación y opciones. Cada opción tiene `text`, `score`, `stats` (trust, motivation, results) y `feedback`. Puedes editar esos valores y duplicar una misión para crear más. Los indicadores comienzan en 70 y se limitan entre 0 y 100.

## Editar colores
En `css/styles.css`, modifica las variables al principio: `--bg`, `--purple`, `--cyan`, `--blue`, etc.

## Probar
Abre `index.html` en Chrome, Edge o Firefox.

## Crear APK con Capacitor
Requisitos: Node.js LTS, Android Studio y Android SDK.
En la terminal, dentro de esta carpeta:
```bash
npm init -y
npm install @capacitor/core
npm install -D @capacitor/cli
npx cap init "Lider 360" "com.catedra.lider360" --web-dir .
npm install @capacitor/android
npx cap add android
npx cap sync android
npx cap open android
```
En Android Studio espera Gradle y usa **Build > Build Bundle(s) / APK(s) > Build APK(s)**. El APK debug suele quedar en `android/app/build/outputs/apk/debug/`.
Después de editar archivos web ejecuta `npx cap sync android` y genera el APK otra vez.
