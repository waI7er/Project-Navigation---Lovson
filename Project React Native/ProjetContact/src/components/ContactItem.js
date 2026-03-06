import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import styles from "../styles/ContactItemStyles";

const ContactItem = ({ contact, onPress }) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <Text style={styles.name}>{contact.name}</Text>
    <Text style={styles.phone}>{contact.phone}</Text>
  </TouchableOpacity>
);

export default ContactItem;
