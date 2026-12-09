import styled from 'styled-components/native';
import { Texto } from '../../../styles/TextoEscalavel';

export const Overlay = styled.TouchableOpacity`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  padding: 30px;
`;

export const Content = styled.View`
  background-color: #FFFFFF;
  border-radius: 20px;
  padding: 20px;
  width: 100%;
  max-width: 340px;
  max-height: 100%;
`;

export const CloseButton = styled.TouchableOpacity`
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 1;
`;

export const ImagemGrande = styled.Image`
  width: 100%;
  height: 180px;
  border-radius: 14px;
  background-color: #F1F1EB;
  margin-bottom: 16px;
`;

export const ImagemPlaceholder = styled.View`
  width: 100%;
  height: 180px;
  border-radius: 14px;
  background-color: #F1F1EB;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
`;

export const Titulo = styled(Texto)`
  font-size: 18px;
  font-weight: bold;
  color: #1A1A1A;
  margin-bottom: 4px;
`;

export const Preco = styled(Texto)`
  font-size: 20px;
  font-weight: bold;
  color: #6B5300;
  margin-bottom: 16px;
`;

export const InfoRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-vertical: 8px;
  border-top-width: 1px;
  border-top-color: #F1F1EB;
`;

export const InfoLabel = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
`;

export const InfoValue = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const Observacoes = styled(Texto)`
  font-size: 12px;
  color: #6B5300;
  margin-top: 12px;
  font-style: italic;
`;