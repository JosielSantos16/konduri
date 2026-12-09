import styled from 'styled-components/native';
import { Texto } from '../../../styles/TextoEscalavel';

export const SaleCard = styled.TouchableOpacity`
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 14px 16px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  border-width: 1px;
  border-color: #E6E6E0;
  elevation: 1;
`;

export const SaleLeft = styled.View`
  flex-direction: row;
  align-items: center;
  flex: 1;
`;

export const SaleRight = styled.View`
  flex-direction: row;
  align-items: center;
  flex-shrink: 0;
`;

export const SaleIconContainer = styled.View`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #F1F1EB;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
  overflow: hidden;
`;

export const SaleProductImage = styled.Image`
  width: 44px;
  height: 44px;
`;

export const MetodoBadge = styled.View`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  background-color: ${(props) => props.bg};
  justify-content: center;
  align-items: center;
  margin-right: 6px;
`;

export const SaleInfo = styled.View`
  flex-direction: column;
  flex: 1;
`;

export const SaleTitle = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
  margin-bottom: 2px;
`;

export const SaleDetails = styled(Texto)`
  font-size: 12px;
  color: #6B6B6B;
`;

export const SalePrice = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => (props.cancelada ? '#9E9E9E' : '#1A1A1A')};
  text-decoration-line: ${(props) => (props.cancelada ? 'line-through' : 'none')};
  margin-right: 8px;
`;

export const CanceladaSelo = styled.View`
  background-color: #FDEDEC;
  border-radius: 8px;
  padding: 2px 6px;
  margin-right: 6px;
`;

export const CanceladaSeloTexto = styled(Texto)`
  font-size: 10px;
  font-weight: bold;
  color: #C0392B;
`;
