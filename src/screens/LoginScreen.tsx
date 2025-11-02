import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, Lock, Eye, EyeOff, ChevronLeft } from 'lucide-react-native';

import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/stores/authStore';

export default function LoginScreen() {
  const { colors } = useTheme();
  const { login, loginWithGoogle, loginWithApple, isLoading } = useAuthStore();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await login(email, password);
      // Navigation will be handled by auth provider
    } catch (error) {
      Alert.alert('Erreur', 'Email ou mot de passe incorrect');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la connexion avec Google');
    }
  };

  const handleAppleLogin = async () => {
    try {
      await loginWithApple();
    } catch (error) {
      Alert.alert('Erreur', 'Échec de la connexion avec Apple');
    }
  };

  const handleMagicLink = () => {
    // Navigate to magic link screen
    // router.push('/(auth)/magic-link');
  };

  const handleRegister = () => {
    // Navigate to register screen
    // router.push('/(auth)/register');
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-900">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <TouchableOpacity
            onPress={() => {
              // Go back
              // router.back();
            }}
            className="mb-6"
          >
            <ChevronLeft size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
          
          <Text className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Bon retour !
          </Text>
          <Text className="text-neutral-600 dark:text-neutral-400">
            Connectez-vous pour continuer votre aventure
          </Text>
        </View>

        {/* Login Form */}
        <View className="px-6">
          {/* Email Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-neutral-900 dark:text-white mb-2">
              Email
            </Text>
            <View className="relative">
              <View className="absolute left-3 top-1/2 -translate-y-1/2">
                <Mail size={20} color={colors.neutral[500]} />
              </View>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Entrez votre email"
                keyboardType="email-address"
                autoCapitalize="none"
                className="pl-12 pr-4 py-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg text-neutral-900 dark:text-white"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="mb-6">
            <Text className="text-sm font-medium text-neutral-900 dark:text-white mb-2">
              Mot de passe
            </Text>
            <View className="relative">
              <View className="absolute left-3 top-1/2 -translate-y-1/2">
                <Lock size={20} color={colors.neutral[500]} />
              </View>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Entrez votre mot de passe"
                secureTextEntry={!showPassword}
                className="pl-12 pr-12 py-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg text-neutral-900 dark:text-white"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeOff size={20} color={colors.neutral[500]} />
                ) : (
                  <Eye size={20} color={colors.neutral[500]} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            onPress={handleMagicLink}
            className="mb-6"
          >
            <Text className="text-primary-500 text-center">
              Mot de passe oublié ?
            </Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={isLoading}
            className={`py-4 rounded-lg mb-6 ${
              isLoading
                ? 'bg-neutral-300 dark:bg-neutral-600'
                : 'bg-primary-500'
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-semibold text-center text-lg">
                Se connecter
              </Text>
            )}
          </TouchableOpacity>

          {/* Magic Link Option */}
          <TouchableOpacity
            onPress={handleMagicLink}
            className="mb-6"
          >
            <Text className="text-center text-neutral-600 dark:text-neutral-400">
              Ou connectez-vous avec un lien magique
            </Text>
          </TouchableOpacity>
        </View>

        {/* Social Login */}
        <View className="px-6">
          <View className="flex-row items-center mb-6">
            <View className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700" />
            <Text className="mx-4 text-neutral-600 dark:text-neutral-400">
              Ou continuez avec
            </Text>
            <View className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700" />
          </View>

          <View className="space-y-3">
            <TouchableOpacity
              onPress={handleGoogleLogin}
              disabled={isLoading}
              className="flex-row items-center justify-center py-4 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg"
            >
              <Text className="text-2xl mr-3">🔵</Text>
              <Text className="font-medium text-neutral-900 dark:text-white">
                Continuer avec Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleAppleLogin}
              disabled={isLoading}
              className="flex-row items-center justify-center py-4 bg-black rounded-lg"
            >
              <Text className="text-2xl mr-3">⚫</Text>
              <Text className="font-medium text-white">
                Continuer avec Apple
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Register Link */}
        <View className="px-6 py-8">
          <View className="flex-row justify-center">
            <Text className="text-neutral-600 dark:text-neutral-400">
              Pas encore de compte ?{' '}
            </Text>
            <TouchableOpacity onPress={handleRegister}>
              <Text className="text-primary-500 font-semibold">
                S'inscrire
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
