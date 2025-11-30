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

// const API_URL = "http://192.168.100.234/appBackend"; // change to your backend IP

// const UserFormScreen = () => {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     phone: "",
//   });
//   const [users, setUsers] = useState([]);
//   const [editing, setEditing] = useState(false);
//   const [editUserId, setEditUserId] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     axios.get(`${API_URL}/get_users.php`).then((res) => {
//       if (res.data.success) {
//         setUsers(res.data.data);
//       }
//     });
//   };

//   const handleSubmit = () => {
//     if (editing) {
//       axios
//         .post(`${API_URL}/update_user.php`, { ...form, id: editUserId })
//         .then((res) => {
//           if (res.data.success) {
//             resetForm();
//             fetchUsers();
//           }
//         });
//     } else {
//       axios.post(`${API_URL}/create_user.php`, form).then((res) => {
//         if (res.data.success) {
//           resetForm();
//           fetchUsers();
//         }
//       });
//     }
//   };

//   const handleDelete = (id) => {
//     axios.post(`${API_URL}/delete_user.php`, { id }).then((res) => {
//       if (res.data.success) {
//         fetchUsers();
//       }
//     });
//   };

//   const handleEdit = (user) => {
//     setForm({
//       email: user.email,
//       password: user.password,
//       username: user.username,
//       phone: user.phone,
//     });
//     setEditUserId(user.id);
//     setEditing(true);
//   };

//   const resetForm = () => {
//     setForm({ email: "", password: "", username: "", phone: "" });
//     setEditing(false);
//     setEditUserId(null);
//   };

//   const renderItem = ({ item }) => (
//     <View style={styles.userBox}>
//       <Text>Email: {item.email}</Text>
//       <Text>Username: {item.username}</Text>
//       <Text>Phone: {item.phone}</Text>
//       <View style={styles.buttonRow}>
//         <Button title="Edit" onPress={() => handleEdit(item)} />
//         <Button
//           title="Delete"
//           color="red"
//           onPress={() => handleDelete(item.id)}
//         />
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>{editing ? "Edit User" : "Add User"}</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Email"
//         value={form.email}
//         onChangeText={(t) => setForm({ ...form, email: t })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         secureTextEntry
//         value={form.password}
//         onChangeText={(t) => setForm({ ...form, password: t })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Username"
//         value={form.username}
//         onChangeText={(t) => setForm({ ...form, username: t })}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Phone Number"
//         value={form.phone}
//         onChangeText={(t) => setForm({ ...form, phone: t })}
//       />

//       <View style={styles.buttonRow}>
//         <Button title={editing ? "Update" : "Submit"} onPress={handleSubmit} />
//         {editing && <Button title="Cancel" color="gray" onPress={resetForm} />}
//       </View>

//       <Text style={styles.listHeading}>Users:</Text>
//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderItem}
//       />
//     </View>
//   );
// };

// export default UserFormScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20 },
//   heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
//   input: { borderWidth: 1, borderRadius: 5, marginBottom: 10, padding: 10 },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 10,
//   },
//   userBox: { padding: 10, borderWidth: 1, borderRadius: 5, marginBottom: 10 },
//   listHeading: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginTop: 20,
//     marginBottom: 10,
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

const API_URL = "http://192.168.51.187/appBackend";

export default function App() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    phone: "",
  });
  const [users, setUsers] = useState([]);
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

  // const handleSubmit = () => {
  //   if (editId !== null) {
  //     // Update
  //     axios
  //       .post(`${API_URL}/update_user.php`, { id: editId, ...form })
  //       .then(() => {
  //         setEditId(null);
  //         setForm({ email: "", password: "", username: "", phone: "" });
  //         fetchUsers();
  //       });
  //   } else {
  //     // Create
  //     axios.post(`${API_URL}/create_user.php`, form).then(() => {
  //       setForm({ email: "", password: "", username: "", phone: "" });
  //       fetchUsers();
  //     });
  //   }
  // };
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (loading) return; // prevent double tap

    setLoading(true);
    const endpoint = editId !== null ? "update_user.php" : "create_user.php";
    const payload = editId !== null ? { id: editId, ...form } : form;

    axios
      .post(`${API_URL}/${endpoint}`, payload)
      .then(() => {
        setForm({ email: "", password: "", username: "", phone: "" });
        setEditId(null);
        fetchUsers();
      })
      .finally(() => setLoading(false));
  };

  const handleEdit = (user) => {
    setForm(user);
    setEditId(user.id);
  };

  const handleDelete = (id) => {
    axios.post(`${API_URL}/delete_user.php`, { id }).then(() => fetchUsers());
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={form.email}
        onChangeText={(text) => setForm({ ...form, email: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={form.password}
        secureTextEntry
        onChangeText={(text) => setForm({ ...form, password: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={form.username}
        onChangeText={(text) => setForm({ ...form, username: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={form.phone}
        onChangeText={(text) => setForm({ ...form, phone: text })}
      />
      <Button
        title={editId !== null ? "Update" : "Submit"}
        onPress={handleSubmit}
      />

      {/* <FlatList
        data={users}
        keyExtractor={(item) => item.id}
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
      /> */}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()} // ✅ Use toString to avoid issues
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
  card: { padding: 10, marginTop: 10, backgroundColor: "#eee" },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
});
