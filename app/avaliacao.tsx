import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const operadores = [
  {
    id: 1,
    nome: "João Agro",
    maquina: "Pulverizador Autopropelido",
    distancia: "6 km",
    recomendado: true,
  },
  {
    id: 2,
    nome: "Carlos Máquinas",
    maquina: "Plantadeira 11 Linhas",
    distancia: "12 km",
    recomendado: false,
  },
  {
    id: 3,
    nome: "AgroSul Operações",
    maquina: "Colheitadeira Axial",
    distancia: "18 km",
    recomendado: false,
  },
];

export default function Avaliacao() {
  const [operadorSelecionado, setOperadorSelecionado] = useState(1);
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState(
    "Operação realizada com qualidade, boa comunicação e ótima pontualidade."
  );
  const [avaliacaoEnviada, setAvaliacaoEnviada] = useState(false);

  const operadorAtual =
    operadores.find((op) => op.id === operadorSelecionado) || operadores[0];

  const mediaAtualizada = useMemo(() => {
    return nota >= 5 ? "4.9" : nota === 4 ? "4.8" : nota === 3 ? "4.6" : "4.4";
  }, [nota]);

  function enviarAvaliacao() {
    setAvaliacaoEnviada(true);
  }

  function renderEstrelasSelecionaveis() {
    return [1, 2, 3, 4, 5].map((estrela) => (
      <TouchableOpacity
        key={estrela}
        onPress={() => setNota(estrela)}
        style={styles.starButton}
      >
        <Ionicons
          name={estrela <= nota ? "star" : "star-outline"}
          size={28}
          color="#facc15"
        />
      </TouchableOpacity>
    ));
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Ionicons name="checkmark-done-outline" size={14} color="#d8ffe5" />
          <Text style={styles.badgeText}>AVALIAÇÃO FINAL</Text>
        </View>

        <Text style={styles.title}>Avaliação do operador</Text>
        <Text style={styles.subtitle}>
          O serviço foi concluído com sucesso. Agora o produtor pode avaliar a experiência.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Selecionar operador</Text>

        {operadores.map((item) => {
          const selecionado = item.id === operadorSelecionado;

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.operatorCard,
                selecionado && styles.operatorCardSelected,
              ]}
              onPress={() => setOperadorSelecionado(item.id)}
            >
              <View style={styles.operatorTop}>
                <View style={styles.operatorIcon}>
                  <Ionicons name="person-outline" size={20} color="#1f7a63" />
                </View>

                <View style={styles.operatorInfo}>
                  <Text style={styles.operatorName}>{item.nome}</Text>
                  <Text style={styles.operatorSub}>
                    {item.maquina} • {item.distancia}
                  </Text>
                </View>
              </View>

              {selecionado && (
                <View style={styles.selectedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color="#166534" />
                  <Text style={styles.selectedText}>Selecionado</Text>
                </View>
              )}

              {item.recomendado && (
                <View style={styles.recommendedBadge}>
                  <Ionicons name="sparkles-outline" size={14} color="#1b4332" />
                  <Text style={styles.recommendedText}>
                    Operador recomendado pelo Maq Conecta
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nota da experiência</Text>

        <Text style={styles.operatorHeadline}>{operadorAtual.nome}</Text>
        <Text style={styles.operatorHeadlineSub}>
          {operadorAtual.maquina} • {operadorAtual.distancia}
        </Text>

        <View style={styles.scoreBox}>
          <Text style={styles.scoreNumber}>{mediaAtualizada}</Text>

          <View style={styles.starsRow}>{renderEstrelasSelecionaveis()}</View>

          <Text style={styles.scoreLabel}>Avaliação média atualizada do operador</Text>
        </View>

        <View style={styles.topicBox}>
          <Text style={styles.topicTitle}>Resumo da avaliação</Text>

          <View style={styles.topicRow}>
            <Text style={styles.topicLabel}>Pontualidade</Text>
            <Text style={styles.topicValue}>
              {nota >= 5 ? "Excelente" : nota === 4 ? "Muito boa" : "Boa"}
            </Text>
          </View>

          <View style={styles.topicRow}>
            <Text style={styles.topicLabel}>Qualidade da operação</Text>
            <Text style={styles.topicValue}>
              {nota >= 5 ? "Excelente" : nota === 4 ? "Muito boa" : "Boa"}
            </Text>
          </View>

          <View style={styles.topicRow}>
            <Text style={styles.topicLabel}>Comunicação</Text>
            <Text style={styles.topicValue}>
              {nota >= 5 ? "Excelente" : nota === 4 ? "Muito boa" : "Boa"}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Comentário do produtor</Text>

        <TextInput
          style={styles.input}
          multiline
          value={comentario}
          onChangeText={setComentario}
          placeholder="Escreva um comentário sobre a operação..."
          placeholderTextColor="#94a3b8"
        />
      </View>

      {avaliacaoEnviada && (
        <View style={styles.successBox}>
          <View style={styles.successRow}>
            <Ionicons name="checkmark-circle" size={18} color="#166534" />
            <Text style={styles.successText}>Avaliação enviada com sucesso</Text>
          </View>

          <View style={styles.successRow}>
            <Ionicons name="star-outline" size={18} color="#166534" />
            <Text style={styles.successText}>
              Média do operador ajustada automaticamente para {mediaAtualizada}
            </Text>
          </View>

          <View style={styles.successRow}>
            <Ionicons name="document-text-outline" size={18} color="#166534" />
            <Text style={styles.successText}>
              Feedback registrado no histórico dO MaqConecta
            </Text>
          </View>
        </View>
      )}

      <TouchableOpacity style={styles.sendButton} onPress={enviarAvaliacao}>
        <Ionicons name="send-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Enviar avaliação</Text>
      </TouchableOpacity>

      <Link href="/historico" asChild>
        <TouchableOpacity style={styles.primaryButton}>
          <Ionicons name="time-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Ver histórico</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/produtor" asChild>
        <TouchableOpacity style={styles.secondaryButton}>
          <Ionicons name="home-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Voltar ao produtor</Text>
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
    fontSize: 20,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 14,
  },

  operatorCard: {
    backgroundColor: "#f8fbf8",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e5efe7",
  },

  operatorCardSelected: {
    backgroundColor: "#f2fff5",
    borderColor: "#b7e4c7",
  },

  operatorTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  operatorIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#dff3e3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  operatorInfo: {
    flex: 1,
  },

  operatorName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 3,
  },

  operatorSub: {
    fontSize: 13,
    color: "#64748b",
  },

  selectedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#dcfce7",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    marginBottom: 8,
  },

  selectedText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#166534",
  },

  recommendedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#d8f3dc",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },

  recommendedText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1b4332",
  },

  operatorHeadline: {
    fontSize: 22,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 4,
  },

  operatorHeadlineSub: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 16,
  },

  scoreBox: {
    alignItems: "center",
    marginBottom: 18,
  },

  scoreNumber: {
    fontSize: 38,
    fontWeight: "800",
    color: "#163020",
    marginBottom: 8,
  },

  starsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  starButton: {
    marginHorizontal: 3,
  },

  scoreLabel: {
    fontSize: 13,
    color: "#64748b",
    textAlign: "center",
  },

  topicBox: {
    backgroundColor: "#eef5f0",
    borderRadius: 16,
    padding: 16,
  },

  topicTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#163020",
    marginBottom: 12,
  },

  topicRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  topicLabel: {
    fontSize: 14,
    color: "#64748b",
  },

  topicValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#163020",
  },

  input: {
    minHeight: 120,
    backgroundColor: "#f8fbf8",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e5efe7",
    textAlignVertical: "top",
    color: "#163020",
    fontSize: 14,
    lineHeight: 21,
  },

  successBox: {
    backgroundColor: "#ecfdf5",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },

  successRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  successText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#166534",
    flex: 1,
  },

  sendButton: {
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
    fontSize: 17,
    fontWeight: "700",
  },
});
