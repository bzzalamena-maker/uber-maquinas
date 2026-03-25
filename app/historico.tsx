import { ScrollView, StyleSheet, Text, View } from "react-native";
import { getHistorico } from "./services/api";

export default function Historico() {
  const historicoServicos = getHistorico();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>MaqConecta</Text>
      <Text style={styles.subheader}>Histórico operacional da plataforma</Text>

      {historicoServicos.map((item, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.cardTitle}>{item.servico}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.status}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Área</Text>
            <Text style={styles.value}>{item.hectares} ha</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Cidade</Text>
            <Text style={styles.value}>{item.cidade}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Valor</Text>
            <Text style={styles.value}>R$ {item.valor}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#f2f7f3",
    paddingBottom: 40,
  },

  header: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0f172a",
  },

  subheader: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 24,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1b4332",
  },

  badge: {
    backgroundColor: "#d8f3dc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    color: "#1b4332",
    fontWeight: "700",
    fontSize: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  label: {
    color: "#64748b",
    fontSize: 15,
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
});