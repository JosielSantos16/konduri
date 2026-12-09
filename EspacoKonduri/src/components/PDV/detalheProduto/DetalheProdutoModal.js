import React from 'react';
import { Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatPrice } from '../../../utils/formatPrice';
import {
  Overlay,
  Content,
  CloseButton,
  ImagemGrande,
  ImagemPlaceholder,
  Titulo,
  Preco,
  InfoRow,
  InfoLabel,
  InfoValue,
  Observacoes,
} from './detalheProdutoModalStyle';

export default function DetalheProdutoModal({ visible, item, onClose }) {
  if (!item) return null;

  const estoqueDisponivel = item.estoque ?? 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Overlay activeOpacity={1} onPress={onClose}>
        <Content onStartShouldSetResponder={() => true}>
          <CloseButton onPress={onClose}>
            <Ionicons name="close" size={22} color="#1A1A1A" />
          </CloseButton>

          <ScrollView
            style={{ flexGrow: 0, flexShrink: 1 }}
            showsVerticalScrollIndicator={false}
          >
            {item.image ? (
              <ImagemGrande source={{ uri: item.image }} resizeMode="cover" />
            ) : (
              <ImagemPlaceholder>
                <Ionicons name="image-outline" size={36} color="#C4C4BE" />
              </ImagemPlaceholder>
            )}

            <Titulo>{item.title}</Titulo>
            <Preco>{formatPrice(item.price)}</Preco>

            <InfoRow>
              <InfoLabel>Estoque disponível</InfoLabel>
              <InfoValue>{estoqueDisponivel} un</InfoValue>
            </InfoRow>

            {item.category && (
              <InfoRow>
                <InfoLabel>Categoria</InfoLabel>
                <InfoValue>{item.category === 'ingressos' ? 'Ingresso' : 'Produto'}</InfoValue>
              </InfoRow>
            )}

            {!!item.observacoes && (
              <Observacoes>{item.observacoes}</Observacoes>
            )}
          </ScrollView>
        </Content>
      </Overlay>
    </Modal>
  );
}