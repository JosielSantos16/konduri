import styled from 'styled-components/native';
import TelaRolavel from '../../styles/TelaRolavel';
import { Texto, CampoTexto } from '../../styles/TextoEscalavel';

export const Container = styled(TelaRolavel)`
  flex: 1;
  background-color: #FAFAF7;
`;

export const Title = styled(Texto)`
  font-size: 22px;
  font-weight: bold;
  color: #1A1A1A;
  text-align: center;
  margin-bottom: 6px;
`;

export const Subtitle = styled(Texto)`
  font-size: 13px;
  color: #6B6B6B;
  text-align: center;
  margin-bottom: 30px;
`;

export const PhotoPicker = styled.TouchableOpacity`
  width: 120px;
  height: 120px;
  border-radius: 60px;
  background-color: #F1F1EB;
  justify-content: center;
  align-items: center;
  align-self: center;
  margin-bottom: 24px;
  border-width: 1.5px;
  border-color: #E6E6E0;
  border-style: dashed;
  overflow: hidden;
`;

export const PhotoPreview = styled.Image`
  width: 120px;
  height: 120px;
`;

export const PhotoPickerText = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: #6B6B6B;
  margin-top: 6px;
  text-align: center;
`;

export const InputGroup = styled.View`
  margin-bottom: 16px;
`;

export const Label = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 6px;
`;

export const InputContainer = styled.View`
  background-color: #FFFFFF;
  border-radius: 12px;
  border-width: 1px;
  border-color: ${(props) => (props.hasError ? '#C0392B' : '#E6E6E0')};
  padding-horizontal: 14px;
  height: 52px;
  justify-content: center;
`;

export const Input = styled(CampoTexto)`
  font-size: 15px;
  color: #1A1A1A;
`;

export const ErrorText = styled(Texto)`
  font-size: 12px;
  color: #C0392B;
  margin-top: 4px;
`;

export const SaveButton = styled.TouchableOpacity`
  background-color: #FFD000;
  border-radius: 12px;
  min-height: 52px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
`;

export const SaveButtonText = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: #1A1A1A;
  margin-left: 8px;
  letter-spacing: 0.5px;
`;