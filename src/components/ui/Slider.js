import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  runOnJS,
  interpolate,
  interpolateColor,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { COLORS, FONTS, SIZES, SHADOWS } from '../../constants/theme';

export const CustomSlider = ({
  value = 0,
  minimumValue = 0,
  maximumValue = 100,
  onValueChange,
  onSlidingComplete,
  step = 1,
  trackStyle,
  thumbStyle,
  minimumTrackTintColor = COLORS.primary,
  maximumTrackTintColor = COLORS.surface,
  thumbTintColor = COLORS.primary,
  showValue = false,
  formatValue,
  disabled = false,
  style,
}) => {
  const translateX = useSharedValue(0);
  const sliderWidth = useSharedValue(0);
  
  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, context) => {
      context.startX = translateX.value;
    },
    onActive: (event, context) => {
      if (disabled) return;
      
      const newTranslateX = Math.max(
        0,
        Math.min(sliderWidth.value, context.startX + event.translationX)
      );
      translateX.value = newTranslateX;
      
      const percentage = newTranslateX / sliderWidth.value;
      const newValue = minimumValue + percentage * (maximumValue - minimumValue);
      const steppedValue = Math.round(newValue / step) * step;
      
      if (onValueChange) {
        runOnJS(onValueChange)(steppedValue);
      }
    },
    onEnd: () => {
      if (onSlidingComplete && !disabled) {
        const percentage = translateX.value / sliderWidth.value;
        const finalValue = minimumValue + percentage * (maximumValue - minimumValue);
        const steppedValue = Math.round(finalValue / step) * step;
        runOnJS(onSlidingComplete)(steppedValue);
      }
    },
  });

  const thumbAnimatedStyle = useAnimatedStyle(() => {
    const scale = disabled ? 0.8 : 1;
    return {
      transform: [
        { translateX: translateX.value },
        { scale }
      ],
    };
  });

  const activeTrackStyle = useAnimatedStyle(() => {
    return {
      width: translateX.value,
      backgroundColor: minimumTrackTintColor,
    };
  });

  const onLayout = (event) => {
    const { width } = event.nativeEvent.layout;
    sliderWidth.value = width - 24; // Account for thumb width
    
    // Set initial position based on value
    const percentage = (value - minimumValue) / (maximumValue - minimumValue);
    translateX.value = percentage * sliderWidth.value;
  };

  const displayValue = formatValue ? formatValue(value) : value.toString();

  return (
    <View style={[styles.container, style]}>
      {showValue && (
        <View style={styles.valueContainer}>
          <Text style={styles.valueText}>{displayValue}</Text>
        </View>
      )}
      
      <View style={styles.sliderContainer} onLayout={onLayout}>
        {/* Track */}
        <View style={[styles.track, { backgroundColor: maximumTrackTintColor }, trackStyle]} />
        
        {/* Active track */}
        <Animated.View style={[styles.activeTrack, activeTrackStyle]} />
        
        {/* Thumb */}
        <PanGestureHandler onGestureEvent={gestureHandler} enabled={!disabled}>
          <Animated.View style={[styles.thumb, { backgroundColor: thumbTintColor }, thumbStyle, thumbAnimatedStyle]}>
            <View style={styles.thumbInner} />
          </Animated.View>
        </PanGestureHandler>
      </View>
    </View>
  );
};

export const TimeSlider = ({ value, onValueChange, style }) => {
  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  return (
    <CustomSlider
      value={value}
      minimumValue={0}
      maximumValue={1440} // 24 hours in minutes
      step={15}
      onValueChange={onValueChange}
      showValue
      formatValue={formatTime}
      style={style}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SIZES.md,
  },
  valueContainer: {
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  valueText: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.body,
    color: COLORS.text.primary,
  },
  sliderContainer: {
    height: 40,
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    height: 6,
    borderRadius: 3,
    position: 'absolute',
    left: 12,
    right: 12,
  },
  activeTrack: {
    height: 6,
    borderRadius: 3,
    position: 'absolute',
    left: 12,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    position: 'absolute',
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.light,
  },
  thumbInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.background,
  },
});
