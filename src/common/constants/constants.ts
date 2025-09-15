/* eslint-disable no-unused-vars */
export enum COMMON {
  DEFAULT_ROW_SPAN_TEXTAREA = 5,
  ONE_LINE_OF_NUMBER = 1,
  TWO_LINE_OF_NUMBER = 2,
  LINE_NUMBERS_TASK = 1,
  LINE_NUMBERS = 2,
  NUMBER_LINES = 3,
  ROW_SPAN_TEXTAREA = 5,
}

export enum SYSTEM_ERROR_CODE {
  NO_PERMISSION = 10,
}

export enum LANGUAGE {
    VI = 'vi',
    EN = 'en'
}

export const HEADER_HEIGHT = 20;

export const LIMIT_SIZE = 1024 * 1024 * 5; // limit 5mb

export enum NUMBER {
  ZERO = 0,
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
  SIX = 6,
  SEVEN = 7,
  TEN = 10,
}

export const TYPE_FORMAT_DATE = {
  DATE: 'YYYY-MM-DD',
  VN: 'DD-MM-YYYY',
  EN: 'MM-DD-YYYY',
  DATE_TIME: 'YYYY-MM-DD HH:mm:ss',
};

export const PAGINATION = {
  PER_PAGE: 10,
  PAGE: 1,
};

export const TYPE_SORT = {
  NEWEST: 1,
  OLDEST: 2,
  DEADLINE_ASC: 3,
  DEADLINE_DESC: 4,
};

export const API_URL = {
  // Backend URI
  // Storage backend URI
};

export const TYPE_IMAGES = [
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/svg',
  'image/hec',
  'image/jpg',
  'image/heic',
];

export type RadioType = {
  label: string;
  value: string;
};

export type ReturnKeyInputType =
  | 'none'
  | 'default'
  | 'done'
  | 'go'
  | 'next'
  | 'search'
  | 'send'
  | 'previous'
  | 'google'
  | 'join'
  | 'route'
  | 'yahoo'
  | 'emergency-call';

export type AutoCompleteType =
  | 'street-address'
  | 'cc-exp-month'
  | 'cc-exp-year'
  | 'postal-code'
  | 'cc-number'
  | 'password'
  | 'username'
  | 'cc-csc'
  | 'cc-exp'
  | 'email'
  | 'name'
  | 'tel'
  | 'off';

export type AutoCapitalize = 'none' | 'sentences' | 'words' | 'characters';

export const TOAST_SHOW_TIME = 2000;

export const TOAST_SHOW_LONG_TIME = 2500;

export const BLANK_VALUE = '';

export const LENGTH = {
  USERNAME: 8,
  PASSWORD: 8,
};
