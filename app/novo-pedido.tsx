import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { criarPedido } from "./services/api";

const servicos = [
  { nome: "Pulverização", valor: 120 },
  { nome: "Plantio", valor: 150 },
  { nome: "Colheita", valor: 180 },
  { nome: "Preparo de Solo", valor: 100 },
];

const maquinas = [
  "Pulverizador Autopropelido",
  "Plantadeira 11 Linhas",
  "Colheitadeira Axial",
  "Trator com Grade Aradora",
];

export default function NovoPedido() {
  const [servico, setServico] = useState("Pulverização");
  const [maquina, setMaquina] = useState("Pulverizador Autopropelido");
  const [hectares, setHectares] = useState("");
  const [cidade, setCidade] = useState("");
  const [mostrarCalendario, setMostrarCalendario] = useState(false);

  const hoje = new Date();
  const hojeString = hoje.toISOString().split("T")[0];

  const [dataSelecionada, setDataSelecionada] = useState(hojeString);

  const servicoSelecionado =
    servicos.find((item) => item.nome === servico) || servicos[0];

  const hectaresNumero = Number(hectares || 0);
  const total = hectaresNumero * servicoSelecionado.valor;

  function formatarDataBR(data: string) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  }

  const datasMarcadas = useMemo(() => {
    return {
      [dataSelecionada]: {
        selected: true,
        disableTouchEvent: true,
        selectedColor: "#1f7a63",
        selectedTextColor: "#ffffff",
      },
    };
  }, [dataSelecionada]);

  function enviarPedido() {
    criarPedido({
      servico,
      maquina,
      hectares: hectaresNumero,
      cidade,
      valor: total,
      data: new Date(`${dataSelecionada}T12:00:00`).toISOString(),
      status: "Aguardando prestador",
    });

    router.push("/matching");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Novo Pedido</Text>
      <Text style={styles.subtitle}>
        Escolha o serviço, a máquina ideal e agende a data da operação
      </Text>

      <Text style={styles.sectionTitle}>Serviço</Text>
      {servicos.map((item) => (
        <TouchableOpacity
          key={item.nome}
          style={[
            styles.optionButton,
            servico === item.nome && styles.optionButtonActive,
          ]}
          onPress={() => setServico(item.nome)}
        >
          <View style={styles.optionRow}>
            <Ionicons name="construct-outline" size={18} color="#163020" />
            <Text
              style={[
                styles.optionText,
                servico === item.nome && styles.optionTextActive,
              ]}
            >
              {item.nome}
            </Text>
          </View>
          <Text style={styles.optionPrice}>R$ {item.valor}/ha</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionTitle}>Máquina</Text>
      {maquinas.map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.optionButton,
            maquina === item && styles.optionButtonActive,
          ]}
          onPress={() => setMaquina(item)}
        >
          <View style={styles.optionRow}>
            <Ionicons name="car-sport-outline" size={18} color="#163020" />
            <Text
              style={[
                styles.optionText,
                maquina === item && styles.optionTextActive,
              ]}
            >
              {item}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <TextInput
        style={styles.input}
        placeholder="Área em hectares"
        keyboardType="numeric"
        value={hectares}
        onChangeText={setHectares}
      />

      <TextInput
        style={styles.input}
        placeholder="Cidade / Local"
        value={cidade}
        onChangeText={setCidade}
      />

      <Text style={styles.sectionTitle}>Data do serviço</Text>

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setMostrarCalendario(!mostrarCalendario)}
      >
        <View style={styles.dateButtonContent}>
          <Ionicons name="calendar-outline" size={20} color="#163020" />
          <Text style={styles.dateButtonText}>
            {formatarDataBR(dataSelecionada)}
          </Text>
        </View>

        <Ionicons
          name={mostrarCalendario ? "chevron-up-outline" : "chevron-down-outline"}
          size={20}
          color="#163020"
        />
      </TouchableOpacity>

      {mostrarCalendario && (
        <View style={styles.calendarBox}>
          <Calendar
            minDate={hojeString}
            current={dataSelecionada}
            onDayPress={(day) => {
              setDataSelecionada(day.dateString);
              setMostrarCalendario(false);
            }}
            markedDates={datasMarcadas}
            enableSwipeMonths
            theme={{
              todayTextColor: "#1f7a63",
              arrowColor: "#1f7a63",
              textDayFontWeight: "500",
              textMonthFontWeight: "700",
              textDayHeaderFontWeight: "700",
              monthTextColor: "#163020",
              textSectionTitleColor: "#5b6b60",
            }}
          />
        </View>
      )}

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Valor estimado</Text>
        <Text style={styles.totalValue}>R$ {total}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={enviarPedido}>
        <Ionicons name="search-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Encontrar operador</Text>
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

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#163020",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#5b6b60",
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#163020",
    marginBottom: 10,
    marginTop: 8,
  },

  optionButton: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#dbe4dc",
  },

  optionButtonActive: {
    backgroundColor: "#d8f3dc",
    borderColor: "#2d6a4f",
  },

  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  optionText: {
    fontSize: 16,
    color: "#334",
  },

  optionTextActive: {
    color: "#163020",
    fontWeight: "bold",
  },

  optionPrice: {
    marginTop: 8,
    fontSize: 14,
    color: "#64748b",
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#dbe4dc",
  },

  dateButton: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dbe4dc",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dateButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  dateButtonText: {
    fontSize: 16,
    color: "#163020",
    fontWeight: "500",
  },

  calendarBox: {
    marginTop: 12,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#dbe4dc",
    padding: 6,
  },

  totalBox: {
    backgroundColor: "#ffffff",
    marginTop: 18,
    marginBottom: 22,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#dbe4dc",
  },

  totalLabel: {
    fontSize: 14,
    color: "#5f6f65",
    marginBottom: 6,
  },

  totalValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#163020",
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
    fontSize: 18,
    fontWeight: "bold",
  },
});