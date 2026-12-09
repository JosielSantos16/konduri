import styled from "styled-components/native";
import { Texto } from '../../../styles/TextoEscalavel';

export const DividerRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-vertical: 16px;
`;

export const DividerLine = styled.View`
  flex: 1;
  height: 1px;
  background-color: #E6E6E0;
`;

export const DividerText = styled(Texto)`
  font-size: 12px;
  color: #9E9E9E;
  margin-horizontal: 10px;
`;