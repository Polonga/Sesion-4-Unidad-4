import { Pressable, Text, View, StyleSheet } from "react-native";
import Segmentado from "./Segmentado";

// Selector de fecha sin teclado: atajos (Hoy, Mañana, En una semana) y flechas
// para mover un día. Trabaja con texto AAAA-MM-DD, igual que la app.
//   <SelectorFecha valor={fecha} alCambiar={setFecha} />
const DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

export function aTexto(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + dia;
}
export function aFecha(texto) {
  const [a, m, d] = texto.split("-").map(Number);
  return new Date(a, m - 1, d);
}
export function sumarDias(texto, n) {
  const f = aFecha(texto);
  f.setDate(f.getDate() + n);
  return aTexto(f);
}
export function hoy() {
  return aTexto(new Date());
}
function legible(texto) {
  const f = aFecha(texto);
  return DIAS[f.getDay()] + " " + f.getDate() + " " + MESES[f.getMonth()] + " " + f.getFullYear();
}

export default function SelectorFecha({ valor, alCambiar }) {
  const atajo = [0, 1, 7].find((n) => sumarDias(hoy(), n) === valor);
  return (
    <View style={styles.caja}>
      <Segmentado
        etiqueta="Atajos de fecha"
        opciones={[{ valor: 0, texto: "Hoy" }, { valor: 1, texto: "Mañana" }, { valor: 7, texto: "En una semana" }]}
        valor={atajo}
        alCambiar={(n) => alCambiar(sumarDias(hoy(), n))}
      />
      <View style={styles.fila}>
        <Pressable style={styles.flecha} onPress={() => alCambiar(sumarDias(valor, -1))} accessibilityRole="button" accessibilityLabel="Un día antes">
          <Text style={styles.flechaTexto}>‹</Text>
        </Pressable>
        <Text style={styles.fecha} accessibilityLiveRegion="polite">{legible(valor)}</Text>
        <Pressable style={styles.flecha} onPress={() => alCambiar(sumarDias(valor, 1))} accessibilityRole="button" accessibilityLabel="Un día después">
          <Text style={styles.flechaTexto}>›</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { gap: 12 },
  fila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  flecha: { width: 48, height: 48, alignItems: "center", justifyContent: "center", borderRadius: 24, borderWidth: 2, borderColor: "#2E5597" },
  flechaTexto: { fontSize: 28, lineHeight: 32, color: "#2E5597" },
  fecha: { fontSize: 18, color: "#222222", fontWeight: "bold" },
});
