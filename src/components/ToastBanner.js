import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, PanResponder, Animated, Platform } from 'react-native';
import { useCart } from '../context/CartContext';
import { CheckCircle2, AlertTriangle, Info, RotateCcw } from 'lucide-react-native';

export const ToastBanner = () => {
  const { toast, hideToast, colors } = useCart();
  const pan = useRef(new Animated.ValueXY({ x: 0, y: -50 })).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const timerProgress = useRef(new Animated.Value(1)).current;

  const useNative = Platform.OS !== 'web';

  // Mount entrance & timer progress line animation
  useEffect(() => {
    if (toast) {
      pan.setValue({ x: 0, y: -40 });
      opacity.setValue(0);
      timerProgress.setValue(1);

      // Entrance animation
      Animated.parallel([
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          friction: 6,
          tension: 80,
          useNativeDriver: useNative,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: useNative,
        }),
      ]).start();

      // Timer line shrink animation (3000ms)
      Animated.timing(timerProgress, {
        toValue: 0,
        duration: 3000,
        useNativeDriver: false, // width interpolation requires JS driver
      }).start();
    }
  }, [toast]);

  // Horizontal Swipe Dismiss PanResponder (Left & Right)
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 5;
      },
      onPanResponderMove: (_, gestureState) => {
        pan.setValue({
          x: gestureState.dx,
          y: 0,
        });
      },
      onPanResponderRelease: (_, gestureState) => {
        const isSwipeLeft = gestureState.dx < -25 || gestureState.vx < -0.4;
        const isSwipeRight = gestureState.dx > 25 || gestureState.vx > 0.4;

        if (isSwipeLeft || isSwipeRight) {
          const targetX = isSwipeLeft ? -340 : 340;

          Animated.parallel([
            Animated.timing(pan, {
              toValue: { x: targetX, y: 0 },
              duration: 150,
              useNativeDriver: useNative,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 150,
              useNativeDriver: useNative,
            }),
          ]).start(() => {
            pan.setValue({ x: 0, y: -50 });
            hideToast();
          });
        } else {
          // Spring back to center
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            friction: 7,
            useNativeDriver: useNative,
          }).start();
        }
      },
    })
  ).current;

  if (!toast) return null;

  let icon = <CheckCircle2 color={colors.success} size={15} />;
  let borderColor = colors.success;
  let bgTint = 'rgba(16, 185, 129, 0.18)';

  if (toast.type === 'warning') {
    icon = <AlertTriangle color={colors.warning} size={15} />;
    borderColor = colors.warning;
    bgTint = 'rgba(245, 158, 11, 0.18)';
  } else if (toast.type === 'info') {
    icon = <Info color={colors.accent} size={15} />;
    borderColor = colors.accent;
    bgTint = 'rgba(6, 182, 212, 0.18)';
  }

  const handleActionClick = () => {
    if (toast.onAction) {
      toast.onAction();
    }
    hideToast();
  };

  const timerLineWidth = timerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View
      style={[
        styles.topToastContainer,
        {
          opacity,
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
          ],
        },
      ]}
      {...panResponder.panHandlers}
    >
      <View
        style={[
          styles.toastPillCard,
          {
            backgroundColor: colors.card,
            borderColor: borderColor,
          },
        ]}
      >
        <View style={styles.topRowContent}>
          <View style={styles.leftRow}>
            <View style={[styles.iconBg, { backgroundColor: bgTint }]}>{icon}</View>
            <Text style={[styles.messageText, { color: colors.textPrimary }]} numberOfLines={1}>
              {toast.message}
            </Text>
          </View>

          {toast.actionLabel && (
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: bgTint, borderColor: borderColor }]}
              onPress={handleActionClick}
              activeOpacity={0.7}
            >
              <RotateCcw color={borderColor} size={12} style={{ marginRight: 4 }} />
              <Text style={[styles.actionBtnText, { color: borderColor }]}>
                {toast.actionLabel}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Smooth Shrinking Progress Line */}
        <View style={styles.timerTrack}>
          <Animated.View
            style={[
              styles.timerBar,
              {
                width: timerLineWidth,
                backgroundColor: borderColor,
              },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  topToastContainer: {
    position: 'absolute',
    top: 8,
    left: 14,
    right: 14,
    zIndex: 9999,
    alignItems: 'center',
  },
  toastPillCard: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 1.5,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    overflow: 'hidden',
  },
  topRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  iconBg: {
    padding: 4,
    borderRadius: 6,
  },
  messageText: {
    fontSize: 12,
    fontWeight: '800',
    flex: 1,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  actionBtnText: {
    fontSize: 11,
    fontWeight: '900',
  },
  timerTrack: {
    height: 3,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  timerBar: {
    height: '100%',
    borderRadius: 1.5,
  },
});
