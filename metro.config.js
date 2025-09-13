const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// 개발 서버에서 CORS 우회를 위한 프록시 설정
// 주의: 이 방법은 제한적이며, 실제로는 서버에서 CORS를 허용해야 함
module.exports = {
  ...config,
  server: {
    ...config.server,
    // 개발 서버 설정
    enhanceMiddleware: (middleware) => {
      return (req, res, next) => {
        // CORS 헤더 추가 (개발 환경용)
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

        if (req.method === 'OPTIONS') {
          res.writeHead(200);
          res.end();
          return;
        }

        return middleware(req, res, next);
      };
    },
  },
};