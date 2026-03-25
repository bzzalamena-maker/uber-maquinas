import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { atualizarStatusPedido, getPedidoAtual } from "./services/api";

function corStatus(status: string) {
  if (status === "Aguardando prestador") return "#facc15";
  if (status === "Aceito") return "#3b82f6";
  if (status === "Em andamento") return "#6366f1";
  if (status === "Concluído") return "#22c55e";
  return "#999";
}

export default function Prestador() {
  const pedido = getPedidoAtual();
  const [status, setStatus] = useState(pedido.status);

  function aceitarPedido() {
    atualizarStatusPedido("Aceito");
    setStatus("Aceito");
  }

  function abrirChecklist() {
    router.push("/checklist");
  }

  function abrirChat() {
    router.push("/chat");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>MaqConecta</Text>
      <Text style={styles.subheader}>
        Painel inteligente do operador agrícola
      </Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <Ionicons name="layers-outline" size={20} color="#163020" />
          <Text style={styles.metricNumber}>03</Text>
          <Text style={styles.metricLabel}>Serviços hoje</Text>
        </View>

        <View style={styles.metricCard}>
          <Ionicons name="leaf-outline" size={20} color="#163020" />
          <Text style={styles.metricNumber}>120 ha</Text>
          <Text style={styles.metricLabel}>Área trabalhada</Text>
        </View>
      </View>

      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <Ionicons name="cash-outline" size={20} color="#163020" />
          <Text style={styles.metricNumber}>R$ 14.400</Text>
          <Text style={styles.metricLabel}>Faturamento estimado</Text>
        </View>

        <View style={styles.metricCard}>
          <Ionicons name="star-outline" size={20} color="#163020" />
          <Text style={styles.metricNumber}>4.9</Text>
          <Text style={styles.metricLabel}>Avaliação média</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={[styles.badge, { backgroundColor: corStatus(status) }]}>
          <Text style={styles.badgeText}>{status}</Text>
        </View>

        <Text style={styles.cardTitle}>{pedido.servico}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Máquina</Text>
          <Text style={styles.value}>{pedido.maquina}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Área</Text>
          <Text style={styles.value}>{pedido.hectares} ha</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Cidade</Text>
          <Text style={styles.value}>{pedido.cidade}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Valor</Text>
          <Text style={styles.value}>R$ {pedido.valor}</Text>
        </View>
      </View>

      <View style={styles.routeCard}>
        <View style={styles.routeTitleRow}>
          <Ionicons name="navigate-outline" size={18} color="#163020" />
          <Text style={styles.routeTitle}>Rota até a lavoura</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Destino</Text>
          <Text style={styles.value}>{pedido.cidade} • RS</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Distância</Text>
          <Text style={styles.value}>6 km</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Chegada estimada</Text>
          <Text style={styles.value}>18 min</Text>
        </View>

        <Text style={styles.routeNote}>
          Navegação otimizada para deslocamento da máquina agrícola.
        </Text>
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={aceitarPedido}>
        <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Aceitar Serviço</Text>
      </TouchableOpacity> 

      <TouchableOpacity style={styles.blueButton} onPress={abrirChecklist}>
        <MaterialCommunityIcons name="clipboard-check-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Abrir Checklist</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.grayButton} onPress={abrirChat}>
        <Ionicons name="chatbubbles-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Conversar com produtor</Text>
      </TouchableOpacity>

      <View style={styles.statusBox}>
        <View style={styles.statusTitleRow}>
          <Ionicons name="pulse-outline" size={18} color="#0f172a" />
          <Text style={styles.statusTitle}>Status operacional</Text>
        </View>
        <Text style={styles.statusValue}>{status}</Text>
      </View>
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
    marginBottom: 20,
  },

  metricsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },

  metricCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  metricNumber: {
    fontSize: 22,
    fontWeight: "800",
    color: "#163020",
    marginTop: 8,
    marginBottom: 4,
  },

  metricLabel: {
    fontSize: 13,
    color: "#64748b",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 22,
    marginTop: 8,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
  },

  badgeText: {
    fontWeight: "700",
    color: "#111",
    fontSize: 12,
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
    marginBottom: 10,
  },

  label: {
    color: "#64748b",
    fontSize: 15,
  },

  value: {
    fontWeight: "600",
    color: "#0f172a",
    fontSize: 16,
    maxWidth: "52%",
    textAlign: "right",
  },

  routeCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 3,
  },

  routeTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  routeTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#163020",
  },

  routeNote: {
    marginTop: 8,
    fontSize: 13,
    color: "#64748b",
    lineHeight: 19,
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

  blueButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    flexDirection: "row",
    gap: 10,
  },

  grayButton: {
    backgroundColor: "#4b5563",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    flexDirection: "row",
    gap: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  statusBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
  },

  statusTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },

  statusTitle: {
    fontSize: 14,
    color: "#64748b",
  },

  statusValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },
});