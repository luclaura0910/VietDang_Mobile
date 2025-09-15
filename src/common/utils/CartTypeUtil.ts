import {isEmpty} from 'lodash'
import {Colors} from '../constants'
import {SalePickCartStatusCode} from '@/core'

export const formatCartType = (val: string) => {
    if (!val) return `Đơn hàng chính`
    switch (val) {
        case 'MAIN':
            return 'Đơn hàng chính'
        case 'PICK':
            return 'Đơn hàng soạn hộ'
        case 'DEMO':
            return 'Đơn hàng mẫu'
        case 'SUGGEST':
            return 'Đơn hàng mẫu'
        default:
            return 'Đơn hàng chính'
    }
}

export const colorCartType = (val: string) => {
    if (!val) return Colors.orange
    switch (val) {
        case 'MAIN':
            return Colors.orange
        case 'PICK':
            return Colors.blue2
        case 'DEMO':
            return '#198754'
        case 'SUGGEST':
            return '#198754'
        default:
            return Colors.orange
    }
}

export const formatPickCartStatus = (status: SalePickCartStatusCode) => {
    switch (status) {
        case SalePickCartStatusCode.CHO_GUI_KH:
            return 'Nháp'
        case SalePickCartStatusCode.CHO_KH_XAC_NHAN:
            return 'Chờ KH xác nhận'
        case SalePickCartStatusCode.KH_XAC_NHAN:
            return 'KH đồng ý'
        case SalePickCartStatusCode.KH_KHONG_XAC_NHAN:
            return 'KH từ chối'
        case SalePickCartStatusCode.HET_HAN:
            return 'Hết hạn'
    }
}

export const pickCartStatusColor = (status: SalePickCartStatusCode) => {
    switch (status) {
        case SalePickCartStatusCode.CHO_GUI_KH:
            return '#0DCAF0'
        case SalePickCartStatusCode.CHO_KH_XAC_NHAN:
            return '#198754'
        case SalePickCartStatusCode.KH_XAC_NHAN:
            return '#198754'
        case SalePickCartStatusCode.KH_KHONG_XAC_NHAN:
            return '#454545'
        case SalePickCartStatusCode.HET_HAN:
            return '#DC3545'
    }
}

export const pickCartStatusColorSale = (status: string) => {
    switch (status) {
        case 'DaDongBoS1SAP':
            return '#198754'
        case 'ChoDongBoS1SAP':
            return '#FFC107'
        case 'Cancel':
            return '#454545'
        case 'BugCanXuLy':
            return '#0DCAF0'
    }
}
