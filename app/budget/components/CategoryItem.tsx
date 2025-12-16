import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import tw from "twrnc";
import { useCurrency } from "@/hooks/use-currency";

interface CategoryItemProps {
  name: string;
  icon: string;
  colorBg: string;
  colorText: string;
  spent: number;
  total: number;
}

const CategoryItem: React.FC<CategoryItemProps> = ({
  name,
  icon,
  colorBg,
  colorText,
  spent,
  total,
}) => {
  const { format } = useCurrency();
  const spentPercent = Math.min((spent / total) * 100, 100);

  // Dynamic progress bar color
  let progressColor = colorText.replace("text", "bg"); // default
  if (spentPercent >= 100) progressColor = "bg-red-500";
  else if (spentPercent >= 75) progressColor = "bg-orange-500";
  else progressColor = "bg-blue-600";

  return (
    <View style={tw`flex-row items-center gap-4 bg-white p-3 rounded-xl shadow mb-3`}>
      <View style={tw.style(`w-12 h-12 rounded-full justify-center items-center`, colorBg)}>
        <MaterialIcons name={icon as any} size={24} color="#000" />
      </View>
      <View style={tw`flex-1`}>
        <View style={tw`flex-row justify-between`}>
          <Text style={tw`text-gray-900 font-medium`}>{name}</Text>
          <Text style={tw.style(`text-sm font-medium`, spent > total ? "text-red-500" : "text-gray-500")}>
            {format(spent)} / {format(total)}
          </Text>
        </View>
        <View style={tw`h-1.5 bg-gray-200 rounded-full mt-1`}>
          <View
            style={tw.style(`h-1.5 rounded-full`, progressColor, `w-[${spentPercent}%]`)}
          />
        </View>
      </View>
    </View>
  );
};

export default CategoryItem;
