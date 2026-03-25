import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getPedidoAtual } from "./services/api";

const operadores = [
  {
    id: 1,
    nome: "João Agro",
    distancia: "6 km",
    chegada: "12 min",
    maquina: "Pulverizador Autopropelido",
    score: "98%",
    recomendado: true,
  },
  {
    id: 2,
    nome: "Carlos Máquinas",
    distancia: "12 km",
    chegada: "18 min",
    maquina: "Plantadeira 11 Linhas",
    score: "91%",
    recomendado: false,
  },
  {
    id: 3,
    nome: "AgroSul Operações",
    distancia: "18 km",
    chegada: "25 min",
    maquina: "Colheitadeira Axial",
    score: "87%",
    recomendado: false,
  },
];

export default function Matching() {
  const pedido = getPedidoAtual();
  const [operadorSelecionado, setOperadorSelecionado] = useState<number | null>(1);

  const operadorAtual =
    operadores.find((op) => op.id === operadorSelecionado) || operadores[0];

  function continuar() {
    router.push("/prestador");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Ionicons name="radio-outline" size={14} color="#d8ffe5" />
          <Text style={styles.badgeText}>MATCHING EM TEMPO REAL</Text>
        </View>

        <Text style={styles.title}>Encontrando operador ideal...</Text>
        <Text style={styles.subtitle}>
          Cruzando localização, tipo de serviço, máquina, disponibilidade e tempo estimado de atendimento.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Solicitação atual</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Serviço</Text>
          <Text style={styles.value}>{pedido.servico}</Text>
        </View>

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
          <Text style={styles.label}>Valor estimado</Text>
          <Text style={styles.value}>R$ {pedido.valor}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Operadores disponíveis</Text>

      {operadores.map((item) => {
        const selecionado = operadorSelecionado === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.operatorCard,
              item.recomendado && styles.operatorCardRecommended,
              selecionado && styles.operatorCardSelected,
            ]}
            onPress={() => setOperadorSelecionado(item.id)}
            activeOpacity={0.9}
          >
            <View style={styles.operatorHeader}>
              <View style={styles.operatorTop}>
                <View style={styles.operatorIcon}>
                  <MaterialCommunityIcons
                    name="tractor-variant"
                    size={22}
                    color="#1f7a63"
                  />
                </View>

                <View style={styles.operatorInfo}>
                  <Text style={styles.operatorName}>{item.nome}</Text>
                  <Text style={styles.operatorMachine}>{item.maquina}</Text>
                </View>
              </View>

              <View style={styles.scoreBox}>
                <Text style={styles.scoreValue}>{item.score}</Text>
                <Text style={styles.scoreLabel}>match</Text>
              </View>
            </View>

            {item.recomendado && (
              <View style={styles.recommendedBadge}>
                <Ionicons name="sparkles-outline" size={14} color="#1b4332" />
                <Text style={styles.recommendedText}>Selecionado automaticamente</Text>
              </View>
            )}

            {selecionado && (
              <View style={styles.selectedBadge}>
                <Ionicons name="checkmark-circle" size={16} color="#166534" />
                <Text style={styles.selectedText}>Operador selecionado</Text>
              </View>
            )}

            <View style={styles.operatorBottom}>
              <View style={styles.miniBox}>
                <Ionicons name="location-outline" size={16} color="#163020" />
                <Text style={styles.miniText}>{item.distancia}</Text>
              </View>

              <View style={styles.miniBox}>
                <Ionicons name="time-outline" size={16} color="#163020" />
                <Text style={styles.miniText}>{item.chegada}</Text>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}

      <View style={styles.logicBox}>
        <View style={styles.logicTitleRow}>
          <Ionicons name="hardware-chip-outline" size={18} color="#163020" />
          <Text style={styles.logicTitle}>Lógica de seleção</Text>
        </View>

        <Text style={styles.logicText}>
          O sistema prioriza proximidade, disponibilidade, tipo de máquina e tempo estimado de chegada para sugerir o operador ideal.
        </Text>
      </View>

      <View style={styles.summaryBox}>
        <Text style={styles.summaryTitle}>Operador atual selecionado</Text>
        <Text style={styles.summaryName}>{operadorAtual.nome}</Text>
        <Text style={styles.summaryText}>
          {operadorAtual.maquina} • {operadorAtual.distancia} • chegada em {operadorAtual.chegada}
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={continuar}>
        <Ionicons name="arrow-forward-circle-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Continuar para Operador</Text>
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

  infoCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 12,
  },

  operatorCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e6eee8",
  },

  operatorCardRecommended: {
    borderColor: "#9ed8b3",
    backgroundColor: "#f7fff9",
  },

  operatorCardSelected: {
    borderColor: "#166534",
    borderWidth: 2,
  },

  operatorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  operatorTop: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 12,
  },

  operatorIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#dff3e3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  operatorInfo: {
    flex: 1,
  },

  operatorName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#163020",
    marginBottom: 3,
  },

  operatorMachine: {
    fontSize: 13,
    color: "#64748b",
  },

  scoreBox: {
    backgroundColor: "#163020",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 64,
  },

  scoreValue: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
  },

  scoreLabel: {
    color: "#d7e3da",
    fontSize: 11,
    marginTop: 2,
  },

  recommendedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#d8f3dc",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },

  recommendedText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1b4332",
  },

  selectedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#dcfce7",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },

  selectedText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#166534",
  },

  operatorBottom: {
    flexDirection: "row",
    gap: 10,
  },

  miniBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#eef5f0",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },

  miniText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#163020",
  },

  logicBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginTop: 4,
    marginBottom: 14,
    elevation: 2,
  },

  logicTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },

  logicTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#163020",
  },

  logicText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 21,
  },

  summaryBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },

  summaryTitle: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 6,
  },

  summaryName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 4,
  },

  summaryText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 20,
  },

  button: {
    backgroundColor: "#1f7a63",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    flexDirection: "row",
    gap: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});