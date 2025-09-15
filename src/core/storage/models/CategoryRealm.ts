import Realm from 'realm'
import {AvatarImageRealm} from './common'

class CategoryRealm extends Realm.Object {
    id!: number
    name?: string
    description?: string
    type?: string
    avatarImage?: AvatarImageRealm

    static readonly TAG = 'CategoryRealm'

    static schema: Realm.ObjectSchema = {
        name: CategoryRealm.TAG,
        primaryKey: 'id',
        properties: {
            id: 'int',
            name: {type: 'string', optional: true, default: ''},
            description: {type: 'string', optional: true, default: ''},
            type: {type: 'string', optional: true, default: ''},
            avatarImage: {
                type: 'object',
                objectType: AvatarImageRealm.TAG,
                optional: true,
                default: {},
            },
        },
    }
}

export {CategoryRealm}
