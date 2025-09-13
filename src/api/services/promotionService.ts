import apiClient from '../client';
import { ApiResponse, PromotionItem, PromotionRequest } from '../../types/api';

class PromotionService {
  /**
   * 활성 프로모션 목록 조회
   */
  async getPromotions(): Promise<PromotionItem[]> {
    try {
      const response = await apiClient.axios.get<ApiResponse<PromotionItem[]>>('/promotions');
      return response.data.data || [];
    } catch (error) {
      console.error('Failed to fetch promotions:', error);
      throw error;
    }
  }

  /**
   * 프로모션 상세 조회
   */
  async getPromotionById(id: number): Promise<PromotionItem> {
    try {
      const response = await apiClient.axios.get<PromotionItem>(`/promotions/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch promotion ${id}:`, error);
      throw error;
    }
  }

  /**
   * 프로모션 생성/수정
   */
  async createOrUpdatePromotion(data: PromotionRequest): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.post<{ message: string }>('/promotions', data);
      return response.data;
    } catch (error) {
      console.error('Failed to create/update promotion:', error);
      throw error;
    }
  }

  /**
   * 프로모션 삭제
   */
  async deletePromotion(id: number): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.delete<{ message: string }>(`/promotions/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to delete promotion ${id}:`, error);
      throw error;
    }
  }

  /**
   * 현재 활성화된 프로모션만 조회
   */
  async getActivePromotions(): Promise<PromotionItem[]> {
    try {
      const promotions = await this.getPromotions();
      const now = new Date();

      return promotions.filter(promo => {
        if (!promo.p_is_active) return false;

        const startDate = promo.p_start_datetime ? new Date(promo.p_start_datetime) : null;
        const endDate = promo.p_end_datetime ? new Date(promo.p_end_datetime) : null;

        if (startDate && now < startDate) return false;
        if (endDate && now > endDate) return false;

        return true;
      }).sort((a, b) => a.p_display_order - b.p_display_order);
    } catch (error) {
      console.error('Failed to fetch active promotions:', error);
      throw error;
    }
  }

  /**
   * 메인 배너용 프로모션 조회 (첫 번째 활성 프로모션)
   */
  async getMainBanner(): Promise<PromotionItem | null> {
    try {
      const activePromotions = await this.getActivePromotions();
      return activePromotions.length > 0 ? activePromotions[0] : null;
    } catch (error) {
      console.error('Failed to fetch main banner:', error);
      throw error;
    }
  }
}

export default new PromotionService();