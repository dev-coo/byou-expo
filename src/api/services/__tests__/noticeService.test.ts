import MockAdapter from 'axios-mock-adapter';
import apiClient from '../../client';
import noticeService from '../noticeService';
import { NoticeListItem, NoticeDetail } from '../../../types/api';

describe('NoticeService', () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient.axios);
  });

  afterEach(() => {
    mock.restore();
  });

  describe('getNotices', () => {
    it('should fetch all notices successfully', async () => {
      const mockNotices: NoticeListItem[] = [
        {
          n_idx: 1,
          n_title: '공지사항 1',
          created_at: '2024-01-01',
        },
        {
          n_idx: 2,
          n_title: '공지사항 2',
          created_at: '2024-01-02',
        },
      ];

      mock.onGet('/notices').reply(200, {
        data: mockNotices,
      });

      const result = await noticeService.getNotices();

      expect(result).toEqual(mockNotices);
      expect(result).toHaveLength(2);
    });

    it('should handle empty notices list', async () => {
      mock.onGet('/notices').reply(200, {
        data: [],
      });

      const result = await noticeService.getNotices();

      expect(result).toEqual([]);
    });

    it('should handle API errors', async () => {
      mock.onGet('/notices').reply(500);

      await expect(noticeService.getNotices()).rejects.toThrow();
    });
  });

  describe('getLatestNotices', () => {
    it('should return latest notices sorted by date', async () => {
      const mockNotices: NoticeListItem[] = [
        {
          n_idx: 1,
          n_title: '오래된 공지',
          created_at: '2024-01-01',
        },
        {
          n_idx: 2,
          n_title: '최신 공지',
          created_at: '2024-01-10',
        },
        {
          n_idx: 3,
          n_title: '중간 공지',
          created_at: '2024-01-05',
        },
      ];

      mock.onGet('/notices').reply(200, {
        data: mockNotices,
      });

      const result = await noticeService.getLatestNotices(2);

      expect(result).toHaveLength(2);
      expect(result[0].n_idx).toBe(2); // 최신 공지가 첫 번째
      expect(result[1].n_idx).toBe(3); // 중간 공지가 두 번째
    });
  });

  describe('getNoticeById', () => {
    it('should fetch notice details by id', async () => {
      const mockNoticeDetail: NoticeDetail = {
        n_idx: 1,
        n_title: '상세 공지사항',
        n_detail: '공지사항 내용입니다.',
        created_at: '2024-01-01',
      };

      mock.onGet('/notices/1').reply(200, mockNoticeDetail);

      const result = await noticeService.getNoticeById(1);

      expect(result).toEqual(mockNoticeDetail);
      expect(result.n_title).toBe('상세 공지사항');
    });

    it('should handle 404 error for non-existent notice', async () => {
      mock.onGet('/notices/999').reply(404);

      await expect(noticeService.getNoticeById(999)).rejects.toThrow();
    });
  });

  describe('createOrUpdateNotice', () => {
    it('should create new notice successfully', async () => {
      const newNotice = {
        n_title: '새 공지사항',
        n_detail: '새 공지사항 내용',
      };

      mock.onPost('/notices').reply(200, {
        message: '공지사항 생성/수정 성공',
      });

      const result = await noticeService.createOrUpdateNotice(newNotice);

      expect(result.message).toBe('공지사항 생성/수정 성공');
    });
  });

  describe('deleteNotice', () => {
    it('should delete notice successfully', async () => {
      mock.onDelete('/notices/1').reply(200, {
        message: '공지사항 삭제 성공',
      });

      const result = await noticeService.deleteNotice(1);

      expect(result.message).toBe('공지사항 삭제 성공');
    });
  });
});