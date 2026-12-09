import styled from 'styled-components/native';
import { Texto, CampoTexto } from '../../../styles/TextoEscalavel';

export const ChangeContainer = styled.View`
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  border-width: 1px;
  border-color: #E6E6E0;
  margin-bottom: 25px;
`;

export const ChangeHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const ChangeTitle = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const ChangeBadge = styled.View`
  background-color: ${props => (props.warning ? '#FDECEA' : '#E6F4EA')};
  padding-horizontal: 8px;
  padding-vertical: 3px;
  border-radius: 10px;
`;

export const ChangeBadgeText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: ${props => (props.warning ? '#C0392B' : '#137333')};
`;

export const ChangeInputsRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;

export const InputWrapper = styled.View`
  flex: 1;
  margin-right: 10px;
`;

export const InputLabel = styled(Texto)`
  font-size: 11px;
  color: #6B6B6B;
  margin-bottom: 5px;
`;

export const StyledInput = styled(CampoTexto)`
  background-color: #FAFAF7;
  border-radius: 10px;
  border-width: 1px;
  border-color: #E6E6E0;
  height: 45px;
  padding-horizontal: 12px;
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const ChangeOutputWrapper = styled.View`
  flex: 1;
  margin-left: 10px;
`;

export const ChangeBox = styled.View`
  background-color: ${props => (props.warning ? '#FDECEA' : '#E6F4EA')};
  border-radius: 10px;
  height: 45px;
  justify-content: center;
  padding-horizontal: 12px;
`;

export const ChangeValueText = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: ${props => (props.warning ? '#C0392B' : '#137333')};
`;