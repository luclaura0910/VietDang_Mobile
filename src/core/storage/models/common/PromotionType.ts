/* eslint-disable no-unused-vars */
import Realm from 'realm';

enum PromotionTypeCode {
    DISCOUNT = 'DISCOUNT',
    MIX = 'MIX',
    GIFT = 'GIFT',
}

class PromotionType extends Realm.Object {
    id?: number;
    name?: string;
    code?: keyof typeof PromotionTypeCode;

    static readonly TAG = 'PromotionType';

    static schema: Realm.ObjectSchema = {
        name: PromotionType.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
            code: 'string?',
        },
    };
}

export {PromotionType, PromotionTypeCode};
