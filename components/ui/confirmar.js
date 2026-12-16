import { Alert, Platform } from "react-native";

// Pide confirmación antes de una acción que no se puede deshacer.
//   confirmar("¿Borrar «Comprar pan»?", "No se puede deshacer.", "Borrar", () => borrar(id));
// En el móvil usa el diálogo del sistema. En el navegador, window.confirm
// (Alert.alert no hace nada en la versión web).

export default function confirmar(titulo, mensaje, textoAccion, alAceptar) {
  if (Platform.OS === "web") {
    if (window.confirm(titulo + "\n\n" + mensaje)) alAceptar();
    return;
  }
  Alert.alert(titulo, mensaje, [
    { text: "Cancelar", style: "cancel" },
    { text: textoAccion, style: "destructive", onPress: alAceptar },
  ]);
}
