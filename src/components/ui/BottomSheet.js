import React, { forwardRef, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { COLORS, FONTS, SIZES, SHADOWS } from '../../constants/theme';

export const CustomBottomSheet = forwardRef(({
  children,
  snapPoints = ['25%', '50%', '90%'],
  title,
  onClose,
  enablePanDownToClose = true,
  backgroundStyle,
  handleIndicatorStyle,
  ...props
}, ref) => {
  const snapPointsMemo = useMemo(() => snapPoints, [snapPoints]);

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      opacity={0.5}
    />
  );

  return (
    <BottomSheet
      ref={ref}
      snapPoints={snapPointsMemo}
      enablePanDownToClose={enablePanDownToClose}
      backdropComponent={renderBackdrop}
      backgroundStyle={[styles.background, backgroundStyle]}
      handleIndicatorStyle={[styles.handleIndicator, handleIndicatorStyle]}
      onChange={(index) => {
        if (index === -1 && onClose) {
          onClose();
        }
      }}
      {...props}
    >
      <BottomSheetView style={styles.contentContainer}>
        {title && (
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
          </View>
        )}
        {children}
      </BottomSheetView>
    </BottomSheet>
  );
});

export const AlarmSettingsSheet = forwardRef(({ onSave, initialSettings }, ref) => {
  return (
    <CustomBottomSheet
      ref={ref}
      title="Alarm Settings"
      snapPoints={['60%', '90%']}
    >
      <Animated.View 
        entering={FadeIn.duration(300)}
        exiting={FadeOut.duration(200)}
        style={styles.settingsContainer}
      >
        <Text style={styles.sectionTitle}>Wake-up Challenge</Text>
        <View style={styles.challengeOptions}>
          {/* Challenge options will go here */}
        </View>
        
        <Text style={styles.sectionTitle}>Snooze Settings</Text>
        <View style={styles.snoozeOptions}>
          {/* Snooze options will go here */}
        </View>
      </Animated.View>
    </CustomBottomSheet>
  );
});

export const WakeUpChallengeSheet = forwardRef(({ challenge, onComplete }, ref) => {
  return (
    <CustomBottomSheet
      ref={ref}
      title="Wake Up Challenge"
      snapPoints={['70%', '90%']}
      enablePanDownToClose={false}
    >
      <Animated.View 
        entering={FadeIn.duration(300)}
        style={styles.challengeContainer}
      >
        <View style={styles.challengeContent}>
          <Text style={styles.challengeTitle}>{challenge?.title || "Math Challenge"}</Text>
          <Text style={styles.challengeDescription}>
            {challenge?.description || "Solve this problem to prove you're awake!"}
          </Text>
          
          <View style={styles.challengeArea}>
            {/* Challenge content will be rendered here */}
          </View>
        </View>
      </Animated.View>
    </CustomBottomSheet>
  );
});

const styles = StyleSheet.create({
  background: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: SIZES.radius.xl,
    borderTopRightRadius: SIZES.radius.xl,
    ...SHADOWS.heavy,
  },
  handleIndicator: {
    backgroundColor: COLORS.surface,
    width: 40,
    height: 4,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: SIZES.lg,
  },
  header: {
    alignItems: 'center',
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
    marginBottom: SIZES.lg,
  },
  title: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.h3,
    color: COLORS.text.primary,
  },
  settingsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.h4,
    color: COLORS.text.primary,
    marginBottom: SIZES.md,
    marginTop: SIZES.lg,
  },
  challengeOptions: {
    marginBottom: SIZES.lg,
  },
  snoozeOptions: {
    marginBottom: SIZES.lg,
  },
  challengeContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  challengeContent: {
    alignItems: 'center',
    paddingVertical: SIZES.xl,
  },
  challengeTitle: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.h2,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SIZES.md,
  },
  challengeDescription: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SIZES.xl,
  },
  challengeArea: {
    width: '100%',
    minHeight: 200,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius.lg,
    padding: SIZES.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
