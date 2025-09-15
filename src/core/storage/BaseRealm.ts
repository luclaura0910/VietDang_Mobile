import Realm from 'realm';
import RealmHelper from './RealmHelper';

export const getRealmInstance = () => {
    return RealmHelper.getInstance();
}

export const saveRealm = (nameSchema, item) => {
    RealmHelper.getInstance().then((realm) => {
        realm.write(() => {
            realm.create(nameSchema, item, Realm.UpdateMode.All);
        });
    });
};

export const saveArrayRealm = (nameSchema, listItem) => {
    RealmHelper.getInstance().then((realm) => {
        realm.write(() => {
            listItem.forEach((item) => {
                realm.create(nameSchema, item, Realm.UpdateMode.All);
            });
        });
    });
};

export const getRealm = (nameSchema) => {
    return new Promise<Realm.Results<any>>((resolve) => {
        RealmHelper.getInstance().then((realm) => {
            resolve(realm.objects(nameSchema));
        });
    });
};

export const clearRealm = (nameSchema) => {
    RealmHelper.getInstance().then((realm) => {
        realm.write(() => realm.delete(realm.objects(nameSchema)));
    });
};

export const clearAllRealm = () => {
    RealmHelper.getInstance().then((realm) => {
        realm.write(() => realm.deleteAll());
    });
};

// clone object Realm

// 1)
// const clone = {};
// for (const key in productItem) {
//     clone[key] = productItem[key];
// }

// 2)
// JSON.parse(JSON.stringify(productItem));
