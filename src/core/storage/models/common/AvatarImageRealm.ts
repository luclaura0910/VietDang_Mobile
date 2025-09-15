import Realm from 'realm'

class AvatarImageRealm extends Realm.Object {
    id?: number
    name?: string
    url?: string

    static readonly TAG = 'AvatarImageRealm'

    static schema: Realm.ObjectSchema = {
        name: AvatarImageRealm.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
            url: 'string?',
        },
    }
}

export {AvatarImageRealm}
