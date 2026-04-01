import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  createItem,
  deleteItem,
  getItems,
  Item,
  ItemStatus,
  updateItem,
} from '../services/itemService';

export default function ItemsScreen() {
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<ItemStatus>('pendiente');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await getItems();
      setItems(data);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudieron cargar los items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStatus('pendiente');
    setEditingId(null);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Aviso', 'El título es obligatorio');
      return;
    }

    try {
      if (editingId) {
        await updateItem(editingId, { title, description, status });
        Alert.alert('Éxito', 'Item actualizado correctamente');
      } else {
        await createItem({ title, description, status });
        Alert.alert('Éxito', 'Item creado correctamente');
      }

      resetForm();
      loadItems();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo guardar el item');
    }
  };

  const handleEdit = (item: Item) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setStatus(item.status);
  };

  const handleDelete = (id: number) => {
    Alert.alert('Confirmación', '¿Desea eliminar este item?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteItem(id);
            Alert.alert('Éxito', 'Item eliminado correctamente');
            loadItems();
          } catch (error: any) {
            Alert.alert('Error', error.message || 'No se pudo eliminar');
          }
        },
      },
    ]);
  };

  const cycleStatus = () => {
    if (status === 'pendiente') return setStatus('en_proceso');
    if (status === 'en_proceso') return setStatus('completado');
    return setStatus('pendiente');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD de items</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Descripción"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.button}>
        <Button title={`Estado: ${status} (cambiar)`} onPress={cycleStatus} />
      </View>

      <View style={styles.button}>
        <Button
          title={editingId ? 'Actualizar item' : 'Crear item'}
          onPress={handleSave}
        />
      </View>

      {editingId && (
        <View style={styles.button}>
          <Button title="Cancelar edición" color="#777" onPress={resetForm} />
        </View>
      )}

      <Text style={styles.subtitle}>
        {loading ? 'Cargando items...' : 'Listado de items'}
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text>{item.description || 'Sin descripción'}</Text>
            <Text style={styles.status}>Estado: {item.status}</Text>

            <View style={styles.actions}>
              <View style={styles.actionBtn}>
                <Button title="Editar" onPress={() => handleEdit(item)} />
              </View>
              <View style={styles.actionBtn}>
                <Button
                  title="Eliminar"
                  color="#b00020"
                  onPress={() => handleDelete(item.id)}
                />
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          !loading ? <Text>No hay items registrados.</Text> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 14,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginVertical: 14,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  button: {
    marginBottom: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  status: {
    marginTop: 6,
    marginBottom: 10,
    color: '#444',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
  },
});
