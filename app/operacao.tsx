import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { atualizarStatusPedido } from "./services/api";

export default function Operacao() {
  const etapas = [32, 40, 48];
  const [indiceAtual, setIndiceAtual] = useState(0);

  const areaCoberta = etapas[indiceAtual];
  const areaTotal = 48;
  const percentual = Math.round((areaCoberta / areaTotal) * 100);
  const progressoTexto = useMemo(() => `${percentual}%`, [percentual]);

  const ventoAlto = indiceAtual >= 1;
  const manutencaoPreditiva = indiceAtual >= 2;

  const riscoOperacional =
    indiceAtual === 0 ? "Baixo" : indiceAtual === 1 ? "Médio" : "Médio";
  const janelaAplicacao =
    indiceAtual === 0
      ? "Janela ideal confirmada"
      : indiceAtual === 1
      ? "Janela sob atenção"
      : "Janela final de operação";
  const recomendacaoIA =
    indiceAtual === 0
      ? "Condições favoráveis para manter velocidade operacional padrão."
      : indiceAtual === 1
      ? "Recomenda-se ajuste fino na aplicação devido ao aumento do vento."
      : "Recomenda-se encerrar o ciclo e encaminhar a máquina para revisão preventiva.";

  function corRisco() {
    if (riscoOperacional === "Baixo") return "#22c55e";
    if (riscoOperacional === "Médio") return "#f59e0b";
    return "#ef4444";
  }

  function avancarOperacao() {
    if (indiceAtual < etapas.length - 1) {
      setIndiceAtual(indiceAtual + 1);
      return;
    }

    atualizarStatusPedido("Concluído");
    router.push("/relatorio");
  }

  function textoBotao() {
    if (indiceAtual === 0) return "Atualizar para 40 ha";
    if (indiceAtual === 1) return "Atualizar para 48 ha";
    return "Concluir operação";
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Ionicons name="pulse-outline" size={14} color="#d8ffe5" />
          <Text style={styles.badgeText}>OPERAÇÃO EM ANDAMENTO</Text>
        </View>

        <Text style={styles.title}>Máquina em operação</Text>
        <Text style={styles.subtitle}>
          A plataforma está acompanhando a execução do serviço em tempo real.
        </Text>
      </View>

      <View style={styles.progressCard}>
        <View style={styles.progressTop}>
          <Text style={styles.progressTitle}>Progresso da operação</Text>
          <Text style={styles.progressPercent}>{progressoTexto}</Text>
        </View>

        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: progressoTexto as `${number}%` }]} />
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <MaterialCommunityIcons name="tractor-variant" size={20} color="#163020" />
            <Text style={styles.metricNumber}>{areaCoberta} ha</Text>
            <Text style={styles.metricLabel}>Área coberta</Text>
          </View>

          <View style={styles.metricCard}>
            <Ionicons name="time-outline" size={20} color="#163020" />
            <Text style={styles.metricNumber}>
              {indiceAtual === 0 ? "18 min" : indiceAtual === 1 ? "9 min" : "0 min"}
            </Text>
            <Text style={styles.metricLabel}>Tempo restante</Text>
          </View>
        </View>
      </View>

      <View style={styles.aiPanel}>
        <View style={styles.aiHeader}>
          <View style={styles.aiTitleRow}>
            <Ionicons name="sparkles-outline" size={18} color="#163020" />
            <Text style={styles.aiTitle}>Painel inteligente de decisão</Text>
          </View>

          <View style={[styles.riskBadge, { backgroundColor: corRisco() }]}>
            <Text style={styles.riskBadgeText}>Risco {riscoOperacional}</Text>
          </View>
        </View>

        <View style={styles.aiRow}>
          <Text style={styles.aiLabel}>Janela de aplicação</Text>
          <Text style={styles.aiValue}>{janelaAplicacao}</Text>
        </View>

        <View style={styles.aiRow}>
          <Text style={styles.aiLabel}>Eficiência prevista</Text>
          <Text style={styles.aiValue}>
            {indiceAtual === 0 ? "97%" : indiceAtual === 1 ? "91%" : "88%"}
          </Text>
        </View>

        <View style={styles.aiRow}>
          <Text style={styles.aiLabel}>Precisão operacional</Text>
          <Text style={styles.aiValue}>
            {indiceAtual === 0 ? "Alta" : indiceAtual === 1 ? "Moderada" : "Moderada"}
          </Text>
        </View>

        <View style={styles.aiRecommendationBox}>
          <Text style={styles.aiRecommendationTitle}>Recomendação do sistema</Text>
          <Text style={styles.aiRecommendationText}>{recomendacaoIA}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status da execução</Text>

        <View style={styles.itemRow}>
          <Ionicons name="location-outline" size={18} color="#163020" />
          <Text style={styles.itemText}>Localização ativa</Text>
        </View>

        <View style={styles.itemRow}>
          <Ionicons name="checkmark-done-outline" size={18} color="#163020" />
          <Text style={styles.itemText}>Pulverização iniciada com sucesso</Text>
        </View>

        <View style={styles.itemRow}>
          <Ionicons name="flash-outline" size={18} color="#163020" />
          <Text style={styles.itemText}>Produtividade monitorada em tempo real</Text>
        </View>

        <View style={styles.itemRow}>
          <Ionicons name="shield-checkmark-outline" size={18} color="#163020" />
          <Text style={styles.itemText}>Dados registrados automaticamente</Text>
        </View>
      </View>

      <View style={styles.techRow}>
        <View style={styles.techCard}>
          <Ionicons name="cloud-outline" size={20} color="#163020" />
          <Text style={styles.techNumber}>
            {indiceAtual === 0 ? "9 km/h" : indiceAtual === 1 ? "14 km/h" : "16 km/h"}
          </Text>
          <Text style={styles.techLabel}>Vento</Text>
        </View>

        <View style={styles.techCard}>
          <Ionicons name="water-outline" size={20} color="#163020" />
          <Text style={styles.techNumber}>68%</Text>
          <Text style={styles.techLabel}>Umidade</Text>
        </View>
      </View>

      {ventoAlto && (
        <View style={styles.alertCard}>
          <View style={styles.alertTitleRow}>
            <Ionicons name="warning-outline" size={18} color="#92400e" />
            <Text style={styles.alertTitle}>Alerta climático</Text>
          </View>

          <Text style={styles.alertText}>
            Vento acima do ideal para máxima precisão. O sistema recomenda atenção
            na regulagem e acompanhamento contínuo da aplicação.
          </Text>
        </View>
      )}

      {manutencaoPreditiva && (
        <View style={styles.maintenanceCard}>
          <View style={styles.maintenanceTitleRow}>
            <Ionicons name="hardware-chip-outline" size={18} color="#163020" />
            <Text style={styles.maintenanceTitle}>Manutenção preditiva</Text>
          </View>

          <Text style={styles.maintenanceText}>
            Pulverizador com revisão preventiva recomendada em 12h de operação.
            O sistema identificou janela ideal para manutenção antes do próximo ciclo.
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={avancarOperacao}>
        <Ionicons
          name={indiceAtual < etapas.length - 1 ? "refresh-outline" : "flag-outline"}
          size={20}
          color="#fff"
        />
        <Text style={styles.buttonText}>{textoBotao()}</Text>
      </TouchableOpacity>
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

  progressCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  progressTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  progressTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#163020",
  },

  progressPercent: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1f7a63",
  },

  progressBarBg: {
    height: 12,
    backgroundColor: "#e5efe7",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 16,
  },

  progressBarFill: {
    height: "100%",
    backgroundColor: "#1f7a63",
    borderRadius: 999,
  },

  metricsRow: {
    flexDirection: "row",
    gap: 12,
  },

  metricCard: {
    flex: 1,
    backgroundColor: "#f8fbf8",
    borderRadius: 16,
    padding: 14,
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

  aiPanel: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  aiHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  aiTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },

  aiTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#163020",
  },

  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  riskBadgeText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "800",
  },

  aiRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  aiLabel: {
    fontSize: 14,
    color: "#64748b",
  },

  aiValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#163020",
    maxWidth: "52%",
    textAlign: "right",
  },

  aiRecommendationBox: {
    backgroundColor: "#eef5f0",
    borderRadius: 16,
    padding: 14,
    marginTop: 8,
  },

  aiRecommendationTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 6,
  },

  aiRecommendationText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 21,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 14,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },

  itemText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#163020",
  },

  techRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },

  techCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    elevation: 2,
  },

  techNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#163020",
    marginTop: 8,
    marginBottom: 4,
  },

  techLabel: {
    fontSize: 13,
    color: "#64748b",
  },

  alertCard: {
    backgroundColor: "#fff7ed",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#fed7aa",
  },

  alertTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  alertTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#92400e",
  },

  alertText: {
    fontSize: 14,
    color: "#9a3412",
    lineHeight: 21,
  },

  maintenanceCard: {
    backgroundColor: "#eff6ff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },

  maintenanceTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  maintenanceTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#163020",
  },

  maintenanceText: {
    fontSize: 14,
    color: "#1e3a8a",
    lineHeight: 21,
  },

  button: {
    backgroundColor: "#1f7a63",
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