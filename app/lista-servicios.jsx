import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';

const servicios = [
  {
    id: '1',
    titulo: 'Servicio de Notificación Telefónica',
    descripcion: 'Abrir servicios telefónicos.',
    icono: 'phone-in-talk',
    color: '#FF6B6B',
  },
  {
    id: '2',
    titulo: 'Protección Inteligente',
    descripcion: 'Protege la seguridad.',
    icono: 'shield-check',
    color: '#4ECDC4',
  },
  {
    id: '3',
    titulo: 'Compras',
    descripcion: 'Encuentra todo lo disponible para comprar.',
    icono: 'shopping-outline',
    color: '#FFA500',
  },
  {
    id: '4',
    titulo: 'Maestro de Iluminación',
    descripcion: 'Iluminación personalizada basada en la IA.',
    icono: 'lightbulb-on-outline',
    color: '#7E57C2',
  },
];

export default function ListaServicios() {
  const router = useRouter();
  const [textoBuscar, setTextoBuscar] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 24 }}>
      {/* Botón para volver a la página principal */}
      <Button
        mode="outlined"
        onPress={() => router.push('/')}
        style={{ marginBottom: 16 }}
      >
        Volver al inicio
      </Button>

      <TextInput
        placeholder="Buscar por título"
        value={textoBuscar}
        onChangeText={setTextoBuscar}
        style={styles.input}
      />

      <Text style={styles.title}>Servicios</Text>

      {servicios
        .filter(({ titulo }) =>
          titulo.toLowerCase().includes(textoBuscar.toLowerCase())
        )
        .map(({ id, titulo, descripcion, icono, color }) => (
          <View key={id} style={styles.card}>
            <View
              style={[styles.iconContainer, { backgroundColor: `${color}20` }]}
            >
              <MaterialCommunityIcons name={icono} size={28} color={color} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{titulo}</Text>
              <Text style={styles.cardDescription}>{descripcion}</Text>
              <Button
                mode="contained"
                onPress={() =>
                  router.push({
                    pathname: '/detalle-servicio',
                    params: { id },
                  })
                }
                style={[styles.button, { backgroundColor: color }]}
                icon="arrow-right"
              >
                Acción
              </Button>
            </View>
          </View>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f8' },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24, color: '#333' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 6, color: '#222' },
  cardDescription: { fontSize: 14, color: '#666', marginBottom: 12 },
  button: { alignSelf: 'flex-start', borderRadius: 25, paddingHorizontal: 8 },
});
