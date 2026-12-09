import React from 'react';
import { Text, TextInput } from 'react-native';

// Quando o celular está com "Tamanho da fonte" aumentado nas configurações do
// Android, o texto cresce sem limite e estoura os cards (ex.: "Dinheir/o").
// Respeitamos a preferência do usuário até 20% maior que o normal; acima
// disso o texto para de crescer para o layout continuar cabendo na tela.
export const LIMITE_ESCALA_FONTE = 1.2;

export const Texto = React.forwardRef(function Texto(props, ref) {
  return <Text ref={ref} maxFontSizeMultiplier={LIMITE_ESCALA_FONTE} {...props} />;
});

export const CampoTexto = React.forwardRef(function CampoTexto(props, ref) {
  return <TextInput ref={ref} maxFontSizeMultiplier={LIMITE_ESCALA_FONTE} {...props} />;
});
