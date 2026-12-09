import styled from "styled-components/native";
import { Texto } from '../../../styles/TextoEscalavel';

export const FooterRow = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
`;

export const FooterText = styled(Texto)`
  font-size: 14px;
  color: #6B6B6B;
`;

export const FooterLink = styled.TouchableOpacity`
  margin-left: 4px;
`;

export const FooterLinkText = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #8A6A00;
`;