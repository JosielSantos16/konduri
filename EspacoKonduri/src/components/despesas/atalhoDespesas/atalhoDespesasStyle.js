import styled from 'styled-components/native';
import { Texto } from '../../../styles/TextoEscalavel';

export const Atalho = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 14px;
  border-width: 1px;
  border-color: #E6E6E0;
  padding: 14px;
  margin-bottom: 16px;
`;

export const IconeBox = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: #FFF7D1;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
`;

export const Textos = styled.View`
  flex: 1;
`;

export const Titulo = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const Subtitulo = styled(Texto)`
  font-size: 12px;
  color: #6B6B6B;
  margin-top: 2px;
`;
