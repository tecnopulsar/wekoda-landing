/** Address typed in Samsung URL Launcher. HTTP: the QM50B does not finish TLS to this host. The TV appends sssp_config.xml, then signagelocal.wgt. */
export const TIZEN_LOCAL_URL = "http://cms.wekoda.lat/tizen/local/";

export const tizenLocalMenuSteps = [
  "Home → URL Launcher. Gestión de aplicaciones → Local. Escribí la dirección.",
  "El televisor baja la aplicación. Si aparece 7011, está bien.",
  "Menú → Sistema → Reproducir a través de → Aplicación personalizada.",
  "Menú → Sistema → Cambio automático de fuente → Off. Recuperación de fuente → Off.",
  "Home → Pantalla de inicio → Pantalla de inicio personalizada → Wekoda Local.",
  "Apagá 10 segundos y encendé."
] as const;
