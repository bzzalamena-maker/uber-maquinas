import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getPedidoAtual } from "./services/api";

export default function Produtor() {
  const pedidoAtual = getPedidoAtual();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.liveBar}>
        <Ionicons name="radio-outline" size={16} color="#1b4332" />
        <Text style={styles.liveBarText}>Última atualização em tempo real • agora</Text>
      </View>

      <Text style={styles.header}>MaqConecta</Text>
      <Text style={styles.subheader}>
        Plataforma inteligente de contratação de máquinas agrícolas
      </Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <Ionicons name="stats-chart-outline" size={20} color="#163020" />
          <Text style={styles.metricNumber}>12</Text>
          <Text style={styles.metricLabel}>Pedidos no mês</Text>
        </View>

        <View style={styles.metricCard}>
          <Ionicons name="leaf-outline" size={20} color="#163020" />
          <Text style={styles.metricNumber}>320 ha</Text>
          <Text style={styles.metricLabel}>Área solicitada</Text>
        </View>
      </View>

      <View style={styles.recommendationRow}>
        <View style={styles.recommendCard}>
          <View style={styles.recommendTitleRow}>
            <Ionicons name="sparkles-outline" size={18} color="#163020" />
            <Text style={styles.recommendTitle}>Serviço recomendado</Text>
          </View>
          <Text style={styles.recommendMain}>Pulverização localizada</Text>
          <Text style={styles.recommendSub}>
            Melhor opção para resposta rápida e custo operacional previsível.
          </Text>
        </View>

        <View style={styles.recommendCard}>
          <View style={styles.recommendTitleRow}>
            <Ionicons name="person-circle-outline" size={18} color="#163020" />
            <Text style={styles.recommendTitle}>Operador sugerido</Text>
          </View>
          <Text style={styles.recommendMain}>João Agro</Text>
          <Text style={styles.recommendSub}>
            6 km de distância • chegada estimada em 12 min.
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{pedidoAtual.status}</Text>
        </View>

        <Text style={styles.cardTitle}>{pedidoAtual.servico}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Máquina escolhida</Text>
          <Text style={styles.value}>{pedidoAtual.maquina}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Área</Text>
          <Text style={styles.value}>{pedidoAtual.hectares} ha</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Preço médio</Text>
          <Text style={styles.value}>R$ 120 / ha</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Valor estimado</Text>
          <Text style={styles.value}>R$ {pedidoAtual.valor}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Localização</Text>
          <Text style={styles.value}>{pedidoAtual.cidade} • RS</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Economia estimada</Text>
          <Text style={styles.value}>3h de busca</Text>
        </View>
      </View>

      <View style={styles.actionTable}>
        <Text style={styles.actionTableTitle}>Solicitar novo serviço</Text>
        <Text style={styles.actionTableText}>
          Escolha o serviço desejado, selecione a máquina e encontre operadores próximos.
        </Text>

        <Link href="/novo-pedido" asChild>
          <TouchableOpacity style={styles.primaryButton}>
            <Ionicons name="add-circle-outline" size={20} color="#fff" />
            <Text style={styles.buttonText}>Pedir serviço desejado</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/matching" asChild>
          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons name="git-network-outline" size={20} color="#fff" />
            <Text style={styles.buttonText}>Ver matching de operadores</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/historico" asChild>
          <TouchableOpacity style={styles.thirdButton}>
            <Ionicons name="time-outline" size={20} color="#fff" />
            <Text style={styles.buttonText}>Abrir histórico</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.mapCard}>
        <View style={styles.mapHeader}>
          <Ionicons name="location-outline" size={18} color="#163020" />
          <Text style={styles.mapTitle}>Máquinas próximas</Text>
        </View>

        <View style={styles.fakeMap}>
          <View style={[styles.pin, styles.pinOne]}>
            <Text style={styles.pinText}>🚜</Text>
          </View>

          <View style={[styles.pin, styles.pinTwo]}>
            <Text style={styles.pinText}>🚜</Text>
          </View>

          <View style={[styles.pin, styles.pinThree]}>
            <Text style={styles.pinText}>🚜</Text>
          </View>

          <View style={styles.routeLine} />

          <Text style={styles.mapCenterText}>Campo Novo • RS</Text>
        </View>

        <Text style={styles.mapLegend}>
          3 operadores disponíveis em um raio de 18 km
        </Text>
      </View>

      <View style={styles.infoBox}>
        <View style={styles.infoTitleRow}>
          <Ionicons name="hardware-chip-outline" size={18} color="#163020" />
          <Text style={styles.infoTitle}>Visão da Plataforma</Text>
        </View>

        <Text style={styles.infoText}>
          O MaqConecta conecta produtores e operadores de máquinas agrícolas
          permitindo contratar serviços por hectare com fluxo digital completo.
        </Text>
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

  liveBar: {
    backgroundColor: "#d8f3dc",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
  },

  liveBarText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1b4332",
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
    marginBottom: 18,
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
    fontSize: 24,
    fontWeight: "800",
    color: "#163020",
    marginTop: 8,
    marginBottom: 4,
  },

  metricLabel: {
    fontSize: 13,
    color: "#64748b",
  },

  recommendationRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },

  recommendCard: {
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

  recommendTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  recommendTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#163020",
  },

  recommendMain: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1b4332",
    marginBottom: 6,
  },

  recommendSub: {
    fontSize: 13,
    color: "#64748b",
    lineHeight: 19,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 22,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#d8f3dc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
  },

  badgeText: {
    fontWeight: "700",
    color: "#1b4332",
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
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
    maxWidth: "52%",
    textAlign: "right",
  },

  actionTable: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },

  actionTableTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#163020",
    marginBottom: 6,
  },

  actionTableText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 21,
    marginBottom: 16,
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
    marginBottom: 12,
    flexDirection: "row",
    gap: 10,
  },

  thirdButton: {
    backgroundColor: "#4b5563",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  mapCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },

  mapHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  mapTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#163020",
  },

  fakeMap: {
    height: 170,
    backgroundColor: "#dff3e3",
    borderRadius: 18,
    position: "relative",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  mapCenterText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#163020",
    backgroundColor: "rgba(255,255,255,0.8)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  pin: {
    position: "absolute",
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#1f7a63",
    justifyContent: "center",
    alignItems: "center",
  },

  pinText: {
    fontSize: 16,
  },

  pinOne: {
    top: 25,
    left: 40,
  },

  pinTwo: {
    top: 95,
    right: 55,
  },

  pinThree: {
    bottom: 20,
    left: 130,
  },

  routeLine: {
    position: "absolute",
    width: 180,
    height: 3,
    backgroundColor: "rgba(31,122,99,0.35)",
    transform: [{ rotate: "-12deg" }],
  },

  mapLegend: {
    marginTop: 10,
    fontSize: 13,
    color: "#64748b",
  },

  infoBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
  },

  infoTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#163020",
  },

  infoText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 21,
  },
});