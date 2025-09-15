import {options} from 'react-native-mmkv-storage/dist/src/utils'

export default {
    MyProfile: {
        Screen: () => require('@screen/myProfile'),
        options: {title: 'My Profile'},
    },
    Cart: {
        Screen: () => require('@screen/cart'),
        options: {title: 'payment.cart'},
    },
    SaleCart: {
        Screen: () => require('@screen/sales/screens/cart'),
        options: {title: 'payment.cart'},
    },
    Setting: {
        Screen: () => require('@screen/setting'),
        options: {title: 'setting'},
    },
    OrdersTab: {
        Screen: () => require('@screen/home/OrdersTab'),
        params: {
            isShowBack: true,
        },
        options: {headerShown: false},
    },
    Notification: {
        Screen: () => require('@screen/notification'),
    },
    Product: {
        Screen: () => require('@screen/product'),
        options: {title: 'home.category'},
    },
    ExtraInfo: {
        Screen: () => require('@screen/extraInfo'),
        options: {title: 'extraInfo.title'},
    },
    Promotion: {
        Screen: () => require('@screen/promotion'),
        options: {title: 'promotion.title'},
    },
    ManagerSetting: {
        Screen: () => require('@screen/managerSetting'),
        options: {title: 'managerSetting.title'},
    },
    Report: {
        Screen: () => require('@screen/report'),
        options: {title: 'report.title'},
    },
    LogApi: {
        Screen: () => require('@screen/logApi'),
        options: {title: 'List Request'},
    },
    SampleShoppingCart: {
        Screen: () => require('@screen/sampleshoppingcart'),
        options: {title: 'home.sampleShoppingCart'},
    },
    SearchDetail: {
        Screen: () => require('@screen/home/SearchDetail'),
        options: {title: ''},
    },
    PaymentConfirm: {
        Screen: () => require('@screen/cart/PaymentConfirm'),
        options: {title: ''},
    },
    SettingTab: {
        Screen: () => require('@screen/home/SettingTab'),
        options: {title: ''},
    },
    OrderList: {
        Screen: () => require('@screen/managerSetting/OrdersListScreen'),
        options: {title: '', headerShown: false},
    },
    OrderDetail: {
        // Screen: () => require('@screen/managerSetting/OrderItemDetailScreen'),
        Screen: () =>
            require('@screen/sales/screens/orders/OrderSaleDetailScreen'), // From list
        options: {title: '', headerShown: false},
    },
    CustomCartDetail: {
        Screen: () => require('@screen/cart/CustomCartDetail'),
        options: {title: '', headerShown: false},
    },
    CustomCartInformation: {
        Screen: () => require('@screen/cart/CustomCartInformation'),
        options: {title: '', headerShown: false},
    },
    QuotationDetail: {
        Screen: () =>
            require('@screen/managerSetting/QuotationItemDetailScreen'),
        options: {title: '', headerShown: false},
    },
    SaleOrderDetail: {
        Screen: () => require('@screen/sales/screens/orders/OrderDetailScreen'),
        options: {title: '', headerShown: false},
    },
    SaleOrderSaleDetail: {
        Screen: () =>
            require('@screen/sales/screens/orders/OrderSaleDetailScreen'), // From noti
        options: {title: '', headerShown: false},
    },
    SaleChaneInfo: {
        Screen: () => require('@screen/sales/screens/cart/ChangeInfoScreen'),
        options: {title: '', headerShown: false},
    },
    SalePayment: {
        Screen: () => require('@screen/sales/screens/cart/PaymentScreen'),
        options: {title: '', headerShown: false},
    },
    PaymentScreenForListedCart: {
        Screen: () =>
            require('@screen/sales/screens/cart/PaymentScreenForListedCart'),
        options: {title: '', headerShown: false},
    },
    BuyNowPayment: {
        Screen: () => require('@screen/sales/screens/cart/PaymentBuyNowScreen'),
        options: {title: '', headerShown: false},
    },
    SalePaymentSuccess: {
        Screen: () => require('@screen/sales/screens/cart/PaymentSuccess'),
        options: {title: '', headerShown: false},
    },
    SaleDraftOrder: {
        Screen: () => require('@screen/sales/screens/orders/DraftOrderScreen'),
        options: {title: '', headerShown: false},
    },
    SaleNewNotification: {
        Screen: () => require('@screen/sales/screens/newNotification'),
        options: {title: '', headerShown: false},
    },
    SaleNotificationSettings: {
        Screen: () => require('@screen/sales/screens/notificationSettings'),
        options: {title: '', headerShown: false},
    },
    SaleSelectProduct: {
        Screen: () =>
            require('@screen/sales/screens/orders/SelectProductScreen'),
        options: {title: '', headerShown: false},
    },
    SelectPromotion: {
        Screen: () =>
            require('@screen/sales/screens/orders/SelectPromotionScreen'),
        options: {title: '', headerShown: false},
    },
    SelectPromotionForSelectProduct: {
        Screen: () =>
            require('@screen/sales/screens/orders/SelectPromotionForSelectProduct'),
        options: {title: '', headerShown: false},
    },
    SalePaymentDraftOrder: {
        Screen: () =>
            require('@screen/sales/screens/orders/PaymentDraftOrderScreen'),
        options: {title: '', headerShown: false},
    },
    SaleChangeCustomer: {
        Screen: () =>
            require('@screen/sales/screens/orders/ChangeCustomerScreen'),
        options: {title: '', headerShown: false},
    },
    SaleSearchDetail: {
        Screen: () =>
            require('@screen/sales/screens/search/SearchDetailScreen'),
        options: {title: '', headerShown: false},
    },
    SaleSelectBundle: {
        Screen: () =>
            require('@screen/sales/screens/orders/SelectBundleScreen'),
        options: {title: '', headerShown: false},
    },
    SaleCartBundleDetail: {
        Screen: () =>
            require('@screen/sales/screens/cart/CartBundleDetailScreen'),
        options: {title: '', headerShown: false},
    },
    TermOfServiceScreen: {
        Screen: () =>
            require('@screen/sales/screens/settings/TermOfService/index'),
        options: {title: '', headerShown: false},
    },
    DetailTermOfServiceScreen: {
        Screen: () =>
            require('@screen/sales/screens/settings/TermOfService/DetailTermServiceScreen'),
        options: {title: '', headerShown: false},
    },
    ListOrderSale: {
        Screen: () => require('@screen/sales/screens/orders'),
        options: {title: '', headerShown: false},
    },
    ChatSupport: {
        Screen: () => require('@screen/chatSupport/ChatSupportScreen'),
        options: {title: 'Hỗ trợ', headerShown: false},
    },
    SettingDetail: {
        Screen: () => require('@screen/setting/SettingDetail'),
        options: {title: '', headerShown: false},
    },
    ListOrderSaleTab: {
        Screen: () => require('@screen/sales/screens/listedCart'),
        options: {title: '', headerShown: false},
    },
    NotificationSettings: {
        Screen: () => require('@screen/sales/screens/notificationSettings'),
        options: {title: '', headerShown: false},
    },
    NotificationSettingsDetail: {
        Screen: () =>
            require('@screen/sales/screens/notificationSettingsDetail'),
        options: {title: '', headerShown: false},
    },
}
