import { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

export default function App() {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState(null);
  const [showCard, setShowCard] = useState(false);

  // Pick image from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  // Continue button
  const handleContinue = () => {
    if (name.trim() === "") {
      Alert.alert("Please enter your name");
      return;
    }

    setShowCard(true);
  };

  // Greeting Card Screen
  if (showCard) {
    return (
      <ScrollView contentContainerStyle={styles.cardContainer}>
        <Text style={styles.heading}>🎉 Greeting Card 🎉</Text>

        {photo && <Image source={{ uri: photo }} style={styles.cardImage} />}

        <Text style={styles.greetingText}>Happy Birthday, {name}!</Text>

        <Text style={styles.message}>
          Wishing you happiness, success, and lots of smiles on your special
          day.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setShowCard(false)}
        >
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // First Screen
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Greetings App</Text>

      <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>Select Photo</Text>
      </TouchableOpacity>

      {photo && <Image source={{ uri: photo }} style={styles.previewImage} />}

      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },

  imageButton: {
    backgroundColor: "#4a90e2",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 20,
  },

  imageButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  previewImage: {
    width: 140,
    height: 140,
    borderRadius: 10,
    marginBottom: 20,
  },

  input: {
    width: "100%",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },

  continueButton: {
    backgroundColor: "#28a745",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  cardContainer: {
    flexGrow: 1,
    backgroundColor: "#fff8dc",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  cardImage: {
    width: 200,
    height: 200,
    borderRadius: 15,
    marginBottom: 20,
  },

  greetingText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ff4081",
    marginBottom: 15,
    textAlign: "center",
  },

  message: {
    fontSize: 18,
    textAlign: "center",
    color: "#444",
    marginBottom: 30,
    paddingHorizontal: 10,
  },

  backButton: {
    backgroundColor: "#ff7043",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
});
