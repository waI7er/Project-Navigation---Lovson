import React, { useContext } from "react";
import { View } from "react-native";
import ContactForm from "../components/ContactForm";
import { ContactsContext } from "../context/ContactsContext";
import GlobalStyles from "../styles/GlobalStyles";

const AddContactScreen = ({ navigation }) => {
  const { addContact } = useContext(ContactsContext);

  const handleSubmit = (contact) => {
    addContact(contact);
    navigation.goBack();
  };

  return (
    <View style={GlobalStyles.container}>
      <ContactForm onSubmit={handleSubmit} />
    </View>
  );
};

export default AddContactScreen;
