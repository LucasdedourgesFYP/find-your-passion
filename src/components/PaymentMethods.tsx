import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';

import { useTheme } from '@/hooks/useTheme';

interface PaymentMethodsProps {
  selectedMethod: string | null;
  onSelectMethod: (method: string) => void;
}

export function PaymentMethods({ selectedMethod, onSelectMethod }: PaymentMethodsProps) {
  const { colors } = useTheme();

  const paymentMethods = [
    {
      id: 'card',
      name: 'Carte bancaire',
      icon: '💳',
      description: 'Visa, Mastercard, American Express',
    },
    {
      id: 'apple_pay',
      name: 'Apple Pay',
      icon: '🍎',
      description: 'Paiement sécurisé avec Touch ID',
      available: false, // Would check availability
    },
    {
      id: 'google_pay',
      name: 'Google Pay',
      icon: '🔵',
      description: 'Paiement rapide et sécurisé',
      available: false, // Would check availability
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: '🔷',
      description: 'Paiement avec votre compte PayPal',
    },
  ];

  return (
    <View>
      {paymentMethods.map((method) => (
        <TouchableOpacity
          key={method.id}
          onPress={() => !method.available && onSelectMethod(method.id)}
          disabled={method.available}
          className={`mb-3 p-4 rounded-lg border ${
            selectedMethod === method.id
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800'
          } ${method.available ? 'opacity-50' : ''}`}
        >
          <View className="flex-row items-center">
            <Text className="text-2xl mr-4">{method.icon}</Text>
            
            <View className="flex-1">
              <Text className="font-semibold text-neutral-900 dark:text-white">
                {method.name}
              </Text>
              <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                {method.description}
              </Text>
            </View>
            
            <View
              className={`w-5 h-5 rounded-full border-2 ${
                selectedMethod === method.id
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-neutral-400'
              } items-center justify-center`}
            >
              {selectedMethod === method.id && (
                <View className="w-2 h-2 bg-white rounded-full" />
              )}
            </View>
          </View>
          
          {method.available && (
            <Text className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
              Bientôt disponible
            </Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}
