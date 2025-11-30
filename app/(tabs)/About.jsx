// import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function Home() {
//   return (
//     <View style={styles.container}>
//       <Text>Welcome to the Category Screen!</Text>
//       <TouchableOpacity
//         style={{
//           backgroundColor: "blue",
//           padding: 10,
//           borderRadius: 10,
//           borderWidth: 3,
//           borderColor: "black",
//         }}
//         onPress={() => navigation.navigate("textShit")}
//       >
//         <Text
//           style={{
//             color: "white",
//             fontSize: 15,
//           }}
//         >
//           Go to Home
//         </Text>
//       </TouchableOpacity>
//       ;
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>About the System</Text>

      <Text style={styles.description}>
        This is a project developed by students as part of their academic
        requirements at Universidad De Dagupan. It demonstrates a functional
        CRUD system built using React Native, PHP, and MySQL.
      </Text>

      <View style={styles.membersContainer}>
        <Text style={styles.sectionTitle}>
          Members that developed the system:
        </Text>
        <Text style={styles.member}>• Patrick Medrano</Text>
        <Text style={styles.member}>• Mark Ezekiel Zareno</Text>
        <Text style={styles.member}>• Jann Patrick Palma</Text>
        <Text style={styles.member}>• Jhonrey Landingin</Text>
        <Text style={styles.member}>• Zymon Sabado</Text>
      </View>

      <View style={styles.quoteContainer}>
        <Text style={styles.quote}>
          "Experience the taste of tradition — from sunrise breakfasts to hearty
          lunches, flavorful dinners, and sweet Filipino desserts."
        </Text>
      </View>

      <Text style={styles.version}>Version 1.0.0 • Last updated: May 2025</Text>

      <Text style={styles.thankYou}>Thank you for using our system!</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f7",
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  membersContainer: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#555",
    textAlign: "center",
  },
  member: {
    fontSize: 16,
    marginVertical: 3,
    color: "#666",
    textAlign: "center",
  },
  quoteContainer: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    borderLeftWidth: 5,
    borderLeftColor: "#ff6f61",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: "center",
    marginBottom: 30,
  },
  quote: {
    fontStyle: "italic",
    fontSize: 16,
    color: "#444",
    textAlign: "center",
  },
  version: {
    fontSize: 14,
    color: "#888",
    marginBottom: 10,
    textAlign: "center",
  },
  thankYou: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginTop: 10,
  },
});
