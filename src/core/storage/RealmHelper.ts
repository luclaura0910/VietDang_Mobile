import {isEmpty} from 'lodash'
import Realm, {ObjectSchema} from 'realm'

const RealmHelper = {
    realmInstance: null as Realm | null,

    getInstance(): Promise<Realm> {
        return new Promise((resolve) => {
            if (!isEmpty(this.realmInstance) && !this.realmInstance.isClosed) {
                resolve(this.realmInstance)
            } else {
                const models = require('./models')
                const listSchema = (Object.values(models)?.filter?.(
                    (item) => typeof item === 'function',
                ) || []) as ObjectSchema[]

                Realm.open({
                    schema: listSchema,
                    schemaVersion: 1,
                    deleteRealmIfMigrationNeeded: true,
                }).then((realm) => {
                    this.realmInstance = realm
                    resolve(realm)
                })
            }
        })
    },
}

Object.freeze(RealmHelper)
export default RealmHelper
