import React, { useEffect, useState } from 'react';
import { Alert, PermissionsAndroid, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import RNBluetoothClassic from 'react-native-bluetooth-classic';

// Componente SVG para o ícone do Bluetooth
const BluetoothIcon = ({ color = "#fff", size = 60 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path 
      d="M6.71997 6.71997L17.28 17.28L12 22V2L17.28 6.71997L6.71997 17.28" 
      stroke={color} 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

export default function App() {
  const [status, setStatus] = useState('Desconhecido');

  // Função para solicitar permissão de Bluetooth em tempo de execução (Android)
  const requestBluetoothPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          {
            title: 'Permissão de Bluetooth',
            message: 'Este aplicativo precisa de acesso ao Bluetooth para verificar o status.',
            buttonNeutral: 'Perguntar depois',
            buttonNegative: 'Cancelar',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; // Para iOS ou outras plataformas, retorna true por padrão
  };

  async function verificarBluetooth() {
    const hasPermission = await requestBluetoothPermission();
    if (!hasPermission) {
      Alert.alert('Permissão Negada', 'A permissão de Bluetooth é necessária para continuar.');
      setStatus('Permissão negada');
      return;
    }

    try {
      const enabled = await RNBluetoothClassic.isBluetoothEnabled();
      setStatus(enabled ? 'Ativo' : 'Desativado');
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível acessar o hardware de Bluetooth.');
    }
  }
  
  // Roda a verificação uma vez quando o app abre
  useEffect(() => {
    verificarBluetooth();
  }, []);

  const statusColor = status === 'Ativo' ? '#4CAF50' : (status === 'Desativado' ? '#F44336' : '#9E9E9E');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <BluetoothIcon color="#007AFF" size={60} />
          
          <Text style={styles.title}>Verificador de Bluetooth</Text>
          <Text style={styles.subtitle}>Pressione o botão para verificar o status do Bluetooth do seu dispositivo.</Text>
          
          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>Status:</Text>
            <View style={[styles.statusIndicator, { backgroundColor: statusColor }]} />
            <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={verificarBluetooth} activeOpacity={0.7}>
            <Text style={styles.buttonText}>Verificar Novamente</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#A0A0A0',
    textAlign: 'center',
    marginBottom: 30,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2C',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 30,
  },
  statusLabel: {
    fontSize: 18,
    color: '#FFFFFF',
    marginRight: 10,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

