import { useNavigation } from "@react-navigation/native";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const ingredients = [
  "2 cups mixed vegetables (potato, carrot, peas, bell pepper)",
  "1 onion, chopped",
  "2 garlic cloves, minced",
  "1 tbsp curry powder",
  "1 cup coconut milk",
  "1 tbsp oil",
];

const steps = [
  {
    title: "Sauté Aromatics",
    description: "Sauté onion and garlic in oil until soft.",
  },
  {
    title: "Add Curry Powder",
    description: "Stir in curry powder and cook for 1 minute.",
  },
  {
    title: "Simmer Vegetables",
    description:
      "Add mixed vegetables and coconut milk. Simmer for 15–20 minutes until vegetables are tender.",
  },
  {
    title: "Serve",
    description: "Serve hot with rice or naan.",
  },
];

export default function VegetableCurryScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../assets/images/E-paluto.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.container}>
            {/* 🔙 Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

            <Text style={styles.title}>🥘 Vegetable Curry</Text>

            <Image
              source={require("../assets/images/vegetable curry.jpg")} // Replace with actual image path
              style={styles.foodImage}
            />

            <Text style={styles.sectionTitle}>🥄 Ingredients</Text>
            {ingredients.map((item, index) => (
              <Text key={index} style={styles.ingredient}>
                • {item}
              </Text>
            ))}

            <Text style={styles.sectionTitle}>👨‍🍳 Recipe Steps</Text>
            {steps.map((step, index) => (
              <View key={index} style={styles.card}>
                <Text style={styles.stepTitle}>
                  {index + 1}. {step.title}
                </Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            ))}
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
    backgroundColor: "rgba(255,255,255,0.85)",
    flex: 1,
  },
  scrollContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  container: {
    width: "90%",
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    padding: 5,
    borderWidth: 2,
    borderRadius: 10,
    width: 70,
    backgroundColor: "#c0392b",
  },
  backText: {
    fontSize: 17,
    color: "white",
    fontWeight: "bold",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#c0392b",
    marginBottom: 15,
    textAlign: "center",
  },
  foodImage: {
    width: 300,
    height: 300,
    borderRadius: 20,
    marginBottom: 20,
    resizeMode: "cover",
    borderWidth: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#34495e",
    textAlign: "center",
  },
  ingredient: {
    fontSize: 16,
    marginBottom: 5,
    textAlign: "center",
    color: "#2c3e50",
  },
  card: {
    backgroundColor: "#ffffffcc",
    width: "100%",
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2980b9",
    textAlign: "center",
  },
  stepDescription: {
    fontSize: 15,
    marginTop: 4,
    color: "#2c3e50",
    textAlign: "center",
  },
});
