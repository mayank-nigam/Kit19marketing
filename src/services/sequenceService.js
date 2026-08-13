import { wcfInstance } from './instance';
import { API_CONFIG, ENDPOINTS } from '../config/api';

const getToken = () => {
  return localStorage.getItem('Token') || localStorage.getItem('kit_token') || API_CONFIG.universalToken;
};

const getUserId = () => {
  return localStorage.getItem('userId') || localStorage.getItem('kit_userId') || '0';
};

const getParentId = () => {
  return localStorage.getItem('ParentID') || localStorage.getItem('kit_parentId') || '0';
};

export const getSequenceList = async ({ searchText = '', sequenceName = '', status = 'active', start = 0, length = 20 } = {}) => {
  try {
    const response = await wcfInstance.post(ENDPOINTS.GET_SEQUENCE_LIST, {
      UserId: getUserId(),
      ParentId: getParentId(),
      SearchText: searchText,
      SequenceName: sequenceName,
      Status: status,
      Start: start,
      Length: length,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching sequence list:', error);
    throw error;
  }
};

export const getSequenceById = async (id) => {
  try {
    const response = await wcfInstance.post(ENDPOINTS.GET_SEQUENCE_BY_ID, { Id: id });
    return response.data;
  } catch (error) {
    console.error('Error fetching sequence by ID:', error);
    throw error;
  }
};

export const insertSequence = async (sequenceData) => {
  try {
    const response = await wcfInstance.post(ENDPOINTS.INSERT_SEQUENCE, {
      UserId: getUserId(),
      ...sequenceData,
    });
    return response.data;
  } catch (error) {
    console.error('Error inserting sequence:', error);
    throw error;
  }
};

export const updateSequence = async (sequenceData) => {
  try {
    const response = await wcfInstance.post(ENDPOINTS.UPDATE_SEQUENCE, {
      UserId: getUserId(),
      ...sequenceData,
    });
    return response.data;
  } catch (error) {
    console.error('Error updating sequence:', error);
    throw error;
  }
};

export const deleteSequence = async (sequenceId) => {
  try {
    const response = await wcfInstance.post(ENDPOINTS.DELETE_SEQUENCE, {
      SequenceId: sequenceId,
      UserId: getUserId(),
    });
    return response.data;
  } catch (error) {
    console.error('Error deleting sequence:', error);
    throw error;
  }
};

export const updateSequenceStatus = async (type, id, currentStatus) => {
  try {
    const response = await wcfInstance.post(ENDPOINTS.UPDATE_STATUS, {
      Type: type,
      Id: id,
      IsActive: currentStatus === 'checked' ? 0 : 1,
      UserId: getUserId(),
    });
    return response.data;
  } catch (error) {
    console.error('Error updating status:', error);
    throw error;
  }
};
