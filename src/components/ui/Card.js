import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming,
  interpolate
} from 'react-native-reanimated';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Card = ({ 
  children, 
  style, 
  onPress, 
  variant = 'default',
  animated = true,
  ...props 
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const handlePressIn = () => {
    if (animated && onPress) {
      scale.value = withSpring(0.98);
      opacity.value = withTiming(0.8, { duration: 150 });
    }
  };

  const handlePressOut = () => {
    if (animated && onPress) {
      scale.value = withSpring(1);
      opacity.value = withTiming(1, { duration: 150 });
    }
  };

  const cardStyles = [
    styles.card,
    styles[variant],
    animated && animatedStyle,
    style
  ];

  if (onPress) {
    return (
      <AnimatedPressable
        style={cardStyles}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        {...props}
      >
        {children}
      </AnimatedPressable>
    );
  }

  return (
    <Animated.View style={cardStyles} {...props}>
      {children}
    </Animated.View>
  );
};

export const GlassCard = ({ children, style, ...props }) => {
  return (
    <Card 
      style={[styles.glassCard, style]} 
      variant="glass"
      {...props}
    >
      {children}
    </Card>
  );
};

export const GradientCard = ({ children, style, colors, ...props }) => {
  return (
    <Card 
      style={[styles.gradientCard, style]} 
      variant="gradient"
      {...props}
    >
      {children}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: SIZES.radius.lg,
    padding: SIZES.lg,
    marginVertical: SIZES.sm,
  },
  default: {
    backgroundColor: COLORS.background,
    ...SHADOWS.light,
  },
  surface: {
    backgroundColor: COLORS.surface,
    ...SHADOWS.light,
  },
  primary: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.medium,
  },
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...SHADOWS.light,
  },
  gradient: {
    ...SHADOWS.medium,
  },
  elevated: {
    backgroundColor: COLORS.background,
    ...SHADOWS.heavy,
  }
});
