import {uniqueId} from 'lodash'
import Realm from 'realm'

class NotificationRealm extends Realm.Object {
    id!: string
    messageId?: string
    title?: string
    body?: string
    sentTime?: number
    isRead?: boolean

    static readonly TAG = 'NotificationRealm'

    static schema: Realm.ObjectSchema = {
        name: NotificationRealm.TAG,
        primaryKey: 'messageId',
        properties: {
            id: {type: 'string', default: uniqueId(new Date().getTime() + '_')},
            messageId: {
                type: 'string',
                default: uniqueId(new Date().getTime() + '_'),
            },
            title: {type: 'string', optional: true, default: ''},
            body: {type: 'string', optional: true, default: ''},
            sentTime: {
                type: 'int',
                optional: true,
                default: new Date().getTime(),
            },
            orderId: {type: 'string', optional: true, default: ''},
            documentId: {type: 'string', optional: true, default: ''},
            isRead: {type: 'bool', optional: true, default: false},
        },
    }
}

export {NotificationRealm}
