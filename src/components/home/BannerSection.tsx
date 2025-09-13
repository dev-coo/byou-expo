import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { mockBanners } from '../../mocks/banners';

const { width: screenWidth } = Dimensions.get('window');

const BannerSection = () => {
  const router = useRouter();
  const banner = mockBanners[0]; // 단일 배너만 표시

  if (!banner) {
    return <PlaceholderBanner />;
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => banner.linkUrl && router.push(banner.linkUrl as any)}
      activeOpacity={0.9}
    >
      <View style={styles.bannerWrapper}>
        <Image
          source={{ uri: banner.imageUrl }}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerTitle}>{banner.title}</Text>
          {banner.description && (
            <Text style={styles.bannerDescription}>{banner.description}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const PlaceholderBanner = () => {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push('/promotions')}
      activeOpacity={0.9}
    >
      <View style={styles.placeholderBanner}>
        <View style={styles.placeholderContent}>
          <Text style={styles.placeholderEmoji}>🎯</Text>
          <View>
            <Text style={styles.placeholderTitle}>이벤트 & 프로모션</Text>
            <Text style={styles.placeholderSubtitle}>준비 중입니다</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const SkeletonBannerSection = () => {
  return (
    <View style={styles.container}>
      <View style={styles.skeletonBanner} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 10,
  },
  bannerWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bannerImage: {
    width: '100%',
    height: 120,
    backgroundColor: Colors.surface,
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.white,
  },
  bannerDescription: {
    fontSize: 14,
    color: Colors.text.white,
    marginTop: 2,
    opacity: 0.9,
  },

  // Placeholder
  placeholderBanner: {
    height: 120,
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  placeholderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  placeholderEmoji: {
    fontSize: 40,
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  placeholderSubtitle: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginTop: 2,
  },

  // Skeleton
  skeletonBanner: {
    height: 120,
    backgroundColor: Colors.surface,
    borderRadius: 12,
  },
});

export default BannerSection;
export { SkeletonBannerSection };