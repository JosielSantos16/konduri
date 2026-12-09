import styled from 'styled-components/native';
import { Texto, CampoTexto } from '../../styles/TextoEscalavel';

export const Container = styled.View`
  flex: 1;
  background-color: #FAFAF7;
`;

export const ProductList = styled.FlatList`
  flex: 1;
  padding-horizontal: 15px;
`;

export const SearchContainer = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 12px;
  border-width: 1px;
  border-color: #E6E6E0;
  padding-horizontal: 14px;
  height: 46px;
  margin-horizontal: 20px;
  margin-bottom: 15px;
`;

export const SearchInput = styled(CampoTexto)`
  flex: 1;
  font-size: 14px;
  color: #1A1A1A;
  margin-left: 8px;
`;

export const ClearSearchButton = styled.TouchableOpacity`
  padding: 4px;
`;

export const EmptyState = styled.View`
  align-items: center;
  padding: 60px 20px;
`;

export const EmptyStateText = styled(Texto)`
  font-size: 14px;
  color: #6B6B6B;
  text-align: center;
  margin-top: 10px;
`;

export const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const ClosedBanner = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #FDEDEC;
  border-width: 1px;
  border-color: #F5B7B1;
  border-radius: 12px;
  padding: 12px 14px;
  margin-horizontal: 20px;
  margin-bottom: 15px;
`;

export const ClosedBannerText = styled(Texto)`
  flex: 1;
  font-size: 12px;
  font-weight: bold;
  color: #C0392B;
  margin-left: 8px;
`;

export const SummaryButton = styled.TouchableOpacity`
  margin-left: 10px;
`;