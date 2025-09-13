import apiClient from '../client';
import { ApiResponse, NoticeListItem, NoticeDetail, NoticeCreateRequest } from '../../types/api';

class NoticeService {
  /**
   * 공지사항 목록 조회
   */
  async getNotices(): Promise<NoticeListItem[]> {
    try {
      const response = await apiClient.axios.get<ApiResponse<NoticeListItem[]>>('/notices');
      return response.data.data || [];
    } catch (error) {
      console.error('Failed to fetch notices:', error);
      throw error;
    }
  }

  /**
   * 공지사항 상세 조회
   */
  async getNoticeById(id: number): Promise<NoticeDetail> {
    try {
      const response = await apiClient.axios.get<NoticeDetail>(`/notices/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch notice ${id}:`, error);
      throw error;
    }
  }

  /**
   * 공지사항 생성/수정
   */
  async createOrUpdateNotice(data: NoticeCreateRequest): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.post<{ message: string }>('/notices', data);
      return response.data;
    } catch (error) {
      console.error('Failed to create/update notice:', error);
      throw error;
    }
  }

  /**
   * 공지사항 삭제
   */
  async deleteNotice(id: number): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.delete<{ message: string }>(`/notices/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to delete notice ${id}:`, error);
      throw error;
    }
  }

  /**
   * 최신 공지사항 N개 조회
   */
  async getLatestNotices(limit: number = 3): Promise<NoticeListItem[]> {
    try {
      const notices = await this.getNotices();
      // 날짜 기준 정렬 후 limit 개수만큼 반환
      return notices
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, limit);
    } catch (error) {
      console.error('Failed to fetch latest notices:', error);
      throw error;
    }
  }
}

export default new NoticeService();