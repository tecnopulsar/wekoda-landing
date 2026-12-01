/** Download page for the local Android player. HTTP, same host as the Tizen URL Launcher. */
export const ANDROID_LOCAL_URL = "http://cms.wekoda.lat/android/local/";

export const ANDROID_LOCAL_APK = "http://cms.wekoda.lat/android/local/wekoda-local.apk";

export const androidLocalMenuSteps = [
  "Abrí la dirección en el navegador del televisor Android o del teléfono.",
  "Descargá Wekoda Local. El archivo es wekoda-local.apk.",
  "Permití instalar desde esa fuente cuando Android lo pida.",
  "Abrí Wekoda Local. La pantalla muestra el PIN y la IP.",
  "En la app de control: Pantallas → No aparece un TV → Android → esa IP."
] as const;
