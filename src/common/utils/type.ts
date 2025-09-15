/* eslint-disable no-unused-vars */
export type Item = {
  id: string;
  name: string;
};

export enum AddressDefaultType {
  DEFAULT = 'Default',
  NORMAL = 'Normal',
}

export type ProvinceType = {
  id: string;
  name: string;
  code: number;
};

export type DistrictType = {
  id: string;
  name: string;
  code: number;
  province_code: number;
};

export type WardType = {
  id: string;
  name: string;
  code: number;
  province_code: number;
  district_code: number;
};

export type MergeData = {
  arr: any[];
  type: 'create' | 'update' | 'delete';
  obj?: any;
  id?: number;
};

export type ItemSelectMultiple = {
  id: string;
  name: string;
  disabled?: boolean;
};

export type ActionSheetType = {
  text: string;
  icon?: string;
  iconColor?: string;
};

export type ItemType = {
  label: string;
  value: string | number;
};

export type PlatformType = {
  label?: string | undefined;
  value: string | number;
  icon: string;
};

export type SocialType = {
  id: string;
  personal_id: string;
  facebook: string;
  youtube: string;
  tiktok: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  github: string;
  created_at: string;
  updated_at: string;
};

export type ToastType = {
  type?: string;
  message?: string;
  showTime?: number;
};

export type GoogleUserType = {
  email: string | null;
  familyName: string | null;
  givenName: string | null;
  id: string | null;
  name: string | null;
  photo: string | null;
};

export type FacebookUserType = {
  email: string | null;
  id: string | null;
  name: string | null;
  picture: PictureType | null;
};

export type PictureType = {
  data: PictureDataType | null;
};

export type PictureDataType = {
  is_silhouette: boolean | null;
  height: number | null;
  width: number | null;
  url: string | null;
};

export type ProfileType = {
  id: string | null;
  user_id: string | null;
  full_name: string | null;
  dob: string | null;
  phone: string | null;
  gender_id: number | null;
};

export type AvatarType = {
  id: string | undefined;
  user_id: string | undefined;
  image: string | undefined;
  file_name: string | undefined;
  created_at: string | undefined;
  updated_at: string | undefined;
};

export type UserType = {};

export type UserDataType = {
  user: UserType;
  token: string;
};

export const SocialProviderType = {
  facebook: 'facebook',
  google: 'google',
};

export const ImagePickerErrorCode = {
  noPermission: 'E_NO_LIBRARY_PERMISSION',
};
