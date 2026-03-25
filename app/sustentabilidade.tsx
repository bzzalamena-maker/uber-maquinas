import Ionicons from "@expo/vector-icons/Ionicons";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Sustentabilidade() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Impacto ambiental</Text>

      <Text style={styles.subtitle}>
        Indicadores de eficiência e sustentabilidade da operação
      </Text>

      <View style={styles.card}>
        <Ionicons name="leaf-outline" size={24} color="#163020" />

        <Text style={styles.metric}>Redução de insumos</Text>
        <Text style={styles.value}>8%</Text>

        <Text style={styles.desc}>
          Aplicação otimizada reduziu desperdício de insumos agrícolas.
        </Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="map-outline" size={24} color="#163020" />

        <Text style={styles.metric}>Deslocamento reduzido</Text>
        <Text style={styles.value}>12 km</Text>

        <Text style={styles.desc}>
          Matching inteligente reduziu deslocamento de máquinas.
        </Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="earth-outline" size={24} color="#163020" />

        <Text style={styles.metric}>Eficiência operacional</Text>
        <Text style={styles.value}>+15%</Text>

        <Text style={styles.desc}>
          Maior eficiência na execução das operações agrícolas.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

container:{
padding:24,
backgroundColor:"#f2f7f3"
},

title:{
fontSize:26,
fontWeight:"800",
color:"#163020"
},

subtitle:{
marginBottom:20,
color:"#64748b"
},

card:{
backgroundColor:"#ffffff",
padding:18,
borderRadius:18,
marginBottom:14,
elevation:2
},

metric:{
marginTop:10,
fontWeight:"700",
color:"#163020"
},

value:{
fontSize:28,
fontWeight:"800",
color:"#1f7a63"
},

desc:{
color:"#64748b",
marginTop:6
}

});