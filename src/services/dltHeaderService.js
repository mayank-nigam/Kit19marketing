import { serviceinstance } from './instance';
import { ENDPOINTS } from '../config/api';
import { getSession } from '../utils/getSession';

export const getDltEntityInfo = async () => {
  const session = getSession();
  const res = await serviceinstance.post(ENDPOINTS.GET_DLT_ENTITY_INFO, {
    Token: session.token || '',
    LoggedUserId: session.userId,
    Message: '',
    MAC_Address: '',
    IP_Address: '',
    Details: { userid: session.userId },
  });
  return res.data;
};

export const getSenderIdDetails = async (orderBy = 'Name') => {
  const session = getSession();
  const res = await serviceinstance.post(ENDPOINTS.GET_SENDER_ID_DETAILS, {
    Token: session.token || '',
    LoggedUserId: session.userId,
    Message: '',
    MAC_Address: '',
    IP_Address: '',
    Details: { OrderBy: orderBy, userid: session.userId },
  });
  return res.data;
};

export const associateSenderId = async (senderList) => {
  const session = getSession();
  const res = await serviceinstance.post(ENDPOINTS.ASSOCIATE_SENDER_ID, {
    Token: session.token || '',
    LoggedUserId: session.userId,
    Message: '',
    MAC_Address: '',
    IP_Address: '',
    Details: { SenderList: senderList, userid: session.userId },
  });
  return res.data;
};

export const dissociateSenderId = async (senderId) => {
  const session = getSession();
  const res = await serviceinstance.post(ENDPOINTS.DISSOCIATE_SENDER_ID, {
    Token: session.token || '',
    LoggedUserId: session.userId,
    Message: '',
    MAC_Address: '',
    IP_Address: '',
    Details: { SenderID: senderId, userid: session.userId },
  });
  return res.data;
};
