import { Pressable, Text } from "react-native";

export default function Button({
  handlePress,
  text = "Click",
  color = "#80ed99",
  disabledColor = "#e3e3e3",
  isDisabled = false,
}: {
  handlePress: () => void;
  text?: string;
  color?: string;
  disabledColor?: string;
  isDisabled?: boolean;
}) {
  return (
    <>
      <Pressable
        onPress={handlePress}
        disabled={isDisabled}
        style={isDisabled ? { backgroundColor: disabledColor } : { backgroundColor: color }}
        className={
          isDisabled
            ? "border-gray-600 rounded-md px-4 py-1 border-2"
            : "border-gray-800 rounded-md px-4 py-1 border-2"
        }
      >
        <Text
          className={
            isDisabled ? "text-gray-500 text-xl font-medium" : "text-gray-800 text-xl font-medium"
          }
        >
          {text}
        </Text>
      </Pressable>
    </>
  );
}
