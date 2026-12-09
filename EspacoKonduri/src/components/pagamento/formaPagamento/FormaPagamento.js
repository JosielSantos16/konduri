import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import {
  SectionTitle,
  PaymentMethodsContainer,
  MethodCard,
  MethodIconContainer,
  MethodTitle,
  MethodSubtitle,
} from './formaPagamentoStyle';

const METHODS = [
  { key: 'pix', title: 'PIX', subtitle: 'Na Maquininha', icon: 'qr-code-outline', color: '#8A6A00' },
  { key: 'cartao', title: 'Cartão', subtitle: 'Na Maquininha', icon: 'card-outline', color: '#1A73C0' },
  { key: 'dinheiro', title: 'Dinheiro', subtitle: 'Espécie em Mãos', icon: 'cash-outline', color: '#137333' },
];

export default function PaymentMethodSelector({ selected, onSelect, disabled }) {
  const handleSelect = (key) => {
    if (disabled) return;
    Haptics.selectionAsync();
    onSelect(key);
  };

  return (
    <>
      <SectionTitle>Selecione o Método de Pagamento</SectionTitle>
      <PaymentMethodsContainer>
        {METHODS.map((method) => (
          <MethodCard
            key={method.key}
            selected={selected === method.key}
            onPress={() => handleSelect(method.key)}
            disabled={disabled}
            style={{ opacity: disabled ? 0.5 : 1 }}
          >
            <MethodIconContainer>
              <Ionicons name={method.icon} size={22} color={method.color} />
            </MethodIconContainer>
            <MethodTitle numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
              {method.title}
            </MethodTitle>
            <MethodSubtitle numberOfLines={2}>{method.subtitle}</MethodSubtitle>
          </MethodCard>
        ))}
      </PaymentMethodsContainer>
    </>
  );
}