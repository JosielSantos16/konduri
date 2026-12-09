import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Tela com conteúdo centralizado que vira rolável quando não cabe.
// Em celulares de tela menor, ou com fonte/zoom do Android aumentados, o
// conteúdo passava da altura da tela e os botões do fim ficavam inacessíveis.
export default function TelaRolavel({
  children,
  style,
  espacamento = 24,
  centralizarHorizontal = false,
  contentContainerStyle,
  ...rest
}) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={[{ flex: 1 }, style]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          {
            flexGrow: 1,
            justifyContent: 'center',
            paddingHorizontal: espacamento,
            paddingTop: insets.top + espacamento,
            paddingBottom: insets.bottom + espacamento,
          },
          centralizarHorizontal && { alignItems: 'center' },
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        {...rest}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
