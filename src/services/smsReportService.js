import { wcfInstance } from './instance';
import { ENDPOINTS } from '../config/api';
import { getSession } from '../utils/getSession';

export const getSmsTransactionReport = async ({ userId, fromDate, toDate, userLogin = '' }) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_SMS_TRANSACTION_REPORT, {
    UserId: session.userId,
    ParentId: session.parentId,
    FromDate: fromDate,
    ToDate: toDate,
    UserLogin: userLogin,
  });
  return res.data;
};

export const getSmsDeliveryReport = async ({ senderId, mobile, fromDate, toDate }) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_SMS_DELIVERY_REPORT, {
    UserId: session.userId,
    ParentId: session.parentId,
    SenderId: senderId,
    Mobile: mobile,
    FromDate: fromDate,
    ToDate: toDate,
  });
  return res.data;
};

export const getInternationalSmsReport = async ({ senderId, mobile, message, status, fromDate, toDate }) => {
  const session = getSession();
  const res = await wcfInstance.post(ENDPOINTS.GET_INTERNATIONAL_SMS_REPORT, {
    UserId: session.userId,
    ParentId: session.parentId,
    SenderId: senderId,
    Mobile: mobile,
    Message: message,
    Status: status,
    FromDate: fromDate,
    ToDate: toDate,
  });
  return res.data;
};
