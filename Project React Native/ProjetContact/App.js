import { StatusBar } from "expo-status-bar";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ContactsProvider } from "./src/context/ContactsContext";
import HomeScreen from "./src/screens/HomeScreen";
import AddContactScreen from "./src/screens/AddContactScreen";
import ContactDetailScreen from "./src/screens/ContactDetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ContactsProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: "Monsieur vos  contacts" }}
          />
          <Stack.Screen
            name="AddContact"
            component={AddContactScreen}
            options={{ title: "Ajouter un contact" }}
          />
          <Stack.Screen
            name="ContactDetail"
            component={ContactDetailScreen}
            options={{ title: "Détails" }}
          />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </ContactsProvider>
  );
}
