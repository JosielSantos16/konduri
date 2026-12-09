import styled from 'styled-components/native';
import { Texto } from '../../styles/TextoEscalavel';

export const GoogleButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: #FFFFFF;
  border-width: 1px;
  border-color: #DADCE0;
  border-radius: 12px;
  min-height: 52px;
  margin-bottom: 12px;
  elevation: 1;
`;

export const GoogleButtonText = styled(Texto)`
  font-size: 15px;
  font-weight: 600;
  color: #3C4043;
  margin-left: 10px;
`;