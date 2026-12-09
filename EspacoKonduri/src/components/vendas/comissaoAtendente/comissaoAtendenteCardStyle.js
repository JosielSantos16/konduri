import styled from 'styled-components/native';
import { Texto, CampoTexto } from '../../../styles/TextoEscalavel';

export const ComissaoCard = styled.View`
  background-color: #FFFFFF;
  border-radius: 14px;
  padding: 14px;
  margin-bottom: 10px;
  border-width: 1px;
  border-color: #E6E6E0;
`;

export const ComissaoHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

export const ComissaoNome = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const ComissaoBase = styled(Texto)`
  font-size: 12px;
  color: #6B6B6B;
`;

export const ComissaoInputRow = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const ComissaoInputContainer = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  background-color: #F1F1EB;
  border-radius: 10px;
  padding-horizontal: 12px;
  height: 44px;
  margin-right: 8px;
`;

export const ComissaoInput = styled(CampoTexto)`
  flex: 1;
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const ComissaoPercentSymbol = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #6B6B6B;
`;

export const ComissaoSaveButton = styled.TouchableOpacity`
  background-color: #1A1A1A;
  border-radius: 10px;
  min-height: 44px;
  padding-horizontal: 16px;
  justify-content: center;
  align-items: center;
`;

export const ComissaoSaveButtonText = styled(Texto)`
  font-size: 12px;
  font-weight: bold;
  color: #FFFFFF;
`;

export const ComissaoSavedBox = styled.View`
  background-color: #E6F4EA;
  border-radius: 10px;
  padding: 10px 12px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
`;

export const ComissaoSavedText = styled(Texto)`
  font-size: 12px;
  color: #1A1A1A;
`;

export const ComissaoSavedValue = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
`;