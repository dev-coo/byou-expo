import MockAdapter from 'axios-mock-adapter';
import apiClient from '../../client';
import promotionService from '../promotionService';
import { PromotionItem } from '../../../types/api';

describe('PromotionService', () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient.axios);
  });

  afterEach(() => {
    mock.restore();
  });

  describe('getPromotions', () => {
    it('should fetch all promotions successfully', async () => {
      const mockPromotions: PromotionItem[] = [
        {
          p_idx: 1,
          p_title: '프로모션 1',
          p_image_url: 'https://example.com/image1.jpg',
          p_action_type: 'LINK',
          p_action_target: 'https://example.com',
          p_display_order: 1,
          p_is_active: true,
          p_start_datetime: '2024-01-01T00:00:00',
          p_end_datetime: '2024-12-31T23:59:59',
        },
      ];

      mock.onGet('/promotions').reply(200, {
        data: mockPromotions,
      });

      const result = await promotionService.getPromotions();

      expect(result).toEqual(mockPromotions);
      expect(result[0].p_title).toBe('프로모션 1');
    });
  });

  describe('getActivePromotions', () => {
    it('should filter only active promotions', async () => {
      const now = new Date();
      const pastDate = new Date(now);
      pastDate.setDate(pastDate.getDate() - 10);
      const futureDate = new Date(now);
      futureDate.setDate(futureDate.getDate() + 10);

      const mockPromotions: PromotionItem[] = [
        {
          p_idx: 1,
          p_title: '활성 프로모션',
          p_image_url: 'https://example.com/active.jpg',
          p_action_type: 'LINK',
          p_action_target: '',
          p_display_order: 1,
          p_is_active: true,
          p_start_datetime: pastDate.toISOString(),
          p_end_datetime: futureDate.toISOString(),
        },
        {
          p_idx: 2,
          p_title: '비활성 프로모션',
          p_image_url: 'https://example.com/inactive.jpg',
          p_action_type: 'LINK',
          p_action_target: '',
          p_display_order: 2,
          p_is_active: false,
          p_start_datetime: pastDate.toISOString(),
          p_end_datetime: futureDate.toISOString(),
        },
        {
          p_idx: 3,
          p_title: '만료된 프로모션',
          p_image_url: 'https://example.com/expired.jpg',
          p_action_type: 'LINK',
          p_action_target: '',
          p_display_order: 3,
          p_is_active: true,
          p_start_datetime: pastDate.toISOString(),
          p_end_datetime: pastDate.toISOString(), // 이미 종료됨
        },
      ];

      mock.onGet('/promotions').reply(200, {
        data: mockPromotions,
      });

      const result = await promotionService.getActivePromotions();

      expect(result).toHaveLength(1);
      expect(result[0].p_title).toBe('활성 프로모션');
    });

    it('should sort promotions by display order', async () => {
      const now = new Date();
      const futureDate = new Date(now);
      futureDate.setDate(futureDate.getDate() + 10);

      const mockPromotions: PromotionItem[] = [
        {
          p_idx: 1,
          p_title: '두 번째 프로모션',
          p_image_url: 'https://example.com/2.jpg',
          p_action_type: 'LINK',
          p_action_target: '',
          p_display_order: 2,
          p_is_active: true,
          p_start_datetime: now.toISOString(),
          p_end_datetime: futureDate.toISOString(),
        },
        {
          p_idx: 2,
          p_title: '첫 번째 프로모션',
          p_image_url: 'https://example.com/1.jpg',
          p_action_type: 'LINK',
          p_action_target: '',
          p_display_order: 1,
          p_is_active: true,
          p_start_datetime: now.toISOString(),
          p_end_datetime: futureDate.toISOString(),
        },
      ];

      mock.onGet('/promotions').reply(200, {
        data: mockPromotions,
      });

      const result = await promotionService.getActivePromotions();

      expect(result[0].p_title).toBe('첫 번째 프로모션');
      expect(result[1].p_title).toBe('두 번째 프로모션');
    });
  });

  describe('getMainBanner', () => {
    it('should return the first active promotion as main banner', async () => {
      const now = new Date();
      const futureDate = new Date(now);
      futureDate.setDate(futureDate.getDate() + 10);

      const mockPromotions: PromotionItem[] = [
        {
          p_idx: 1,
          p_title: '메인 배너',
          p_image_url: 'https://example.com/main.jpg',
          p_action_type: 'LINK',
          p_action_target: '',
          p_display_order: 1,
          p_is_active: true,
          p_start_datetime: now.toISOString(),
          p_end_datetime: futureDate.toISOString(),
        },
      ];

      mock.onGet('/promotions').reply(200, {
        data: mockPromotions,
      });

      const result = await promotionService.getMainBanner();

      expect(result).not.toBeNull();
      expect(result?.p_title).toBe('메인 배너');
    });

    it('should return null when no active promotions', async () => {
      mock.onGet('/promotions').reply(200, {
        data: [],
      });

      const result = await promotionService.getMainBanner();

      expect(result).toBeNull();
    });
  });

  describe('deletePromotion', () => {
    it('should delete promotion successfully', async () => {
      mock.onDelete('/promotions/1').reply(200, {
        message: '프로모션 삭제 성공',
      });

      const result = await promotionService.deletePromotion(1);

      expect(result.message).toBe('프로모션 삭제 성공');
    });
  });
});