import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Card } from '../components/ui/Card';
import { COLORS, FONTS, SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');

export const AnalyticsScreen = () => {
  const weeklyData = [
    { day: 'Mon', success: true, time: '7:00' },
    { day: 'Tue', success: true, time: '7:15' },
    { day: 'Wed', success: false, time: '8:30' },
    { day: 'Thu', success: true, time: '7:05' },
    { day: 'Fri', success: true, time: '7:20' },
    { day: 'Sat', success: true, time: '8:00' },
    { day: 'Sun', success: true, time: '8:15' },
  ];

  return (
    <View style={styles.container}>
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
          <Text style={styles.title}>Sleep Analytics</Text>
          <Text style={styles.subtitle}>Track your wake-up performance</Text>
        </Animated.View>

        {/* Weekly Overview */}
        <Animated.View 
          entering={FadeInUp.delay(200).duration(600)}
          style={styles.section}
        >
          <Card variant="elevated">
            <Text style={styles.sectionTitle}>This Week</Text>
            <View style={styles.weeklyGrid}>
              {weeklyData.map((day, index) => (
                <View key={day.day} style={styles.dayItem}>
                  <Text style={styles.dayLabel}>{day.day}</Text>
                  <View style={[
                    styles.dayIndicator,
                    { backgroundColor: day.success ? COLORS.primary : COLORS.surface }
                  ]} />
                  <Text style={styles.dayTime}>{day.time}</Text>
                </View>
              ))}
            </View>
          </Card>
        </Animated.View>

        {/* Stats Cards */}
        <Animated.View 
          entering={FadeInUp.delay(300).duration(600)}
          style={styles.statsGrid}
        >
          <Card variant="surface" style={styles.statCard}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </Card>
          <Card variant="surface" style={styles.statCard}>
            <Text style={styles.statNumber}>7.2h</Text>
            <Text style={styles.statLabel}>Avg Sleep</Text>
          </Card>
        </Animated.View>

        {/* Monthly Trends */}
        <Animated.View 
          entering={FadeInUp.delay(400).duration(600)}
          style={styles.section}
        >
          <Card variant="elevated">
            <Text style={styles.sectionTitle}>Monthly Trends</Text>
            <View style={styles.trendChart}>
              <Text style={styles.chartPlaceholder}>📊 Chart Coming Soon</Text>
            </View>
          </Card>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  title: {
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
  section: {
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.lg,
  },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.h4,
    color: COLORS.text.primary,
    marginBottom: SIZES.md,
  },
  weeklyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SIZES.md,
  },
  dayItem: {
    alignItems: 'center',
    flex: 1,
  },
  dayLabel: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.caption,
    color: COLORS.text.secondary,
    marginBottom: SIZES.xs,
  },
  dayIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: SIZES.xs,
  },
  dayTime: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.small,
    color: COLORS.text.secondary,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.lg,
    marginBottom: SIZES.lg,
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
  trendChart: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius.md,
    marginTop: SIZES.md,
  },
  chartPlaceholder: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.text.secondary,
  },
});
