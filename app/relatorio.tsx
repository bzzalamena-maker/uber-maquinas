import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getPedidoAtual } from "./services/api";

export default function Relatorio() {
  const pedido = getPedidoAtual();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Ionicons name="document-text-outline" size={14} color="#d8ffe5" />
          <Text style={styles.badgeText}>RELATÓRIO DIGITAL</Text>
        </View>

        <Text style={styles.title}>Relatório da operação</Text>
        <Text style={styles.subtitle}>
          Dados registrados automaticamente pela plataforma MaqConecta.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{pedido.servico}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Máquina</Text>
          <Text style={styles.value}>{pedido.maquina}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Área atendida</Text>
          <Text style={styles.value}>{pedido.hectares} ha</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Cidade</Text>
          <Text style={styles.value}>{pedido.cidade}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Tempo de operação</Text>
          <Text style={styles.value}>1h 12min</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Valor estimado</Text>
          <Text style={styles.value}>R$ {pedido.valor}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Status</Text>
          <Text style={styles.value}>Concluído</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Resultado operacional</Text>
        <Text style={styles.infoText}>
          A operação foi concluída com sucesso e registrada digitalmente para consulta futura.
        </Text>
      </View>

      <Link href="/controle-operacao" asChild>
        <TouchableOpacity style={styles.orangeButton}>
          <Ionicons name="desktop-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Abrir centro de controle</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/chat" asChild>
        <TouchableOpacity style={styles.primaryButton}>
          <Ionicons name="chatbubbles-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Abrir chat</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/avaliacao" asChild>
        <TouchableOpacity style={styles.secondaryButton}>
          <Ionicons name="star-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Avaliar operador</Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#f2f7f3",
    paddingBottom: 40,
  },

  heroCard: {
    backgroundColor: "#163020",
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },

  badgeText: {
    color: "#d8ffe5",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#d7e3da",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    color: "#64748b",
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
    maxWidth: "52%",
    textAlign: "right",
  },

  infoBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#163020",
    marginBottom: 6,
  },

  infoText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 21,
  },

  orangeButton: {
    backgroundColor: "#ea580c",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    flexDirection: "row",
    gap: 10,
  },

  primaryButton: {
    backgroundColor: "#1f7a63",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    flexDirection: "row",
    gap: 10,
  },

  secondaryButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});