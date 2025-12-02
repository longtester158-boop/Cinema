const API_BASE = 'http://localhost:3000/api';

export const api = {
  // Health check
  healthCheck: async () => {
    const response = await fetch(`${API_BASE}/health`);
    return response.json();
  },

  // Movies
  getMovies: async () => {
    const response = await fetch(`${API_BASE}/movies`);
    return response.json();
  },

  getMovie: async (id: number) => {
    const response = await fetch(`${API_BASE}/movies/${id}`);
    return response.json();
  },

  createMovie: async (data: any) => {
    const response = await fetch(`${API_BASE}/movies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  updateMovie: async (id: number, data: any) => {
    const response = await fetch(`${API_BASE}/movies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteMovie: async (id: number) => {
    const response = await fetch(`${API_BASE}/movies/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  getGenres: async () => {
    const response = await fetch(`${API_BASE}/movies/theloai/all`);
    return response.json();
  },

  // Showtimes
  getShowtimes: async (params?: any) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const response = await fetch(`${API_BASE}/showtimes${query}`);
    return response.json();
  },

  getShowtime: async (id: number) => {
    const response = await fetch(`${API_BASE}/showtimes/${id}`);
    return response.json();
  },

  getSeats: async (showtimeId: number) => {
    const response = await fetch(`${API_BASE}/showtimes/${showtimeId}/seats`);
    return response.json();
  },

  createShowtime: async (data: any) => {
    const response = await fetch(`${API_BASE}/showtimes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  updateShowtime: async (id: number, data: any) => {
    const response = await fetch(`${API_BASE}/showtimes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteShowtime: async (id: number) => {
    const response = await fetch(`${API_BASE}/showtimes/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  getBranches: async () => {
    const response = await fetch(`${API_BASE}/showtimes/branches/all`);
    return response.json();
  },

  getRooms: async () => {
    const response = await fetch(`${API_BASE}/showtimes/rooms/all`);
    return response.json();
  },

  getRoomsByBranch: async (branchId: number) => {
    const response = await fetch(`${API_BASE}/showtimes/rooms/by-branch/${branchId}`);
    return response.json();
  },

  // Bookings
  getBookings: async (params?: any) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const response = await fetch(`${API_BASE}/bookings${query}`);
    return response.json();
  },

  getBooking: async (id: number) => {
    const response = await fetch(`${API_BASE}/bookings/${id}`);
    return response.json();
  },

  createBooking: async (data: any) => {
    const response = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  cancelBooking: async (id: number) => {
    const response = await fetch(`${API_BASE}/bookings/${id}/cancel`, {
      method: 'PUT'
    });
    return response.json();
  },

  calculatePrice: async (data: any) => {
    const response = await fetch(`${API_BASE}/bookings/calculate-price`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  getRevenue: async (params?: any) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const response = await fetch(`${API_BASE}/bookings/reports/revenue${query}`);
    return response.json();
  },

  getRevenueReport: async (fromDate: string, toDate: string) => {
    const response = await fetch(`${API_BASE}/bookings/reports/revenue?fromDate=${fromDate}&toDate=${toDate}`);
    return response.json();
  },

  // Staff
  staffLogin: async (username: string, password: string) => {
    const response = await fetch(`${API_BASE}/staff/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return response.json();
  },

  getStaff: async (params?: any) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const response = await fetch(`${API_BASE}/staff${query}`);
    return response.json();
  },

  getStaffById: async (id: number) => {
    const response = await fetch(`${API_BASE}/staff/${id}`);
    return response.json();
  },

  createStaff: async (data: any) => {
    const response = await fetch(`${API_BASE}/staff`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  updateStaff: async (id: number, data: any) => {
    const response = await fetch(`${API_BASE}/staff/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteStaff: async (id: number) => {
    const response = await fetch(`${API_BASE}/staff/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  updatePassword: async (id: number, oldPassword: string, newPassword: string) => {
    const response = await fetch(`${API_BASE}/staff/${id}/password`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ OldPassword: oldPassword, NewPassword: newPassword })
    });
    return response.json();
  }
};

export default api;
