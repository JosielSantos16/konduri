import styled from 'styled-components/native';
import TelaRolavel from '../../styles/TelaRolavel';
import { Texto } from '../../styles/TextoEscalavel';

export const Container = styled(TelaRolavel).attrs({
  espacamento: 30,
  centralizarHorizontal: true,
})`
  flex: 1;
  background-color: #FAFAF7;
`;

export const IconCircle = styled.View`
  width: 90px;
  height: 90px;
  border-radius: 45px;
  background-color: #FFF7D1;
  justify-content: center;
  align-items: center;
  margin-bottom: 24px;
`;

export const Title = styled(Texto)`
  font-size: 20px;
  font-weight: bold;
  color: #1A1A1A;
  text-align: center;
  margin-bottom: 10px;
`;

export const Subtitle = styled(Texto)`
  font-size: 14px;
  color: #6B6B6B;
  text-align: center;
  line-height: 20px;
  margin-bottom: 8px;
`;

export const EmailText = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #8A6A00;
  text-align: center;
  margin-bottom: 30px;
`;

export const PrimaryButton = styled.TouchableOpacity`
  background-color: #FFD000;
  border-radius: 12px;
  height: 52px;
  width: 100%;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-bottom: 12px;
`;

export const PrimaryButtonText = styled(Texto)`
  font-size: 15px;
  font-weight: bold;
  color: #1A1A1A;
  margin-left: 8px;
`;

export const SecondaryButton = styled.TouchableOpacity`
  min-height: 44px;
  justify-content: center;
  align-items: center;
`;

export const SecondaryButtonText = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #6B6B6B;
`;

export const LogoutText = styled(Texto)`
  font-size: 13px;
  color: #C0392B;
  margin-top: 20px;
`;

export const SpamNotice = styled.View`
  flex-direction: row;
  align-items: flex-start;
  background-color: #FFF7D1;
  border-width: 1px;
  border-color: #F2DC7C;
  border-radius: 10px;
  padding: 10px 12px;
  margin-top: 12px;
  margin-bottom: 8px;
  width: 100%;
`;

export const SpamNoticeText = styled(Texto)`
  flex: 1;
  font-size: 12px;
  color: #6B5300;
  margin-left: 8px;
  line-height: 17px;
`;

export const SpamNoticeTextBold = styled(Texto)`
  font-weight: bold;
`;