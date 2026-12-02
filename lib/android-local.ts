import { ANDROID_PLAY_TESTER_INTEREST } from "@/lib/constants";

/** Download page for the local Android player. HTTP, same host as the Tizen URL Launcher. */
export const ANDROID_LOCAL_URL = "http://cms.wekoda.lat/android/local/";

export const ANDROID_LOCAL_APK = "http://cms.wekoda.lat/android/local/wekoda-local.apk";

export { ANDROID_PLAY_TESTER_INTEREST };

export const androidLocalRequirements = [
  "Una PC con adb. Alcanza Android SDK Platform-Tools. Android Studio lo trae incluido; el IDE completo no hace falta.",
  "El teléfono o el televisor Android en modo desarrollador, con la depuración USB activada."
] as const;

export const androidLocalGuide = [
  {
    title: "Activar el modo desarrollador",
    body: "En el dispositivo: Ajustes → Acerca del teléfono → tocá siete veces Número de compilación. En un televisor Android el camino suele ser Ajustes → Preferencias del dispositivo → Acerca de. Después entrá a Opciones de desarrollador y activá Depuración USB."
  },
  {
    title: "Conectar el dispositivo a la PC",
    body: "Conectalo por USB y aceptá «Permitir depuración USB» en la pantalla. Si la PC no ve el equipo, el cable es solo de carga o falta el driver."
  },
  {
    title: "Ver el SERIAL",
    body: "Abrí una terminal en la carpeta Descargas, donde quedó wekoda-local.apk, y ejecutá adb devices. El SERIAL es la primera columna, la que está antes de la palabra device."
  },
  {
    title: "Instalar",
    body: "Con un solo dispositivo alcanza adb install -r wekoda-local.apk. Si hay más de uno, usá el SERIAL que mostró el paso anterior."
  },
  {
    title: "Abrir Wekoda Local",
    body: "La pantalla muestra el PIN y la IP. En la app de control: Pantallas → No aparece un TV → Android → esa IP."
  }
] as const;
