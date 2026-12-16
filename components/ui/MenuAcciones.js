import { useState } from "react";
import { Modal, Pressable, Text, View, StyleSheet } from "react-native";

// Menú desplegable de un elemento (el típico «⋮»). Úsalo así:
//   <MenuAcciones
//     etiqueta={"Más acciones de " + item.titulo}
//     opciones={[
//       { texto: "Marcar como hecha", alPulsar: () => alternar(item.id) },
//       { texto: "Borrar", peligro: true, alPulsar: () => ... },
//     ]}
//   />
export default function MenuAcciones({ etiqueta, opciones }) {
  const [abierto, setAbierto] = useState(false);

  function elegir(op) {
    setAbierto(false);
    op.alPulsar();
  }

  return (
    <>
      <Pressable
        onPress={() => setAbierto(true)}
        style={styles.disparador}
        accessibilityRole="button"
        accessibilityLabel={etiqueta}
      >
        <Text style={styles.puntos}>⋮</Text>
      </Pressable>

      <Modal transparent visible={abierto} animationType="fade" onRequestClose={() => setAbierto(false)}>
        <Pressable style={styles.fondo} onPress={() => setAbierto(false)} accessibilityLabel="Cerrar menú">
          <View style={styles.menu} accessibilityViewIsModal>
            {opciones.map((op) => (
              <Pressable
                key={op.texto}
                style={styles.opcion}
                onPress={() => elegir(op)}
                accessibilityRole="menuitem"
              >
                <Text style={[styles.opcionTexto, op.peligro && styles.peligro]}>{op.texto}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  disparador: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  puntos: { fontSize: 24, color: "#444444" },
  fondo: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "center", padding: 32 },
  menu: { backgroundColor: "#FFFFFF", borderRadius: 12, paddingVertical: 8 },
  opcion: { minHeight: 48, justifyContent: "center", paddingHorizontal: 20 },
  opcionTexto: { fontSize: 17, color: "#222222" },
  peligro: { color: "#B71C1C", fontWeight: "bold" },
});
