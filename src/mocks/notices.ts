import { INotice } from '../types';

export const mockNotices: INotice[] = [
  {
    id: '1',
    title: '설 연휴 배송 안내',
    content: '설 연휴 기간(1/28~1/31) 동안 배송이 중단됩니다. 미리 주문 부탁드립니다.',
    createdAt: new Date('2024-01-20T09:00:00'),
    isImportant: true
  },
  {
    id: '2',
    title: '가격 인상 사전 안내',
    content: '2월 1일부터 일부 제품의 가격이 조정됩니다. 자세한 내용은 공지사항을 확인해주세요.',
    createdAt: new Date('2024-01-18T14:00:00'),
    isImportant: false
  },
  {
    id: '3',
    title: '신규 상품 입고 안내',
    content: '프리미엄 올리브유 5L 제품이 새롭게 입고되었습니다.',
    createdAt: new Date('2024-01-17T10:00:00'),
    isImportant: false
  },
  {
    id: '4',
    title: '시스템 점검 안내',
    content: '1월 25일 새벽 2시~4시 시스템 점검이 예정되어 있습니다.',
    createdAt: new Date('2024-01-16T16:00:00'),
    isImportant: false
  },
  {
    id: '5',
    title: '배송 지역 확대',
    content: '제주도 지역 배송이 가능해졌습니다. 추가 배송비가 발생할 수 있습니다.',
    createdAt: new Date('2024-01-15T11:00:00'),
    isImportant: false
  }
];