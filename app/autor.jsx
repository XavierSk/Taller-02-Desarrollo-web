import React, { useState } from 'react';
import { View, StyleSheet, Image, Modal, TouchableOpacity } from 'react-native';
import { Text, Card, Button, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function AutorScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  return (
    <LinearGradient colors={['#4e54c8', '#8f94fb']} style={styles.container}>
      
      {/* Botón de retroceso */}
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          iconColor="#fff"
          size={28}
          onPress={() => router.push('/')} 
        />
        <Text style={styles.headerTitle}>Autor</Text>
      </View>

      <TouchableOpacity onPress={() => setModalVisible(true)} activeOpacity={0.8}>
        <Card style={styles.card}>
          <Card.Content style={styles.content}>
            <Image
              source={require('../assets/autor.jpg')}
              style={styles.avatar}
            />
            <Text style={styles.name}>Xavier Leonardo Mosquera Arriaga</Text>
            <Text style={styles.info}>
              Estudiante de Ingeniería de Telecomunicaciones e Informática
            </Text>
            <Text style={styles.info}>Actualmente cursando 7mo semestre</Text>
          </Card.Content>
        </Card>
      </TouchableOpacity>

      {/* Modal con información adicional */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image
              source={require('../assets/autor.jpg')}
              style={styles.modalAvatar}
            />
            <Text style={styles.modalName}>Xavier Leonardo Mosquera Arriaga</Text>
            <View style={styles.iconList}>
              <View style={styles.iconItem}>
                <MaterialCommunityIcons name="email" size={26} color="#4e54c8" />
                <Text style={styles.iconText}>xaviersk1109@gmail.com</Text>
              </View>
              <View style={styles.iconItem}>
                <MaterialCommunityIcons name="phone" size={26} color="#4e54c8" />
                <Text style={styles.iconText}>+57 321 778 5659</Text>
              </View>
              <View style={styles.iconItem}>
                <MaterialCommunityIcons name="instagram" size={26} color="#E1306C" />
                <Text style={styles.iconText}>@xavierSk11</Text>
              </View>
            </View>
            <Button
              mode="contained"
              onPress={() => setModalVisible(false)}
              style={styles.closeButton}
            >
              Cerrar
            </Button>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  card: {
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 5,
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#4e54c8',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#333',
  },
  info: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 5,
    color: '#555',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: '85%',
    alignItems: 'center',
  },
  modalAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#4e54c8',
  },
  modalName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  iconList: {
    marginBottom: 20,
    width: '100%',
  },
  iconItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#444',
  },
  closeButton: {
    backgroundColor: '#4e54c8',
    borderRadius: 10,
    paddingHorizontal: 20,
  },
});
