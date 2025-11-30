// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// // import Categories from "./Categories"; // your other screen
// // import Home from "./Home"; // original code moved here
// import LoginScreen from "./index";
// import SignUpScreen from "./SignUpScreen";

// const Stack = createStackNavigator();
// const Tab = createBottomTabNavigator();

// function MainTabs() {
//   return (
//     <Tab.Navigator initialRouteName="Home">
//       <Tab.Screen name="Home" component={Home} />
//       <Tab.Screen name="Categories" component={Categories} />
//     </Tab.Navigator>
//   );
// }

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Login">
//         <Stack.Screen
//           name="Login"
//           component={LoginScreen}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen
//           name="MainTabs"
//           component={MainTabs}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen name="SignUp" component={SignUpScreen} />
//         <Stack.Screen name="Login" component={LoginScreen} />
//       </Stack.Navigator>
//       <Stack.Navigator initialRouteName="index">
//         <Stack.Screen name="index" component={LoginScreen} />
//         <Stack.Screen name="SignUp" component={SignUpScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// // import Categories from "../../(tabs)/Categories";
// // import Home from "./Home";
// import categoryBreakfast from "./categoryBreakfast";
// import categoryDessert from "./categoryDessert";
// import categoryDinner from "./categoryDinner";
// import categoryLunch from "./categoryLunch";
// import LoginScreen from "./index";
// import SignUpScreen from "./SignUpScreen";

// const Stack = createStackNavigator();
// const Tab = createBottomTabNavigator();

// // Bottom Tab Navigator (used after login)
// function MainTabs() {
//   return (
//     <Tab.Navigator initialRouteName="Home">
//       <Tab.Screen name="Home" component={Home} />
//       <Tab.Screen name="Categories" component={Categories} />
//     </Tab.Navigator>
//   );
// }

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Login">
//         <Stack.Screen
//           name="Login"
//           component={LoginScreen}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen name="SignUp" component={SignUpScreen} />
//         <Stack.Screen
//           name="MainTabs"
//           component={MainTabs}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen name="index" component={LoginScreen} />
//         <Stack.Screen name="categoryBreakfast" component={categoryBreakfast} />
//         <Stack.Screen name="categoryLunch" component={categoryLunch} />
//         <Stack.Screen name="categoryDinner" component={categoryDinner} />
//         <Stack.Screen name="categoryDessert" component={categoryDessert} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import categoryBreakfast from "./categoryBreakfast";
import categoryDessert from "./categoryDessert";
import categoryDinner from "./categoryDinner";
import categoryLunch from "./categoryLunch";
import LoginScreen from "./index";
import irAdobo from "./irAdobo";
import irBananaicecream from "./irBananaicecream";
import irBistek from "./irBistek";
import irChamporado from "./irChamporado";
import irChickenstir from "./irChickenstir";
import irChocomug from "./irChocomug";
import irFruitparfait from "./irFruitparfait";
import irSpaghetti from "./irSpaghetti";
import irTapsilog from "./irTapsilog";
import irTocilog from "./irTocilog";
import irVegetablecurry from "./irVegetablecurry";
import SignUpScreen from "./SignUpScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator (used after login)
function MainTabs() {
  return (
    <Tab.Navigator initialRouteName="Categories">
      <Tab.Screen name="Categories" component={Categories} />
      <Tab.Screen name="userProfile" component={userProfile} />
      <Tab.Screen name="About" component={About} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignUpScreen"
          component={SignUpScreen}
          options={{
            title: "", // hides just the text
            headerTransparent: true, // makes the header background transparent
            headerBackTitleVisible: false, // hides "Back" text next to the arrow
          }}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="index" component={LoginScreen} />
        <Stack.Screen
          name="categoryBreakfast"
          component={categoryBreakfast}
          options={{
            title: "", // hides just the text
            headerTransparent: true, // makes the header background transparent
            headerBackTitleVisible: false, // hides "Back" text next to the arrow
          }}
        />
        <Stack.Screen name="categoryLunch" component={categoryLunch} />
        <Stack.Screen name="categoryDinner" component={categoryDinner} />
        <Stack.Screen name="categoryDessert" component={categoryDessert} />
        <Stack.Screen name="irTapsilog" component={irTapsilog} />
        <Stack.Screen name="irTocilog" component={irTocilog} />
        <Stack.Screen name="irChamporado" component={irChamporado} />
        <Stack.Screen name="irAdobo" component={irAdobo} />
        <Stack.Screen name="irBistek" component={irBistek} />
        <Stack.Screen name="irChickenstir" component={irChickenstir} />
        <Stack.Screen name="irSpaghetti" component={irSpaghetti} />
        <Stack.Screen name="irVegetablecurry" component={irVegetablecurry} />
        <Stack.Screen name="irChocomug" component={irChocomug} />
        <Stack.Screen name="irFruitparfait" component={irFruitparfait} />
        <Stack.Screen name="irBananaicecream" component={irBananaicecream} />

        {/* <Stack.Screen name="Categories" component={Categories} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
