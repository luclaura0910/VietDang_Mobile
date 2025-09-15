import Realm from 'realm'

class SellUnit extends Realm.Object {
    id?: number
    name?: string
    code?: string

    static readonly TAG = 'SellUnit'

    static schema: Realm.ObjectSchema = {
        name: SellUnit.TAG,
        embedded: true,
        properties: {
            id: 'int?',
            name: 'string?',
            code: 'string?',
        },
    }
}

export {SellUnit}
