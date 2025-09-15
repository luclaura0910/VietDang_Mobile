import Realm from 'realm'

class ManuFacturerRealm extends Realm.Object {
    id?: number
    name?: string
    code?: string

    static readonly TAG = 'ManuFacturerRealm'

    static schema: Realm.ObjectSchema = {
        name: ManuFacturerRealm.TAG,
        primaryKey: 'id',
        properties: {
            id: 'int?',
            name: 'string?',
            code: 'int?',
        },
    }
}

export {ManuFacturerRealm}
