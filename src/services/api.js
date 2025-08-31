const API_BASE_URL = "http://localhost:8080";

// API Service class for National Scholarship Portal
class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get JWT token from localStorage
  getToken() {
    return localStorage.getItem("token");
  }

  // Set JWT token in localStorage
  setToken(token) {
    localStorage.setItem("token", token);
  }

  // Remove JWT token from localStorage
  removeToken() {
    localStorage.removeItem("token");
  }

  // Generic request method with authentication
  async request(endpoint, options = {}) {
    const token = this.getToken();

    const config = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);

      // Handle 401 Unauthorized - token expired or invalid
      if (response.status === 401) {
        this.removeToken();
        window.location.href = "/login";
        throw new Error("Unauthorized - Please login again");
      }

      // Handle 403 Forbidden - insufficient permissions
      if (response.status === 403) {
        throw new Error("Forbidden - Insufficient permissions");
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error("API Request Error:", error);
      throw error;
    }
  }

  // ==================== AUTHENTICATION ENDPOINTS ====================

  // Student Registration
  async registerStudent(studentData) {
    return this.request("/api/auth/register/student", {
      method: "POST",
      body: JSON.stringify(studentData),
    });
  }

  // Institute Registration
  async registerInstitute(instituteData) {
    return this.request("/api/auth/register/institute", {
      method: "POST",
      body: JSON.stringify(instituteData),
    });
  }

  // User Login
  async login(credentials) {
    const response = await this.request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    if (response.token) {
      this.setToken(response.token);
    }

    return response;
  }

  // Logout
  logout() {
    this.removeToken();
    window.location.href = "/login";
  }

  // ==================== STUDENT ENDPOINTS ====================

  // Get Student Profile
  async getStudentProfile() {
    return this.request("/api/student/profile");
  }

  // Update Student Profile
  async updateStudentProfile(profileData) {
    return this.request("/api/student/profile", {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
  }

  // Get All Scholarship Schemes
  async getScholarshipSchemes() {
    return this.request("/api/schemes");
  }

  // Submit Scholarship Application
  async submitApplication(applicationData, documents = []) {
    const formData = new FormData();
    formData.append("application", JSON.stringify(applicationData));

    if (documents && documents.length > 0) {
      documents.forEach((doc) => {
        formData.append("documents", doc);
      });
    }

    // Override content-type for multipart form data
    const token = this.getToken();
    const response = await fetch(`${this.baseURL}/api/applications`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        // Don't set Content-Type for FormData
      },
      body: formData,
    });

    if (response.status === 401) {
      this.removeToken();
      window.location.href = "/login";
      throw new Error("Unauthorized - Please login again");
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return await response.json();
  }

  // Get Student Applications
  async getStudentApplications() {
    return this.request("/api/applications");
  }

  // ==================== INSTITUTE ENDPOINTS ====================

  // Get Pending Applications for Institute
  async getInstitutePendingApplications() {
    return this.request("/api/institute/applications/pending");
  }

  // Verify Application
  async verifyApplication(appId) {
    return this.request(`/api/institute/applications/${appId}/verify`, {
      method: "POST",
    });
  }

  // Reject Application
  async rejectApplication(appId) {
    return this.request(`/api/institute/applications/${appId}/reject`, {
      method: "POST",
    });
  }

  // ==================== STATE OFFICER ENDPOINTS ====================

  // Get Pending Institute Requests
  async getStatePendingInstitutes() {
    return this.request("/api/state/institutes/pending");
  }

  // Approve Institute Registration
  async approveInstituteRegistration(regId) {
    return this.request(`/api/state/institutes/${regId}/approve`, {
      method: "POST",
    });
  }

  // Get Pending Applications for State
  async getStatePendingApplications() {
    return this.request("/api/state/applications/pending");
  }

  // Approve Application at State Level
  async approveStateApplication(appId) {
    return this.request(`/api/state/applications/${appId}/approve`, {
      method: "POST",
    });
  }

  // Reject Application at State Level
  async rejectStateApplication(appId) {
    return this.request(`/api/state/applications/${appId}/reject`, {
      method: "POST",
    });
  }

  // ==================== MINISTRY ENDPOINTS ====================

  // Get Pending Institute Requests for Ministry
  async getMinistryPendingInstitutes() {
    return this.request("/api/ministry/institutes/pending");
  }

  // Approve Institute Registration at Ministry Level
  async approveMinistryInstituteRegistration(regId) {
    return this.request(`/api/ministry/institutes/${regId}/approve`, {
      method: "POST",
    });
  }

  // Get Pending Applications for Ministry
  async getMinistryPendingApplications() {
    return this.request("/api/ministry/applications/pending");
  }

  // Grant Final Scholarship Approval
  async grantScholarship(appId) {
    return this.request(`/api/ministry/applications/${appId}/grant`, {
      method: "POST",
    });
  }

  // Reject Application at Ministry Level
  async rejectMinistryApplication(appId) {
    return this.request(`/api/ministry/applications/${appId}/reject`, {
      method: "POST",
    });
  }

  // ==================== PUBLIC ENDPOINTS ====================

  // Health Check
  async healthCheck() {
    try {
      const response = await fetch(`${this.baseURL}/api/test/health`);
      return await response.text();
    } catch (error) {
      console.error("Health check failed:", error);
      throw error;
    }
  }

  // Public Info
  async getPublicInfo() {
    try {
      const response = await fetch(`${this.baseURL}/api/test/info`);
      return await response.json();
    } catch (error) {
      console.error("Public info failed:", error);
      throw error;
    }
  }

  // ==================== UTILITY METHODS ====================

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.getToken();
  }

  // Get user role from token (basic implementation)
  getUserRole() {
    const token = this.getToken();
    if (!token) return null;

    try {
      // Decode JWT token payload (basic implementation)
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role;
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  }

  // Check if user has specific role
  hasRole(role) {
    const userRole = this.getUserRole();
    return userRole === role;
  }

  // Check if user has any of the specified roles
  hasAnyRole(roles) {
    const userRole = this.getUserRole();
    return roles.includes(userRole);
  }
}

// Create and export a single instance
const apiService = new ApiService();
export default apiService;
