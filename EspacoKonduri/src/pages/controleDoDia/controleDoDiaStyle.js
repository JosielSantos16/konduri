import styled from 'styled-components/native';
import { Texto } from '../../styles/TextoEscalavel';

export const Container = styled.View`
  flex: 1;
  background-color: #FAFAF7;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
`;

export const HeaderLeft = styled.View`
  flex-direction: row;
  align-items: center;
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

export const HeaderDate = styled(Texto)`
  font-size: 13px;
  color: #1A1A1A;
  font-weight: bold;
  margin-top: 2px;
`;

export const UserBadge = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #E6F4EA;
  padding-horizontal: 10px;
  padding-vertical: 7px;
  border-radius: 16px;
`;

export const UserBadgeText = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
  margin-left: 6px;
`;

export const SectionHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: 20px;
  margin-bottom: 12px;
  margin-top: 8px;
`;

export const SectionTitle = styled(Texto)`
  font-size: 12px;
  font-weight: bold;
  color: #6B6B6B;
  letter-spacing: 0.5px;
`;

export const ProductsList = styled.ScrollView`
  flex: 1;
  padding-horizontal: 20px;
`;

export const EmptyState = styled.View`
  align-items: center;
  padding: 40px 20px;
`;

export const EmptyStateText = styled(Texto)`
  font-size: 14px;
  color: #6B6B6B;
  text-align: center;
  margin-top: 10px;
`;

export const FecharCaixaButton = styled.TouchableOpacity`
  background-color: #1A1A1A;
  border-radius: 12px;
  min-height: 52px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin: 16px 20px 24px 20px;
`;

export const FecharCaixaButtonText = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #FFFFFF;
  letter-spacing: 0.5px;
  margin-left: 8px;
`;

export const FAB = styled.TouchableOpacity`
  position: absolute;
  bottom: 100px;
  right: 20px;
  width: 60px;
  height: 60px;
  border-radius: 30px;
  background-color: #1A1A1A;
  justify-content: center;
  align-items: center;
  elevation: 6;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.3;
  shadow-radius: 6px;
`;

export const FABLabel = styled(Texto)`
  position: absolute;
  bottom: 168px;
  right: 20px;
  background-color: #1A1A1A;
  color: #FFFFFF;
  font-size: 11px;
  font-weight: bold;
  padding: 6px 10px;
  border-radius: 8px;
  overflow: hidden;
`;