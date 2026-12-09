import styled from 'styled-components/native';
import { Texto } from '../../../styles/TextoEscalavel';

export const ProductCard = styled.TouchableOpacity`
  width: 48%;
  background-color: #FFFFFF;
  border-radius: 16px;
  margin-bottom: 12px;
  border-width: ${props =>
    props.semEstoque || props.selecionado || props.estoqueBaixo ? 2 : 1}px;
  border-color: ${props =>
    props.semEstoque
      ? '#C0392B'
      : props.selecionado
      ? '#333333'
      : props.estoqueBaixo
      ? '#8A6A00'
      : '#E6E6E0'};
  elevation: 1;
  overflow: hidden;
  opacity: ${props => (props.semEstoque ? 0.6 : 1)};
`;

export const ProductImage = styled.Image`
  width: 100%;
  height: 110px;
  background-color: #F1F1EB;
`;

export const ProductImagePlaceholder = styled.View`
  width: 100%;
  height: 110px;
  background-color: #F1F1EB;
  justify-content: center;
  align-items: center;
`;

export const CardContent = styled.View`
  padding: 10px;
`;

export const ProductTitle = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #1A1A1A;
  margin-bottom: 2px;
`;

export const StockText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: ${props => (props.semEstoque ? '#C0392B' : props.estoqueBaixo ? '#6B5300' : '#6B6B6B')};
  margin-bottom: 6px;
`;

export const ProductFooter = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const ProductPrice = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #6B5300;
`;

export const AddButton = styled.TouchableOpacity`
  background-color: ${props => (props.disabled ? '#E6E6E0' : '#F4F1E6')};
  width: 28px;
  height: 28px;
  border-radius: 14px;
  justify-content: center;
  align-items: center;
`;

export const QtyControls = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #F4F1E6;
  border-radius: 14px;
  padding: 2px;
`;

export const QtyButton = styled.TouchableOpacity`
  width: 24px;
  height: 24px;
  border-radius: 12px;
  justify-content: center;
  align-items: center;
`;

export const QtyText = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
  margin-horizontal: 6px;
  min-width: 14px;
  text-align: center;
`;

export const EsgotadoBadge = styled.View`
  background-color: #C0392B;
  padding-horizontal: 8px;
  padding-vertical: 4px;
  border-radius: 8px;
`;

export const EsgotadoText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: #FFFFFF;
`;

export const DestaqueBadge = styled.View`
  position: absolute;
  top: 8px;
  left: 8px;
  background-color: #1A1A1A;
  padding-horizontal: 8px;
  padding-vertical: 3px;
  border-radius: 8px;
  flex-direction: row;
  align-items: center;
  z-index: 1;
`;

export const DestaqueText = styled(Texto)`
  font-size: 10px;
  font-weight: bold;
  color: #FFFFFF;
  margin-left: 3px;
`;

