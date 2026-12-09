import styled from 'styled-components/native';
import { Texto } from '../../../styles/TextoEscalavel';

export const TotalCard = styled.View`
  background-color: #1A1A1A;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  elevation: 2;
`;

export const TotalLabel = styled(Texto)`
  font-size: 12px;
  font-weight: bold;
  color: #9E9E9E;
  letter-spacing: 0.8px;
  margin-bottom: 5px;
`;

export const TotalValue = styled(Texto)`
  font-size: 32px;
  font-weight: bold;
  color: #8A6A00;
  margin-bottom: 15px;
`;

export const TotalDivider = styled.View`
  height: 1px;
  background-color: #333333;
  margin-bottom: 12px;
`;

export const TotalDetails = styled(Texto)`
  font-size: 12px;
  color: #C4C4BE;
`;