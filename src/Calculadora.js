import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import estilos from './Estilo';

export default function Calculadora() {
  const [dataNascimento, setDataNascimento] = useState('');
  const [idade, setIdade] = useState(null);
  const [classificacao, setClassificacao] = useState('');
  const [erro, setErro] = useState('');

  function calcularIdade() {
    const partes = dataNascimento.split('-');

    if (partes.length !== 3) {
      setErro('Digite a data no formato DD-MM-AAAA');
      setIdade(null);
      setClassificacao('');
      return;
    }

    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10);
    const ano = parseInt(partes[2], 10);

    const nascimento = new Date(ano, mes - 1, dia);
    const hoje = new Date();

    let idadeCalculada = hoje.getFullYear() - nascimento.getFullYear();
    const aindaNaoFezAniversario =
      hoje.getMonth() < nascimento.getMonth() ||
      (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());

    if (aindaNaoFezAniversario) {
      idadeCalculada--;
    }

    let classificacaoCalculada = '';
    if (idadeCalculada < 12) {
      classificacaoCalculada = 'Criança';
    } else if (idadeCalculada < 18) {
      classificacaoCalculada = 'Adolescente';
    } else if (idadeCalculada < 60) {
      classificacaoCalculada = 'Adulto';
    } else {
      classificacaoCalculada = 'Idoso';
    }

    setErro('');
    setIdade(idadeCalculada);
    setClassificacao(classificacaoCalculada);
  }

  return (
    <View style={estilos.container}>
      <View style={estilos.card}>
        <Text style={estilos.titulo}>Calculadora de Idade</Text>

        <TextInput
          style={estilos.input}
          placeholder="DD-MM-AAAA"
          placeholderTextColor="#C98BA8"
          value={dataNascimento}
          onChangeText={setDataNascimento}
          keyboardType="numeric"
        />

        <TouchableOpacity style={estilos.botao} onPress={calcularIdade}>
          <Text style={estilos.textoBotao}>CALCULAR</Text>
        </TouchableOpacity>

        {erro !== '' && <Text style={estilos.erro}>{erro}</Text>}

        {idade !== null && (
          <View style={estilos.resultadoBox}>
            <Text style={estilos.resultadoIdade}>Idade: {idade} anos</Text>
            <Text style={estilos.resultadoClassificacao}>Classificação: {classificacao}</Text>
          </View>
        )}
      </View>
    </View>
  );
}