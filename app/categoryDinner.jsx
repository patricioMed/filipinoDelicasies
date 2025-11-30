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

export default function App() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../assets/images/E-paluto.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          {/* <Ionicons name="arrow-back" size={24} color="#333" /> */}
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <View style={styles.container}>
          <Image
            source={require("../assets/images/chicken stir fry.webp")}
            style={styles.image1}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("irChickenstir")}
          >
            <Text style={styles.btnText}>Chicken Stir Fry </Text>
          </TouchableOpacity>

          <Image
            source={require("../assets/images/Spaghetti Aglio e Olio.jpg")}
            style={styles.image2}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("irSpaghetti")}
          >
            <Text style={styles.btnText}>Spaghetti Aglio e Olio</Text>
          </TouchableOpacity>

          <Image
            source={require("../assets/images/vegetable curry.jpg")}
            style={styles.image3}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("irVegetablecurry")}
          >
            <Text style={styles.btnText}>Vegetable Curry</Text>
          </TouchableOpacity>
          {/* 
          <Image
            source={require("../assets/images/Japan.jpg")}
            style={styles.image3}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("categoryDessert")}
          >
            <Text style={styles.btnText}>Dessert</Text>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  image1: {
    borderColor: "black",
    borderWidth: 5,
    borderRadius: 15,
    resizeMode: "cover",
    height: 300,
    width: 300,
    backgroundColor: "#E3242B",
    marginBottom: 10,
  },
  image2: {
    borderColor: "black",
    borderWidth: 5,
    borderRadius: 15,
    resizeMode: "cover",
    height: 300,
    width: 300,
    backgroundColor: "#A06550",
    marginBottom: 10,
  },
  image3: {
    borderColor: "black",
    borderWidth: 5,
    borderRadius: 15,
    resizeMode: "cover",
    height: 300,
    width: 300,
    backgroundColor: "#333333",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#0E4D92",
    padding: 10,
    borderWidth: 3,
    borderRadius: 15,
    marginBottom: 20,
  },
  btnText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  backButton: {
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    marginLeft: 20,
    padding: 5,
    borderWidth: 2,
    borderRadius: 10,
    width: 70,
    backgroundColor: "#c0392b",
  },
  backText: {
    fontSize: 17,
    color: "#333",
    color: "white",
    fontWeight: "bold",
  },
});
