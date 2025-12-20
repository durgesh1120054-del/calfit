import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProgressRing = ({ progress, maxValue, size = 120, strokeWidth = 10, colors = ['#4CAF50', '#45a049'] }) => {
  const percentage = Math.min((progress / maxValue) * 100, 100);
  const radius = (size - strokeWidth) / 2;
  const innerSize = size - strokeWidth * 2;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.ring, { 
        width: size, 
        height: size, 
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: '#e0e0e0',
      }]}>
        <View style={[styles.progressMask, { 
          width: size, 
          height: size, 
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: colors[0],
          transform: [{ rotate: `${(percentage / 100) * 360 - 90}deg` }],
        }]} />
      </View>
      <View style={[styles.innerCircle, { 
        width: innerSize, 
        height: innerSize, 
        borderRadius: innerSize / 2 
      }]}>
        <Text style={styles.percentageText}>{Math.round(percentage)}%</Text>
        <Text style={styles.valueText}>{progress}/{maxValue}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ring: {
    position: 'absolute',
    borderStyle: 'solid',
  },
  progressMask: {
    position: 'absolute',
    borderStyle: 'solid',
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  innerCircle: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
  },
  percentageText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  valueText: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
});

export default ProgressRing;
