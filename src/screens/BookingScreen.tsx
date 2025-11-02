import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, Minus, Plus, MessageCircle } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useCartStore } from '@/stores/cartStore';
import { useStripe } from '@stripe/stripe-react-native';

import { StepIndicator } from '@/components/StepIndicator';
import { PaymentMethods } from '@/components/PaymentMethods';

import type { CartItem } from '@/types';

const BOOKING_STEPS = [
  { id: 'details', label: 'Détails', icon: 'users' },
  { id: 'payment', label: 'Paiement', icon: 'credit-card' },
  { id: 'confirmation', label: 'Confirmation', icon: 'check' },
];

export default function BookingScreen({ route }: { route: any }) {
  const { colors } = useTheme();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const { getItem } = useCartStore();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [participants, setParticipants] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const activityId = route.params?.id;
  const cartItem = getItem(activityId, ''); // availabilityId would come from route params

  if (!cartItem) {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        <View className="flex-1 items-center justify-center">
          <Text className="text-neutral-600 dark:text-neutral-400">
            Réservation non trouvée
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const { activity, dateTime, price } = cartItem;
  const totalPrice = price * participants;

  const handleNextStep = () => {
    if (currentStep < BOOKING_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePayment = async () => {
    if (!selectedPaymentMethod) return;

    setIsProcessing(true);

    try {
      // Initialize payment sheet
      const { error: initError } = await initPaymentSheet({
        merchantDisplayName: "Find Your Passion",
        customerId: 'customer-id', // Get from backend
        customerEphemeralKeySecret: 'ephemeral-key', // Get from backend
        paymentIntentClientSecret: 'payment-intent', // Get from backend
        allowsDelayedPaymentMethods: true,
        defaultBillingDetails: {
          name: 'John Doe',
          email: 'john@doe.com',
          phone: '+33 6 12 34 56 78',
          address: {
            city: 'Paris',
            country: 'FR',
            line1: '123 Rue de la Paix',
            line2: 'Apt 4B',
            postalCode: '75002',
            state: 'Île-de-France',
          },
        },
      });

      if (initError) {
        console.error('Payment sheet init error:', initError);
        setIsProcessing(false);
        return;
      }

      // Present payment sheet
      const { error: paymentError } = await presentPaymentSheet();

      if (paymentError) {
        console.error('Payment error:', paymentError);
        setIsProcessing(false);
        return;
      }

      // Payment successful, proceed to confirmation
      handleNextStep();
    } catch (error) {
      console.error('Payment processing error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <View className="px-4 py-6">
            {/* Activity Summary */}
            <View className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 mb-6">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                {activity.title}
              </Text>
              <Text className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                avec {activity.host.name}
              </Text>
              
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                  {formatDate(dateTime)} à {formatTime(dateTime)}
                </Text>
                <Text className="text-lg font-bold text-primary-500">
                  {totalPrice}€
                </Text>
              </View>
            </View>

            {/* Participants */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
                Nombre de participants
              </Text>
              
              <View className="flex-row items-center justify-between bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                <Text className="text-neutral-600 dark:text-neutral-400">
                  Participants
                </Text>
                
                <View className="flex-row items-center">
                  <TouchableOpacity
                    onPress={() => setParticipants(Math.max(1, participants - 1))}
                    className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-full items-center justify-center"
                  >
                    <Minus size={16} color={colors.neutral[600]} />
                  </TouchableOpacity>
                  
                  <Text className="mx-4 text-xl font-semibold text-neutral-900 dark:text-white">
                    {participants}
                  </Text>
                  
                  <TouchableOpacity
                    onPress={() => setParticipants(Math.min(activity.capacity, participants + 1))}
                    className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-full items-center justify-center"
                  >
                    <Plus size={16} color={colors.neutral[600]} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Special Requests */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
                Demandes spéciales (optionnel)
              </Text>
              
              <TextInput
                value={specialRequests}
                onChangeText={setSpecialRequests}
                placeholder="Des allergies, des préférences alimentaires, etc."
                multiline
                numberOfLines={4}
                className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 text-neutral-900 dark:text-white"
                style={{ textAlignVertical: 'top' }}
              />
            </View>

            {/* Price Breakdown */}
            <View className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
              <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
                Récapitulatif
              </Text>
              
              <View className="flex-row justify-between mb-2">
                <Text className="text-neutral-600 dark:text-neutral-400">
                  {activity.title}
                </Text>
                <Text className="text-neutral-900 dark:text-white">
                  {price}€ × {participants}
                </Text>
              </View>
              
              {specialRequests && (
                <View className="flex-row justify-between mb-2">
                  <Text className="text-neutral-600 dark:text-neutral-400">
                    Demandes spéciales
                  </Text>
                  <Text className="text-neutral-900 dark:text-white">
                    Inclus
                  </Text>
                </View>
              )}
              
              <View className="border-t border-neutral-200 dark:border-neutral-700 pt-2 mt-2">
                <View className="flex-row justify-between">
                  <Text className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Total
                  </Text>
                  <Text className="text-lg font-bold text-primary-500">
                    {totalPrice}€
                  </Text>
                </View>
              </View>
            </View>
          </View>
        );

      case 1:
        return (
          <View className="px-4 py-6">
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
              Méthode de paiement
            </Text>
            
            <PaymentMethods
              selectedMethod={selectedPaymentMethod}
              onSelectMethod={setSelectedPaymentMethod}
            />
            
            {selectedPaymentMethod && (
              <TouchableOpacity
                onPress={handlePayment}
                disabled={isProcessing}
                className={`mt-6 py-4 rounded-lg ${
                  isProcessing
                    ? 'bg-neutral-300 dark:bg-neutral-600'
                    : 'bg-primary-500'
                }`}
              >
                <Text className="text-white font-semibold text-center">
                  {isProcessing ? 'Traitement...' : 'Payer maintenant'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        );

      case 2:
        return (
          <View className="px-4 py-6 items-center">
            <View className="w-20 h-20 bg-green-500 rounded-full items-center justify-center mb-6">
              <Text className="text-white text-2xl">✓</Text>
            </View>
            
            <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
              Réservation confirmée !
            </Text>
            
            <Text className="text-neutral-600 dark:text-neutral-400 text-center mb-6">
              Votre réservation pour "{activity.title}" a été confirmée. Vous recevrez un email de confirmation.
            </Text>
            
            <View className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 mb-6 w-full">
              <Text className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                Détails de la réservation
              </Text>
              <Text className="text-neutral-900 dark:text-white">
                {formatDate(dateTime)} à {formatTime(dateTime)}
              </Text>
              <Text className="text-neutral-900 dark:text-white">
                {participants} {participants > 1 ? 'participants' : 'participant'}
              </Text>
              <Text className="text-lg font-bold text-primary-500 mt-2">
                Total : {totalPrice}€
              </Text>
            </View>
            
            <TouchableOpacity
              onPress={() => {
                // Navigate to bookings
                // router.replace('/(tabs)/bookings');
              }}
              className="bg-primary-500 py-4 rounded-lg w-full"
            >
              <Text className="text-white font-semibold text-center">
                Voir mes réservations
              </Text>
            </TouchableOpacity>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
        {/* Header */}
        <View className="px-4 py-4 border-b border-neutral-200 dark:border-neutral-700">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={currentStep === 0 ? () => {
                // Go back
                // router.back();
              } : handlePreviousStep}
              className="mr-4"
            >
              <ChevronLeft size={24} color={colors.neutral[600]} />
            </TouchableOpacity>
            
            <Text className="text-lg font-semibold text-neutral-900 dark:text-white">
              Réservation
            </Text>
          </View>
        </View>

        {/* Step Indicator */}
        <StepIndicator
          steps={BOOKING_STEPS}
          currentStep={currentStep}
        />

        {/* Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {renderStepContent()}
        </ScrollView>

        {/* Next Button */}
        {currentStep < 2 && (
          <View className="px-4 py-4 border-t border-neutral-200 dark:border-neutral-700">
            <TouchableOpacity
              onPress={handleNextStep}
              disabled={currentStep === 0 && !selectedAvailability}
              className={`py-4 rounded-lg ${
                currentStep === 0 && !selectedAvailability
                  ? 'bg-neutral-300 dark:bg-neutral-600'
                  : 'bg-primary-500'
              }`}
            >
              <Text className="text-white font-semibold text-center">
                {currentStep === 0 ? 'Continuer' : 'Confirmer la réservation'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
