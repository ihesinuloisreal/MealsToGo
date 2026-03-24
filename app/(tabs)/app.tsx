import { Text, View } from "react-native";

// ... other code from the previous section

export default function DetailsScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Details Screen</Text>
    </View>
  );
}

// declare module "@react-navigation/core" {
//   interface RootNavigator extends RootStackType {}
// }
