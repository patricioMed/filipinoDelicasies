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
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigation = useNavigation();

//   const login = async () => {
//     try {
//       const res = await axios.post(`${BASE_URL}/auth.php?action=login`, {
//         email,
//         password,
//       });

//       if (res.data.success) {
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

//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.centerContainer}>
//         <View style={styles.formContainer}>
//           <TextInput
//             style={styles.input}
//             placeholder="Email"
//             value={email}
//             onChangeText={setEmail}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />
//           <TouchableOpacity style={styles.btn} onPress={login}>
//             <Text style={styles.btnText}>Login</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.btn}
//             // onPress={() => navigation.navigate("signUp")}
//             onPress={() => navigation.navigate("SignUpScreen")}
//           >
//             <Text style={styles.btnText}>Sign Up</Text>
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
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   formContainer: {
//     backgroundColor: "rgba(255, 255, 255, 0.8)",
//     padding: 20,
//     width: "50%",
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
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { BlurView } from "expo-blur";
// import { useState } from "react";
// import {
//   ImageBackground,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const BASE_URL = "http://192.168.100.234/appBackend/";

// export default function LoginScreen() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigation = useNavigation();

//   const login = async () => {
//     try {
//       const res = await axios.post(`${BASE_URL}/auth.php?action=login`, {
//         email,
//         password,
//       });

//       if (res.data.success) {
//         navigation.replace("linkTabButton", {
//           user_id: res.data.user_id,
//         });
//       } else {
//         alert("Login failed try again kupal");
//         setEmail("");
//         setPassword("");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Login error");
//     }
//   };

//   return (
//     <ImageBackground
//       source={require("../assets/images/E-paluto.png")}
//       style={styles.background}
//       resizeMode="cover"
//     >
//       <View style={styles.centerContainer}>
//         <BlurView intensity={100} tint="light" style={styles.card}>
//           <Text style={styles.title}>Login Page</Text>

//           <TextInput
//             style={styles.input}
//             placeholder="Email"
//             placeholderTextColor="#999"
//             value={email}
//             onChangeText={setEmail}
//             keyboardType="email-address"
//             autoCapitalize="none"
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             placeholderTextColor="#999"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />

//           <TouchableOpacity style={styles.btn} onPress={login}>
//             <Text style={styles.btnText}>Login</Text>
//           </TouchableOpacity>

//           <TouchableOpacity onPress={() => navigation.navigate("SignUpScreen")}>
//             <Text style={styles.signUpLink}>
//               Don’t have an account?{" "}
//               <Text style={styles.linkText}>Sign up</Text>
//             </Text>
//           </TouchableOpacity>
//         </BlurView>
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
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 20,
//   },
//   card: {
//     padding: 24,
//     width: "90%",
//     maxWidth: 350,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: "rgba(255, 255, 255, 0.2)",
//     backgroundColor: "rgba(255, 255, 255, 0.1)",
//     alignItems: "center",
//     overflow: "hidden",
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 24,
//     color: "black",
//   },
//   input: {
//     width: "100%",
//     backgroundColor: "rgba(255, 255, 255, 0.3)",
//     padding: 12,
//     marginBottom: 15,
//     borderRadius: 10,
//     fontSize: 16,
//     color: "#fff",
//     color: "black",
//   },
//   btn: {
//     backgroundColor: "#1E90FF",
//     width: "100%",
//     paddingVertical: 12,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//     marginBottom: 12,
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 16,
//   },
//   signUpLink: {
//     fontSize: 14,
//     color: "#eee",
//     color: "black",
//   },
//   linkText: {
//     color: "#87CEFA",
//     fontWeight: "bold",
//     color: "#1E90FF",
//   },
// });
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { BlurView } from "expo-blur";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";

const BASE_URL = "http://192.168.100.234/appBackend/"; // Patrick
// const BASE_URL = "http://192.168.144.187/appBackend/"; //Zymon
export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();

  const login = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/auth.php?action=login`, {
        email,
        password,
      });

      if (res.data.success) {
        navigation.replace("linkTabButton", {
          user_id: res.data.user_id,
        });
      } else {
        Alert.alert("Login Failed", "Invalid email or password.");
        // Alert.alert("Invalid email or password");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "An error occurred while logging in.");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/E-paluto.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.centerContainer}>
        <BlurView intensity={100} tint="light" style={styles.card}>
          <Text style={styles.title}>Login Page</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Feather
                name={showPassword ? "eye" : "eye-off"}
                size={22}
                color="#1E90FF"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btn} onPress={login}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("SignUpScreen")}>
            <Text style={styles.signUpLink}>
              Don’t have an account?{" "}
              <Text style={styles.linkText}>Sign up</Text>
            </Text>
          </TouchableOpacity>
        </BlurView>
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
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  card: {
    padding: 24,
    width: "90%",
    maxWidth: 350,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    overflow: "hidden",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    color: "black",
  },
  input: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    fontSize: 16,
    color: "black",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 15,
  },
  eyeIcon: {
    paddingHorizontal: 8,
    position: "absolute",
    right: 10,
  },
  btn: {
    backgroundColor: "#1E90FF",
    width: "100%",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 12,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  signUpLink: {
    fontSize: 14,
    color: "black",
  },
  linkText: {
    color: "#1E90FF",
    fontWeight: "bold",
  },
});
