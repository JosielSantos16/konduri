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
  padding-bottom: 15px;
`;

export const BackButton = styled.TouchableOpacity`
  margin-right: 12px;
`;

export const HeaderTitles = styled.View``;

export const HeaderTitle = styled(Texto)`
  font-size: 18px;
  font-weight: bold;
  color: #1A1A1A;
`;

export const HeaderDate = styled(Texto)`
  font-size: 13px;
  color: #6B5300;
  font-weight: bold;
`;

export const TotaisCard = styled.View`
  background-color: #1A1A1A;
  border-radius: 16px;
  padding: 18px 20px;
  margin-bottom: 20px;
`;

export const TotaisHeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom-width: 1px;
  border-bottom-color: rgba(255,255,255,0.15);
`;

export const TotaisHeaderLeft = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const TotaisTitle = styled(Texto)`
  font-size: 14px;
  font-weight: bold;
  color: #FFFFFF;
  margin-left: 8px;
`;

export const TotaisBadge = styled(Texto)`
  font-size: 11px;
  color: rgba(255,255,255,0.6);
  font-weight: bold;
`;

export const TotaisRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

export const TotaisLabel = styled(Texto)`
  font-size: 14px;
  color: rgba(255,255,255,0.85);
`;

export const TotaisValue = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: #FFFFFF;
`;

export const Card = styled.View`
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 18px 20px;
  margin-bottom: 20px;
  border-width: 1px;
  border-color: #E6E6E0;
`;

export const CardTitle = styled(Texto)`
  font-size: 13px;
  font-weight: bold;
  color: #6B6B6B;
  margin-bottom: 16px;
  letter-spacing: 0.5px;
`;

export const InputGroup = styled.View`
  margin-bottom: 16px;
`;

export const Label = styled(Texto)`
  font-size: 11px;
  font-weight: bold;
  color: #6B6B6B;
  margin-bottom: 6px;
  letter-spacing: 0.5px;
`;

export const InputContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: #FAFAF7;
  border-radius: 12px;
  border-width: 1px;
  border-color: #E6E6E0;
  padding-horizontal: 14px;
  height: 50px;
`;

export const InputText = styled(Texto)`
  font-size: 15px;
  color: #1A1A1A;
  font-weight: bold;
`;

export const FinalizeButton = styled.TouchableOpacity`
  background-color: #E0A800;
  border-radius: 12px;
  min-height: 54px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 4px;
  margin-bottom: 30px;
`;

export const FinalizeButtonText = styled(Texto)`
  font-size: 16px;
  font-weight: bold;
  color: #1A1A1A;
  letter-spacing: 0.5px;
  margin-left: 8px;
`;

export const ErrorBox = styled.View`
  background-color: #FDEDEC;
  border-width: 1px;
  border-color: #F5B7B1;
  border-radius: 10px;
  padding: 10px 14px;
  margin-bottom: 16px;
`;

export const ErrorText = styled(Texto)`
  color: #C0392B;
  font-size: 13px;
  text-align: center;
`;

export const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;