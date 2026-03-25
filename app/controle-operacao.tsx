import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ControleOperacao() {
  const progresso = 48;
  const total = 60;
  const percentual = Math.round((progresso / total) * 100);
  const larguraBarra = percentual + "%";

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
      }}
      style={styles.bg}
      resizeMode="cover"
      blurRadius={2}
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.topBadge}>
            <Ionicons name="sparkles-outline" size={14} color="#d8ffe5" />
            <Text style={styles.topBadgeText}>AGRO OPERATION CONTROL</Text>
          </View>

          <View style={styles.heroCard}>
            <View style={styles.glowOne} />
            <View style={styles.glowTwo} />

            <Text style={styles.title}>Centro de Controle da Operação</Text>
            <Text style={styles.subtitle}>
              Monitoramento inteligente da execução agrícola com dados operacionais,
              clima, alertas e manutenção preditiva em tempo real.
            </Text>

            <View style={styles.statusRow}>
              <View style={styles.liveChip}>
                <Ionicons name="radio-outline" size={14} color="#7bf1a8" />
                <Text style={styles.liveChipText}>Operação ativa</Text>
              </View>

              <View style={styles.riskChip}>
                <Ionicons name="shield-checkmark-outline" size={14} color="#fff" />
                <Text style={styles.riskChipText}>Risco controlado</Text>
              </View>
            </View>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.progressTop}>
              <View>
                <Text style={styles.sectionLabel}>Progresso operacional</Text>
                <Text style={styles.progressBig}>
                  {progresso} ha / {total} ha
                </Text>
              </View>

              <View style={styles.percentBox}>
                <Text style={styles.percentNumber}>{percentual}%</Text>
                <Text style={styles.percentLabel}>concluído</Text>
              </View>
            </View>

            <View style={styles.barBg}>
              <View style={[styles.bar, { width: larguraBarra as any }]} />
            </View>

            <View style={styles.miniMetricsRow}>
              <View style={styles.miniMetric}>
                <Ionicons name="time-outline" size={16} color="#163020" />
                <Text style={styles.miniMetricText}>18 min restantes</Text>
              </View>

              <View style={styles.miniMetric}>
                <Ionicons name="speedometer-outline" size={16} color="#163020" />
                <Text style={styles.miniMetricText}>Produtividade alta</Text>
              </View>
            </View>
          </View>

          <View style={styles.grid}>
            <View style={styles.glassCard}>
              <MaterialCommunityIcons
                name="tractor-variant"
                size={24}
                color="#7bf1a8"
              />
              <Text style={styles.glassTitle}>Máquina</Text>
              <Text style={styles.glassValue}>Pulverizador Autopropelido</Text>
              <Text style={styles.glassSub}>Operação principal em execução</Text>
            </View>

            <View style={styles.glassCard}>
              <Ionicons name="person-outline" size={24} color="#7bf1a8" />
              <Text style={styles.glassTitle}>Operador</Text>
              <Text style={styles.glassValue}>João Agro</Text>
              <Text style={styles.glassSub}>Match de 98% na plataforma</Text>
            </View>

            <View style={styles.glassCard}>
              <Ionicons name="cloud-outline" size={24} color="#7bf1a8" />
              <Text style={styles.glassTitle}>Clima</Text>
              <Text style={styles.glassValue}>18 km/h</Text>
              <Text style={styles.glassSub}>Vento acima do ideal</Text>
            </View>

            <View style={styles.glassCard}>
              <Ionicons name="locate-outline" size={24} color="#7bf1a8" />
              <Text style={styles.glassTitle}>Posição</Text>
              <Text style={styles.glassValue}>Campo Novo • RS</Text>
              <Text style={styles.glassSub}>GPS e rota sincronizados</Text>
            </View>
          </View>

          <View style={styles.aiPanel}>
            <View style={styles.aiHeader}>
              <View style={styles.aiHeaderLeft}>
                <Ionicons name="hardware-chip-outline" size={18} color="#163020" />
                <Text style={styles.aiTitle}>Painel inteligente de decisão</Text>
              </View>

              <View style={styles.aiBadge}>
                <Text style={styles.aiBadgeText}>IA ativa</Text>
              </View>
            </View>

            <View style={styles.aiRow}>
              <Text style={styles.aiLabel}>Janela operacional</Text>
              <Text style={styles.aiValue}>Sob atenção</Text>
            </View>

            <View style={styles.aiRow}>
              <Text style={styles.aiLabel}>Precisão prevista</Text>
              <Text style={styles.aiValue}>91%</Text>
            </View>

            <View style={styles.aiRow}>
              <Text style={styles.aiLabel}>Eficiência estimada</Text>
              <Text style={styles.aiValue}>Alta</Text>
            </View>

            <View style={styles.aiRecommendation}>
              <Text style={styles.aiRecommendationTitle}>
                Recomendação do sistema
              </Text>
              <Text style={styles.aiRecommendationText}>
                Ajustar a operação para mitigar o impacto do vento e manter a precisão
                da pulverização. Monitoramento contínuo recomendado até o fim do ciclo.
              </Text>
            </View>
          </View>

          <View style={styles.alertRow}>
            <View style={styles.alertCard}>
              <View style={styles.alertTop}>
                <Ionicons name="warning-outline" size={18} color="#92400e" />
                <Text style={styles.alertTitle}>Alerta climático</Text>
              </View>
              <Text style={styles.alertText}>
                Vento acima do ideal para máxima precisão da aplicação.
              </Text>
            </View>

            <View style={styles.maintenanceCard}>
              <View style={styles.alertTop}>
                <Ionicons name="build-outline" size={18} color="#1e3a8a" />
                <Text style={styles.maintenanceTitle}>Manutenção preditiva</Text>
              </View>
              <Text style={styles.maintenanceText}>
                Revisão preventiva recomendada em 12h de operação.
              </Text>
            </View>
          </View>

          <View style={styles.impactCard}>
            <Text style={styles.impactTitle}>Impacto da operação</Text>

            <View style={styles.impactGrid}>
              <View style={styles.impactItem}>
                <Text style={styles.impactNumber}>3h</Text>
                <Text style={styles.impactLabel}>tempo economizado</Text>
              </View>

              <View style={styles.impactItem}>
                <Text style={styles.impactNumber}>12 km</Text>
                <Text style={styles.impactLabel}>deslocamento reduzido</Text>
              </View>

              <View style={styles.impactItem}>
                <Text style={styles.impactNumber}>+8%</Text>
                <Text style={styles.impactLabel}>eficiência operacional</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(5, 14, 10, 0.55)",
  },

  container: {
    padding: 24,
    paddingBottom: 40,
  },

  topBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },

  topBadgeText: {
    color: "#d8ffe5",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  heroCard: {
    backgroundColor: "rgba(255,255,255,0.10)",
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    marginBottom: 18,
    overflow: "hidden",
  },

  glowOne: {
    position: "absolute",
    top: -30,
    right: -30,
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "rgba(123, 241, 168, 0.14)",
  },

  glowTwo: {
    position: "absolute",
    bottom: -30,
    left: -20,
    width: 110,
    height: 110,
    borderRadius: 999,
    backgroundColor: "rgba(59, 130, 246, 0.10)",
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: "#e6f2e9",
    marginBottom: 18,
  },

  statusRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },

  liveChip: {
    backgroundColor: "rgba(123, 241, 168, 0.14)",
    borderWidth: 1,
    borderColor: "rgba(123, 241, 168, 0.25)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  liveChipText: {
    color: "#d8ffe5",
    fontSize: 12,
    fontWeight: "700",
  },

  riskChip: {
    backgroundColor: "rgba(37,99,235,0.20)",
    borderWidth: 1,
    borderColor: "rgba(37,99,235,0.30)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  riskChipText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },

  progressCard: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  progressTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 12,
  },

  sectionLabel: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 4,
  },

  progressBig: {
    fontSize: 28,
    fontWeight: "800",
    color: "#163020",
  },

  percentBox: {
    backgroundColor: "#163020",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 82,
  },

  percentNumber: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "800",
  },

  percentLabel: {
    color: "#d7e3da",
    fontSize: 11,
  },

  barBg: {
    height: 12,
    backgroundColor: "#e5efe7",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 14,
  },

  bar: {
    height: "100%",
    backgroundColor: "#1f7a63",
    borderRadius: 999,
  },

  miniMetricsRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },

  miniMetric: {
    backgroundColor: "#eef5f0",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  miniMetricText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#163020",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  glassCard: {
    width: "48.5%",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    borderRadius: 22,
    padding: 16,
    marginBottom: 10,
  },

  glassTitle: {
    color: "#d8ffe5",
    fontSize: 13,
    marginTop: 10,
    marginBottom: 4,
  },

  glassValue: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 4,
  },

  glassSub: {
    color: "#d7e3da",
    fontSize: 12,
    lineHeight: 18,
  },

  aiPanel: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  aiHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  aiHeaderLeft: {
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

  aiBadge: {
    backgroundColor: "#d8f3dc",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  aiBadgeText: {
    color: "#1b4332",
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

  aiRecommendation: {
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

  alertRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },

  alertCard: {
    flex: 1,
    backgroundColor: "#fff7ed",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#fed7aa",
  },

  maintenanceCard: {
    flex: 1,
    backgroundColor: "#eff6ff",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },

  alertTop: {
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

  maintenanceTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1e3a8a",
  },

  alertText: {
    fontSize: 14,
    color: "#9a3412",
    lineHeight: 21,
  },

  maintenanceText: {
    fontSize: 14,
    color: "#1e3a8a",
    lineHeight: 21,
  },

  impactCard: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 24,
    padding: 20,
  },

  impactTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 14,
  },

  impactGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  impactItem: {
    flex: 1,
    backgroundColor: "#f8fbf8",
    borderRadius: 18,
    padding: 14,
    alignItems: "center",
  },

  impactNumber: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1f7a63",
    marginBottom: 4,
  },

  impactLabel: {
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 17,
  },
});