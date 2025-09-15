export interface IItemBottomSelectionList {
    label: string;
    value: number | string;
}

export interface IPropsBottomSelectionList {
    data?: IItemBottomSelectionList[];
    selectedValue?: number[];
    onSelected?: any;
    placeholder?: string;
    isMulti?: boolean;
}

export interface IPropsPopupBottomSelectionList {
    data: IItemBottomSelectionList[];
    selectedValue: any[];
    isMulti: boolean;
    onClosePopup: any;
    [key: string]: any;
}