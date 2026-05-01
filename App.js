import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Linking } from 'react-native';

export default function App() {

 const handleWhatsapp = () => {
    const numero = '557598229-4495'; 
    const mensagem = 'Olá Letícia, vim pelo app!';
    
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    Linking.openURL(url).catch((err) => {
      console.error('Erro ao abrir o link:', err);
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Letícia Lima</Text>
      <Text style={styles.text}>Linguagem favorita: React</Text>
      
  <TouchableOpacity style={styles.button} onPress={handleWhatsapp}>
        <Text style={styles.buttonText}>Chamar no WhatsApp</Text>
  </TouchableOpacity>

  <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#414141',
    alignItems: 'center',
    justifyContent: 'center',
  },

  text:{
    color: '#fff',
    marginBottom: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },

  button: {
    marginTop: 20,
    backgroundColor: '#25D366', 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
