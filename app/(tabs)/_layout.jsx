// import { Tabs } from "expo-router";

// import { IconSymbol } from "@/components/ui/IconSymbol";
// import { useColorScheme } from "@/hooks/useColorScheme";

// export default function TabLayout() {
//   const colorScheme = useColorScheme();

//   return (
//     <Tabs
//       screenOptions={{
//         headerTitle: "",
//         tabBarShowLabel: true,
//         tabBarActivityTintColor: "#000268",
//         tabBarInactiveTintColor: "#0E4D92",
//         tabBarActiveTintColor: "black",
//         tabBarStyle: {
//           backgroundColor: "#fffff",
//           borderTopWidth: 1,
//           borderTopColor: "#cdcde0",
//           height: 70,
//         },
//         headerStyle: {
//           backgroundColor: "#000268",
//         },
//         headerTintColor: "#fffc523",
//         headerTitleStyle: {
//           fontWeight: "bold",
//         },
//       }}
//     >
//       <Tabs.Screen
//         name="Categories"
//         options={{
//           title: "Categories",
//           headerShown: false,
//           tabBarIcon: ({ color }) => (
//             <IconSymbol size={28} name="house.fill" color={color} />
//           ),
//         }}
//       />
//       <Tabs.Screen
//         name="userProfile"
//         options={{
//           title: "User Profile",
//           headerShown: false,
//           tabBarIcon: ({ color }) => (
//             <IconSymbol size={28} name="house.fill" color={color} />
//           ),
//         }}
//       />
//       <Tabs.Screen
//         name="About"
//         options={{
//           title: "About",
//           headerShown: false,
//           tabBarIcon: ({ color }) => (
//             <IconSymbol size={28} name="house.fill" color={color} />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
import { Tabs } from "expo-router";
import { Image, StyleSheet, View, bold } from "react-native";
import tw from "twrnc";
import icons from "../../constants/icons";
const TabIcon = ({ icon, color, name, focused, sizeCategory = 30 }) => {
  return (
    <View style={tw`items-center justify-center gap-1`}>
      <Image
        source={icon}
        resizeMode="contain"
        style={[
          tw`w-6 h-6`,
          { tintColor: color, width: sizeCategory, height: sizeCategory },
        ]}
      />
    </View>
  );
};

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        // headerTitle: "",
        tabBarShowLabel: true,
        tabBarActivityTintColor: "#000268",
        tabBarInactiveTintColor: "#0E4D92",
        tabBarActiveTintColor: "green",
        tabBarStyle: {
          backgroundColor: "#fffff",
          borderTopWidth: 15,
          borderTopColor: "#fffff",
          height: 95,
          fontWeight: bold,
        },
        headerStyle: {
          backgroundColor: "#000268",
        },
        headerTintColor: "#fffc523",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Tabs.Screen
        name="Categories"
        options={{
          title: "Categories",
          headerShown: false,
          tabBarIcon: ({ color, focused, size }) => (
            <TabIcon
              sizeCategory={34}
              icon={icons.Categories}
              color={color}
              name="Categories"
              focused={focused}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="userProfile" // userProfile
        options={{
          title: "User Profile",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon={icons.userProfile}
              color={color}
              name="userProfile"
              focused={focused}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="About" // Registration
        options={{
          title: "About",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon={icons.About}
              color={color}
              name="About"
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;

const styles = StyleSheet.create({});

// import { Tabs } from "expo-router";
// import { Image, StyleSheet, View } from "react-native";
// import tw from "twrnc";
// import icons from "../../constants/icons";
// const TabIcon = ({ icon, color, name, focused, size }) => {
//   return (
//     <View style={tw`items-center justify-center gap-1`}>
//       <Image
//         source={icon}
//         resizeMode="contain"
//         style={[tw`w-6 h-6`, { tintColor: color }]}
//       />
//     </View>
//   );
// };

// const TabsLayout = () => {
//   return (
//     <Tabs
//       screenOptions={{
//         // headerTitle: "",
//         tabBarShowLabel: true,
//         tabBarActivityTintColor: "#000268",
//         tabBarInactiveTintColor: "#0E4D92",
//         tabBarActiveTintColor: "black",
//         tabBarStyle: {
//           backgroundColor: "#fffff",
//           borderTopWidth: 1,
//           borderTopColor: "#cdcde0",
//           height: 70,
//         },
//         headerStyle: {
//           backgroundColor: "#000268",
//         },
//         headerTintColor: "#fffc523",
//         headerTitleStyle: {
//           fontWeight: "bold",
//         },
//       }}
//     >
//       <Tabs.Screen
//         name="Home"
//         options={{
//           title: "Home",
//           headerShown: false,
//           tabBarIcon: ({ color, focused, size }) => (
//             <TabIcon
//               size={30}
//               icon={icons.Home}
//               color={color}
//               name="Home"
//               focused={focused}
//             />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="Login" // Login
//         options={{
//           title: "Login",
//           headerShown: false,
//           tabBarIcon: ({ color, focused }) => (
//             <TabIcon
//               icon={icons.Login}
//               color={color}
//               name="Login"
//               focused={focused}
//             />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="Registration" // Registration
//         options={{
//           title: "Registration",
//           headerShown: false,
//           tabBarIcon: ({ color, focused }) => (
//             <TabIcon
//               icon={icons.Registration}
//               color={color}
//               name="Registrion"
//               focused={focused}
//             />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// };

// export default TabsLayout;

// const styles = StyleSheet.create({});
