import { Pressable, Text, View, StyleSheet } from "react-native";

// Selector de UNA opción entre pocas (2 a 5). Úsalo así:
//   <Segmentado
//     etiqueta="Tamaño de letra"
//     opciones={[{ valor: 0, texto: "Pequeña" }, { valor: 1, texto: "Mediana" }]}
//     valor={tamano}
//     alCambiar={setTamano}
//   />
export default function Segmentado({ etiqueta, opciones, valor, alCambiar }) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={etiqueta} style={styles.fila}>
      {opciones.map((op) => {
        const activa = op.valor === valor;
        return (
          <Pressable
            key={String(op.valor)}
            onPress={() => alCambiar(op.valor)}
            accessibilityRole="radio"
            accessibilityState={{ checked: activa }}
            style={[styles.opcion, activa && styles.activa]}
          >
            <Text style={[styles.texto, activa && styles.textoActivo]}>{activa ? "✓ " : ""}{op.texto}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  opcion: { minHeight: 48, paddingHorizontal: 16, borderRadius: 24, borderWidth: 2, borderColor: "#2E5597", backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  activa: { backgroundColor: "#2E5597" },
  texto: { fontSize: 16, color: "#2E5597", fontWeight: "bold" },
  textoActivo: { color: "#FFFFFF" },
});
