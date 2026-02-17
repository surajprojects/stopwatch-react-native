import Clock from "../components/clock";
import { Text, View } from "react-native";

export default function Home() {
  return (
    <>
      <View className="flex-1 items-center justify-center bg-[#f1faee]">
        <Text className="text-7xl font-bold text-[#1d3557]">StopWatch</Text>
        <Clock />
      </View>
    </>
  );
}
