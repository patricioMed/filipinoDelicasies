////////////////////////////////////START////////////////////////
// import { useNavigation } from "@react-navigation/native";
// import { router } from "expo-router";
// import {
//   ImageBackground,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
// } from "react-native";
// export default function App() {
//   // const navigation = useNavigation();
//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")} // Replace with your actual image path
//       style={styles.container}
//       resizeMode="cover"
//     >
//       {/* <View style={styles.container}> */}
//       {/* <Text>Open up App.js to start working on your app!</Text> */}
//       {/* <Image
//         source={require("../assets/images/_Logo.png")}
//         style={styles.image}
//       /> */}
//       {/* <Text style={styles.text1}>Patrick S. Medrano</Text> */}
//       <Text style={styles.text2}>
//         “Bringing the warmth of Filipino kitchens to every table, one delicious
//         bite at a time.”
//       </Text>

//       <TouchableOpacity
//         style={{
//           backgroundColor: "blue",
//           padding: 10,
//           borderRadius: 10,
//           borderWidth: 3,
//           borderColor: "black",
//         }}
//         // onPress={() => navigation.navigate("Categories")}
//         onPress={() => router.push("/(tabs)/Categories")}
//       >
//         <Text
//           style={{
//             color: "white",
//             fontSize: 15,
//           }}
//         >
//           Go to Homepage
//         </Text>
//       </TouchableOpacity>
//       {/* <Stack screenOptions={{ headerShown: false }} /> */}
//       {/* </View> */}
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#151b54",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   image: {
//     borderRadius: 10,
//     borderColor: "white",
//     borderWidth: 3,
//     resizeMode: "cover",
//     height: 300,
//     width: 300,
//   },
//   text1: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 25,
//   },
//   text2: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 25,
//     width: 400,
//     margin: 30,
//   },
// });
//////////////////////////////////END'///////////////////////////
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import {
  Dimensions,
  ImageBackground,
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
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.backButtonWrapper}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("index")}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.overlay}>
        <Text style={styles.quote}>
          “Bringing the warmth of Filipino kitchens to every table, one
          delicious bite at a time.”
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/(tabs)/Categories")}
        >
          <Text style={styles.buttonText}>Go to Homepage</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  backButtonWrapper: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderWidth: 2,
    borderRadius: 10,
    backgroundColor: "#c0392b",
    borderColor: "black",
  },
  backText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    padding: 20,
    borderRadius: 20,
    margin: 20,
    alignItems: "center",
  },
  quote: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 30,
  },
  button: {
    backgroundColor: "#ff914d",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});

// import { useNavigation } from "@react-navigation/native"; // Required for navigation
// import {
//   ImageBackground
// } from "react-native";

// export default function App() {
//   const navigation = useNavigation(); // Initialize navigation

//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")} // Replace with your actual image path
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.container}>
//         <Text style={styles.text2}>
//           “Bringing the warmth of Filipino kitchens to every table, one
//           delicious bite at a time.”
//         </Text>

//         <TouchableOpacity
//           style={{
//             backgroundColor: "blue",
//             padding: 10,
//             borderRadius: 10,
//             borderWidth: 3,
//             borderColor: "black",
//           }}
//           onPress={() => navigation.navigate("Categories")}
//         >
//           <Text
//             style={{
//               color: "white",
//               fontSize: 15,
//             }}
//           >
//             Go to Homepage
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//   },
//   container: {
//     flex: 1,
//     backgroundColor: "rgba(21, 27, 84, 0.6)", // Optional overlay
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   text2: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 30,
//     textAlign: "center",
//     margin: 30,
//   },
// });

// import { useNavigation } from "@react-navigation/native";
// import {
//   ImageBackground,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export default function App() {
//   const navigation = useNavigation();

//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")}
//       style={styles.container}
//       resizeMode="cover"
//     >
//       <View style={styles.overlay}>
//         <Text style={styles.tagalogQuote}>
//           “Mula almusal hanggang hapunan, at sa matatamis na panghimagas — ang
//           pagkaing Pinoy ay puso at kasiyahan sa bawat pinggan.”
//         </Text>
//         <Text style={styles.englishQuote}>
//           “From breakfast to dinner, and even sweet desserts — Filipino food is
//           love and joy on every plate.”
//         </Text>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("Categories")}
//         >
//           <Text style={styles.buttonText}>Go to Homepage</Text>
//         </TouchableOpacity>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   overlay: {
//     backgroundColor: "rgba(0, 0, 0, 0.55)",
//     padding: 20,
//     borderRadius: 20,
//     width: 300,
//     alignItems: "center",
//   },
//   tagalogQuote: {
//     color: "#fffbea",
//     fontSize: 18,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 10,
//     fontStyle: "italic",
//   },
//   englishQuote: {
//     color: "#e0e0e0",
//     fontSize: 14,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#FF6347",
//     paddingVertical: 10,
//     paddingHorizontal: 25,
//     borderRadius: 10,
//     borderWidth: 1.5,
//     borderColor: "#fff",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 15,
//     fontWeight: "bold",
//   },
// });

// import { useNavigation } from "@react-navigation/native";
// import {
//   ImageBackground,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export default function App() {
//   const navigation = useNavigation();

//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")} // Keep your background
//       style={styles.container}
//       resizeMode="cover"
//     >
//       <View style={styles.overlay}>
//         <Text style={styles.textTagalog}>
//           “Mula almusal hanggang hapunan, at sa matatamis na panghimagas — ang
//           pagkaing Pinoy ay puso at kasiyahan sa bawat pinggan.”
//         </Text>
//         <Text style={styles.textEnglish}>
//           “From breakfast to dinner, and even sweet desserts — Filipino food is
//           love and joy on every plate.”
//         </Text>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("Categories")}
//         >
//           <Text style={styles.buttonText}>Go to Homepage</Text>
//         </TouchableOpacity>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#151b54",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   overlay: {
//     backgroundColor: "rgba(0, 0, 0, 0.55)",
//     padding: 20,
//     borderRadius: 20,
//     width: 300,
//     alignItems: "center",
//   },
//   textTagalog: {
//     color: "#fffbea",
//     fontSize: 18,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 10,
//     fontStyle: "italic",
//   },
//   textEnglish: {
//     color: "#e0e0e0",
//     fontSize: 14,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#1E90FF",
//     paddingVertical: 10,
//     paddingHorizontal: 25,
//     borderRadius: 10,
//     borderWidth: 1.5,
//     borderColor: "#fff",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 15,
//     fontWeight: "bold",
//   },
// });
