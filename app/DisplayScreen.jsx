// // DisplayScreen.js
// import axios from "axios";
// import { useEffect, useState } from "react";
// import { Button, FlatList, StyleSheet, Text, View } from "react-native";
// import SignUpScreen from "./SignUpScreen"; // import the form component

// const API_URL = "http://192.168.1.14/appBackend";

// export default function DisplayScreen() {
//   const [users, setUsers] = useState([]);
//   const [editUser, setEditUser] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios
//       .get(`${API_URL}/get_users.php`)
//       .then((res) => setUsers(res.data.data))
//       .catch((err) => console.log("Fetch Error:", err));
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
//   };

//   const handleEdit = (user) => {
//     setEditUser(user);
//   };

//   const handleSubmitSuccess = () => {
//     fetchUsers();
//     setEditUser(null);
//   };

//   return (
//     <View style={styles.container}>
//       <SignUpScreen onSubmitSuccess={handleSubmitSuccess} editData={editUser} />

//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Text>Email: {item.email}</Text>
//             <Text>Username: {item.username}</Text>
//             <Text>Phone: {item.phone}</Text>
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
// });
import axios from "axios";
import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const API_URL = "http://192.168.149.187/appBackend";

export default function DisplayScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    phone: "",
  });
  const [editId, setEditId] = useState(null);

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
      phone: user.phone,
      password: "", // keep password empty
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
        setForm({ email: "", password: "", username: "", phone: "" });
        setEditId(null);
        fetchUsers();
      });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>Email: {item.email}</Text>
            <Text>Username: {item.username}</Text>
            <Text>Phone: {item.phone}</Text>
            <View style={styles.buttons}>
              <Button title="Edit" onPress={() => handleEdit(item)} />
              <Button
                title="Delete"
                onPress={() => handleDelete(item.id)}
                color="red"
              />
            </View>
          </View>
        )}
      />

      {editId && (
        <View style={styles.editForm}>
          <Text>Editing User ID: {editId}</Text>

          <TextInput
            placeholder="Email"
            style={styles.input}
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
          />
          <TextInput
            placeholder="Username"
            style={styles.input}
            value={form.username}
            onChangeText={(text) => setForm({ ...form, username: text })}
          />
          <TextInput
            placeholder="Phone"
            style={styles.input}
            value={form.phone}
            onChangeText={(text) => setForm({ ...form, phone: text })}
            keyboardType="phone-pad"
          />

          <Button title="Update" onPress={handleUpdate} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  card: { padding: 10, marginTop: 10, backgroundColor: "#eee" },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  editForm: { marginTop: 20, padding: 10, backgroundColor: "#f9f9f9" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginVertical: 5,
    borderRadius: 5,
  },
});
