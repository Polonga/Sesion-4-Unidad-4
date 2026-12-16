import { Pressable, Text, StyleSheet } from "react-native";

// Botón con tres variantes. Úsalo así:
//   <Boton titulo="Guardar" onPress={guardar} />                        (principal)
//   <Boton titulo="Cancelar" variante="secundario" onPress={cancelar} />
//   <Boton titulo="Borrar todas" variante="peligro" onPress={borrar} />
export default function Boton({ titulo, onPress, variante = "principal", style }) {
  const v = ESTILOS[variante];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[styles.base, v.caja, style]}
    >
      <Text style={[styles.texto, v.texto]}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: 16, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  texto: { fontSize: 16, fontWeight: "bold" },
});

const ESTILOS = {
  principal: { caja: { backgroundColor: "#2E5597" }, texto: { color: "#FFFFFF" } },
  secundario: { caja: { backgroundColor: "#FFFFFF", borderWidth: 2, borderColor: "#2E5597" }, texto: { color: "#2E5597" } },
  peligro: { caja: { backgroundColor: "#B71C1C" }, texto: { color: "#FFFFFF" } },
};
