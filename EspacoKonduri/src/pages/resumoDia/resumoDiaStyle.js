import styled from 'styled-components/native';
import { Texto } from '../../styles/TextoEscalavel';

export const Container = styled.View`
  flex: 1;
  background-color: #FAFAF7;
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
  padding-horizontal: 20px;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  padding-top: 15px;
  padding-bottom: 20px;
`;

export const BackButton = styled.TouchableOpacity`
  margin-right: 12px;
`;

export const HeaderTitles = styled.View``;

export const HeaderTitle = styled(Texto)`
  font-size: 19px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const HeaderSubtitle = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  margin-top: 2px;
`;

export const TotalCard = styled.View`
  background-color: #FFD000;
  border-radius: 18px;
  padding: 20px;
  margin-bottom: 16px;
  elevation: 3;
`;

export const TotalCardHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
`;

export const TotalLabel = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
  letter-spacing: 0.8px;
  margin-left: 8px;
`;

export const TotalValue = styled(Texto)`
  font-size: 32px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const StatsRow = styled.View`
  flex-direction: row;
  margin-bottom: 20px;
`;

export const StatCard = styled.View`
  flex: 1;
  background-color: ${(props) => props.bg || '#FFFFFF'};
  border-radius: 14px;
  padding: 14px;
  margin-horizontal: 4px;
  border-width: 1px;
  border-color: #E6E6E0;
`;

export const StatLabel = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: ${(props) => props.color || '#6B6B6B'};
  margin-bottom: 4px;
  letter-spacing: 0.3px;
`;

export const StatValue = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.valueColor || '#1A1A1A'};
`;

export const SectionTitle = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
  margin-bottom: 10px;
  margin-top: 4px;
`;

export const EmptyState = styled.View`
  align-items: center;
  padding: 30px 20px;
  background-color: #FFFFFF;
  border-radius: 14px;
  border-width: 1px;
  border-color: #E6E6E0;
`;

export const EmptyStateText = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  text-align: center;
  margin-top: 8px;
`;

export const CommissionCard = styled.View`
  background-color: #FFFFFF;
  border-radius: 18px;
  padding: 20px;
  margin-top: 24px;
  margin-bottom: 20px;
  border-width: 1px;
  border-color: #E6E6E0;
`;

export const CommissionTitle = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #1A1A1A;
  margin-bottom: 4px;
`;

export const CommissionSubtitle = styled(Texto)`
  font-size: 12px;
  color: #6B6B6B;
  margin-bottom: 16px;
`;



export const CommissionResultBox = styled.View`
  background-color: #FFF7D1;
  border-radius: 12px;
  padding: 16px;
  align-items: center;
`;

export const CommissionResultLabel = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: #6B5300;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
`;

export const CommissionResultValue = styled(Texto)`
  font-size: 28px;
  font-weight: bold;
  color: #6B5300;
`;

export const LogoutButton = styled.TouchableOpacity`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  border-width: 1.5px;
  border-color: #C0392B;
  border-radius: 12px;
  min-height: 52px;
  margin-bottom: 30px;
`;

export const LogoutButtonText = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #C0392B;
  margin-left: 8px;
  letter-spacing: 0.5px;
`;

export const DateSelectorButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  background-color: #FFFFFF;
  border-width: 1px;
  border-color: #E6E6E0;
  border-radius: 12px;
  padding: 10px 14px;
  margin-bottom: 16px;
  align-self: flex-start;
`;

export const DateSelectorText = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
  margin-horizontal: 6px;
`;

export const StatusBox = styled.View`
  background-color: ${(props) => (props.definida ? '#E6F4EA' : '#F1F1EB')};
  border-radius: 10px;
  padding: 12px;
  flex-direction: row;
  align-items: center;
`;

export const StatusText = styled(Texto)`
  flex: 1;
  font-size: 12px;
  color: ${(props) => (props.definida ? '#2E5A1E' : '#6B6B6B')};
  margin-left: 8px;
  line-height: 16px;
`;