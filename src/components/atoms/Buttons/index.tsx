import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Button({ title, onPress }: any) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 12, backgroundColor: "#4F46E5", borderRadius: 8 },
  txt: { color: "#fff", textAlign: "center" },
});
