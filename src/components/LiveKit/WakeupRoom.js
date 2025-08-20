import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import {
  AudioSession,
  LiveKitRoom,
  useTracks,
  VideoTrack,
  isTrackReference,
  registerGlobals,
} from '@livekit/react-native';
import { Track } from 'livekit-client';
import Animated, { 
  FadeIn, 
  SlideInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming
} from 'react-native-reanimated';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { COLORS, FONTS, SIZES } from '../../constants/theme';

registerGlobals();

export const WakeupRoom = ({ 
  token, 
  serverUrl, 
  onFullyAwake, 
  challenge,
  onChallengeComplete 
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [challengeAnswer, setChallengeAnswer] = useState('');
  
  const pulseAnimation = useSharedValue(1);

  useEffect(() => {
    // Start pulsing animation for wake-up urgency
    pulseAnimation.value = withRepeat(
      withTiming(1.1, { duration: 1000 }),
      -1,
      true
    );
  }, []);

  useEffect(() => {
    let start = async () => {
      try {
        await AudioSession.startAudioSession();
        setIsConnected(true);
      } catch (error) {
        console.error('Failed to start audio session:', error);
        Alert.alert('Connection Error', 'Failed to start wake-up call');
      }
    };

    start();
    return () => {
      AudioSession.stopAudioSession();
    };
  }, []);

  const pulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseAnimation.value }],
    };
  });

  const handleChallengeSubmit = () => {
    if (challenge && challenge.correctAnswer === challengeAnswer) {
      onChallengeComplete(true);
      onFullyAwake();
    } else {
      Alert.alert('Incorrect!', 'Try again to prove you\'re awake!');
    }
  };

  const WakeUpInterface = () => {
    const tracks = useTracks([Track.Source.Camera]);

    return (
      <View style={styles.interface}>
        <Animated.View 
          entering={FadeIn.duration(500)}
          style={[styles.header, pulseStyle]}
        >
          <Text style={styles.wakeUpTitle}>Wake Up!</Text>
          <Text style={styles.wakeUpSubtitle}>Time to start your day</Text>
        </Animated.View>

        {/* Video Feed */}
        <Animated.View 
          entering={SlideInUp.delay(300).duration(600)}
          style={styles.videoContainer}
        >
          {tracks.map((track, index) => {
            if (isTrackReference(track)) {
              return (
                <VideoTrack 
                  key={index}
                  trackRef={track} 
                  style={styles.videoTrack} 
                />
              );
            }
            return <View key={index} style={styles.videoPlaceholder} />;
          })}
        </Animated.View>

        {/* Challenge Section */}
        {challenge && (
          <Animated.View 
            entering={SlideInUp.delay(600).duration(600)}
            style={styles.challengeSection}
          >
            <Card variant="primary" style={styles.challengeCard}>
              <Text style={styles.challengeTitle}>{challenge.title}</Text>
              <Text style={styles.challengeQuestion}>{challenge.question}</Text>
              
              <View style={styles.challengeInput}>
                {/* This would be replaced with appropriate input based on challenge type */}
                <Text style={styles.inputPlaceholder}>Answer: {challengeAnswer}</Text>
              </View>
              
              <Button
                title="Submit Answer"
                variant="secondary"
                onPress={handleChallengeSubmit}
                style={styles.submitButton}
              />
            </Card>
          </Animated.View>
        )}

        {/* Emergency Dismiss */}
        <Animated.View 
          entering={FadeIn.delay(1000).duration(500)}
          style={styles.emergencySection}
        >
          <Button
            title="I'm Awake!"
            variant="gradient"
            size="large"
            onPress={onFullyAwake}
            style={styles.awakeButton}
          />
        </Animated.View>
      </View>
    );
  };

  if (!isConnected) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Connecting to wake-up call...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LiveKitRoom
        serverUrl={serverUrl}
        token={token}
        connect={true}
        options={{
          adaptiveStream: { pixelDensity: 'screen' },
        }}
        audio={true}
        video={true}
      >
        <WakeUpInterface />
      </LiveKitRoom>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.dark,
  },
  loadingText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.text.white,
  },
  interface: {
    flex: 1,
    padding: SIZES.lg,
  },
  header: {
    alignItems: 'center',
    marginTop: SIZES.xxl,
    marginBottom: SIZES.xl,
  },
  wakeUpTitle: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.h1 + 8,
    color: COLORS.primary,
    marginBottom: SIZES.sm,
  },
  wakeUpSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.text.white,
  },
  videoContainer: {
    height: 200,
    borderRadius: SIZES.radius.lg,
    overflow: 'hidden',
    marginBottom: SIZES.xl,
  },
  videoTrack: {
    flex: 1,
    borderRadius: SIZES.radius.lg,
  },
  videoPlaceholder: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  challengeSection: {
    marginBottom: SIZES.xl,
  },
  challengeCard: {
    backgroundColor: COLORS.primary,
  },
  challengeTitle: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.h3,
    color: COLORS.text.white,
    marginBottom: SIZES.md,
    textAlign: 'center',
  },
  challengeQuestion: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.h4,
    color: COLORS.text.white,
    marginBottom: SIZES.lg,
    textAlign: 'center',
  },
  challengeInput: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius.md,
    padding: SIZES.md,
    marginBottom: SIZES.lg,
  },
  inputPlaceholder: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.text.primary,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: COLORS.background,
  },
  emergencySection: {
    marginTop: 'auto',
    paddingBottom: SIZES.xl,
  },
  awakeButton: {
    marginTop: SIZES.lg,
  },
});
