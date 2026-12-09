import styled from 'styled-components/native';
import { Texto } from '../../styles/TextoEscalavel';

export const Container = styled.View`
  flex: 1;
  background-color: #FAFAF7;
`;

export const Header = styled.View`
  padding: 20px 20px 10px 20px;
`;

export const Title = styled(Texto)`
  font-size: 22px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const Subtitle = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  margin-top: 2px;
`;

export const List = styled.ScrollView`
  flex: 1;
  padding-horizontal: 20px;
`;

export const PedidoCard = styled.View`
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 14px;
  border-width: 1px;
  border-color: #E6E6E0;
`;

export const PedidoHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const PedidoData = styled(Texto)`
  font-size: 12px;
  color: #6B6B6B;
`;

export const StatusBadge = styled.View`
  background-color: ${(props) => STATUS_CORES[props.status]?.bg || '#F1F1EB'};
  padding-horizontal: 10px;
  padding-vertical: 4px;
  border-radius: 10px;
`;

export const StatusBadgeText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: ${(props) => STATUS_CORES[props.status]?.text || '#6B6B6B'};
`;

export const STATUS_CORES = {
  pendente: { bg: '#FFF7D1', text: '#6B5300' },
  aceito: { bg: '#E8F4FD', text: '#1A73C0' },
  preparando: { bg: '#FFF7D1', text: '#6B5300' },
  pronto: { bg: '#E6F4EA', text: '#2E5A1E' },
  entregue: { bg: '#F1F1EB', text: '#6B6B6B' },
  cancelado: { bg: '#FDEDEC', text: '#C0392B' },
};

export const ItemRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-vertical: 4px;
`;

export const ItemName = styled(Texto)`
  font-size: 13px;
  color: #1A1A1A;
  flex: 1;
`;

export const ItemQtyPrice = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #6B6B6B;
`;

export const TotalRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  margin-top: 8px;
  border-top-width: 1px;
  border-top-color: #F1F1EB;
`;

export const TotalLabel = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const TotalValue = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: #6B5300;
`;

export const EmptyState = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
`;

export const EmptyStateText = styled(Texto)`
  font-size: 14px;
  color: #6B6B6B;
  text-align: center;
  margin-top: 10px;
`;

export const CancelButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: #C0392B;
  border-radius: 10px;
  padding-vertical: 8px;
  margin-top: 10px;
`;

export const CancelButtonText = styled(Texto)`
  font-size: 12px;
  font-weight: bold;
  color: #C0392B;
  margin-left: 6px;
`;

export const PagamentoBadge = styled.View`
  background-color: ${(props) => (props.pago ? '#E6F4EA' : '#FDEDEC')};
  padding-horizontal: 8px;
  padding-vertical: 3px;
  border-radius: 8px;
  align-self: flex-start;
  margin-top: 8px;
  flex-direction: row;
  align-items: center;
`;

export const PagamentoBadgeText = styled(Texto)`
  font-size: 10px;
  font-weight: bold;
  color: ${(props) => (props.pago ? '#2E5A1E' : '#C0392B')};
  margin-left: 4px;
`;

export const ItemImage = styled.Image`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #F1F1EB;
  margin-right: 10px;
`;

export const ItemImagePlaceholder = styled.View`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #F1F1EB;
  margin-right: 10px;
  justify-content: center;
  align-items: center;
`;

export const RefazerButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: #FFD000;
  border-radius: 10px;
  padding-vertical: 10px;
  margin-top: 10px;
`;

export const RefazerButtonText = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
  margin-left: 6px;
`;

export const SwipeDeleteContainer = styled.View`
  background-color: #C0392B;
  border-radius: 16px;
  justify-content: center;
  align-items: flex-end;
  padding-right: 24px;
  margin-bottom: 14px;
`;

export const SwipeDeleteText = styled(Texto)`
  color: #FFFFFF;
  font-weight: bold;
  font-size: 13px;
  margin-top: 4px;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 20px 20px 10px 20px;
`;

export const ClearAllButton = styled.TouchableOpacity`
  padding: 6px 10px;
`;

export const ClearAllButtonText = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #C0392B;
`;