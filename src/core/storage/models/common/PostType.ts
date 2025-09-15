/* eslint-disable no-unused-vars */
import Realm from 'realm'

enum PostTypeCode {
    GROUP = 'GROUP',
    COMBO = 'COMBO',
    SINGLE = 'SINGLE',
    SUB_OPTION = 'SUB_OPTION',
}

class PostType extends Realm.Object {
    id?: number
    name?: keyof typeof PostTypeCode
    code?: keyof typeof PostTypeCode

    static readonly TAG = 'PostType'

    static schema: Realm.ObjectSchema = {
        name: PostType.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
            code: 'string?',
        },
    }
}

export {PostType, PostTypeCode}
