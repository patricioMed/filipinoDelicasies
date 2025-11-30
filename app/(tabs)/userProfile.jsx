// import { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Button,
//   Image,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from "react-native";

// export default function UserProfile() {
//   const [user, setUser] = useState(null);
//   const [editing, setEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     phoneNumber: "",
//   });

//   // Fetch user data from MySQL via PHP
//   useEffect(() => {
//     fetch("http://192.168.100.234/appBackend/user.php") // Replace with your server URL
//       .then((res) => res.json())
//       .then((data) => {
//         setUser(data);
//         setForm(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         setLoading(false);
//       });
//   }, []);

//   const handleEditToggle = () => setEditing(!editing);

//   const handleUpdate = () => {
//     fetch("http://192.168.100.234/appBackend/update_user.php", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         id: user.id, // ✅ Add this line
//         username: form.username,
//         email: form.email,
//         phoneNumber: form.phoneNumber,
//       }),
//     })
//       .then((res) => res.json())
//       .then((res) => {
//         Alert.alert("Success", res.message || "User updated successfully.");
//         setUser({ ...form, id: user.id }); // ✅ Ensure ID is kept
//         setEditing(false);
//       })
//       .catch((err) => console.error("Update error:", err));
//   };

//   const handleDelete = () => {
//     Alert.alert("Confirm Delete", "Delete this user?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Delete",
//         style: "destructive",
//         onPress: () => {
//           fetch("http://192.168.100.234/appBackend/delete_user.php", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ id: user.id }), // ✅ Include ID here
//           })
//             .then((res) => res.json())
//             .then((res) => {
//               Alert.alert("Deleted", res.message);
//               setUser(null);
//             })
//             .catch((err) => console.error("Delete error:", err));
//         },
//       },
//     ]);
//   };

//   if (loading) return <ActivityIndicator size="large" color="#0000ff" />;
//   if (!user) return <Text style={styles.info}>No user data found.</Text>;

//   return (
//     <View style={styles.container}>
//       <Image
//         source={{
//           uri: user.avatar || "https://via.placeholder.com/120",
//         }}
//         style={styles.avatar}
//       />

//       {editing ? (
//         <>
//           <TextInput
//             style={styles.input}
//             value={form.username}
//             onChangeText={(text) => setForm({ ...form, username: text })}
//             placeholder="Name"
//           />
//           <TextInput
//             style={styles.input}
//             value={form.email}
//             onChangeText={(text) => setForm({ ...form, email: text })}
//             placeholder="Email"
//           />
//           <TextInput
//             style={styles.input}
//             value={form.phoneNumber}
//             onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//             placeholder="Phone"
//             keyboardType="phone-pad"
//           />
//           <Button title="Save" onPress={handleUpdate} />
//         </>
//       ) : (
//         <>
//           <Text style={styles.name}>{user.username}</Text>
//           <Text style={styles.info}>Email: {user.email}</Text>
//           <Text style={styles.info}>Phone: {user.phoneNumber}</Text>
//         </>
//       )}

//       <View style={styles.buttonRow}>
//         <Button
//           title={editing ? "Cancel" : "Edit"}
//           onPress={handleEditToggle}
//         />
//         <View style={{ width: 10 }} />
//         <Button title="Delete" color="red" onPress={handleDelete} />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f0f4f7",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   avatar: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     marginBottom: 20,
//   },
//   name: {
//     fontSize: 24,
//     fontWeight: "bold",
//   },
//   info: {
//     fontSize: 16,
//     marginTop: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     width: "80%",
//     padding: 10,
//     borderRadius: 5,
//     marginVertical: 5,
//     backgroundColor: "#fff",
//   },
//   buttonRow: {
//     flexDirection: "row",
//     marginTop: 20,
//   },
// });
////////////////////////////////////////////////START/////////////////////////////////////////////////////
// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   Button,
//   FlatList,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.1.14/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: "", // keep password empty
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;

//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Text>Email: {item.email}</Text>
//             {/* <Text>Password: {item.password}</Text> */}
//             <Text>Username: {item.username}</Text>
//             <Text>Phone: {item.phoneNumber}</Text>
//             <View style={styles.buttons}>
//               <Button title="Edit" onPress={() => handleEdit(item)} />
//               <Button
//                 title="Delete"
//                 onPress={() => handleDelete(item.id)}
//                 color="red"
//               />
//             </View>
//           </View>
//         )}
//       />

//       {editId && (
//         <View style={styles.editForm}>
//           <Text>Editing User ID: {editId}</Text>

//           <TextInput
//             placeholder="Email"
//             style={styles.input}
//             value={form.email}
//             onChangeText={(text) => setForm({ ...form, email: text })}
//           />
//           <TextInput
//             placeholder="Password"
//             secureTextEntry
//             style={styles.input}
//             value={form.password}
//             onChangeText={(text) => setForm({ ...form, password: text })}
//           />
//           <TextInput
//             placeholder="Username"
//             style={styles.input}
//             value={form.username}
//             onChangeText={(text) => setForm({ ...form, username: text })}
//           />
//           <TextInput
//             placeholder="Phone"
//             style={styles.input}
//             value={form.phoneNumber}
//             onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//             keyboardType="phone-pad"
//           />

//           <Button title="Update" onPress={handleUpdate} />
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   card: { padding: 10, marginTop: 10, backgroundColor: "#eee" },
//   buttons: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 5,
//   },
//   editForm: { marginTop: 20, padding: 10, backgroundColor: "#f9f9f9" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     marginVertical: 5,
//     borderRadius: 5,
//   },
// });
/////////////////////////////////////////////END///////////////////////////////////////

// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   Button,
//   FlatList,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.1.14/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: "", // keep password empty
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;

//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <View style={styles.userInfo}>
//               <Text>Email: {item.email}</Text>
//               <Text>Username: {item.username}</Text>
//               <Text>Phone: {item.phoneNumber}</Text>
//             </View>
//             <View style={styles.buttons}>
//               <Button title="Edit" onPress={() => handleEdit(item)} />
//               <Button
//                 title="Delete"
//                 onPress={() => handleDelete(item.id)}
//                 color="red"
//               />
//             </View>
//           </View>
//         )}
//       />

//       {editId && (
//         <View style={styles.editForm}>
//           <Text>Editing User ID: {editId}</Text>

//           <TextInput
//             placeholder="Email"
//             style={styles.input}
//             value={form.email}
//             onChangeText={(text) => setForm({ ...form, email: text })}
//           />
//           <TextInput
//             placeholder="Password"
//             secureTextEntry
//             style={styles.input}
//             value={form.password}
//             onChangeText={(text) => setForm({ ...form, password: text })}
//           />
//           <TextInput
//             placeholder="Username"
//             style={styles.input}
//             value={form.username}
//             onChangeText={(text) => setForm({ ...form, username: text })}
//           />
//           <TextInput
//             placeholder="Phone"
//             style={styles.input}
//             value={form.phoneNumber}
//             onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//             keyboardType="phone-pad"
//           />

//           <Button title="Update" onPress={handleUpdate} />
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "red",
//   },
//   card: {
//     padding: 10,
//     marginTop: 10,
//     backgroundColor: "#eee",
//     borderRadius: 8,
//   },
//   userInfo: {
//     alignItems: "center", // center text inside the card
//     marginBottom: 5,
//   },
//   buttons: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 5,
//   },
//   editForm: {
//     marginTop: 20,
//     padding: 10,
//     backgroundColor: "#f9f9f9",
//     borderRadius: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     marginVertical: 5,
//     borderRadius: 5,
//   },
// });

// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   FlatList,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.1.14/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: "",
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;

//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>User List</Text>
//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Text style={styles.cardText}>📧 {item.email}</Text>
//             <Text style={styles.cardText}>👤 {item.username}</Text>
//             <Text style={styles.cardText}>📞 {item.phoneNumber}</Text>
//             <View style={styles.buttons}>
//               <TouchableOpacity
//                 style={[styles.btn, styles.editBtn]}
//                 onPress={() => handleEdit(item)}
//               >
//                 <Text style={styles.btnText}>Edit</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.btn, styles.deleteBtn]}
//                 onPress={() => handleDelete(item.id)}
//               >
//                 <Text style={styles.btnText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />

//       {editId && (
//         <View style={styles.editForm}>
//           <Text style={styles.formHeading}>Edit User (ID: {editId})</Text>

//           <TextInput
//             placeholder="Email"
//             style={styles.input}
//             value={form.email}
//             onChangeText={(text) => setForm({ ...form, email: text })}
//           />
//           <TextInput
//             placeholder="Password"
//             secureTextEntry
//             style={styles.input}
//             value={form.password}
//             onChangeText={(text) => setForm({ ...form, password: text })}
//           />
//           <TextInput
//             placeholder="Username"
//             style={styles.input}
//             value={form.username}
//             onChangeText={(text) => setForm({ ...form, username: text })}
//           />
//           <TextInput
//             placeholder="Phone Number"
//             style={styles.input}
//             value={form.phoneNumber}
//             onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//             keyboardType="phone-pad"
//           />

//           <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
//             <Text style={styles.updateBtnText}>Update</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f4f7",
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//     textAlign: "center",
//     color: "#2c3e50",
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     padding: 15,
//     borderRadius: 12,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   cardText: {
//     fontSize: 16,
//     marginBottom: 5,
//     color: "#34495e",
//   },
//   buttons: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 10,
//   },
//   btn: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//   },
//   editBtn: {
//     backgroundColor: "#3498db",
//   },
//   deleteBtn: {
//     backgroundColor: "#e74c3c",
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   editForm: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 10,
//     marginTop: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   formHeading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#dcdde1",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 10,
//   },
//   updateBtn: {
//     backgroundColor: "#2ecc71",
//     padding: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   updateBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });

// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   FlatList,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.1.14/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: user.password,
//       // password: "",
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;

//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>User List</Text>
//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <View style={styles.userInfo}>
//               <Text style={styles.cardText}>📧 {item.email}</Text>
//               <Text style={styles.cardText}>👤 {item.username}</Text>
//               <Text style={styles.cardText}>📞 {item.phoneNumber}</Text>
//             </View>
//             <View style={styles.centerButtons}>
//               <TouchableOpacity
//                 style={[styles.btn, styles.editBtn]}
//                 onPress={() => handleEdit(item)}
//               >
//                 <Text style={styles.btnText}>Edit</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.btn, styles.deleteBtn]}
//                 onPress={() => handleDelete(item.id)}
//               >
//                 <Text style={styles.btnText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />

//       {editId && (
//         <View style={styles.editForm}>
//           <Text style={styles.formHeading}>Edit User (ID: {editId})</Text>

//           <TextInput
//             placeholder="Email"
//             style={styles.input}
//             value={form.email}
//             onChangeText={(text) => setForm({ ...form, email: text })}
//           />
//           <TextInput
//             placeholder="Password"
//             secureTextEntry
//             style={styles.input}
//             value={form.password}
//             onChangeText={(text) => setForm({ ...form, password: text })}
//           />
//           <TextInput
//             placeholder="Username"
//             style={styles.input}
//             value={form.username}
//             onChangeText={(text) => setForm({ ...form, username: text })}
//           />
//           <TextInput
//             placeholder="Phone Number"
//             style={styles.input}
//             value={form.phoneNumber}
//             onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//             keyboardType="phone-pad"
//           />

//           <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
//             <Text style={styles.updateBtnText}>Update</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f4f7",
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//     textAlign: "center",
//     color: "#2c3e50",
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     padding: 15,
//     borderRadius: 12,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   userInfo: {
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   cardText: {
//     fontSize: 16,
//     marginBottom: 5,
//     color: "#34495e",
//   },
//   centerButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 10,
//   },
//   btn: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     marginHorizontal: 5,
//   },
//   editBtn: {
//     backgroundColor: "#3498db",
//   },
//   deleteBtn: {
//     backgroundColor: "#e74c3c",
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   editForm: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 10,
//     marginTop: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   formHeading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#dcdde1",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 10,
//   },
//   updateBtn: {
//     backgroundColor: "#2ecc71",
//     padding: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   updateBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// // });
// import { Ionicons } from "@expo/vector-icons";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   FlatList,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.1.14/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: user.password,
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;
//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>User List</Text>

//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <View style={styles.userInfo}>
//               <Text style={styles.label}>
//                 <Text style={styles.bold}>Email:</Text> {item.email}
//               </Text>
//               <Text style={styles.label}>
//                 <Text style={styles.bold}> Username: </Text> {item.username}
//               </Text>
//               <Text style={styles.label}>
//                 <Text style={styles.bold}> Phone Number:</Text>
//                 {item.phoneNumber}
//               </Text>
//             </View>
//             <View style={styles.centerButtons}>
//               <TouchableOpacity
//                 style={[styles.btn, styles.editBtn]}
//                 onPress={() => handleEdit(item)}
//               >
//                 <Text style={styles.btnText}>Edit</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.btn, styles.deleteBtn]}
//                 onPress={() => handleDelete(item.id)}
//               >
//                 <Text style={styles.btnText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />

//       {editId && (
//         <View style={styles.editForm}>
//           <Text style={styles.formHeading}>Edit User (ID: {editId})</Text>

//           <TextInput
//             placeholder="Email"
//             style={styles.input}
//             value={form.email}
//             onChangeText={(text) => setForm({ ...form, email: text })}
//           />

//           <View style={styles.passwordContainer}>
//             <TextInput
//               placeholder="Password"
//               secureTextEntry={!showPassword}
//               style={[styles.input, { flex: 1 }]}
//               value={form.password}
//               onChangeText={(text) => setForm({ ...form, password: text })}
//             />
//             <TouchableOpacity
//               onPress={() => setShowPassword(!showPassword)}
//               style={styles.eyeIcon}
//             >
//               <Ionicons
//                 name={showPassword ? "eye" : "eye-off"}
//                 size={22}
//                 color="#555"
//               />
//             </TouchableOpacity>
//           </View>

//           <TextInput
//             placeholder="Username"
//             style={styles.input}
//             value={form.username}
//             onChangeText={(text) => setForm({ ...form, username: text })}
//           />
//           <TextInput
//             placeholder="Phone Number"
//             style={styles.input}
//             value={form.phoneNumber}
//             onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//             keyboardType="phone-pad"
//           />

//           <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
//             <Text style={styles.updateBtnText}>Update</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f4f7",
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//     textAlign: "center",
//     color: "#2c3e50",
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   userInfo: {
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   label: {
//     fontSize: 16,
//     color: "#555",
//     marginVertical: 2,
//   },
//   bold: {
//     fontWeight: "bold",
//     color: "#2c3e50",
//   },
//   centerButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 10,
//   },
//   btn: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     marginHorizontal: 8,
//   },
//   editBtn: {
//     backgroundColor: "#3498db",
//   },
//   deleteBtn: {
//     backgroundColor: "#e74c3c",
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   editForm: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 12,
//     marginTop: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   formHeading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#dcdde1",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 10,
//   },
//   updateBtn: {
//     backgroundColor: "#2ecc71",
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   updateBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   passwordContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   eyeIcon: {
//     padding: 10,
//   },
// });
/////////////////////////////////////////////////////////////////////start
// import { Ionicons } from "@expo/vector-icons";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   FlatList,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.100.234/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: user.password,
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;
//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.heading}>User Profile</Text>

//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <View style={styles.userInfo}>
//               <Text style={styles.label}>
//                 <Text style={styles.bold}>Email:</Text> {item.email}
//               </Text>
//               <Text style={styles.label}>
//                 <Text style={styles.bold}> Username: </Text> {item.username}
//               </Text>
//               <Text style={styles.label}>
//                 <Text style={styles.bold}> Phone Number:</Text>{" "}
//                 {item.phoneNumber}
//               </Text>
//             </View>
//             <View style={styles.centerButtons}>
//               <TouchableOpacity
//                 style={[styles.btn, styles.editBtn]}
//                 onPress={() => handleEdit(item)}
//               >
//                 <Text style={styles.btnText}>Edit</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.btn, styles.deleteBtn]}
//                 onPress={() => handleDelete(item.id)}
//               >
//                 <Text style={styles.btnText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />

//       {editId && (
//         <View style={styles.editForm}>
//           <Text style={styles.formHeading}>Edit User (ID: {editId})</Text>

//           <View style={styles.inputWrapper}>
//             <TextInput
//               placeholder="Email"
//               style={styles.input}
//               value={form.email}
//               onChangeText={(text) => setForm({ ...form, email: text })}
//             />

//             <View style={styles.passwordContainer}>
//               <TextInput
//                 placeholder="Password"
//                 secureTextEntry={!showPassword}
//                 style={[styles.input, { flex: 1 }]}
//                 value={form.password}
//                 onChangeText={(text) => setForm({ ...form, password: text })}
//               />
//               <TouchableOpacity
//                 onPress={() => setShowPassword(!showPassword)}
//                 style={styles.eyeIcon}
//               >
//                 <Ionicons
//                   name={showPassword ? "eye" : "eye-off"}
//                   size={22}
//                   color="#555"
//                 />
//               </TouchableOpacity>
//             </View>

//             <TextInput
//               placeholder="Username"
//               style={styles.input}
//               value={form.username}
//               onChangeText={(text) => setForm({ ...form, username: text })}
//             />
//             <TextInput
//               placeholder="Phone Number"
//               style={styles.input}
//               value={form.phoneNumber}
//               onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//               keyboardType="phone-pad"
//             />

//             <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
//               <Text style={styles.updateBtnText}>Update</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f4f7",
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//     textAlign: "center",
//     color: "#2c3e50",
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   userInfo: {
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   label: {
//     fontSize: 16,
//     color: "#555",
//     marginVertical: 2,
//   },
//   bold: {
//     fontWeight: "bold",
//     color: "#2c3e50",
//   },
//   centerButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 10,
//   },
//   btn: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     marginHorizontal: 8,
//   },
//   editBtn: {
//     backgroundColor: "#3498db",
//   },
//   deleteBtn: {
//     backgroundColor: "#e74c3c",
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   editForm: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 12,
//     marginTop: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   formHeading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   inputWrapper: {
//     alignItems: "center",
//   },
//   input: {
//     width: 300,
//     borderWidth: 1,
//     borderColor: "#dcdde1",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 10,
//     backgroundColor: "#fff",
//   },
//   passwordContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: 300,
//   },
//   eyeIcon: {
//     padding: 10,
//   },
//   updateBtn: {
//     backgroundColor: "#2ecc71",
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//     width: 300,
//   },
//   updateBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });
// import { Ionicons } from "@expo/vector-icons";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   FlatList,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.100.234/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: user.password,
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;
//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   const renderUserCard = ({ item }) => (
//     <View style={styles.card}>
//       <View style={styles.userInfo}>
//         <Text style={styles.label}>
//           <Text style={styles.bold}>Email:</Text> {item.email}
//         </Text>
//         <Text style={styles.label}>
//           <Text style={styles.bold}>Username:</Text> {item.username}
//         </Text>
//         <Text style={styles.label}>
//           <Text style={styles.bold}>Phone Number:</Text> {item.phoneNumber}
//         </Text>
//       </View>
//       <View style={styles.centerButtons}>
//         <TouchableOpacity
//           style={[styles.btn, styles.editBtn]}
//           onPress={() => handleEdit(item)}
//         >
//           <Text style={styles.btnText}>Edit</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.btn, styles.deleteBtn]}
//           onPress={() => handleDelete(item.id)}
//         >
//           <Text style={styles.btnText}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <FlatList
//       contentContainerStyle={styles.container}
//       data={users}
//       keyExtractor={(item) => item.id.toString()}
//       renderItem={renderUserCard}
//       ListHeaderComponent={<Text style={styles.heading}>User Profile</Text>}
//       ListFooterComponent={
//         editId && (
//           <View style={styles.editForm}>
//             <Text style={styles.formHeading}>Edit User (ID: {editId})</Text>

//             <View style={styles.inputWrapper}>
//               <TextInput
//                 placeholder="Email"
//                 style={styles.input}
//                 value={form.email}
//                 onChangeText={(text) => setForm({ ...form, email: text })}
//               />

//               <View style={styles.passwordContainer}>
//                 <TextInput
//                   placeholder="Password"
//                   secureTextEntry={!showPassword}
//                   style={[styles.input, { flex: 1 }]}
//                   value={form.password}
//                   onChangeText={(text) => setForm({ ...form, password: text })}
//                 />
//                 <TouchableOpacity
//                   onPress={() => setShowPassword(!showPassword)}
//                   style={styles.eyeIcon}
//                 >
//                   <Ionicons
//                     name={showPassword ? "eye" : "eye-off"}
//                     size={22}
//                     color="#555"
//                   />
//                 </TouchableOpacity>
//               </View>

//               <TextInput
//                 placeholder="Username"
//                 style={styles.input}
//                 value={form.username}
//                 onChangeText={(text) => setForm({ ...form, username: text })}
//               />
//               <TextInput
//                 placeholder="Phone Number"
//                 style={styles.input}
//                 value={form.phoneNumber}
//                 onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//                 keyboardType="phone-pad"
//               />

//               <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
//                 <Text style={styles.updateBtnText}>Update</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )
//       }
//     />
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f4f7",
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//     textAlign: "center",
//     color: "#2c3e50",
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   userInfo: {
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   label: {
//     fontSize: 16,
//     color: "#555",
//     marginVertical: 2,
//   },
//   bold: {
//     fontWeight: "bold",
//     color: "#2c3e50",
//   },
//   centerButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 10,
//   },
//   btn: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     marginHorizontal: 8,
//   },
//   editBtn: {
//     backgroundColor: "#3498db",
//   },
//   deleteBtn: {
//     backgroundColor: "#e74c3c",
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   editForm: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 12,
//     marginTop: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   formHeading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   inputWrapper: {
//     alignItems: "center",
//   },
//   input: {
//     width: 300,
//     borderWidth: 1,
//     borderColor: "#dcdde1",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 10,
//     backgroundColor: "#fff",
//   },
//   passwordContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: 300,
//   },
//   eyeIcon: {
//     padding: 10,
//   },
//   updateBtn: {
//     backgroundColor: "#2ecc71",
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//     width: 300,
//   },
//   updateBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });
//////////////////////////////////////////start
// import { Feather } from "@expo/vector-icons";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   FlatList,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// const API_URL = "http://192.168.100.234/appBackend";

// export default function DisplayScreen({ navigation }) {
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phoneNumber: "",
//   });
//   const [editId, setEditId] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       username: user.username,
//       phoneNumber: user.phoneNumber,
//       password: user.password,
//     });
//     setEditId(user.id);
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleUpdate = () => {
//     if (!editId) return;
//     axios
//       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
//       .then(() => {
//         setForm({ email: "", password: "", username: "", phoneNumber: "" });
//         setEditId(null);
//         fetchUsers();
//       });
//   };

//   const renderUserCard = ({ item }) => (
//     <View style={styles.card}>
//       <View style={styles.userInfo}>
//         <Text style={styles.label}>
//           <Text style={styles.bold}>Email:</Text> {item.email}
//         </Text>
//         <Text style={styles.label}>
//           <Text style={styles.bold}>Username:</Text> {item.username}
//         </Text>
//         <Text style={styles.label}>
//           <Text style={styles.bold}>Phone Number:</Text> {item.phoneNumber}
//         </Text>
//       </View>
//       <View style={styles.centerButtons}>
//         <TouchableOpacity
//           style={[styles.btn, styles.editBtn]}
//           onPress={() => handleEdit(item)}
//         >
//           <Text style={styles.btnText}>Edit</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.btn, styles.deleteBtn]}
//           onPress={() => handleDelete(item.id)}
//         >
//           <Text style={styles.btnText}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <FlatList
//       contentContainerStyle={styles.container}
//       data={users}
//       keyExtractor={(item) => item.id.toString()}
//       renderItem={renderUserCard}
//       ListHeaderComponent={<Text style={styles.heading}>User Profile</Text>}
//       ListFooterComponent={
//         editId && (
//           <View style={styles.editForm}>
//             <Text style={styles.formHeading}>Edit User (ID: {editId})</Text>

//             <View style={styles.inputWrapper}>
//               <TextInput
//                 placeholder="Email"
//                 style={styles.input}
//                 value={form.email}
//                 onChangeText={(text) => setForm({ ...form, email: text })}
//               />

//               <View style={styles.passwordContainer}>
//                 <TextInput
//                   placeholder="Password"
//                   secureTextEntry={!showPassword}
//                   style={styles.input}
//                   value={form.password}
//                   onChangeText={(text) => setForm({ ...form, password: text })}
//                 />
//                 <TouchableOpacity
//                   onPress={() => setShowPassword(!showPassword)}
//                   style={styles.eyeIcon}
//                 >
//                   <Feather
//                     name={showPassword ? "eye" : "eye-off"}
//                     size={22}
//                     color="#555"
//                   />
//                 </TouchableOpacity>
//               </View>

//               <TextInput
//                 placeholder="Username"
//                 style={styles.input}
//                 value={form.username}
//                 onChangeText={(text) => setForm({ ...form, username: text })}
//               />
//               <TextInput
//                 placeholder="Phone Number"
//                 style={styles.input}
//                 value={form.phoneNumber}
//                 onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
//                 keyboardType="phone-pad"
//               />

//               <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
//                 <Text style={styles.updateBtnText}>Update</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )
//       }
//     />
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f4f7",
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//     textAlign: "center",
//     color: "#2c3e50",
//   },
//   card: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   userInfo: {
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   label: {
//     fontSize: 16,
//     color: "#555",
//     marginVertical: 2,
//   },
//   bold: {
//     fontWeight: "bold",
//     color: "#2c3e50",
//   },
//   centerButtons: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 10,
//   },
//   btn: {
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     marginHorizontal: 8,
//   },
//   editBtn: {
//     backgroundColor: "#3498db",
//   },
//   deleteBtn: {
//     backgroundColor: "#e74c3c",
//   },
//   btnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
//   editForm: {
//     backgroundColor: "#ffffff",
//     padding: 20,
//     borderRadius: 12,
//     marginTop: 25,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   formHeading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 15,
//     textAlign: "center",
//   },
//   inputWrapper: {
//     alignItems: "center",
//   },
//   input: {
//     width: 300,
//     borderWidth: 1,
//     borderColor: "#dcdde1",
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     marginBottom: 10,
//     backgroundColor: "#fff",
//     paddingRight: 40, // space for eye icon
//   },
//   passwordContainer: {
//     width: 300,
//     position: "relative",
//   },
//   eyeIcon: {
//     position: "absolute",
//     right: 10,
//     top: "20%",
//   },
//   updateBtn: {
//     backgroundColor: "#2ecc71",
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//     width: 300,
//   },
//   updateBtnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const API_URL = "http://192.168.100.234/appBackend"; //Patrick
// const API_URL = "http://192.168.144.187/appBackend/"; //Zymon

export default function DisplayScreen() {
  const navigation = useNavigation();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    phoneNumber: "",
  });
  const [editId, setEditId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get(`${API_URL}/get_users.php`)
      .then((res) => setUsers(res.data.data))
      .catch((err) => console.log("Fetch Error:", err));
  };

  const handleEdit = (user) => {
    setForm({
      email: user.email,
      username: user.username,
      phoneNumber: user.phoneNumber,
      password: user.password,
    });
    setEditId(user.id);
  };

  const handleDelete = (id) => {
    axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
  };

  const handleUpdate = () => {
    if (!editId) return;
    axios
      .post(`${API_URL}/update_user.php`, { id: editId, ...form })
      .then(() => {
        setForm({ email: "", password: "", username: "", phoneNumber: "" });
        setEditId(null);
        fetchUsers();
      });
  };

  const renderUserCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.userInfo}>
        <Text style={styles.label}>
          <Text style={styles.bold}>Email:</Text> {item.email}
        </Text>
        <Text style={styles.label}>
          <Text style={styles.bold}>Username:</Text> {item.username}
        </Text>
        <Text style={styles.label}>
          <Text style={styles.bold}>Phone Number:</Text> {item.phoneNumber}
        </Text>
      </View>
      <View style={styles.centerButtons}>
        <TouchableOpacity
          style={[styles.btn, styles.editBtn]}
          onPress={() => handleEdit(item)}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.deleteBtn]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderUserCard}
      ListHeaderComponent={
        <View style={styles.headerRow}>
          <Text style={styles.heading}>User Profile</Text>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => navigation.navigate("index")}
          >
            <Feather name="log-out" size={15} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      }
      ListFooterComponent={
        editId && (
          <View style={styles.editForm}>
            {/* <Text style={styles.formHeading}>Edit User (ID: {editId})</Text> */}
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="Email"
                style={styles.input}
                value={form.email}
                onChangeText={(text) => setForm({ ...form, email: text })}
              />

              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  style={[styles.input, { flex: 1 }]}
                  value={form.password}
                  onChangeText={(text) => setForm({ ...form, password: text })}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Feather
                    name={showPassword ? "eye" : "eye-off"}
                    size={22}
                    color="#555"
                  />
                </TouchableOpacity>
              </View>

              <TextInput
                placeholder="Username"
                style={styles.input}
                value={form.username}
                onChangeText={(text) => setForm({ ...form, username: text })}
              />
              <TextInput
                placeholder="Phone Number"
                style={styles.input}
                value={form.phoneNumber}
                onChangeText={(text) => setForm({ ...form, phoneNumber: text })}
                keyboardType="phone-pad"
              />

              <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
                <Text style={styles.updateBtnText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f2f4f7",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginLeft: 100,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e74c3c",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 20,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 6,
    fontSize: 14,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  userInfo: {
    alignItems: "center",
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: "#555",
    marginVertical: 2,
  },
  bold: {
    fontWeight: "bold",
    color: "#2c3e50",
  },
  centerButtons: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginHorizontal: 8,
  },
  editBtn: {
    backgroundColor: "#0E4D92",
  },
  deleteBtn: {
    backgroundColor: "#e74c3c",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  editForm: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginTop: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  formHeading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 15,
    textAlign: "center",
  },
  inputWrapper: {
    alignItems: "center",
  },
  input: {
    width: 300,
    borderWidth: 1,
    borderColor: "#dcdde1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: 300,
  },
  eyeIcon: {
    padding: 10,
  },
  updateBtn: {
    backgroundColor: "#2ecc71",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    width: 300,
  },
  updateBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
