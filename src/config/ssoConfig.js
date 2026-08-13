const getSSOConfig = () => {
  const isDevelopment = import.meta.env.DEV;
  const appOrigin = window.location.origin;

  return {
    ssoLoginUrl: import.meta.env.VITE_SSO_LOGIN_URL || 'https://sso.kit19.com/login',
    ssoLogoutUrl: import.meta.env.VITE_SSO_LOGOUT_URL || 'https://sso.kit19.com/logout',
    ssoApiUrl: import.meta.env.VITE_SSO_API_URL || 'https://auth.kit19.com/api/',

    appName: 'Kit19 Marketing',
    appId: 'kit19-marketing',

    callbackUrl: `${appOrigin}/callback`,
    logoutUrl: `${appOrigin}/logout`,
    errorUrl: `${appOrigin}/login?error=true`,

    tokenStorageKey: 'kit_token',
    userStorageKey: 'kit_user',
    refreshTokenKey: 'kit_refresh_token',

    tokenRefreshInterval: 5 * 60 * 1000,
    sessionTimeout: 30 * 60 * 1000,

    enableMultiTabSync: true,
    enableAutoLogout: true,
    requireSecureConnection: !isDevelopment,

    enableSocialLogin: true,
    enableMFA: true,
    enableAutoRefresh: true,

    scopes: ['openid', 'profile', 'email', 'phone'],

    userInfoClaims: {
      userId: 'sub',
      email: 'email',
      name: 'name',
      phone: 'phone_number',
      picture: 'picture',
      emailVerified: 'email_verified',
      phoneVerified: 'phone_number_verified'
    },

    redirectOnLogin: '/',
    redirectOnLogout: '/login',
    preserveReturnUrl: true,

    debug: isDevelopment,
    enableConsoleLogging: isDevelopment,

    endpoints: {
      authenticate: '/auth/authenticate',
      validateToken: '/auth/validate',
      refreshToken: '/auth/refresh',
      logout: '/auth/logout',
      userInfo: '/user/info',
      userProfile: '/user/profile'
    }
  };
};

let config = null;

export const initSSOConfig = () => {
  if (!config) {
    config = getSSOConfig();
  }
  return config;
};

export const getSSOConfigInstance = () => {
  if (!config) {
    config = getSSOConfig();
  }
  return config;
};

export default getSSOConfig();
