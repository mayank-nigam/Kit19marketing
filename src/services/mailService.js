import { wcfInstance } from './instance';
import { getSession } from '../utils/getSession';
import { API_CONFIG, ENDPOINTS } from '../config/api';

const getBaseUrl = () => API_CONFIG.wcfUrl;

export async function getMailIDList({ searchText = '', start = 0, length = 20 } = {}) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/GetMailIDList';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    SearchText: searchText,
    Start: start,
    Length: length,
  });
  return res.data;
}

export async function addMailId({ mailId }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/AddMailId';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    MailId: mailId,
  });
  return res.data;
}

export async function deleteMailId({ mailIds }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/DeleteMailId';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    MailIds: mailIds,
  });
  return res.data;
}

export async function setDefaultMailId({ mailId }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/SetDefaultMailId';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    MailId: mailId,
  });
  return res.data;
}

export async function getMailTemplateList({ searchText = '', start = 0, length = 20 } = {}) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/GetMailTemplateList';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    SearchText: searchText,
    Start: start,
    Length: length,
  });
  return res.data;
}

export async function addMailTemplate({ name, subject, body, dynamicValuesFrom }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/AddMailTemplate';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    Name: name,
    Subject: subject,
    Body: body,
    DynamicValuesFrom: dynamicValuesFrom || 'Enquiry',
  });
  return res.data;
}

export async function deleteMailTemplate({ templateId }) {
  const { userId } = getSession();
  const url = getBaseUrl() + 'UserCRMCampaign/Service/IMSService.asmx/DeleteMailTemplate';
  const res = await wcfInstance.post(url, {
    UserId: userId,
    TemplateId: templateId,
  });
  return res.data;
}
