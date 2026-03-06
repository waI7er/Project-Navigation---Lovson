import React, { useContext } from "react";
import { View, FlatList, Text, Button } from "react-native";
import ContactItem from "../components/ContactItem";
import { ContactsContext } from "../context/ContactsContext";
import GlobalStyles from "../styles/GlobalStyles";

const HomeScreen = ({ navigation }) => {
  const { contacts } = useContext(ContactsContext);

  return (
    <View style={GlobalStyles.container}>
      <Button
        title="Ajouter un contact"
        onPress={() => navigation.navigate("AddContact")}
      />
      {contacts.length === 0 ? (
        <Text>T'as pas de contact</Text>
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ContactItem
              contact={item}
              onPress={() =>
                navigation.navigate("ContactDetail", { id: item.id })
              }
            />
          )}
        />
      )}
    </View>
  );
};

export default HomeScreen;
