// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { useState } from "react";
// import {
//   ImageBackground,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const BASE_URL = "http://192.168.1.14/appBackend/";

// export default function LoginScreen() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigation = useNavigation();

//   const register = async () => {
//     try {
//       await axios.post(`${BASE_URL}/auth.php?action=register`, {
//         username,
//         password,
//       });
//       alert("Registered successfully");
//       navigation.navigate("index");
//     } catch (error) {
//       console.error(error);
//       alert("Registration failed");
//     }
//   };

//   //   const login = async () => {
//   //     try {
//   //       const res = await axios.post(`${BASE_URL}/auth.php?action=login`, {
//   //         username,
//   //         password,
//   //       });

//   //       if (res.data.success) {
//   //         // You can optionally pass user data to tabs
//   //         navigation.replace("linkTabButton", {
//   //           user_id: res.data.user_id,
//   //         });
//   //       } else {
//   //         alert("Login failed");
//   //       }
//   //     } catch (error) {
//   //       console.error(error);
//   //       alert("Login error");
//   //     }
//   //   };

//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")} // Replace with your image path
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.centerContainer}>
//         {/* <View style={styles.logoContainer}>Logo Conyainer</View> */}
//         {/* /////////////////////////////////////////////// */}
//         {/* <ImageBackground
//           source={require("../assets/images/loginLogo.png")} // Replace with your image path
//           style={styles.backgroundImage1}
//           resizeMode="cover" // You can also use 'contain' or 'stretch' depending on the effect you want
//         >
//           <View style={styles.container1}>
//             <Text style={styles.text1}>
//               This is a view with a background image!
//             </Text>
//           </View>
//         </ImageBackground> */}

//         {/* //////////////////////////////////////// */}
//         <View style={styles.formContainer}>
//           <TextInput
//             style={styles.input}
//             placeholder="Username"
//             value={username}
//             onChangeText={setUsername}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />
//           <TouchableOpacity style={styles.btn} onPress={register}>
//             <Text style={styles.btnText}>Create</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//   },
//   centerContainer: {
//     flex: 1,
//     justifyContent: "center", // Centers content vertically
//     alignItems: "center", // Centers content horizontally
//   },
//   formContainer: {
//     backgroundColor: "rgba(255, 255, 255, 0.8)", // Semi-transparent background
//     padding: 20,
//     width: "50%", // Adjust width to fit content
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   input: {
//     backgroundColor: "#fff",
//     width: "50%",
//     height: 40,
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     marginBottom: 15,
//   },
//   btn: {
//     backgroundColor: "#1E90FF",
//     // backgroundColor: "red",
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//     marginVertical: 5,
//     alignItems: "center",
//   },
//   btnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   logoContainer: {
//     backgroundColor: "white",
//   },
// });

import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// const BASE_URL = "http://192.168.1.14/appBackend/";
const BASE_URL = "http://192.168.148.187/appBackend/";

export default function SignScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [phoneNumber, setphoneNumber] = useState("");

  const navigation = useNavigation();

  const register = async () => {
    try {
      await axios.post(`${BASE_URL}/auth.php?action=register`, {
        email,
        password,
        username,
        phoneNumber,
      });
      alert("Registered successfully");
      navigation.navigate("index");
    } catch (error) {
      console.error(error);
      alert("Registration failed");
    }
  };

  //   const login = async () => {
  //     try {
  //       const res = await axios.post(`${BASE_URL}/auth.php?action=login`, {
  //         username,
  //         password,
  //       });

  //       if (res.data.success) {
  //         // You can optionally pass user data to tabs
  //         navigation.replace("linkTabButton", {
  //           user_id: res.data.user_id,
  //         });
  //       } else {
  //         alert("Login failed");
  //       }
  //     } catch (error) {
  //       console.error(error);
  //       alert("Login error");
  //     }
  //   };

  return (
    <ImageBackground
      source={require("../assets/images/E-paluto.png")} // Replace with your image path
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.centerContainer}>
        {/* <View style={styles.logoContainer}>Logo Conyainer</View> */}
        {/* /////////////////////////////////////////////// */}
        {/* <ImageBackground
          source={require("../assets/images/loginLogo.png")} // Replace with your image path
          style={styles.backgroundImage1}
          resizeMode="cover" // You can also use 'contain' or 'stretch' depending on the effect you want
        >
          <View style={styles.container1}>
            <Text style={styles.text1}>
              This is a view with a background image!
            </Text>
          </View>
        </ImageBackground> */}

        {/* //////////////////////////////////////// */}
        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            value={phoneNumber}
            onChangeText={setphoneNumber}
          />
          <TouchableOpacity style={styles.btn} onPress={register}>
            <Text style={styles.btnText}>Create</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center", // Centers content vertically
    alignItems: "center", // Centers content horizontally
  },
  formContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.8)", // Semi-transparent background
    padding: 20,
    width: "50%", // Adjust width to fit content
    borderRadius: 10,
    alignItems: "center",
  },
  input: {
    backgroundColor: "#fff",
    width: "50%",
    height: 40,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#1E90FF",
    // backgroundColor: "red",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginVertical: 5,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  logoContainer: {
    backgroundColor: "white",
  },
});
