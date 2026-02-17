import { Text } from "react-native";

export default function ClockDisplay({
  hrs = 0,
  mins = 0,
  secs = 0,
}: {
  hrs?: number;
  mins?: number;
  secs?: number;
}) {
  return (
    <>
      <Text className="text-[#1d3557] text-7xl font-semibold my-12">
        <Text>{hrs < 10 ? "0" + hrs : hrs}</Text>
        <Text>:</Text>
        <Text>{mins < 10 ? "0" + mins : mins}</Text>
        <Text>:</Text>
        <Text>{secs < 10 ? "0" + secs : secs}</Text>
      </Text>
    </>
  );
}
