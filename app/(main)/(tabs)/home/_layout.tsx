import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { withLayoutContext } from "expo-router";

const TopTabs = createMaterialTopTabNavigator();
const ExpoRouterTopTabs = withLayoutContext(TopTabs.Navigator);

export default function HomeTopTabs() {
  return (
    <ExpoRouterTopTabs>
      <ExpoRouterTopTabs.Screen name="feed" options={{ title: "Chats" }} />
      <ExpoRouterTopTabs.Screen name="status" options={{ title: "Status" }} />
      <ExpoRouterTopTabs.Screen name="calls" options={{ title: "Calls" }} />
    </ExpoRouterTopTabs>
  );
}
