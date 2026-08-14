import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login';
import Callback from './pages/Callback';
import SequenceMaster from './pages/SequenceMaster';
import EngagementCenter from './pages/EngagementCenter';
import ManageDLT from './pages/ManageDLT';
import ManageDLTHeader from './pages/ManageDLTHeader';
import ManageDLTTemplate from './pages/ManageDLTTemplate';
import SMSTransaction from './pages/SMSTransaction';
import SMSDeliveryReport from './pages/SMSDeliveryReport';
import InternationalSMSReport from './pages/InternationalSMSReport';
import SendSMS from './pages/SendSMS';
import ScheduledSMS from './pages/ScheduledSMS';
import AddMails from './pages/AddMails';
import AddMailTemplate from './pages/AddMailTemplate';
import SendMail from './pages/SendMail';
import EmailTransaction from './pages/EmailTransaction';
import EmailDeliveryReport from './pages/EmailDeliveryReport';
import CreateIVR from './pages/CreateIVR';
import UploadVoice from './pages/UploadVoice';
import VoiceTransaction from './pages/VoiceTransaction';
import VoiceDeliveryReport from './pages/VoiceDeliveryReport';
import ObdBroadcastReport from './pages/ObdBroadcastReport';
import VoiceDeliveryReponly from './pages/VoiceDeliveryReponly';
import SendVoice from './pages/SendVoice';
import ScheduledVoice from './pages/ScheduledVoice';
import ManageGroups from './pages/ManageGroups';
import HttpSmsApi from './pages/HttpSmsApi';
import HttpEmailApi from './pages/HttpEmailApi';
import HttpVoiceApi from './pages/HttpVoiceApi';
import TopUpCredits from './pages/TopUpCredits';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import { clearSession } from './utils/getSession';

function useCrossTabLogout() {
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'Token' && !e.newValue) {
        console.log('[Kit19Marketing] Cross-tab logout detected – clearing session and redirecting.');
        clearSession();
        window.location.href = '/login';
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
}

function Layout({ children }) {
  return <AppLayout>{children}</AppLayout>;
}

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/callback" element={<Callback />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <Layout>
            <SequenceMaster />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/sequence-master"
      element={
        <ProtectedRoute>
          <Layout>
            <SequenceMaster />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/engagement-center"
      element={
        <ProtectedRoute>
          <Layout>
            <EngagementCenter />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/manage-dlt"
      element={
        <ProtectedRoute>
          <Layout>
            <ManageDLT />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/manage-dlt-header"
      element={
        <ProtectedRoute>
          <Layout>
            <ManageDLTHeader />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/manage-dlt-template"
      element={
        <ProtectedRoute>
          <Layout>
            <ManageDLTTemplate />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/sms-transaction"
      element={
        <ProtectedRoute>
          <Layout>
            <SMSTransaction />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/sms-delivery-report"
      element={
        <ProtectedRoute>
          <Layout>
            <SMSDeliveryReport />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/international-sms-report"
      element={
        <ProtectedRoute>
          <Layout>
            <InternationalSMSReport />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/send-sms"
      element={
        <ProtectedRoute>
          <Layout>
            <SendSMS />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/scheduled-sms"
      element={
        <ProtectedRoute>
          <Layout>
            <ScheduledSMS />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/add-mails"
      element={
        <ProtectedRoute>
          <Layout>
            <AddMails />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/add-mail-template"
      element={
        <ProtectedRoute>
          <Layout>
            <AddMailTemplate />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/send-mail"
      element={
        <ProtectedRoute>
          <Layout>
            <SendMail />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/email-transaction"
      element={
        <ProtectedRoute>
          <Layout>
            <EmailTransaction />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/email-delivery-report"
      element={
        <ProtectedRoute>
          <Layout>
            <EmailDeliveryReport />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/create-ivr-flow"
      element={
        <ProtectedRoute>
          <Layout>
            <CreateIVR />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/upload-voice"
      element={
        <ProtectedRoute>
          <Layout>
            <UploadVoice />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/voice-transaction"
      element={
        <ProtectedRoute>
          <Layout>
            <VoiceTransaction />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/voice-delivery-report"
      element={
        <ProtectedRoute>
          <Layout>
            <VoiceDeliveryReport />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/obd-broadcast-report"
      element={
        <ProtectedRoute>
          <Layout>
            <ObdBroadcastReport />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/voice-delivery-reponly"
      element={
        <ProtectedRoute>
          <Layout>
            <VoiceDeliveryReponly />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/send-voice"
      element={
        <ProtectedRoute>
          <Layout>
            <SendVoice />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/scheduled-voice"
      element={
        <ProtectedRoute>
          <Layout>
            <ScheduledVoice />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/manage-groups"
      element={
        <ProtectedRoute>
          <Layout>
            <ManageGroups />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/http-sms-api"
      element={
        <ProtectedRoute>
          <Layout>
            <HttpSmsApi />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/http-email-api"
      element={
        <ProtectedRoute>
          <Layout>
            <HttpEmailApi />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/http-voice-api"
      element={
        <ProtectedRoute>
          <Layout>
            <HttpVoiceApi />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route
      path="/topup-credits"
      element={
        <ProtectedRoute>
          <Layout>
            <TopUpCredits />
          </Layout>
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  useCrossTabLogout();

  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />
      <AppRoutes />
    </BrowserRouter>
  );
}
