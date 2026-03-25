import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Checklist() {
  const [tanque, setTanque] = useState(true);
  const [calibracao, setCalibracao] = useState(true);
  const [clima, setClima] = useState(true);
  const [area, setArea] = useState(true);
  const [operador, setOperador] = useState(true);
  const [gps, setGps] = useState(true);
  const [telemetria, setTelemetria] = useState(true);
  const [seguranca, setSeguranca] = useState(true);

  const itens = [tanque, calibracao, clima, area, operador, gps, telemetria, seguranca];
  const concluidos = itens.filter(Boolean).length;
  const percentual = Math.round((concluidos / itens.length) * 100);
  const pronto = percentual === 100;

  const larguraBarra = useMemo(() => {
    if (percentual <= 0) return "0%";
    if (percentual >= 100) return "100%";
    return `${percentual}%`;
  }, [percentual]);

  const statusTexto = useMemo(() => {
    if (percentual === 100) return "Operação liberada";
    if (percentual >= 75) return "Quase pronto";
    if (percentual >= 50) return "Preparação em andamento";
    return "Checklist incompleto";
  }, [percentual]);

  function iniciarOperacao() {
    if (!pronto) return;
    router.push("/operacao");
  }

  function ItemChecklist({
    ativo,
    onPress,
    titulo,
    subtitulo,
  }: {
    ativo: boolean;
    onPress: () => void;
    titulo: string;
    subtitulo: string;
  }) {
    return (
      <TouchableOpacity
        style={[styles.itemCard, ativo && styles.itemCardAtivo]}
        onPress={onPress}
      >
        <View style={styles.itemIconBox}>
          <Ionicons
            name={ativo ? "checkmark-circle" : "ellipse-outline"}
            size={24}
            color={ativo ? "#22c55e" : "#94a3b8"}
          />
        </View>

        <View style={styles.itemTextBox}>
          <Text style={styles.itemTitle}>{titulo}</Text>
          <Text style={styles.itemSubtitle}>{subtitulo}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <MaterialCommunityIcons
            name="clipboard-check-outline"
            size={14}
            color="#d8ffe5"
          />
          <Text style={styles.badgeText}>CHECKLIST OPERACIONAL INTELIGENTE</Text>
        </View>

        <Text style={styles.title}>Preparação da operação</Text>
        <Text style={styles.subtitle}>
          Validação operacional com confirmação manual e apoio dos dados do sistema.
        </Text>
      </View>

      <View style={styles.readinessCard}>
        <View style={styles.readinessTop}>
          <Text style={styles.readinessLabel}>Índice de prontidão</Text>
          <Text style={styles.readinessPercent}>{percentual}%</Text>
        </View>

        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: larguraBarra as `${number}%` | "0%" | "100%" }]} />
        </View>

        <Text style={styles.readinessStatus}>{statusTexto}</Text>
      </View>

      <View style={styles.techGrid}>
        <View style={styles.techCard}>
          <Ionicons name="cloud-outline" size={20} color="#163020" />
          <Text style={styles.techNumber}>12 km/h</Text>
          <Text style={styles.techLabel}>Vento</Text>
        </View>

        <View style={styles.techCard}>
          <Ionicons name="water-outline" size={20} color="#163020" />
          <Text style={styles.techNumber}>68%</Text>
          <Text style={styles.techLabel}>Umidade</Text>
        </View>

        <View style={styles.techCard}>
          <Ionicons name="locate-outline" size={20} color="#163020" />
          <Text style={styles.techNumber}>GPS OK</Text>
          <Text style={styles.techLabel}>Posicionamento</Text>
        </View>

        <View style={styles.techCard}>
          <Ionicons name="hardware-chip-outline" size={20} color="#163020" />
          <Text style={styles.techNumber}>Online</Text>
          <Text style={styles.techLabel}>Telemetria</Text>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Checklist da máquina e operação</Text>

        <ItemChecklist
          ativo={tanque}
          onPress={() => setTanque(!tanque)}
          titulo="Tanque abastecido"
          subtitulo="Volume operacional suficiente para a execução"
        />

        <ItemChecklist
          ativo={calibracao}
          onPress={() => setCalibracao(!calibracao)}
          titulo="Máquina calibrada"
          subtitulo="Parâmetros ajustados para a aplicação correta"
        />

        <ItemChecklist
          ativo={clima}
          onPress={() => setClima(!clima)}
          titulo="Clima favorável"
          subtitulo="Condições adequadas para operação no campo"
        />

        <ItemChecklist
          ativo={area}
          onPress={() => setArea(!area)}
          titulo="Área confirmada pelo produtor"
          subtitulo="Talhão validado e pronto para atendimento"
        />

        <ItemChecklist
          ativo={operador}
          onPress={() => setOperador(!operador)}
          titulo="Operador apto para execução"
          subtitulo="Responsável validado para o serviço solicitado"
        />

        <ItemChecklist
          ativo={gps}
          onPress={() => setGps(!gps)}
          titulo="GPS e rota sincronizados"
          subtitulo="Deslocamento e localização prontos para monitoramento"
        />

        <ItemChecklist
          ativo={telemetria}
          onPress={() => setTelemetria(!telemetria)}
          titulo="Telemetria ativa"
          subtitulo="Coleta de dados habilitada durante a operação"
        />

        <ItemChecklist
          ativo={seguranca}
          onPress={() => setSeguranca(!seguranca)}
          titulo="Itens de segurança conferidos"
          subtitulo="Validação preventiva para reduzir falhas e riscos"
        />
      </View>

      <View style={styles.aiCard}>
        <View style={styles.aiTitleRow}>
          <Ionicons name="sparkles-outline" size={18} color="#163020" />
          <Text style={styles.aiTitle}>Análise inteligente do sistema</Text>
        </View>

        <Text style={styles.aiText}>
          O MaqConecta cruza checklist, telemetria, clima e disponibilidade
          operacional para liberar a execução com mais segurança e previsibilidade.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, !pronto && styles.buttonDisabled]}
        onPress={iniciarOperacao}
        disabled={!pronto}
      >
        <Ionicons name="play-circle-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>
          {pronto ? "Iniciar operação" : "Concluir checklist para liberar"}
        </Text>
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

  readinessCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  readinessTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  readinessLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#163020",
  },

  readinessPercent: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1f7a63",
  },

  progressBarBg: {
    height: 10,
    backgroundColor: "#e5efe7",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 10,
  },

  progressBarFill: {
    height: "100%",
    backgroundColor: "#1f7a63",
    borderRadius: 999,
  },

  readinessStatus: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "600",
  },

  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  techCard: {
    width: "48.5%",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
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

  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 14,
  },

  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fbf8",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e5efe7",
  },

  itemCardAtivo: {
    backgroundColor: "#f2fff5",
    borderColor: "#b7e4c7",
  },

  itemIconBox: {
    marginRight: 12,
  },

  itemTextBox: {
    flex: 1,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#163020",
    marginBottom: 3,
  },

  itemSubtitle: {
    fontSize: 13,
    color: "#64748b",
    lineHeight: 18,
  },

  aiCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },

  aiTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  aiTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#163020",
  },

  aiText: {
    fontSize: 14,
    color: "#64748b",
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

  buttonDisabled: {
    backgroundColor: "#94a3b8",
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});