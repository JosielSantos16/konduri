import styled from 'styled-components/native';
import { Texto, CampoTexto } from '../../../styles/TextoEscalavel';

export const Overlay = styled.KeyboardAvoidingView`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.4);
  justify-content: center;
  padding: 24px;
`;

// Rolável: em telas pequenas ou com fonte aumentada o formulário não cabe
// inteiro e o botão de salvar ficava escondido. Também usado pelo modal de saída.
export const Content = styled.ScrollView.attrs({
  contentContainerStyle: { padding: 20 },
  keyboardShouldPersistTaps: 'handled',
  showsVerticalScrollIndicator: false,
})`
  background-color: #FFFFFF;
  border-radius: 20px;
  flex-grow: 0;
  flex-shrink: 1;
`;

export const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

export const Title = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const ProdutoNome = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  margin-bottom: 16px;
`;

export const Label = styled(Texto)`
  font-size: 12px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 6px;
`;

export const Input = styled(CampoTexto)`
  background-color: #FAFAF7;
  border-radius: 12px;
  border-width: 1px;
  border-color: ${(props) => (props.hasError ? '#C0392B' : '#E6E6E0')};
  padding: 12px 14px;
  font-size: 14px;
  color: #1A1A1A;
  margin-bottom: 4px;
`;

export const ErrorText = styled(Texto)`
  font-size: 12px;
  color: #C0392B;
  margin-bottom: 8px;
`;

export const Campo = styled.View`
  margin-bottom: 10px;
`;

export const PreviewBox = styled.View`
  background-color: #FFF7D1;
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 16px;
`;

export const PreviewRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 4px;
`;

export const PreviewLabel = styled(Texto)`
  font-size: 12px;
  color: #6B6B6B;
`;

export const PreviewValue = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const SaveButton = styled.TouchableOpacity`
  background-color: #FFD000;
  border-radius: 12px;
  min-height: 48px;
  justify-content: center;
  align-items: center;
  opacity: ${(props) => (props.disabled ? 0.6 : 1)};
`;

export const SaveButtonText = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #1A1A1A;
`;
