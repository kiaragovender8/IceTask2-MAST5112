import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Button,
  Image,
  FlatList,
  Modal,
} from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  const data = [
    { id: "1", title: "First item" },
    { id: "2", title: "Second item" },
    { id: "3", title: "Third item" },
  ];

  return (
    <View style={styles.container}>
      {/* TouchableOpacity */}
      <Text style={styles.desc}>
        TouchableOpacity: A pressable component with custom styling.
      </Text>
      <TouchableOpacity
        style={styles.touchBox}
        onPress={() => alert("TouchableOpacity pressed!")}
      >
        <Text style={styles.touchText}>Press Me</Text>
      </TouchableOpacity>

      {/* Button */}
      <Text style={styles.desc}>
        Button: Used to trigger an action when pressed.
      </Text>
      <Button title="Click Me" onPress={() => alert("Button clicked!")} />

      <Text style={styles.desc}>
  Image: Displays pictures from local files or URLs.
</Text>
<Image
  source={require("./_images/computer.webp")}
  style={styles.image}
/>


      {/* FlatList */}
      <Text style={styles.desc}>FlatList: Efficiently renders lists of data.</Text>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Text style={styles.listItem}>{item.title}</Text>
        )}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={{ alignItems: "center" }} 
      />

      {/* Modal */}
      <Text style={styles.desc}>
        Modal: Displays content over the current screen.
      </Text>
      <Button title="Open Modal" onPress={() => setModalVisible(true)} />
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalBox}>
          <Text style={styles.modalText}>This is a Modal!</Text>
          <Button title="Close Modal" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
    alignItems: "center", 
  },
  touchBox: {
    backgroundColor: "#4A90E2",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  touchText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
  },
  desc: {
    marginBottom: 10,
    fontSize: 14,
    color: "#333",
    textAlign: "center",
  },
  image: {
    width: 100,
    height: 100,
    marginVertical: 10,
  },
  list: {
    marginVertical: 10, 
      
  },
  listItem: {
    padding: 5,
    backgroundColor: "#eee",
    marginVertical: 2,
    textAlign: "center",
    width: 200,
  },
  modalBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalText: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 16,
    textAlign: "center",
  },
});
