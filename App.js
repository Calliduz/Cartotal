import React, { useState } from 'react';
import { StyleSheet, View, StatusBar, SafeAreaView } from 'react-native';
import { CartProvider, useCart } from './src/context/CartContext';
import { HeaderBar } from './src/components/HeaderBar';
import { BudgetMeter } from './src/components/BudgetMeter';
import { ExpressKeypad } from './src/components/ExpressKeypad';
import { CartStream } from './src/components/CartStream';
import { BudgetModal } from './src/components/BudgetModal';
import { ToastBanner } from './src/components/ToastBanner';
import { SplashScreenOverlay } from './src/components/SplashScreenOverlay';

function MainScreen() {
  const { colors, isLoaded } = useCart();
  const [budgetModalVisible, setBudgetModalVisible] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      
      {/* Outer Viewport Wrapper */}
      <View style={[styles.outerViewport, { backgroundColor: colors.bg }]}>
        <View style={[styles.mobileShell, { backgroundColor: colors.bg, borderColor: colors.cardBorder }]}>
          
          {/* Animated AMOLED Brand Splash Screen */}
          {showSplash && (
            <SplashScreenOverlay
              isLoaded={isLoaded}
              onFinish={() => setShowSplash(false)}
              colors={colors}
            />
          )}

          {/* Header Bar */}
          <HeaderBar onOpenBudgetModal={() => setBudgetModalVisible(true)} />

          {/* Inline Non-Overlapping Toast Notification Banner */}
          <ToastBanner />

          {/* Budget Guardrail Overview */}
          <BudgetMeter onOpenBudgetModal={() => setBudgetModalVisible(true)} />

          {/* Scrollable Receipt Stream */}
          <View style={styles.streamContainer}>
            <CartStream />
          </View>

          {/* Bottom-Anchored Ergonomic Keypad */}
          <View style={styles.bottomKeypadSection}>
            <ExpressKeypad />
          </View>

          {/* Budget Settings Modal */}
          <BudgetModal
            visible={budgetModalVisible}
            onClose={() => setBudgetModalVisible(false)}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainScreen />
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  outerViewport: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  mobileShell: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    flexDirection: 'column',
    position: 'relative',
  },
  streamContainer: {
    flex: 1,
  },
  bottomKeypadSection: {
    zIndex: 10,
  },
});
