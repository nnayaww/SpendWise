import React from "react";
import { TouchableOpacity, Text } from "react-native";
import tw from "twrnc";

interface SegmentedButtonProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

const SegmentedButton: React.FC<SegmentedButtonProps> = ({ label, selected, onPress }) => {
  return (
    <TouchableOpacity
      style={tw.style(
        `flex-1 rounded-lg justify-center items-center p-2`,
        selected ? "bg-white shadow text-gray-900" : "text-gray-500"
      )}
      onPress={onPress}
    >
      <Text>{label}</Text>
    </TouchableOpacity>
  );
};

export default SegmentedButton;
