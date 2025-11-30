import { Stack } from "expo-router";

const RootLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShow: false }} />
      {/* <Stack.Screen name="LoginScreen" options={{ headerShow: false }} /> */}
    </Stack>
  );
};

export default RootLayout;
