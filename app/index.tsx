import { Pressable, StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View>
      {/* Bill amount */}
      <View></View>
      {/* Tip Calculations */}
      <View></View>
      {/* Keypad */}
      <View>
        <View>
          <Pressable>7</Pressable>
          <Pressable>8</Pressable>
          <Pressable>9</Pressable>
        </View>{" "}
        <View>
          <Pressable>4</Pressable>
          <Pressable>5</Pressable>
          <Pressable>6</Pressable>
        </View>{" "}
        <View>
          <Pressable>1</Pressable>
          <Pressable>2</Pressable>
          <Pressable>3</Pressable>
        </View>{" "}
        <View>
          <Pressable>0</Pressable>
          <Pressable>.</Pressable>
          <Pressable>Backspace Icon</Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    color: "black",
  },
});
