import styled from 'styled-components/native';
import { Texto, CampoTexto } from '../../styles/TextoEscalavel';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: #FAFAF7;
`;

export const Header = styled.View`
  padding: 20px 20px 10px 20px;
`;

export const Title = styled(Texto)`
  font-size: 24px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const Subtitle = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  margin-bottom: 15px;
`;

export const SearchContainer = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 14px;
  border-width: 1px;
  border-color: #E6E6E0;
  padding-horizontal: 14px;
  height: 50px;
  margin-bottom: 10px;
`;

export const SearchInput = styled(CampoTexto)`
  flex: 1;
  font-size: 15px;
  color: #1A1A1A;
  margin-left: 10px;
`;

export const StockList = styled.FlatList`
  padding-horizontal: 20px;
`;

export const StockCard = styled.View`
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  border-width: 1px;
  border-color: #E6E6E0;
  elevation: 1;
`;

export const StockInfo = styled.View`
  flex-direction: column;
  flex: 1;
`;

export const StockItemTitle = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
  margin-bottom: 6px;
`;

export const StockDetailsRow = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const StockQuantityText = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #6B6B6B;
  margin-right: 8px;
`;

export const StatusBadge = styled.View`
  padding-horizontal: 8px;
  padding-vertical: 2px;
  border-radius: 8px;
  background-color: ${props => {
    if (props.status === 'ok') return '#E8F8F5';
    if (props.status === 'baixo') return '#FFF7D1';
    return '#FDEDEC';
  }};
`;

export const StatusText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: ${props => {
    if (props.status === 'ok') return '#16A085';
    if (props.status === 'baixo') return '#8A6A00';
    return '#E74C3C';
  }};
`;

export const StockActions = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const ActionButtonMinus = styled.TouchableOpacity`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: #F1F1EB;
  justify-content: center;
  align-items: center;
  margin-right: 8px;
`;

export const ActionButtonPlus = styled.TouchableOpacity`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: #1A1A1A;
  justify-content: center;
  align-items: center;
`;

export const BottomNavBar = styled.View`
  flex-direction: row;
  background-color: #FFFFFF;
  border-top-width: 1px;
  border-top-color: #E6E6E0;
  padding-vertical: 10px;
  padding-horizontal: 10px;
  justify-content: space-around;
  align-items: center;
  elevation: 10;
`;

export const NavItem = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  flex: 1;
`;

export const NavText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: ${props => (props.active ? '#8A6A00' : '#6B6B6B')};
  margin-top: 4px;
`;

export const EmptyState = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 40px;
`;

export const EmptyStateText = styled(Texto)`
  font-size: 14px;
  color: #6B6B6B;
  text-align: center;
  margin-top: 12px;
`;