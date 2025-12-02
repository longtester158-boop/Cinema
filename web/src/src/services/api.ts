const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Có lỗi xảy ra');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Movies API
  async getMovies() {
    return this.request('/movies');
  }

  async getMovie(id: number) {
    return this.request(`/movies/${id}`);
  }

  async createMovie(movieData: any) {
    return this.request('/movies', {
      method: 'POST',
      body: JSON.stringify(movieData),
    });
  }

  async updateMovie(id: number, movieData: any) {
    return this.request(`/movies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(movieData),
    });
  }

  async deleteMovie(id: number) {
    return this.request(`/movies/${id}`, {
      method: 'DELETE',
    });
  }

  // Showtimes API
  async getShowtimes(params?: { movieId?: number; date?: string; branchId?: number }) {
    const queryParams = new URLSearchParams();
    if (params?.movieId) queryParams.append('movieId', params.movieId.toString());
    if (params?.date) queryParams.append('date', params.date);
    if (params?.branchId) queryParams.append('branchId', params.branchId.toString());

    const query = queryParams.toString();
    return this.request(`/showtimes${query ? `?${query}` : ''}`);
  }

  async getShowtime(id: number) {
    return this.request(`/showtimes/${id}`);
  }

  async createShowtime(showtimeData: any) {
    return this.request('/showtimes', {
      method: 'POST',
      body: JSON.stringify(showtimeData),
    });
  }

  async updateShowtime(id: number, showtimeData: any) {
    return this.request(`/showtimes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(showtimeData),
    });
  }

  async deleteShowtime(id: number) {
    return this.request(`/showtimes/${id}`, {
      method: 'DELETE',
    });
  }

  // Bookings API
  async getBookedSeats(showtimeId: number) {
    return this.request(`/bookings/seats/${showtimeId}`);
  }

  async createBooking(bookingData: {
    MaSuatChieu: number;
    MaKhachHang?: number;
    DanhSachGhe: Array<{ MaGhe: number; Gia: number }>;
    TongTien: number;
    PhuongThucThanhToan?: string;
  }) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  }

  async getBookings(params?: { fromDate?: string; toDate?: string; status?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.fromDate) queryParams.append('fromDate', params.fromDate);
    if (params?.toDate) queryParams.append('toDate', params.toDate);
    if (params?.status) queryParams.append('status', params.status);

    const query = queryParams.toString();
    return this.request(`/bookings${query ? `?${query}` : ''}`);
  }

  async getBooking(id: number) {
    return this.request(`/bookings/${id}`);
  }

  async cancelBooking(id: number) {
    return this.request(`/bookings/${id}/cancel`, {
      method: 'PUT',
    });
  }

  // Staff API
  async staffLogin(username: string, password: string) {
    return this.request('/staff/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async getStaff(params?: { branchId?: number; position?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.branchId) queryParams.append('branchId', params.branchId.toString());
    if (params?.position) queryParams.append('position', params.position);

    const query = queryParams.toString();
    return this.request(`/staff${query ? `?${query}` : ''}`);
  }

  async createStaff(staffData: any) {
    return this.request('/staff', {
      method: 'POST',
      body: JSON.stringify(staffData),
    });
  }

  async updateStaff(id: number, staffData: any) {
    return this.request(`/staff/${id}`, {
      method: 'PUT',
      body: JSON.stringify(staffData),
    });
  }

  async deleteStaff(id: number) {
    return this.request(`/staff/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export const api = new ApiService();
export default api;
