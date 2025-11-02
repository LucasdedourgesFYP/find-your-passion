import React from 'react';
import { View, Text } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

interface Step {
  id: string;
  label: string;
  icon: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  const { colors } = useTheme();

  return (
    <View className="px-4 py-6 bg-neutral-50 dark:bg-neutral-800">
      <View className="flex-row items-center justify-between">
        {steps.map((step, index) => (
          <View key={step.id} className="flex-1 flex-row items-center">
            {/* Step Circle */}
            <View
              className={`w-8 h-8 rounded-full items-center justify-center ${
                index <= currentStep
                  ? 'bg-primary-500'
                  : 'bg-neutral-300 dark:bg-neutral-600'
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  index <= currentStep ? 'text-white' : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {index + 1}
              </Text>
            </View>

            {/* Step Label */}
            <View className="ml-2">
              <Text
                className={`text-sm font-medium ${
                  index <= currentStep
                    ? 'text-primary-500'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {step.label}
              </Text>
            </View>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <View
                className={`flex-1 h-0.5 mx-4 ${
                  index < currentStep
                    ? 'bg-primary-500'
                    : 'bg-neutral-300 dark:bg-neutral-600'
                }`}
              />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
