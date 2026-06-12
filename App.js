import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Keyboard,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { buscarBancoPorCodigo } from './src/repositories/BankRepository';
import { styles } from './src/styles';

export default function App() {
  const [codigo, setCodigo] = useState('');
  const [banco, setBanco] = useState(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function pesquisarBanco() {
    Keyboard.dismiss();
    setBanco(null);
    setErro('');

    if (codigo.trim() === '') {
      setErro('Digite o codigo do banco.');
      return;
    }

    setCarregando(true);

    try {
      const dados = await buscarBancoPorCodigo(codigo.trim());
      setBanco(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        <Text style={styles.title}>Consulta de Banco</Text>

        <Text style={styles.label}>Codigo de compensacao</Text>
        <TextInput
          style={styles.input}
          value={codigo}
          onChangeText={setCodigo}
          keyboardType="numeric"
          placeholder="Ex: 1"
        />

        <TouchableOpacity style={styles.button} onPress={pesquisarBanco}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>

        {carregando && <ActivityIndicator style={styles.loading} />}

        {erro !== '' && <Text style={styles.error}>{erro}</Text>}

        {banco && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>Dados encontrados</Text>
            <Text style={styles.resultText}>Nome: {banco.name}</Text>
            <Text style={styles.resultText}>Nome completo: {banco.fullName}</Text>
            <Text style={styles.resultText}>Codigo: {banco.code}</Text>
            <Text style={styles.resultText}>ISPB: {banco.ispb}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
