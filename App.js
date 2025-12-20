import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AuthNavigator from './src/navigation/AuthNavigator';
import TabNavigator from './src/navigation/TabNavigator';
import { getCurrentUser } from './src/services/authService';
import { subscribeToAuthState } from './src/utils/authState';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
    
    // Subscribe to auth state changes
    // TODO: Replace with Firebase Auth onAuthStateChanged listener
    // const unsubscribe = onAuthStateChanged(auth, (user) => {
    //   setIsAuthenticated(!!user);
    //   setLoading(false);
    // });
    
    // Mock implementation - listen to auth state changes
    const unsubscribe = subscribeToAuthState((authenticated) => {
      setIsAuthenticated(authenticated);
    });
    
    return () => {
      unsubscribe();
    };
  }, []);

  const checkAuthState = async () => {
    try {
      // Mock implementation
      const user = await getCurrentUser();
      setIsAuthenticated(!!user);
    } catch (error) {
      console.error('Error checking auth state:', error);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Loading Calfit...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <TabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
});

export default App;

