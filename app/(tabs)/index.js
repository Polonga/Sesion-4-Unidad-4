import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Pantalla from "../../components/Pantalla";
import { useTareas } from "../../components/TareasContext";
import confirmar from "../../components/ui/confirmar";
import MenuAcciones from "../../components/ui/MenuAcciones";

export default function Lista() {
  const router = useRouter();
  const { tareas, alternar, borrar } = useTareas();

  return (
    <Pantalla
      titulo="TaskFlow"
      
    >
      <FlatList
        data={tareas}
        keyExtractor={(t) => String(t.id)}
        renderItem={({ item }) => (
          <View style={styles.fila}>
            <Pressable style={styles.casilla} onPress={() => alternar(item.id)}>
              <Text style={styles.casillaTexto}>{item.hecha ? "☑" : "☐"}</Text>
            </Pressable>

            <View style={styles.textos}>
              <Text style={[styles.titulo, item.hecha && styles.tachado]}>{item.titulo}</Text>
              <Text style={styles.fecha} allowFontScaling={false}>{item.fecha}</Text>
            </View>

            <View style={[styles.punto, { backgroundColor: item.urgente ? "#E53935" : "#43A047" }]} />

            <MenuAcciones
              etiqueta={"Más acciones de " + item.titulo}
              opciones={[
                { texto: "Marcar como hecha", alPulsar: () => alternar(item.id) },
                { texto: "Borrar", peligro: true, alPulsar: () => confirmar("¿Borrar "+item.titulo+"?", "No se puede deshacer.", "Borrar", () => borrar(item.id)) },
              ]}
            />
          </View>
        )}
      />

      <Pressable style={styles.boton} onPress={() => router.push("/nueva")}>
        <Text style={styles.botonTexto}>+</Text>
      </Pressable>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  engranaje: { fontSize: 22, color: "#FFFFFF", paddingHorizontal: 8 },
  fila: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  casilla: { width: 24, height: 24, alignItems: "center", justifyContent: "center" },
  casillaTexto: { fontSize: 20 },
  textos: { flex: 1, marginLeft: 12 },
  titulo: { fontSize: 18, color: "#AAAAAA" },
  tachado: { textDecorationLine: "line-through" },
  fecha: { fontSize: 11, color: "#BBBBBB", marginTop: 2 },
  punto: { width: 12, height: 12, borderRadius: 6, marginHorizontal: 12 },
  papelera: { width: 28, height: 28, alignItems: "center", justifyContent: "center" },
  papeleraTexto: { fontSize: 18 },
  boton: { position: "absolute", right: 20, bottom: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: "#2E5597", alignItems: "center", justifyContent: "center" },
  botonTexto: { color: "#FFFFFF", fontSize: 32, lineHeight: 36 },
});
