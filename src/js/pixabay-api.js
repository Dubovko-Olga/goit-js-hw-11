
import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '42479769-783ae4e586acc6dbf443741d9'; 

export async function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  try {
    const response = await axios.get(BASE_URL, { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching images:', error);
    throw error;
  }
}
