// import {
//   Image,
//   ImageBackground,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export default function App({ navigation }) {
//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")} // 👈 Replace with your background image
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.container}>
//         <Image
//           source={require("../assets/images/Switzerland.png")}
//           style={styles.image1}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("categoryBreakfast")}
//         >
//           <Text style={styles.btnText}>Breakfast</Text>
//         </TouchableOpacity>

//         <Image
//           source={require("../assets/images/Dubai.jpg")}
//           style={styles.image2}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("Dubai")}
//         >
//           <Text style={styles.btnText}>Lunch</Text>
//         </TouchableOpacity>

//         <Image
//           source={require("../assets/images/Japan.jpg")}
//           style={styles.image3}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("Japan")}
//         >
//           <Text style={styles.btnText}>Dinner</Text>
//         </TouchableOpacity>

//         <Image
//           source={require("../assets/images/Japan.jpg")}
//           style={styles.image3}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("Japan")}
//         >
//           <Text style={styles.btnText}>Dessert</Text>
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
//     flexWrap: "wrap",
//     alignItems: "center",
//     justifyContent: "center",
//     alignContent: "center",
//     columnGap: 20,
//     padding: 20,
//   },
//   image1: {
//     borderColor: "black",
//     borderWidth: 5,
//     borderRadius: 15,
//     resizeMode: "cover",
//     height: 300,
//     width: 300,
//     backgroundColor: "#E3242B",
//   },
//   image2: {
//     borderColor: "black",
//     borderWidth: 5,
//     borderRadius: 15,
//     resizeMode: "cover",
//     height: 300,
//     width: 300,
//     backgroundColor: "#A06550",
//   },
//   image3: {
//     borderColor: "black",
//     borderWidth: 5,
//     borderRadius: 15,
//     resizeMode: "cover",
//     height: 300,
//     width: 300,
//     backgroundColor: "#333333",
//   },
//   button: {
//     backgroundColor: "blue",
//     padding: 10,
//     borderWidth: 3,
//     borderRadius: 15,
//     marginTop: 10,
//   },
//   btnText: {
//     color: "white",
//     fontSize: 20,
//   },
// });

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
            source={require("../assets/images/tapsilog.webp")}
            style={styles.image1}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("irTapsilog")}
          >
            <Text style={styles.btnText}>Tapsilog</Text>
          </TouchableOpacity>

          <Image
            source={require("../assets/images/tocilog.webp")}
            style={styles.image2}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("irTocilog")}
          >
            <Text style={styles.btnText}>Tocilog</Text>
          </TouchableOpacity>

          <Image
            source={require("../assets/images/champorado.jpg")}
            style={styles.image3}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("irChamporado")}
          >
            <Text style={styles.btnText}>Champorado</Text>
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
