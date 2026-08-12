import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Image } from 'react-native';

export const SplashScreenOverlay = ({ onFinish, colors }) => {
  const fadeOutAnim = useRef(new Animated.Value(1)).current;
  const loadProgressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Smoothly animate loading progress bar from 0% to 100% (900ms)
    Animated.timing(loadProgressAnim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: false, // width interpolation requires JS driver
    }).start();

    // After 1.0s, fade out the splash screen smoothly
    const timer = setTimeout(() => {
      Animated.timing(fadeOutAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => {
        if (onFinish) onFinish();
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const progressBarWidth = loadProgressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.splashContainer,
        {
          backgroundColor: colors ? colors.bg : '#000000',
          opacity: fadeOutAnim,
        },
      ]}
    >
      <View style={styles.logoBox}>
        {/* Brand App Icon Image */}
        <View style={styles.iconCircle}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.brandImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.appName}>Cartotal</Text>
        <Text style={styles.tagline}>EXPRESS GROCERY TRACKER</Text>

        {/* Live Animated 0% -> 100% Loading Progress Bar */}
        <View style={styles.indicatorTrack}>
          <Animated.View
            style={[
              styles.indicatorBar,
              {
                width: progressBarWidth,
              },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 99999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBox: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 26,
    backgroundColor: '#09090B',
    borderWidth: 2,
    borderColor: '#06B6D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#06B6D4',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  brandImage: {
    width: 90,
    height: 90,
  },
  appName: {
    fontSize: 32,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 1,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 10,
    fontWeight: '900',
    color: '#06B6D4',
    letterSpacing: 2,
    marginBottom: 24,
  },
  indicatorTrack: {
    width: 130,
    height: 4,
    backgroundColor: '#18181B',
    borderRadius: 2,
    overflow: 'hidden',
  },
  indicatorBar: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 2,
  },
});
