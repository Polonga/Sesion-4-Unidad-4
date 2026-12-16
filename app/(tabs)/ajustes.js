import { useState } from "react";
import { View, Text, Switch, Pressable, StyleSheet } from "react-native";
import { useTareas } from "../../components/TareasContext";
import Pantalla from "../../components/Pantalla";
import confirmar from "../../components/ui/confirmar";
import Segmentado from "../../components/ui/Segmentado";
import Boton from "../../components/ui/Boton";

export default function Ajustes() {
  const { borrarTodas } = useTareas();
  const [notificaciones, setNotificaciones] = useState(true);
  const [tamano, setTamano] = useState(1);

  function confirmarBorrarTodas(){
    confirmar("Borrar todas las tareas", "Esto no se puede deshacer", "Borrar", borrarTodas)
  }

  return (
    <Pantalla titulo="Ajustes">
      <View style={styles.pantalla}>
      <View style={styles.fila}>
        <Text style={styles.texto}>Notificaciones</Text>
        <Switch value={notificaciones} onValueChange={setNotificaciones} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.texto}>Tamaño de letra</Text>
        <Segmentado
          etiqueta="Tamaño de letra"
          opciones={[{ valor: 0, texto: "Pequeña" }, { valor: 1, texto: "Mediana" }, {valor: 2, texto: "Grande"}]}
          valor={tamano}
          alCambiar={setTamano}
        />
      </View>

      <View style={styles.zonaPeligro}>
      <Text> Zona de peligro</Text>
      <Boton titulo="Borrar todas las tareas" variante="peligro" onPress={confirmarBorrarTodas} />
      </View>

      </View>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  fila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  texto: { fontSize: 18, color: "#222222" },
  letras: { flexDirection: "row", gap: 20, alignItems: "flex-end" },
  letra: { color: "#222222" },
  letraActiva: { fontWeight: "bold" },
  peligro: { marginTop: 40, backgroundColor: "#B71C1C", paddingVertical: 14, borderRadius: 8, alignItems: "center" },
  peligroTexto: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  zonaPeligro: {marginTop: "auto", gap: 12, paddingTop: 16, borderTopWidth: 1, borderTopColor:"#EEEEEE"}
});
