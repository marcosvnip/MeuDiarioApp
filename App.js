import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import {
  APP_TITLE,
  INPUT_PLACEHOLDER,
  BUTTON_TEXT,
  LIST_TITLE,
} from './labels';

const disciplinas = [
  'Programação para Dispositivos Móveis',
  'Banco de Dados',
  'Engenharia de Software',
  'Desenvolvimento Web',
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>{APP_TITLE}</Text>

        <View style={styles.formRow}>
          <TextInput
            style={styles.input}
            placeholder={INPUT_PLACEHOLDER}
            placeholderTextColor="#777"
          />

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>{BUTTON_TEXT}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.listTitle}>{LIST_TITLE}</Text>

        <View style={styles.list}>
          {disciplinas.map((disciplina, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.itemText}>{disciplina}</Text>
            </View>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f4f4',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  formRow: {
    // Coloca o campo e o botão lado a lado.
    flexDirection: 'row',

    // Distribui os elementos horizontalmente.
    justifyContent: 'space-between',

    // Mantém os elementos alinhados verticalmente.
    alignItems: 'center',

    marginBottom: 25,
  },

  input: {
    // Demonstra o uso de largura percentual.
    width: '70%',

    height: 45,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,

    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },

  button: {
    // Ocupa o espaço restante da linha.
    flex: 1,

    height: 45,
    marginLeft: 10,

    borderRadius: 8,
    backgroundColor: '#2563eb',

    // Centraliza o texto dentro do botão.
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },

  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  list: {
    // Ocupa o espaço restante da tela.
    flex: 1,
  },

  item: {
    marginBottom: 10,
    padding: 15,

    backgroundColor: '#fff',
    borderRadius: 8,

    borderWidth: 1,
    borderColor: '#ddd',
  },

  itemText: {
    fontSize: 16,
  },
});