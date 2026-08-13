import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Kit19SSOClient } from '../lib/sso/ssoClient';
import ssoConfig from '../config/ssoConfig';
import { toast } from 'react-toastify';

const Callback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const ssoClient = new Kit19SSOClient(ssoConfig);

    const handleCallback = async () => {
      try {
        const success = await ssoClient.handleCallback(
          (userData) => {
            console.log('SSO Login successful:', userData);
            navigate('/');
          },
          (error) => {
            console.error('SSO Login failed:', error);
            toast.error(error || 'SSO login failed');
            navigate('/login?error=true');
          }
        );

        if (!success) {
          navigate('/login?error=true');
        }
      } catch (error) {
        console.error('Callback error:', error);
        toast.error('Authentication failed');
        navigate('/login?error=true');
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f3f4f6',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '4px solid #2a9629',
          borderTopColor: 'transparent',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 16px',
        }} />
        <p style={{ color: '#6b7280', fontSize: '14px' }}>Completing sign in...</p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Callback;
