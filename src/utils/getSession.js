export const getToken = () => {
  return (
    localStorage.getItem('Token') ||
    localStorage.getItem('kit_token') ||
    localStorage.getItem('kit_sso_token') ||
    null
  );
};

export const getSession = () => {
  const token = getToken();
  const userIdRaw = localStorage.getItem('userId') || localStorage.getItem('kit_userId');
  const parentIdRaw = localStorage.getItem('ParentID') || localStorage.getItem('kit_parentId');
  const userId = parseInt(userIdRaw, 10);
  const parentId = parseInt(parentIdRaw, 10);

  return {
    token: token || null,
    userId: isNaN(userId) ? null : userId,
    parentId: isNaN(parentId) ? null : parentId,
    authType: localStorage.getItem('kit_auth_type') || 'local',
    FName: localStorage.getItem('FName') || '',
    LName: localStorage.getItem('LName') || '',
    EMail: localStorage.getItem('email') || '',
    Mobile: localStorage.getItem('Mobile') || '',
    LoginName: localStorage.getItem('LoginName') || localStorage.getItem('kit_loginName') || '',
    DisplayName: localStorage.getItem('DisplayName') || '',
    ProfilePicturePath: localStorage.getItem('ProfilePicturePath') || '',
    Logo: localStorage.getItem('Logo') || '',
    CompanyName: localStorage.getItem('CompanyName') || localStorage.getItem('DisplayName') || '',
    domain: localStorage.getItem('kit_domain') || '',
    ColorCode: localStorage.getItem('ColorCode') || '#2a9629',
    DeviceID: localStorage.getItem('DeviceID') || '10-60-4B-7A-92-E5',
    Timezone: localStorage.getItem('Timezone') || 'India Standard Time',
    TokenId: '-2295521862261168',
    isAuthenticated: !!token && !isNaN(userId),
  };
};

export const clearSession = () => {
  localStorage.clear();
  sessionStorage.clear();
};

export default getSession;
