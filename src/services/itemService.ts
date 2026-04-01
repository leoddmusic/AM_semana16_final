import { getToken } from './authService';

const API_URL = 'http://localhost:3001';

export type ItemStatus = 'pendiente' | 'en_proceso' | 'completado';

export type Item = {
  id: number;
  title: string;
  description: string;
  status: ItemStatus;
  userId: number;
  createdAt: string;
  updatedAt: string;
};

const buildAuthHeaders = async () => {
  const token = await getToken();

  if (!token) {
    throw new Error('No hay token disponible');
  }

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
};

export const getItems = async (): Promise<Item[]> => {
  const headers = await buildAuthHeaders();

  const response = await fetch(`${API_URL}/items`, {
    method: 'GET',
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'No se pudieron obtener los items');
  }

  return data;
};

export const createItem = async (payload: {
  title: string;
  description: string;
  status: ItemStatus;
}): Promise<Item> => {
  const headers = await buildAuthHeaders();

  const response = await fetch(`${API_URL}/items`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'No se pudo crear el item');
  }

  return data;
};

export const updateItem = async (
  id: number,
  payload: {
    title: string;
    description: string;
    status: ItemStatus;
  }
): Promise<Item> => {
  const headers = await buildAuthHeaders();

  const response = await fetch(`${API_URL}/items/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'No se pudo actualizar el item');
  }

  return data;
};

export const deleteItem = async (id: number): Promise<void> => {
  const headers = await buildAuthHeaders();

  const response = await fetch(`${API_URL}/items/${id}`, {
    method: 'DELETE',
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'No se pudo eliminar el item');
  }
};
