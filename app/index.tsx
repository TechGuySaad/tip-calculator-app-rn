import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Bill amount */}
      <View style={styles.amount}>
        <Text>BILL AMOUNT</Text>
        <Text>42.27</Text>
      </View>
      {/* Tip Calculations */}
      <View style={styles.tipContainer}>
        <View>
          <Text>15%</Text>
          <Text>$6.34</Text>
          <Text>$48.61</Text>
        </View>{" "}
        <View>
          <Text>18%</Text>
          <Text>$7.60</Text>
          <Text>$49.87</Text>
        </View>{" "}
        <View>
          <Text>20%</Text>
          <Text>$8.45</Text>
          <Text>$50.72</Text>
        </View>
      </View>
      {/* Keypad */}
      <View style={styles.keypad}>
        <View style={styles.keypadRow}>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
        </View>
        <View style={styles.keypadRow}>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
        </View>
        <View style={styles.keypadRow}>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
        </View>
        <View style={styles.keypadRow}>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>7</Text>
          </Pressable>
          <Pressable>
            <Text>Backspace Icon</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    height: "100%",
  },
  amount: { flexDirection: "column" },
  tipContainer: {
    flexDirection: "row",
  },

  keypad: {
    display: "flex",
    flexDirection: "column",
  },
  keypadRow: { flexDirection: "row" },
  button: {
    color: "black",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
