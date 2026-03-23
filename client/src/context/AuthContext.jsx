import React, { createContext, useReducer, useEffect, useContext } from 'react';
import api, { setAuthToken } from '../utils/api';

const AuthContext = createContext();

const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'USER_LOADED':
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload
            };
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            // localStorage moved to action creators
            return {
                ...state,
                ...action.payload,
                isAuthenticated: true,
                loading: false
            };
        case 'auth_error':
        case 'LOGIN_FAIL':
        case 'LOGOUT':
        case 'REGISTER_FAIL':
            // localStorage moved to action creators
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Load User
    const loadUser = async () => {
        if (localStorage.token) {
            setAuthToken(localStorage.token);
            try {
                const res = await api.get('/auth');
                dispatch({ type: 'USER_LOADED', payload: res.data });
            } catch (err) {
                console.error("Load User Error:", err);
                // Only dispatch error if actually failed validation, 
                // but keep state if network error? 
                // For now, fail safe:
                dispatch({ type: 'auth_error' });
                localStorage.removeItem('token'); // Ensure cleanup
            }
        }
    };

    // Login
    const login = async (formData) => {
        try {
            const res = await api.post('/auth/login', formData);

            // Set token immediately
            localStorage.setItem('token', res.data.token);

            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: res.data
            });

            await loadUser(); // Await user loading
            return res.data;
        } catch (err) {
            localStorage.removeItem('token');
            dispatch({
                type: 'LOGIN_FAIL',
                payload: err.response?.data?.msg || 'Login failed'
            });
            throw err;
        }
    };

    // Register
    const register = async (formData) => {
        try {
            const res = await api.post('/auth/register', formData);

            // Set token immediately
            localStorage.setItem('token', res.data.token);

            dispatch({
                type: 'REGISTER_SUCCESS',
                payload: res.data
            });

            await loadUser();
        } catch (err) {
            localStorage.removeItem('token');
            dispatch({
                type: 'REGISTER_FAIL',
                payload: err.response?.data?.msg || 'Registration failed'
            });
            throw err;
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem('token');
        dispatch({ type: 'LOGOUT' });
    };

    useEffect(() => {
        if (localStorage.token) {
            loadUser();
        } else {
            // Stop loading if no token
            dispatch({ type: 'auth_error' });
        }
    }, []);

    return (
        <AuthContext.Provider
            value={{
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                loading: state.loading,
                user: state.user,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
