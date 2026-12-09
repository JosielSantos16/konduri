import styled from 'styled-components/native';
import { Texto } from '../../../styles/TextoEscalavel';

export const Overlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.4);
  justify-content: flex-end;
`;

export const ModalContent = styled.View`
  background-color: #FFFFFF;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  padding: 20px;
  max-height: 75%;
`;

export const ModalHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const ModalTitle = styled(Texto)`
  font-size: 18px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const CloseButton = styled.TouchableOpacity`
  padding: 4px;
`;

export const ItemRow = styled.View`
  flex-direction: row;
  align-items: center;
  padding-vertical: 12px;
  border-bottom-width: 1px;
  border-bottom-color: #F1F1EB;
`;

export const ItemImage = styled.Image`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background-color: #F1F1EB;
  margin-right: 12px;
`;

export const ItemInfo = styled.View`
  flex: 1;
`;

export const ItemTitle = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const ItemPrice = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  margin-top: 2px;
`;

export const ItemQtyControls = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #F4F1E6;
  border-radius: 14px;
  padding: 2px;
  margin-right: 10px;
`;

export const QtyButton = styled.TouchableOpacity`
  width: 26px;
  height: 26px;
  border-radius: 13px;
  justify-content: center;
  align-items: center;
`;

export const QtyText = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #1A1A1A;
  margin-horizontal: 8px;
  min-width: 16px;
  text-align: center;
`;

export const RemoveButton = styled.TouchableOpacity`
  padding: 6px;
`;

export const ItemSubtotal = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #6B5300;
  min-width: 70px;
  text-align: right;
`;

export const TotalRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  margin-top: 8px;
`;

export const TotalLabel = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const TotalValue = styled(Texto)`
  font-size: 22px;
  font-weight: bold;
  color: #6B5300;
`;

export const ProceedButton = styled.TouchableOpacity`
  background-color: #1A1A1A;
  border-radius: 12px;
  min-height: 52px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 16px;
`;

export const ProceedButtonText = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: #FFFFFF;
  margin-left: 8px;
`;