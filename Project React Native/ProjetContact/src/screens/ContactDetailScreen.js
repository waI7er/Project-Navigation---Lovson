import React, { useContext } from "react";
import { View, Text, Button } from "react-native";
import { ContactsContext } from "../context/ContactsContext";
import GlobalStyles from "../styles/GlobalStyles";

const ContactDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const { contacts, removeContact } = useContext(ContactsContext);
  const contact = contacts.find((c) => c.id === id);

  if (!contact) {
    return (
      <View style={GlobalStyles.container}>
        <Text>Contact pas trouvé</Text>
      </View>
    );
  }

  const handleDelete = () => {
    removeContact(id);
    navigation.goBack();
  };

  return (
    <View style={GlobalStyles.container}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{contact.name}</Text>
      <Text>{contact.phone}</Text>
      <Button title="Supprimer" onPress={handleDelete} />
    </View>
  );
};

export default ContactDetailScreen;
