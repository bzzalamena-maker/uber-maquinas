import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getPedidoAtual } from "./services/api";

export default function Resumo() {
  const pedido = getPedidoAtual();

  return (
    <View style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.badge}>OPERAÇÃO FINALIZADA</Text>
        <Text style={styles.title}>Resumo do Pedido</Text>
        <Text style={styles.subtitle}>
          A operação foi registrada com sucesso na plataforma MaqConecta.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{pedido.servico}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Status final</Text>
          <Text style={styles.value}>{pedido.status}</Text>
        </View>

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
          <Text style={styles.label}>Valor estimado</Text>
          <Text style={styles.value}>R$ {pedido.valor}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Prestador</Text>
          <Text style={styles.value}>João Agro</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Tempo operacional</Text>
          <Text style={styles.value}>18 min</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Visão estratégica</Text>
        <Text style={styles.infoText}>
          O MaqConecta centraliza a solicitação, a aceitação e o acompanhamento
          dos serviços agrícolas em um fluxo digital único.
        </Text>
      </View>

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f7f3",
    padding: 24,
  },

  heroCard: {
    backgroundColor: "#163020",
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#d8f3dc",
    color: "#1b4332",
    fontSize: 12,
    fontWeight: "800",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 14,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#d7e3da",
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 22,
    marginBottom: 18,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 18,
    color: "#1b4332",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  label: {
    color: "#64748b",
    fontSize: 15,
  },

  value: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "600",
    maxWidth: "52%",
    textAlign: "right",
  },

  infoBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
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