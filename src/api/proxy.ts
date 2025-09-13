// 프록시 서버 설정 - CORS 우회용
// 개발 환경에서만 사용

export const PROXY_URLS = {
  // 공개 CORS 프록시 서비스들
  corsAnywhere: 'https://cors-anywhere.herokuapp.com/',
  allOrigins: 'https://api.allorigins.win/raw?url=',
  corsProxy: 'https://corsproxy.io/?',
  thingProxy: 'https://thingproxy.freeboard.io/fetch/',

  // 로컬 프록시 (설정 필요)
  local: 'http://localhost:8080/',
};

export const getProxiedUrl = (url: string, useProxy: boolean = true): string => {
  if (!useProxy) return url;

  // 개발 환경에서만 프록시 사용
  if (__DEV__) {
    // corsProxy.io 사용 (가장 안정적)
    return `${PROXY_URLS.corsProxy}${encodeURIComponent(url)}`;
  }

  return url;
};

// API 엔드포인트에 프록시 적용
export const withProxy = (baseUrl: string): string => {
  if (__DEV__) {
    // 개발 환경에서 프록시 사용
    return getProxiedUrl(baseUrl);
  }
  return baseUrl;
};