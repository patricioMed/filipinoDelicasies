// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { useState } from "react";
// import {
//   Alert,
//   Button,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.1.14/appBackend";

// export default function SignUpScreen() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const navigation = useNavigation();
//   const handleSubmit = () => {
//     axios
//       .post(`${API_URL}/create_user.php`, form)
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         Alert.alert("Success", "User Registered", [
//           {
//             text: "OK",
//             onPress: () => navigation.navigate("index"), // ✅ Navigate to index screen
//           },
//         ]);
//       })
//       .catch(() => {
//         Alert.alert("Error", "Network or server error");
//       });
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity
//         style={{
//           backgroundColor: "blue",
//           padding: 10,
//           borderRadius: 10,
//           borderWidth: 3,
//           borderColor: "black",
//         }}
//         onPress={() => navigation.navigate("index")}
//       >
//         <Text
//           style={{
//             color: "white",
//             fontSize: 15,
//           }}
//         >
//           Go to Login
//         </Text>
//       </TouchableOpacity>
//       <TextInput
//         style={styles.input}
//         placeholder="Email"
//         value={form.email}
//         onChangeText={(text) => setForm({ ...form, email: text })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         secureTextEntry
//         value={form.password}
//         onChangeText={(text) => setForm({ ...form, password: text })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Username"
//         value={form.username}
//         onChangeText={(text) => setForm({ ...form, username: text })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Phone"
//         value={form.phoneNumber}
//         onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//       />
//       <Button title="Submit" onPress={handleSubmit} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   input: { borderWidth: 1, marginBottom: 10, padding: 8 },
// });
// /////////////////////////////////start/////////////////////////////////////////////
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";
// import { useState } from "react";
// import {
//   Alert,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
// } from "react-native";

// const API_URL = "http://192.168.100.234/appBackend";

// export default function SignUpScreen() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });

//   const navigation = useNavigation();

//   const handleSubmit = () => {
//     axios
//       .post(`${API_URL}/create_user.php`, form)
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         Alert.alert("Success", "User Registered", [
//           { text: "OK", onPress: () => navigation.navigate("index") },
//         ]);
//       })
//       .catch(() => {
//         Alert.alert("Error", "Network or server error");
//       });
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Create Account</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Email"
//         placeholderTextColor="#aaa"
//         value={form.email}
//         onChangeText={(text) => setForm({ ...form, email: text })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         placeholderTextColor="#aaa"
//         secureTextEntry
//         value={form.password}
//         onChangeText={(text) => setForm({ ...form, password: text })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Username"
//         placeholderTextColor="#aaa"
//         value={form.username}
//         onChangeText={(text) => setForm({ ...form, username: text })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Phone Number"
//         placeholderTextColor="#aaa"
//         keyboardType="phone-pad"
//         value={form.phoneNumber}
//         onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleSubmit}>
//         <Text style={styles.buttonText}>Register</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate("index")}>
//         <Text style={styles.link}>Already have an account? Login</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 24,
//     backgroundColor: "#f5f7fa",
//     flexGrow: 1,
//     alignItems: "center", // centers inputs horizontally
//     justifyContent: "center",
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 30,
//     textAlign: "center",
//   },
//   input: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 14,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: "#ddd",
//     fontSize: 16,
//     color: "#333",
//     width: 300, // set width to 300px
//   },
//   button: {
//     backgroundColor: "#3498db",
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: "center",
//     marginTop: 10,
//     marginBottom: 15,
//     width: 300, // same width as inputs
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   link: {
//     color: "#3498db",
//     fontSize: 15,
//     textAlign: "center",
//     marginTop: 10,
//   },
// });
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_URL = "http://192.168.100.234/appBackend"; //Patrick
// const API_URL = "http://192.168.144.187/appBackend/"; //Zymon

export default function SignUpScreen() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    phoneNumber: "",
  });

  const navigation = useNavigation();

  const handleSubmit = () => {
    axios
      .post(`${API_URL}/create_user.php`, form)
      .then(() => {
        setForm({ email: "", password: "", username: "", phoneNumber: "" });
        Alert.alert("Success", "User Registered", [
          { text: "OK", onPress: () => navigation.goBack() },
        ]);
      })
      .catch(() => {
        Alert.alert("Error", "Network or server error");
      });
  };

  return (
    <ImageBackground
      source={require("../assets/images/E-paluto.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.overlay}>
          <Text style={styles.title}>Create Account</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#aaa"
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={form.password}
            onChangeText={(text) => setForm({ ...form, password: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#aaa"
            value={form.username}
            onChangeText={(text) => setForm({ ...form, username: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor="#aaa"
            keyboardType="phone-pad"
            value={form.phoneNumber}
            onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
          />
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.signUpLink}>
              Already have an account?{" "}
              <Text style={styles.linkText}>Login</Text>
            </Text>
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
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  overlay: {
    backgroundColor: "rgba(206, 198, 198, 0.9)", // semi-transparent white background for readability
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
    maxWidth: 350,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
    color: "#333",
    width: "100%",
  },
  button: {
    backgroundColor: "#3498db",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 15,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  link: {
    color: "#333",
    fontSize: 15,
    textAlign: "center",
    marginTop: 10,
  },
  signUpLink: {
    fontSize: 14,
    color: "#eee",
    color: "black",
  },
  linkText: {
    color: "#87CEFA",
    fontWeight: "bold",
    color: "#1E90FF",
  },
});
