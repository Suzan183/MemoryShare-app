//const BASE_URL = 'https://kelle-migrational-uncompulsively.ngrok-free.dev';
const BASE_URL = __DEV__ ? 'http://10.0.2.2:3000' : 'https://kelle-migrational-uncompulsively.ngrok-free.dev';

//Memories
export const getMemories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/memories`);
    if (!response.ok) throw new Error('Failed to fetch memories');
    const data = await response.json();
    console.log('API Response:', data); //
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('GET Error:', error);
    return [];
  }
};


export const createMemory = async (memory) => {
  try {
    const response = await fetch(`${BASE_URL}/memories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memory),
    });
    if (!response.ok) throw new Error('Failed to create memory');
    return await response.json();
  } catch (error) {
    console.error('POST Error:', error);
    throw error;
  }
};

export const updateMemory = async (id, memory) => {
  try {
    const response = await fetch(`${BASE_URL}/memories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memory),
    });
    if (!response.ok) throw new Error('Failed to update memory');
    return await response.json();
  } catch (error) {
    console.error('PUT Error:', error);
    throw error;
  }
};

export const deleteMemory = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/memories/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete memory');
    return true;
  } catch (error) {
    console.error('DELETE Error:', error);
    throw error;
  }
};

//Tags
export const getTags = async () => {
  try {
    const response = await fetch(`${BASE_URL}/tags`);
    if (!response.ok) throw new Error('Failed to fetch tags');
    return await response.json();
  } catch (error) {
    console.error('GET Tags Error:', error);
    return [];
  }
};


export const createTag = async (tagData: { name: string; color: string }) => {
  try {
    const response = await fetch(`${BASE_URL}/tags`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tagData),
    });

    if (!response.ok) throw new Error(`Failed to create tag. Status: ${response.status}`);
    return await response.json(); // ✅ Return new tag with ID
  } catch (error) {
    console.error('CREATE Tag Error:', error);
    throw error;
  }
};


export const updateTag = async (id:  number, tagData: { name: string; color: string }) => {
  try {
    const response = await fetch(`${BASE_URL}/tags/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(tagData),
    });

    if (!response.ok) throw new Error(`Failed to update tag. Status: ${response.status}`);
    return await response.json(); // Return updated tag
  } catch (error) {
    console.error('UPDATE Tag Error:', error);
    throw error;
  }
};


export const deleteTag = async (id:number) => {
  try {
    const response = await fetch(`${BASE_URL}/tags/${id}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Length': '0',
      },
    });
    if (response.status === 200 || response.status === 204) {
      return true;
    }
    console.warn(`Unexpected status: ${response.status}`);
    return true;
  } catch (error) {
    console.error('DELETE Tag Error:', error);
    throw error;
  }
};

/*
"tags": [
    { "id": 1, "name": "Family", "color": "#2C3E50" },
    { "id": 2, "name": "Friends", "color": "#27AE60" },
    { "id": 3, "name": "Vacation", "color": "#E67E22" },
    { "id": 4, "name": "Work", "color": "#8E44AD" },
    { "id": 5, "name": "Nature", "color": "#C0392B" }
  ]
 */