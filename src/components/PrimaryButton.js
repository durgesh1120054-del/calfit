import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const PrimaryButton = ({ 
  title, 
  onPress, 
  loading = false, 
  disabled = false,
  icon = null,
  variant = 'primary',
  style = {},
}) => {
  const isSecondary = variant === 'secondary';
  const isOutline = variant === 'outline';

  if (isOutline) {
    return (
      <TouchableOpacity
        style={[styles.button, styles.outlineButton, disabled && styles.buttonDisabled, style]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#4CAF50" />
        ) : (
          <View style={styles.buttonContent}>
            {icon && <Ionicons name={icon} size={20} color="#4CAF50" style={styles.icon} />}
            <Text style={[styles.buttonText, styles.outlineButtonText]}>{title}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  if (isSecondary) {
    return (
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton, disabled && styles.buttonDisabled, style]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <View style={styles.buttonContent}>
            {icon && <Ionicons name={icon} size={20} color="#fff" style={styles.icon} />}
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>{title}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[styles.buttonContainer, disabled && styles.buttonDisabled, style]}
    >
      <LinearGradient
        colors={disabled ? ['#ccc', '#bbb'] : ['#4CAF50', '#45a049']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <View style={styles.buttonContent}>
            {icon && <Ionicons name={icon} size={20} color="#fff" style={styles.icon} />}
            <Text style={styles.buttonText}>{title}</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  gradient: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  secondaryButton: {
    backgroundColor: '#2196F3',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryButtonText: {
    color: '#fff',
  },
  outlineButtonText: {
    color: '#4CAF50',
  },
});

export default PrimaryButton;
