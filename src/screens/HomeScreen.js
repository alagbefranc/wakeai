import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  StatusBar,
  Dimensions 
} from 'react-native';
import Animated, { 
  FadeInUp, 
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TimeSlider } from '../components/ui/Slider';
import { AlarmSettingsSheet } from '../components/ui/BottomSheet';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

export const HomeScreen = () => {
  const [alarmTime, setAlarmTime] = useState(480); // 8:00 AM in minutes
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const settingsSheetRef = useRef(null);
  
  const pulseAnimation = useSharedValue(1);
  
  const pulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseAnimation.value }],
    };
  });

  React.useEffect(() => {
    if (isAlarmActive) {
      pulseAnimation.value = withSpring(1.05, {
        duration: 1000,
      });
      const interval = setInterval(() => {
        pulseAnimation.value = withSpring(
          pulseAnimation.value === 1 ? 1.05 : 1,
          { duration: 1000 }
        );
      }, 1000);
      return () => clearInterval(interval);
    } else {
      pulseAnimation.value = withSpring(1);
    }
  }, [isAlarmActive]);

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
  };

  const openSettings = () => {
    settingsSheetRef.current?.snapToIndex(0);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      <LinearGradient
        colors={['#FEFEFE', '#F4F4F4']}
        style={styles.gradient}
      >
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <Animated.View 
            entering={FadeInUp.delay(100).duration(600)}
            style={styles.header}
          >
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.subtitle}>Ready to wake up smarter?</Text>
          </Animated.View>

          {/* Main Alarm Card */}
          <Animated.View 
            entering={FadeInUp.delay(200).duration(600)}
            style={styles.mainCardContainer}
          >
            <Card variant="elevated" style={styles.mainCard}>
              <LinearGradient
                colors={isAlarmActive ? COLORS.gradient.primary : ['#FFFFFF', '#F8F9FA']}
                style={styles.alarmGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Animated.View style={[styles.alarmContent, pulseStyle]}>
                  <Text style={[
                    styles.alarmTime, 
                    { color: isAlarmActive ? COLORS.text.white : COLORS.text.primary }
                  ]}>
                    {formatTime(alarmTime)}
                  </Text>
                  <Text style={[
                    styles.alarmLabel,
                    { color: isAlarmActive ? COLORS.text.white : COLORS.text.secondary }
                  ]}>
                    {isAlarmActive ? 'Alarm Active' : 'Set Alarm'}
                  </Text>
                </Animated.View>
              </LinearGradient>
            </Card>
          </Animated.View>

          {/* Time Slider */}
          <Animated.View 
            entering={FadeInUp.delay(300).duration(600)}
            style={styles.sliderContainer}
          >
            <Card variant="surface">
              <Text style={styles.sectionTitle}>Wake-up Time</Text>
              <TimeSlider
                value={alarmTime}
                onValueChange={setAlarmTime}
                style={styles.timeSlider}
              />
            </Card>
          </Animated.View>

          {/* Quick Stats */}
          <Animated.View 
            entering={FadeInUp.delay(400).duration(600)}
            style={styles.statsContainer}
          >
            <View style={styles.statsRow}>
              <Card variant="surface" style={styles.statCard}>
                <Text style={styles.statNumber}>7</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </Card>
              <Card variant="surface" style={styles.statCard}>
                <Text style={styles.statNumber}>85%</Text>
                <Text style={styles.statLabel}>Success Rate</Text>
              </Card>
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <Animated.View 
            entering={FadeInDown.delay(500).duration(600)}
            style={styles.actionsContainer}
          >
            <Button
              title={isAlarmActive ? "Turn Off Alarm" : "Set Alarm"}
              variant={isAlarmActive ? "outline" : "gradient"}
              size="large"
              onPress={() => setIsAlarmActive(!isAlarmActive)}
              style={styles.primaryButton}
            />
            
            <Button
              title="Customize Settings"
              variant="ghost"
              size="medium"
              onPress={openSettings}
              style={styles.secondaryButton}
            />
          </Animated.View>

          {/* Features Preview */}
          <Animated.View 
            entering={FadeInUp.delay(600).duration(600)}
            style={styles.featuresContainer}
          >
            <Text style={styles.sectionTitle}>Smart Features</Text>
            
            <Card variant="surface" style={styles.featureCard} onPress={() => {}}>
              <View style={styles.featureContent}>
                <View style={styles.featureIcon}>
                  <Text style={styles.featureEmoji}>🧠</Text>
                </View>
                <View style={styles.featureText}>
                  <Text style={styles.featureTitle}>AI Wake Challenges</Text>
                  <Text style={styles.featureDescription}>
                    Math problems and puzzles to ensure you're fully awake
                  </Text>
                </View>
              </View>
            </Card>

            <Card variant="surface" style={styles.featureCard} onPress={() => {}}>
              <View style={styles.featureContent}>
                <View style={styles.featureIcon}>
                  <Text style={styles.featureEmoji}>📱</Text>
                </View>
                <View style={styles.featureText}>
                  <Text style={styles.featureTitle}>Video Call Wake-up</Text>
                  <Text style={styles.featureDescription}>
                    Interactive AI calls to get you moving and motivated
                  </Text>
                </View>
              </View>
            </Card>

            <Card variant="surface" style={styles.featureCard} onPress={() => {}}>
              <View style={styles.featureContent}>
                <View style={styles.featureIcon}>
                  <Text style={styles.featureEmoji}>📊</Text>
                </View>
                <View style={styles.featureText}>
                  <Text style={styles.featureTitle}>Sleep Analytics</Text>
                  <Text style={styles.featureDescription}>
                    Track patterns and optimize your wake-up routine
                  </Text>
                </View>
              </View>
            </Card>
          </Animated.View>
        </ScrollView>
      </LinearGradient>

      <AlarmSettingsSheet ref={settingsSheetRef} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SIZES.xxl,
  },
  header: {
    paddingHorizontal: SIZES.lg,
    paddingTop: SIZES.xxl,
    paddingBottom: SIZES.lg,
  },
  greeting: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.h1,
    color: COLORS.text.primary,
    marginBottom: SIZES.xs,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.text.secondary,
  },
  mainCardContainer: {
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.lg,
  },
  mainCard: {
    padding: 0,
    overflow: 'hidden',
  },
  alarmGradient: {
    padding: SIZES.xl,
    borderRadius: SIZES.radius.lg,
  },
  alarmContent: {
    alignItems: 'center',
  },
  alarmTime: {
    fontFamily: FONTS.bold,
    fontSize: 48,
    marginBottom: SIZES.sm,
  },
  alarmLabel: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
  },
  sliderContainer: {
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.lg,
  },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.h4,
    color: COLORS.text.primary,
    marginBottom: SIZES.md,
  },
  timeSlider: {
    marginTop: SIZES.sm,
  },
  statsContainer: {
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.lg,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    marginHorizontal: SIZES.xs,
    alignItems: 'center',
    paddingVertical: SIZES.lg,
  },
  statNumber: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.h2,
    color: COLORS.primary,
    marginBottom: SIZES.xs,
  },
  statLabel: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.caption,
    color: COLORS.text.secondary,
  },
  actionsContainer: {
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.xl,
  },
  primaryButton: {
    marginBottom: SIZES.md,
  },
  secondaryButton: {
    marginBottom: SIZES.sm,
  },
  featuresContainer: {
    paddingHorizontal: SIZES.lg,
  },
  featureCard: {
    marginBottom: SIZES.md,
  },
  featureContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SIZES.md,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.body,
    color: COLORS.text.primary,
    marginBottom: SIZES.xs,
  },
  featureDescription: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.caption,
    color: COLORS.text.secondary,
    lineHeight: 18,
  },
});
