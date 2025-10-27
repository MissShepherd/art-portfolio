import { writable } from 'svelte/store';

export interface User {
    isLoggedIn: boolean;
    isAdmin: boolean;
    username: string;
    id: string;  // Add the 'id' field
}

// Initialize user store with default values
const defaultUser: User = {
    isLoggedIn: false,
    isAdmin: false,
    username: '',
    id: '' // Add default empty string for the ID
};

export const user = writable<User>(defaultUser);

// Login function with API call
export const login = async (username: string, password: string) => {
    try {
        const response = await fetch('http://localhost:5000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            const data = await response.json();
            // Set the user ID, isAdmin, and username when login is successful
            user.set({ isLoggedIn: true, isAdmin: data.user.isAdmin, username: data.user.username, id: data.user.id });
            console.log('Login successful:', data.message);
        } else {
            const errorData = await response.json();
            console.error('Login failed:', errorData.message);
            // Optionally, handle login failure (show a notification, etc.)
        }
    } catch (error) {
        console.error('Error during login:', error);
    }
};

// Logout function with API call
export const logout = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/logout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            user.set(defaultUser); // Reset the user store
            console.log('Logged out successfully');
        } else {
            console.error('Failed to log out');
            // Optionally, handle logout failure (show a notification, etc.)
        }
    } catch (error) {
        console.error('Error during logout:', error);
    }
};
