import { View, Text, ScrollView } from "react-native";
import styles from "./css/style";
import HeaderImage from "./components/HeaderImage";
import CourseCard from "./components/CourseCard";
import ButtonArea from "./components/ButtonArea";

export default function DashBoard() {
  return (
    <ScrollView contentContainerStyle={styles.dashboardContainer}>
      <HeaderImage />

      <Text style={styles.titulo}>
        Meu dashboard
      </Text>

      <CourseCard
        title="Jair Messias Bolsonaro"
        describe="Ex-presidente brasileiro"
        likes={22}
        image={require("../assets/Captura de tela 2026-05-14 145820.png")}
      />

      <CourseCard
        title="Luis Inácio Lula da Silva"
        describe="Presidente do Brasil"
        likes={13}
        image={require("../assets/Captura de tela 2026-05-14 145650.png")}
      />

      <CourseCard
        title="salsicha mofado"
        describe="queria adotar um desse"
        likes={67}
        image={require("../assets/Captura de tela 2026-05-14 145913.png")}
      />
      <ButtonArea text="Sair" href="/login" />
    </ScrollView>
  );
}