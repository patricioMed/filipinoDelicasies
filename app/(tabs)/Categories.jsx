// import { useNavigation } from "@react-navigation/native";
// import {
//   Image,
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
//       source={require("../../assets/images/E-paluto.png")} // 👈 Replace with your background image
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.container}>
//         <Image
//           source={require("../../assets/images/Switzerland.png")}
//           style={styles.image1}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("categoryBreakfast")}
//         >
//           <Text style={styles.btnText}>Breakfast</Text>
//         </TouchableOpacity>

//         <Image
//           source={require("../../assets/images/Dubai.jpg")}
//           style={styles.image2}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("categoryLunch")}
//         >
//           <Text style={styles.btnText}>Lunch</Text>
//         </TouchableOpacity>

//         <Image
//           source={require("../../assets/images/Japan.jpg")}
//           style={styles.image3}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("categoryDinner")}
//         >
//           <Text style={styles.btnText}>Dinner</Text>
//         </TouchableOpacity>

//         <Image
//           source={require("../../assets/images/Japan.jpg")}
//           style={styles.image3}
//         />
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => navigation.navigate("categoryDessert")}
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
      source={require("../../assets/images/E-paluto.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          <Image
            source={require("../../assets/images/breakfast.jpeg")}
            style={styles.image1}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("categoryBreakfast")}
          >
            <Text style={styles.btnText}>Breakfast</Text>
          </TouchableOpacity>

          <Image
            source={require("../../assets/images/lunch.jpeg")}
            style={styles.image2}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("categoryLunch")}
          >
            <Text style={styles.btnText}>Lunch</Text>
          </TouchableOpacity>

          <Image
            source={require("../../assets/images/dinner.jpeg")}
            style={styles.image3}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("categoryDinner")}
          >
            <Text style={styles.btnText}>Dinner</Text>
          </TouchableOpacity>

          <Image
            source={require("../../assets/images/dessert.jpeg")}
            style={styles.image3}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("categoryDessert")}
          >
            <Text style={styles.btnText}>Dessert</Text>
          </TouchableOpacity>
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
});
