# CORS 문제 해결 가이드

## 문제 상황
웹 브라우저에서 `https://byou.mesoft.kr:3030/api`로 API 요청 시 CORS 에러 발생

## 해결 방법

### 1. React Native 앱에서 테스트 (권장)
- iOS Simulator 또는 Android Emulator 사용
- React Native 앱은 CORS 제약이 없음
```bash
pnpm android  # Android
pnpm ios      # iOS
```

### 2. 서버에서 CORS 허용 (근본적 해결)
백엔드 서버에서 다음 헤더 추가 필요:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### 3. 프록시 서버 사용 (임시 해결)

#### 옵션 A: 로컬 프록시 서버
```bash
# cors-anywhere 설치
npm install -g cors-anywhere

# 프록시 서버 실행
cors-anywhere
```

그 후 API 클라이언트에서 URL 변경:
```javascript
const BASE_URL = 'http://localhost:8080/https://byou.mesoft.kr:3030/api';
```

#### 옵션 B: 공개 프록시 서비스
```javascript
// src/api/client.ts에서 수정
const BASE_URL = 'https://cors-anywhere.herokuapp.com/https://byou.mesoft.kr:3030/api';
```

⚠️ 주의: 공개 프록시는 보안상 위험할 수 있으며, 프로덕션에서는 사용하지 마세요.

### 4. 브라우저 확장 프로그램 (개발용)
- Chrome: "CORS Unblock" 또는 "Allow CORS" 확장 프로그램 설치
- 개발 중에만 사용, 프로덕션에서는 비활성화

## 현재 설정
- `src/api/client.ts`: CORS 에러 감지 및 로깅
- `metro.config.js`: 개발 서버 CORS 헤더 추가 (효과 제한적)

## 테스트 방법
1. API 테스트 페이지 접속: `/api-test`
2. "서버 연결 테스트 (Ping)" 버튼 클릭
3. 콘솔에서 에러 확인

## 권장 사항
1. **개발**: React Native 앱에서 테스트
2. **프로덕션**: 서버에서 CORS 설정
3. **긴급**: 로컬 프록시 서버 사용