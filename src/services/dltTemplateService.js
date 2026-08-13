import { serviceinstance } from './instance';
import { ENDPOINTS } from '../config/api';
import { getSession } from '../utils/getSession';

const buildPayload = (details) => {
  const session = getSession();
  return {
    Token: session.token || '',
    LoggedUserId: session.userId,
    Message: '',
    MAC_Address: '',
    IP_Address: '',
    Details: { ...details, userid: session.userId },
  };
};

export const getDltEntityInfo = async () => {
  const res = await serviceinstance.post(ENDPOINTS.GET_DLT_ENTITY_INFO, buildPayload({}));
  return res.data;
};

export const getSenderIdList = async () => {
  const res = await serviceinstance.post(ENDPOINTS.GET_SENDER_ID_LIST, buildPayload({}));
  return res.data;
};

export const getUserFilter = async () => {
  const res = await serviceinstance.post(ENDPOINTS.GET_USER_FILTER, buildPayload({}));
  return res.data;
};

export const viewTemplates = async (searchText = '') => {
  const res = await serviceinstance.post(ENDPOINTS.VIEW_TEMPLATES, buildPayload({ SearchText: searchText }));
  return res.data;
};

export const saveDltTemplate = async (data) => {
  const res = await serviceinstance.post(ENDPOINTS.SAVE_DLT_TEMPLATE, buildPayload({
    DLT_TemplateID: data.TemplateID,
    MessageType: data.MessageType,
    TemplateText: data.TemplateText,
    IsUnicode: data.IsUnicode,
    ActiveStatus: '1',
    SenderIDs: data.SenderIDs,
    TemplateName: data.TemplateName,
    IsStock: data.IsStock,
  }));
  return res.data;
};

export const updateDltTemplate = async (data) => {
  const res = await serviceinstance.post(ENDPOINTS.UPDATE_DLT_TEMPLATE, buildPayload({
    DLT_TemplateID: data.TemplateID,
    MessageType: data.MessageType,
    TemplateText: data.TemplateText,
    IsUnicode: data.IsUnicode,
    ActiveStatus: '1',
    SenderIDs: data.SenderIDs,
    TemplateName: data.TemplateName,
    IsStock: data.IsStock,
  }));
  return res.data;
};

export const deleteDltTemplate = async (templateId) => {
  const session = getSession();
  const res = await serviceinstance.post(ENDPOINTS.DELETE_DLT_TEMPLATE, {
    Token: session.token || '',
    LoggedUserId: session.userId,
    Message: '',
    MAC_Address: '',
    IP_Address: '',
    Details: { DLTTID: templateId, parentId: session.parentId },
  });
  return res.data;
};

export const getSenderIdsByTemplate = async (templateId) => {
  const res = await serviceinstance.post(ENDPOINTS.GET_SENDER_IDS_BY_TEMPLATE, buildPayload({ TemplateID: templateId }));
  return res.data;
};

export const getEditTemplateDetails = async (templateId) => {
  const res = await serviceinstance.post(ENDPOINTS.GET_EDIT_TEMPLATE_DETAILS, buildPayload({ TemplateID: templateId }));
  return res.data;
};
