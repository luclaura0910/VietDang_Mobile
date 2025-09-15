import {ListFeatureApp} from '@/types'

export interface IFeatureSetting {
    id: number
    title: string
    listFeature: IFeature[]
}

export interface IFeature {
    id?: number
    title?: string
    icon?: any
    feature: ListFeatureApp
    isInHome?: boolean
    params?: any
}
