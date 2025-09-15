/* eslint-disable no-unused-vars */
import Realm from 'realm';

enum SubOptionTypeCode {
    RADIOBOX = 'RADIOBOX',
    COMBOBOX = 'COMBOBOX',
}

class SubOptionTypeRealm extends Realm.Object {
    id?: number;
    name?: keyof typeof SubOptionTypeCode;
    code?: keyof typeof SubOptionTypeCode;

    static readonly TAG = 'SubOptionType';

    static schema: Realm.ObjectSchema = {
        name: SubOptionTypeRealm.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
            code: 'string?',
        },
    };
}

export {SubOptionTypeRealm, SubOptionTypeCode};
