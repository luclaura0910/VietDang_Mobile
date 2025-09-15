/**
 * @app DENTGO
 * @author KIENHT
 */

import { ic_facebook, ic_global, ic_letter, ic_phone_calling, ic_youtube, ic_zalo } from "@/assets";


export const CONTACT_TYPE = {
    LINK: 'LINK',
    MAIL: 'MAIL',
    TEL: 'TEL',
  };

export interface Social {
  id: number;
  image: string;
  link: string;
  title: string
}

export const socialList: Social[] = [
  {
    id: 1,
    image: ic_facebook,
    link: 'https://facebook.com/vietdangdentalvn',
    title: 'Facebook'
  },
  {
    id: 2,
    image: ic_phone_calling,
    link: 'tel:09092157486',
    title: '09092157486',
  },
  {
    id: 3,
    image: ic_global,
    link: 'https://vietdangdental.com',
    title: 'https://vietdangdental.com',
  },
  {
    id: 4,
    image: ic_letter,
    link: 'mailto:info@vietdangdental.com',
    title: 'info@vietdangdental.com',
  },
  {
    id: 5,
    image: ic_zalo,
    title: 'Zalo',
    link: 'https://zalo.me/vietdangdentalvn',
  },
  {
    id: 6,
    image: ic_youtube,
    title: "Youtube",
    link: "https://youtube.com/@vietdangdentalvn?si=20zCU9pggrpvg2kT",
  },
];
