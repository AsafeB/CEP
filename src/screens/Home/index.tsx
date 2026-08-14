import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { styles } from './styles';
import { api } from '../../services/api';
import { ViaCEPResponse } from '../../types/cep';
import { AddressInfo } from '../../components/AddressInfo';

export function Home() {
  const [cep, setCep] = useState('');
  const [address, setAddress] = useState<ViaCEPResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  function handleChangeCep(texto: string) {
    // Tira tudo que não for número, e trava em 8 dígitos
    const somenteNumeros = texto.replace(/[^0-9]/g, '').slice(0, 8);
    setCep(somenteNumeros);
  }

  async function handleSearch() {
    // Se o CEP não tiver 8 dígitos, não faz a busca
    if (cep.length !== 8) {
      return;
    }

    // Se já estiver buscando, não deixa clicar de novo
    if (loading) {
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setAddress(null);

    try {
      const response = await api.get<ViaCEPResponse>(cep + '/json/');

      // O ViaCEP não retorna erro 404 para CEP inexistente.
      // Ele retorna sucesso (200), mas com { erro: true } dentro dos dados.
      if (response.data.erro) {
        setErrorMessage('CEP não encontrado.');
      } else {
        setAddress(response.data);
      }
    } catch (error) {
      setErrorMessage('Erro ao buscar o CEP. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consulta de CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP (somente números)"
        keyboardType="numeric"
        value={cep}
        onChangeText={handleChangeCep}
        maxLength={8}
      />

      <TouchableOpacity
        style={loading ? styles.buttonDisabled : styles.button}
        onPress={handleSearch}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#2D3748" />
        ) : (
          <Text style={styles.buttonText}>Buscar</Text>
        )}
      </TouchableOpacity>

      {errorMessage !== '' && (
        <Text style={styles.errorText}>{errorMessage}</Text>
      )}

      <AddressInfo address={address} />
    </View>
  );
}