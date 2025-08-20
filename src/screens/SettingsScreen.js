import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { COLORS, FONTS, SIZES } from '../constants/theme';

export const SettingsScreen = () => {
  const [settings, setSettings] = useState({
    smartWakeup: true,
    videoCall: true,
    motionDetection: false,
    notifications: true,
    weekendMode: false,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const SettingItem = ({ title, description, value, onToggle, icon }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingIcon}>
        <Text style={styles.settingEmoji}>{icon}</Text>
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: COLORS.surface, true: COLORS.primary }}
        thumbColor={COLORS.background}
      />
    </View>
  );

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
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your wake-up experience</Text>
        </Animated.View>

        {/* Wake-up Settings */}
        <Animated.View 
          entering={FadeInUp.delay(200).duration(600)}
          style={styles.section}
        >
          <Card variant="elevated">
            <Text style={styles.sectionTitle}>Wake-up Features</Text>
            
            <SettingItem
              title="Smart Wake-up"
              description="AI optimizes wake time based on sleep cycles"
              value={settings.smartWakeup}
              onToggle={() => toggleSetting('smartWakeup')}
              icon="🧠"
            />
            
            <SettingItem
              title="Video Call Wake-up"
              description="AI calls you via video for interactive wake-up"
              value={settings.videoCall}
              onToggle={() => toggleSetting('videoCall')}
              icon="📱"
            />
            
            <SettingItem
              title="Motion Detection"
              description="Verify you're awake through movement"
              value={settings.motionDetection}
              onToggle={() => toggleSetting('motionDetection')}
              icon="🏃"
            />
          </Card>
        </Animated.View>

        {/* General Settings */}
        <Animated.View 
          entering={FadeInUp.delay(300).duration(600)}
          style={styles.section}
        >
          <Card variant="elevated">
            <Text style={styles.sectionTitle}>General</Text>
            
            <SettingItem
              title="Push Notifications"
              description="Receive reminders and updates"
              value={settings.notifications}
              onToggle={() => toggleSetting('notifications')}
              icon="🔔"
            />
            
            <SettingItem
              title="Weekend Mode"
              description="Different settings for weekends"
              value={settings.weekendMode}
              onToggle={() => toggleSetting('weekendMode')}
              icon="🌅"
            />
          </Card>
        </Animated.View>

        {/* Challenge Settings */}
        <Animated.View 
          entering={FadeInUp.delay(400).duration(600)}
          style={styles.section}
        >
          <Card variant="surface" onPress={() => {}}>
            <View style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuEmoji}>🎯</Text>
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>Wake-up Challenges</Text>
                <Text style={styles.menuDescription}>Configure math problems, puzzles, and tasks</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </View>
          </Card>
        </Animated.View>

        {/* Account & Data */}
        <Animated.View 
          entering={FadeInUp.delay(500).duration(600)}
          style={styles.section}
        >
          <Card variant="surface" onPress={() => {}}>
            <View style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuEmoji}>📊</Text>
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>Export Sleep Data</Text>
                <Text style={styles.menuDescription}>Download your analytics and history</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </View>
          </Card>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View 
          entering={FadeInUp.delay(600).duration(600)}
          style={styles.actionsContainer}
        >
          <Button
            title="Test Wake-up Call"
            variant="outline"
            size="large"
            onPress={() => {}}
            style={styles.actionButton}
          />
          
          <Button
            title="Reset All Settings"
            variant="ghost"
            size="medium"
            onPress={() => {}}
            style={styles.actionButton}
          />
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
    marginBottom: SIZES.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SIZES.md,
  },
  settingEmoji: {
    fontSize: 20,
  },
  settingContent: {
    flex: 1,
    marginRight: SIZES.md,
  },
  settingTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.body,
    color: COLORS.text.primary,
    marginBottom: SIZES.xs,
  },
  settingDescription: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.caption,
    color: COLORS.text.secondary,
    lineHeight: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.sm,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SIZES.md,
  },
  menuEmoji: {
    fontSize: 20,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.body,
    color: COLORS.text.primary,
    marginBottom: SIZES.xs,
  },
  menuDescription: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.caption,
    color: COLORS.text.secondary,
  },
  menuArrow: {
    fontFamily: FONTS.regular,
    fontSize: 24,
    color: COLORS.text.secondary,
  },
  actionsContainer: {
    paddingHorizontal: SIZES.lg,
    marginTop: SIZES.lg,
  },
  actionButton: {
    marginBottom: SIZES.md,
  },
});
