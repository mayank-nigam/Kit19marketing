import { wcfInstance } from './instance';
import { ENDPOINTS } from '../config/api';
import { getSession } from '../utils/getSession';

export const getDltRegistrationList = async ({ searchText = '', start = 0, length = 20 } = {}) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_DLT_REGISTRATION_LIST, {
    UserId: session.userId,
    ParentId: session.parentId,
    SearchText: searchText,
    Start: start,
    Length: length,
  });
  return res.data;
};

export const getDltRegistrationById = async (id) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_DLT_REGISTRATION_BY_ID, {
    UserId: session.userId,
    ParentId: session.parentId,
    DltRegistrationId: id,
  });
  return res.data;
};

export const insertDltRegistration = async (data) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.INSERT_DLT_REGISTRATION, {
    UserId: session.userId,
    ParentId: session.parentId,
    EntityName: data.EntityName,
    PEId: data.PEId,
  });
  return res.data;
};

export const updateDltRegistration = async (data) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.UPDATE_DLT_REGISTRATION, {
    UserId: session.userId,
    ParentId: session.parentId,
    DltRegistrationId: data.Id,
    EntityName: data.EntityName,
    PEId: data.PEId,
  });
  return res.data;
};

export const deleteDltRegistration = async (id) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.DELETE_DLT_REGISTRATION, {
    UserId: session.userId,
    ParentId: session.parentId,
    DltRegistrationId: id,
  });
  return res.data;
};
