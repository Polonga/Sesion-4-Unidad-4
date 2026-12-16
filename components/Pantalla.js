import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function Pantalla({ titulo, derecha, children }) {
  const router = useRouter();
  const puedeVolver = router.canGoBack();

  return (
    <View style={styles.raiz}>
      <View style={styles.cabecera}>
        <SafeAreaView edges={["top", "left", "right"]}>
          <View style={styles.barra}>
            <View style={styles.lado}>
              {puedeVolver && (
                <Pressable
                  style={styles.volver}
                  onPress={() => router.back()}
                  accessibilityRole="button"
                  accessibilityLabel="Volver"
                >
                  <Text style={styles.volverTexto}>‹</Text>
                </Pressable>
              )}
            </View>
            <Text style={styles.titulo} accessibilityRole="header">{titulo}</Text>
            <View style={[styles.lado, styles.derecha]}>{derecha}</View>
          </View>
        </SafeAreaView>
      </View>

      <SafeAreaView edges={["left", "right", "bottom"]} style={styles.contenido}>
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: "#FFFFFF" },
  cabecera: { backgroundColor: "#2E5597" },
  barra: { height: 56, flexDirection: "row", alignItems: "center", paddingHorizontal: 8 },
  lado: { width: 64, flexDirection: "row", alignItems: "center" },
  derecha: { justifyContent: "flex-end" },
  titulo: { flex: 1, textAlign: "center", fontSize: 20, fontWeight: "bold", color: "#FFFFFF" },
  volver: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  volverTexto: { fontSize: 36, lineHeight: 40, color: "#FFFFFF" },
  contenido: { flex: 1 },
});
