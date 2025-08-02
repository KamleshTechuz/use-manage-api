export default {

  frontendUrl: process.env.FRONTEND_URL,
  tokenExpiry: process.env.TOKEN_EXPIRY || '7d',
  minioBaseUrl: process.env.MINIO_BASE_URL || 'http://localhost:9000',
  frontendBaseUrl: process.env.FRONTEND_BASE_URL || 'http://localhost:5173',
  mailTokenSecret: process.env.MAIL_TOKEN_SECRET || 'TestSecret',
  jwtPassphrase: process.env.JWT_PASSPHRASE || 'top-secret',

  defaultPassword: 'UserManage@123',
  login: 'auth/login',
  resetForgetLink: 'auth/reset-password',
  passwordsaltRound: 10,

  emailType: { emailVerification: 0, forgotPassword: 1 },

  roles: {
    1: 'admin',
    2: 'user',
    'admin': 1,
    'user': 2,
  },
  allowedFiles: [
    // Images
    '.jpg', '.JPG', '.jpeg', '.JPEG', '.png', '.PNG', '.gif', '.GIF', '.bmp', '.BMP',
    '.tif', '.TIF', '.tiff', '.TIFF', '.svg', '.SVG', '.webp', '.WEBP',
  ],
  allowedFileSize: 15,
  userStatus: {
    Inactive: 0,
    Active: 1
  },
};
