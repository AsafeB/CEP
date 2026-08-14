import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { ViaCEPResponse } from '../../types/cep';

// Este componente só recebe o endereço pronto e mostra na tela.
// Ele não busca nada sozinho, quem busca é a tela Home.
type AddressInfoProps = {
  address: ViaCEPResponse | null;
};

export function AddressInfo({ address }: AddressInfoProps) {
  // Se ainda não buscou nenhum CEP, não mostra nada
  if (!address) {
    return null;
  }

  // Se o CEP buscado não existe na base do ViaCEP, também não mostra nada
  if (address.erro) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Rua:</Text>
        <Text style={styles.value}>{address.logradouro}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Bairro:</Text>
        <Text style={styles.value}>{address.bairro}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Cidade:</Text>
        <Text style={styles.value}>{address.localidade}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Estado:</Text>
        <Text style={styles.value}>{address.uf}</Text>
      </View>
    </View>
  );
}