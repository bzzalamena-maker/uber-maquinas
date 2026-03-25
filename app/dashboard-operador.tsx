import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function DashboardOperador() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Painel de produtividade</Text>
      <Text style={styles.subtitle}>
        Indicadores operacionais do operador na plataforma
      </Text>

      <View style={styles.grid}>

        <View style={styles.card}>
          <Ionicons name="checkmark-done-outline" size={22} color="#163020" />
          <Text style={styles.number}>24</Text>
          <Text style={styles.label}>Serviços concluídos</Text>
        </View>

        <View style={styles.card}>
          <MaterialCommunityIcons name="tractor-variant" size={22} color="#163020" />
          <Text style={styles.number}>980 ha</Text>
          <Text style={styles.label}>Área atendida</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="star-outline" size={22} color="#163020" />
          <Text style={styles.number}>4.9</Text>
          <Text style={styles.label}>Avaliação média</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="cash-outline" size={22} color="#163020" />
          <Text style={styles.number}>R$142k</Text>
          <Text style={styles.label}>Receita gerada</Text>
        </View>

      </View>

      <View style={styles.insightCard}>
        <Ionicons name="analytics-outline" size={22} color="#163020" />

        <Text style={styles.insightTitle}>
          Insight operacional
        </Text>

        <Text style={styles.insightText}>
          Operador com alta eficiência e excelente avaliação na plataforma.
          Recomendado para serviços de pulverização e plantio em grandes áreas.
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

grid:{
flexDirection:"row",
flexWrap:"wrap",
gap:12
},

card:{
width:"48%",
backgroundColor:"#ffffff",
borderRadius:18,
padding:18,
elevation:2
},

number:{
fontSize:24,
fontWeight:"800",
marginTop:8,
color:"#163020"
},

label:{
fontSize:13,
color:"#64748b"
},

insightCard:{
marginTop:20,
backgroundColor:"#ffffff",
padding:18,
borderRadius:18,
elevation:2
},

insightTitle:{
fontWeight:"800",
marginTop:10,
marginBottom:6,
color:"#163020"
},

insightText:{
color:"#64748b",
lineHeight:20
}

});