import { wcfInstance } from './instance';
import { getSession } from '../utils/getSession';
import { API_CONFIG } from '../config/api';

const getBaseUrl = () => API_CONFIG.wcfUrl;

export async function getEmailTransactionList({ fromDate, toDate, userLogin, start = 0, length = 25 } = {}) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/GetEmailTransactionList';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    FromDate: fromDate || '',
    ToDate: toDate || '',
    UserLogin: userLogin || '',
    Start: start,
    Length: length,
  });
  return res.data;
}

export async function getEmailDeliveryReportList({ fromDate, toDate, name, start = 0, length = 15 } = {}) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/GetEmailDeliveryReportList';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    FromDate: fromDate || '',
    ToDate: toDate || '',
    Name: name || '',
    Start: start,
    Length: length,
  });
  return res.data;
}

export async function exportEmailTransaction({ fromDate, toDate, userLogin }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/ExportEmailTransaction';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    FromDate: fromDate || '',
    ToDate: toDate || '',
    UserLogin: userLogin || '',
  });
  return res.data;
}

export async function exportEmailDeliveryReport({ fromDate, toDate, name }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/ExportEmailDeliveryReport';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    FromDate: fromDate || '',
    ToDate: toDate || '',
    Name: name || '',
  });
  return res.data;
}
