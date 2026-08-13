import { wcfInstance } from './instance';
import { ENDPOINTS } from '../config/api';
import { getSession } from '../utils/getSession';

export const getTriggerCampaignList = async ({ searchText = '', status = 'active', start = 0, length = 20 } = {}) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_TRIGGER_CAMPAIGN_LIST, {
    UserId: session.userId,
    ParentId: session.parentId,
    SearchText: searchText,
    Status: status === 'active' ? 1 : status === 'inactive' ? 2 : 0,
    Start: start,
    Length: length,
  });
  return res.data;
};

export const getTriggerCampaignById = async (id) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_TRIGGER_CAMPAIGN_BY_ID, {
    UserId: session.userId,
    ParentId: session.parentId,
    TriggerCampaignId: id,
  });
  return res.data;
};

export const insertTriggerCampaign = async (data) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.INSERT_TRIGGER_CAMPAIGN, {
    UserId: session.userId,
    ParentId: session.parentId,
    CampaignName: data.CampaignName,
    EventId: data.EventId,
    Audience: data.Audience || '',
    ...data,
  });
  return res.data;
};

export const updateTriggerCampaign = async (data) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.UPDATE_TRIGGER_CAMPAIGN, {
    UserId: session.userId,
    ParentId: session.parentId,
    ...data,
  });
  return res.data;
};

export const deleteTriggerCampaign = async (id) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.DELETE_TRIGGER_CAMPAIGN, {
    UserId: session.userId,
    ParentId: session.parentId,
    TriggerCampaignId: id,
  });
  return res.data;
};

export const updateTriggerCampaignStatus = async (id, isActive) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.UPDATE_TRIGGER_CAMPAIGN_STATUS, {
    UserId: session.userId,
    ParentId: session.parentId,
    TriggerCampaignId: id,
    IsActive: isActive,
  });
  return res.data;
};

export const getEventCollection = async () => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_EVENT_COLLECTION, {
    UserId: session.userId,
    ParentId: session.parentId,
  });
  return res.data;
};
