import React from 'react';
import { View, Platform, StyleSheet } from 'react-native';
import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';
import { spacing } from '../constants/theme';

/**
 * 本番リリース前に自分のAdMob広告ユニットIDに差し替えてください。
 * テスト中(__DEV__)は TestIds が自動的に使われます。
 */
const AD_UNIT_IDS = {
  ios: 'ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy', // TODO: 本番iOS広告ユニットID
  android: 'ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy', // TODO: 本番Android広告ユニットID
};

interface Props {
  style?: object;
}

export function AdBanner({ style }: Props) {
  const adUnitId = __DEV__
    ? TestIds.ADAPTIVE_BANNER
    : Platform.OS === 'ios'
      ? AD_UNIT_IDS.ios
      : AD_UNIT_IDS.android;

  return (
    <View style={[styles.container, style]}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
});
