import React from "react";
import { View, Text } from "react-native";
import tw from "twrnc";

import { useCurrency } from "@/hooks/use-currency";

interface BudgetCardProps {
  total: number;
  spent: number;
}

const BudgetCard: React.FC<BudgetCardProps> = ({ total, spent }) => {
  const { format } = useCurrency();
  const spentPercent = (spent / total) * 100;

  return (
    <View style={tw`bg-white p-5 rounded-xl shadow mb-6`}>
      <View style={tw`flex-row justify-between items-center`}>
        <Text style={tw`text-gray-500 text-base`}>Total Budget</Text>
        <Text style={tw`text-gray-900 text-2xl font-bold`}>
          {format(total)}
        </Text>
      </View>

      <View style={tw`h-2.5 bg-gray-200 rounded-full mt-2`}>
        <View
          style={tw.style(
            `h-2.5 rounded-full bg-blue-600`,
            `w-[${spentPercent}%]`
          )}
        />
      </View>

      <View style={tw`flex-row justify-between mt-2`}>
        <View>
          <Text style={tw`text-gray-500 text-sm`}>Spent</Text>
          <Text style={tw`text-gray-900 text-base font-medium`}>
            {format(spent)}
          </Text>
        </View>
        <View>
          <Text style={tw`text-gray-500 text-sm`}>Remaining</Text>
          <Text style={tw`text-gray-900 text-base font-medium`}>
            {format(total - spent)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BudgetCard;
