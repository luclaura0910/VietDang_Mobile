import Realm from 'realm'

class CountryRealm extends Realm.Object {
    id?: number
    name?: string

    static readonly TAG = 'CountryRealm'

    static schema: Realm.ObjectSchema = {
        name: CountryRealm.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
        },
    }
}

export {CountryRealm}
