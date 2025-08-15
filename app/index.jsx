import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Avatar } from 'react-native-paper';
import { useRouter } from 'expo-router';

const pantallas = [
  { titulo: 'Autor', icon: 'account', color: '#0077cc', ruta: '/autor' },
  { titulo: 'Inicio de Sesión', icon: 'lock', color: '#ff2d55', ruta: '/inicio-sesion' },
  { titulo: 'Pantalla Principal', icon: 'home', color: '#5e88fc', ruta: '/pantalla-principal' },
  { titulo: 'Lista de Elementos', icon: 'format-list-bulleted', color: '#ff667c', ruta: '/lista-elementos' },
  { titulo: 'Detalle de Elemento', icon: 'account', color: '#9b59b6', ruta: '/detalle-elemento' },
  { titulo: 'Formulario de Registro', icon: 'cog-outline', color: '#363636ff', ruta: '/formulario-registro' },
  { titulo: 'Configuración', icon: 'cog', color: '#5c5b5bff', ruta: '/configuracion' },
  { titulo: 'Perfil de Usuario', icon: 'account', color: '#525151ff', ruta: '/perfil-usuario' },
  { titulo: 'Lista de Servicios', icon: 'book', color: '#0086a0ff', ruta: '/lista-servicios' },
];

export default function Index() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📱 Menú de la App</Text>
        <Text style={styles.headerSubtitle}>Explora todas las pantallas</Text>
      </View>

      {/* Lista de pantallas */}
      <View style={styles.listContainer}>
        {pantallas.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => router.push(item.ruta)}
          >
            <View style={styles.cardContent}>
              <Avatar.Icon
                icon={item.icon}
                size={48}
                style={{ backgroundColor: item.color }}
              />
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{item.titulo}</Text>
                <Text style={styles.cardSubtitle}>Ir a {item.titulo}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f4f6fc',
  },
  header: {
    padding: 20,
    backgroundColor: '#5e88fc',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e0e0e0',
  },
  listContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    marginLeft: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#777',
  },
});
