import React, { useEffect } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';

export const FadeInView = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const opacity = useSharedValue(0);
  useEffect(() => { opacity.value = withDelay(delay, withTiming(1, { duration: 500 })); }, []);
  return <Animated.View style={useAnimatedStyle(() => ({ opacity: opacity.value }))}>{children}</Animated.View>;
};

export const SlideInView = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const translateY = useSharedValue(20);
  const opacity = useSharedValue(0);
  useEffect(() => {
    translateY.value = withDelay(delay, withTiming(0, { duration: 500 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 500 }));
  }, []);
  return <Animated.View style={useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ translateY: translateY.value }] }))}>{children}</Animated.View>;
};
