import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Calculadora from './src/Calculadora';

export default function App() {
  return (
    <>
      <Calculadora />
      <StatusBar style="auto" />
    </>
  );
}