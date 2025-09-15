const keyFastStore = {
    language: 'setting.language',
    listGroupDisplay: 'display-group',
    listCategory: 'listCategory',
    postDetail: 'postDetail',
    ['product.recentSearch']: 'product.recentSearch',
    extraInfo: 'extraInfo',
    listPromotionPano: 'listPromotionPano',
    listCustomerDetail: 'listCustomerDetail',
    dataUser: 'dataUser',
    mainPano: 'mainPano',
    fcmToken: 'fcmToken',
    staffDetail: 'staffDetail',
    listManufacturer: 'listManufacturer',
    listCategories: 'listCategories',
    allPanos: 'allPanos',
    defaultImage: 'defaultImage',
    changePickCartInfo: 'changePickCartInfo',
    notificationImportance: 'notification.importance',
} as const;

type TypeKeyFast = typeof keyFastStore;

type keyFastStore = keyof TypeKeyFast;

export type TFastStore = TypeKeyFast[keyFastStore];

export {keyFastStore};
