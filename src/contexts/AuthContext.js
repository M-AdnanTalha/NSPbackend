import React, { createContext, useContext, useState, useEffect } from "react";
import apiService from "../services/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (apiService.isAuthenticated()) {
          const userRole = apiService.getUserRole();
          if (userRole === "STUDENT") {
            const profile = await apiService.getStudentProfile();
            setUser({
              ...profile,
              role: userRole,
            });
          } else {
            // For other roles, set basic user info
            setUser({
              role: userRole,
              email: localStorage.getItem("userEmail"),
              name: localStorage.getItem("userName"),
            });
          }
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        apiService.removeToken();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    try {
      setError(null);
      setLoading(true);

      const response = await apiService.login(credentials);

      if (response.token) {
        // Store additional user info
        localStorage.setItem("userEmail", response.email);
        localStorage.setItem("userName", response.name);

        // Set user state based on role
        if (response.role === "STUDENT") {
          const profile = await apiService.getStudentProfile();
          setUser({
            ...profile,
            role: response.role,
          });
        } else {
          setUser({
            role: response.role,
            email: response.email,
            name: response.name,
          });
        }

        return response;
      }
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Student registration function
  const registerStudent = async (studentData) => {
    try {
      setError(null);
      setLoading(true);

      const response = await apiService.registerStudent(studentData);

      if (response.token) {
        // Auto-login after successful registration
        localStorage.setItem("userEmail", response.email);
        localStorage.setItem("userName", response.name);

        const profile = await apiService.getStudentProfile();
        setUser({
          ...profile,
          role: response.role,
        });

        return response;
      }
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Institute registration function
  const registerInstitute = async (instituteData) => {
    try {
      setError(null);
      setLoading(true);

      const response = await apiService.registerInstitute(instituteData);

      if (response.token) {
        // Auto-login after successful registration
        localStorage.setItem("userEmail", response.email);
        localStorage.setItem("userName", response.name);

        setUser({
          role: response.role,
          email: response.email,
          name: response.name,
        });

        return response;
      }
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    apiService.logout();
  };

  // Update student profile
  const updateProfile = async (profileData) => {
    try {
      setError(null);
      const updatedProfile = await apiService.updateStudentProfile(profileData);

      setUser((prevUser) => ({
        ...prevUser,
        ...updatedProfile,
      }));

      return updatedProfile;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Check if user has specific role
  const hasRole = (role) => {
    return user?.role === role;
  };

  // Check if user has any of the specified roles
  const hasAnyRole = (roles) => {
    return roles.includes(user?.role);
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!user && apiService.isAuthenticated();
  };

  const value = {
    user,
    loading,
    error,
    login,
    registerStudent,
    registerInstitute,
    logout,
    updateProfile,
    hasRole,
    hasAnyRole,
    isAuthenticated,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
