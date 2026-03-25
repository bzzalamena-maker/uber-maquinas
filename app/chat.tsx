import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const mensagens = [
  {
    autor: "Produtor",
    texto: "Consegue iniciar hoje à tarde?",
    tipo: "enviada",
  },
  {
    autor: "Operador",
    texto: "Sim, chego em aproximadamente 30 minutos.",
    tipo: "recebida",
  },
  {
    autor: "Produtor",
    texto: "Perfeito, a área já está preparada.",
    tipo: "enviada",
  },
  {
    autor: "Operador",
    texto: "Ótimo. Vou levar o pulverizador autopropelido.",
    tipo: "recebida",
  },
];

export default function Chat() {
  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          <Ionicons name="chatbubbles-outline" size={20} color="#fff" />
          <Text style={styles.headerTitle}>Chat com Operador</Text>
        </View>

        <Text style={styles.headerSubtitle}>
          Comunicação direta entre produtor e operador para alinhar a operação.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.messagesContainer}>
        {mensagens.map((msg, index) => (
          <View
            key={index}
            style={[
              styles.messageWrapper,
              msg.tipo === "enviada" ? styles.alignRight : styles.alignLeft,
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                msg.tipo === "enviada" ? styles.sentBubble : styles.receivedBubble,
              ]}
            >
              <Text style={styles.messageAuthor}>{msg.autor}</Text>
              <Text style={styles.messageText}>{msg.texto}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={18} color="#163020" />
          <Text style={styles.infoText}>Chegada estimada do operador: 30 min</Text>
        </View>
      </View>

      <Link href="/avaliacao" asChild>
        <TouchableOpacity style={styles.button}>
          <Ionicons name="star-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Ir para avaliação</Text>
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

  headerCard: {
    backgroundColor: "#163020",
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
  },

  headerSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#d7e3da",
  },

  messagesContainer: {
    paddingBottom: 16,
  },

  messageWrapper: {
    marginBottom: 12,
  },

  alignLeft: {
    alignItems: "flex-start",
  },

  alignRight: {
    alignItems: "flex-end",
  },

  messageBubble: {
    maxWidth: "80%",
    borderRadius: 18,
    padding: 14,
  },

  sentBubble: {
    backgroundColor: "#1f7a63",
  },

  receivedBubble: {
    backgroundColor: "#ffffff",
  },

  messageAuthor: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 4,
    color: "#163020",
  },

  messageText: {
    fontSize: 15,
    lineHeight: 21,
    color: "#111",
  },

  infoBox: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  infoText: {
    fontSize: 14,
    color: "#163020",
    fontWeight: "600",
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