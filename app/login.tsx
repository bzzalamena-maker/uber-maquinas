import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Link } from "expo-router";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Login() {
  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.glowOne} />
          <View style={styles.glowTwo} />

          <View style={styles.topRow}>
            <View style={styles.badge}>
              <Ionicons name="sparkles" size={14} color="#e8fff0" />
              <Text style={styles.badgeText}>MAQ CONECTA ECOSYSTEM</Text>
            </View>
          </View>

          <View style={styles.heroCard}>
            <Text style={styles.title}>MaqConecta</Text>
            <Text style={styles.subtitle}>
              Essa é a plataforma MaqConecta, que conecta produtores,
              prestadores de serviço e trabalhadores do agro em uma única
              plataforma.
            </Text>

            <View style={styles.statusCard}>
              <View style={styles.statusTop}>
                <Ionicons name="radio" size={16} color="#7bf1a8" />
                <Text style={styles.statusLabel}>Status da plataforma</Text>
              </View>
              <Text style={styles.statusValue}>Operacional</Text>
              <Text style={styles.statusMini}>
                Backend ready • API layer • Escalável
              </Text>
            </View>

            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons
                  name="tractor-variant"
                  size={22}
                  color="#ffffff"
                  style={styles.metricIcon}
                />
                <Text style={styles.metricNumber}>64</Text>
                <Text style={styles.metricLabel}>Máquinas conectadas</Text>
              </View>

              <View style={styles.metricCard}>
                <Ionicons
                  name="cube-outline"
                  size={22}
                  color="#ffffff"
                  style={styles.metricIcon}
                />
                <Text style={styles.metricNumber}>128</Text>
                <Text style={styles.metricLabel}>Pedidos ativos</Text>
              </View>

              <View style={styles.metricCard}>
                <Ionicons
                  name="leaf-outline"
                  size={22}
                  color="#ffffff"
                  style={styles.metricIcon}
                />
                <Text style={styles.metricNumber}>2.450 ha</Text>
                <Text style={styles.metricLabel}>Área atendida</Text>
              </View>

              <View style={styles.metricCard}>
                <Ionicons
                  name="flash-outline"
                  size={22}
                  color="#ffffff"
                  style={styles.metricIcon}
                />
                <Text style={styles.metricNumber}>18 min</Text>
                <Text style={styles.metricLabel}>Tempo médio</Text>
              </View>
            </View>

            <View style={styles.actionBox}>
              <Text style={styles.actionTitle}>Acessar sistema</Text>
              <Text style={styles.actionSubtitle}>
                Escolha seu perfil para entrar na plataforma.
              </Text>

              <Link href="/produtor" asChild>
                <TouchableOpacity style={styles.primaryButton}>
                  <Ionicons name="business-outline" size={20} color="#fff" />
                  <Text style={styles.buttonText}>Entrar como Proprietario</Text>
                </TouchableOpacity>
              </Link>

              <Link href="/prestador" asChild>
                <TouchableOpacity style={styles.secondaryButton}>
                  <MaterialCommunityIcons
                    name="tractor-variant"
                    size={20}
                    color="#fff"
                  />
                  <Text style={styles.buttonText}>
                    Entrar como Prestador de Serviço
                    (Proprietario do Maquinário)
                  </Text>
                </TouchableOpacity>
              </Link>

              <Link href="/trabalhador" asChild>
                <TouchableOpacity style={styles.secondaryButton}>
                  <Ionicons name="person-outline" size={20} color="#fff" />
                  <Text style={styles.buttonText}>
                    Entrar como Trabalhador/Operador
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>

          <View style={styles.footer}>
            <Ionicons name="cloud-done-outline" size={14} color="#dce8df" />
            <Text style={styles.footerText}>
              Arquitetura pronta para integração com autenticação, banco de dados
              e serviços em nuvem.
            </Text>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(5, 14, 10, 0.62)",
  },

  scrollContent: {
    flexGrow: 1,
    padding: 24,
    justifyContent: "center",
  },

  glowOne: {
    position: "absolute",
    top: 80,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 999,
    backgroundColor: "rgba(54, 255, 150, 0.16)",
  },

  glowTwo: {
    position: "absolute",
    bottom: 120,
    left: -50,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "rgba(59, 130, 246, 0.12)",
  },

  topRow: {
    marginBottom: 16,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  badgeText: {
    color: "#e8fff0",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },

  heroCard: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 30,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    shadowColor: "#000",
    shadowOpacity: 0.28,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },

  title: {
    fontSize: 38,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 10,
    letterSpacing: 0.3,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: "#e8f2eb",
    marginBottom: 18,
  },

  statusCard: {
    backgroundColor: "rgba(123, 241, 168, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(123, 241, 168, 0.20)",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },

  statusTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },

  statusLabel: {
    fontSize: 12,
    color: "#d8ffe5",
  },

  statusValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#7bf1a8",
    marginBottom: 2,
  },

  statusMini: {
    fontSize: 12,
    color: "#d7eadc",
  },

  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  metricCard: {
    width: "48.5%",
    backgroundColor: "rgba(255,255,255,0.09)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
    borderRadius: 20,
    padding: 14,
    marginBottom: 10,
  },

  metricIcon: {
    marginBottom: 8,
  },

  metricNumber: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 4,
  },

  metricLabel: {
    fontSize: 12,
    color: "#d8e5dc",
    lineHeight: 18,
  },

  actionBox: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  actionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 6,
  },

  actionSubtitle: {
    fontSize: 14,
    color: "#d9e8de",
    marginBottom: 16,
    lineHeight: 20,
  },

  primaryButton: {
    backgroundColor: "#1f7a63",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    flexDirection: "row",
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },

  secondaryButton: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
    textAlign: "center",
  },

  footer: {
    marginTop: 16,
    paddingHorizontal: 4,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  footerText: {
    color: "#dce8df",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
});