import { StyleSheet, TextInput, View } from "react-native";

export default function FormInput(props: any) {
  return (
    <View style={styles.container}>
      <TextInput style={styles.input} {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  input: { borderWidth: 1, padding: 10, borderRadius: 6 },
});
