import Realm from 'realm'

class ApiRealm extends Realm.Object {
    requestId!: string
    url!: string
    method!: string
    timeRequest!: number
    request?: string
    response?: string

    static readonly TAG = 'ApiRealm'

    static schema: Realm.ObjectSchema = {
        name: ApiRealm.TAG,
        primaryKey: 'requestId',
        properties: {
            requestId: 'string',
            url: 'string',
            method: 'string',
            timeRequest: 'int',
            request: {type: 'string', optional: true, default: ''},
            response: {type: 'string', optional: true, default: ''},
        },
    }
}

export {ApiRealm}
