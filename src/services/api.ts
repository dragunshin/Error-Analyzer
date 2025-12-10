// AWS API Gateway integration layer
// This file provides a structured approach for future AWS backend integration

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.example.com';

// Generic API request handler
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
}

// Guide-related API calls (ready for AWS Lambda integration)
export const guidesApi = {
  // GET /guides - Fetch all guides
  getAll: async () => {
    // return await apiRequest('/guides', { method: 'GET' });
    // Mock implementation - replace with actual API call when backend is ready
    console.log('API: GET /guides (using mock data)');
    return null;
  },

  // GET /guides/:id - Fetch single guide
  getById: async (id: string) => {
    // return await apiRequest(`/guides/${id}`, { method: 'GET' });
    console.log(`API: GET /guides/${id} (using mock data)`);
    return null;
  },

  // POST /guides - Create new guide
  create: async (guide: any) => {
    // return await apiRequest('/guides', {
    //   method: 'POST',
    //   body: JSON.stringify(guide),
    // });
    console.log('API: POST /guides', guide);
    return { success: true, message: 'Guide created (mock)' };
  },

  // PUT /guides/:id - Update guide
  update: async (id: string, guide: any) => {
    // return await apiRequest(`/guides/${id}`, {
    //   method: 'PUT',
    //   body: JSON.stringify(guide),
    // });
    console.log(`API: PUT /guides/${id}`, guide);
    return { success: true, message: 'Guide updated (mock)' };
  },

  // DELETE /guides/:id - Delete guide
  delete: async (id: string) => {
    // return await apiRequest(`/guides/${id}`, { method: 'DELETE' });
    console.log(`API: DELETE /guides/${id}`);
    return { success: true, message: 'Guide deleted (mock)' };
  },
};

// Stats API calls
export const statsApi = {
  getOverview: async () => {
    console.log('API: GET /stats/overview (using mock data)');
    return null;
  },
  
  getTopTags: async () => {
    console.log('API: GET /stats/tags (using mock data)');
    return null;
  },
};

// Search API
export const searchApi = {
  search: async (query: string, filters?: any) => {
    console.log('API: POST /search', { query, filters });
    return null;
  },
};
