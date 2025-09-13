import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { mockNotices } from '../../mocks/notices';

const NoticeSection = () => {
  const router = useRouter();

  // 최신 공지 3개만 가져오기
  const displayNotices = mockNotices.slice(0, 3);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Ionicons name="megaphone-outline" size={20} color={Colors.text.primary} />
          <Text style={styles.title}>공지사항</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/notices')}
          style={styles.moreButton}
        >
          <Text style={styles.moreText}>전체보기</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.text.secondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.noticeList}>
        {displayNotices.map((notice, index) => (
          <TouchableOpacity
            key={notice.id}
            style={[
              styles.noticeItem,
              index === displayNotices.length - 1 && styles.lastItem
            ]}
            activeOpacity={0.7}
          >
            <View style={styles.noticeContent}>
              {notice.isImportant && (
                <View style={styles.importantBadge}>
                  <Text style={styles.importantText}>중요</Text>
                </View>
              )}
              <Text
                style={[
                  styles.noticeTitle,
                  notice.isImportant && styles.importantTitle
                ]}
                numberOfLines={1}
              >
                {notice.title}
              </Text>
              <Text style={styles.noticeDate}>
                {new Date(notice.createdAt).toLocaleDateString('ko-KR', {
                  month: 'numeric',
                  day: 'numeric'
                })}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const SkeletonNoticeSection = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonMore} />
      </View>
      <View style={styles.noticeList}>
        {[1, 2, 3].map((item) => (
          <View key={item} style={styles.skeletonItem}>
            <View style={styles.skeletonNoticeTitle} />
            <View style={styles.skeletonNoticeDate} />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginVertical: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  moreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  moreText: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  noticeList: {
    gap: 12,
  },
  noticeItem: {
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  lastItem: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  noticeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  importantBadge: {
    backgroundColor: Colors.error,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  importantText: {
    fontSize: 11,
    color: Colors.text.white,
    fontWeight: 'bold',
  },
  noticeTitle: {
    flex: 1,
    fontSize: 14,
    color: Colors.text.primary,
  },
  importantTitle: {
    fontWeight: '600',
  },
  noticeDate: {
    fontSize: 12,
    color: Colors.text.secondary,
  },

  // Skeleton styles
  skeletonTitle: {
    width: 80,
    height: 20,
    backgroundColor: Colors.surface,
    borderRadius: 4,
  },
  skeletonMore: {
    width: 60,
    height: 16,
    backgroundColor: Colors.surface,
    borderRadius: 4,
  },
  skeletonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  skeletonNoticeTitle: {
    width: '70%',
    height: 16,
    backgroundColor: Colors.surface,
    borderRadius: 4,
  },
  skeletonNoticeDate: {
    width: 40,
    height: 14,
    backgroundColor: Colors.surface,
    borderRadius: 4,
  },
});

export default NoticeSection;
export { SkeletonNoticeSection };