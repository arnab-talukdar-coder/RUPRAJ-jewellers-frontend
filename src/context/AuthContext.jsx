import React, { createContext, useState, useEffect, useContext } from 'react';
import apiClient from '../api/apiClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
        try {
            const response = await apiClient.get('/auth/me');
            // After interceptor unwraps: response.data = { id, name, email, role }
            setUser(response.data);
        } catch (error) {
            console.error('Failed to fetch user', error);
            localStorage.removeItem('token');
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            fetchUser();
        } else {
            setLoading(false);
        }

        const handleUnauthorized = () => {
            setUser(null);
        };
        window.addEventListener('auth:unauthorized', handleUnauthorized);
        return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
    }, []);

    const login = async (email, password) => {
        const response = await apiClient.post('/auth/login', { email, password });
        // After interceptor unwraps: response.data = { token: "...", user: { id, name, email, role } }
        const { token, user: userData } = response.data;
        localStorage.setItem('token', token);
        setUser(userData);
        return response.data;
    };

    const register = async (userData) => {
        const response = await apiClient.post('/auth/register', userData);
        // After interceptor unwraps: response.data = { id, name, email, role }
        // Register may or may not return a token depending on backend impl
        const data = response.data;
        if (data.token) {
            localStorage.setItem('token', data.token);
        }
        setUser(data.user || data);
        return data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const isAdmin = user && user.role?.toUpperCase() === 'ADMIN';

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin, fetchUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
