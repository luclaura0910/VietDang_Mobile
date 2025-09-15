import {useEffect, useState} from 'react'
import {getDataInfoUser} from '../helper'
import {ICustomerDetails} from '../types'
import {useForm} from 'react-hook-form'
export const useDeliveryInfo = ({categoryId}) => {
    const [data, setData] = useState<ICustomerDetails>({})

    const {control, handleSubmit, setValue, watch} = useForm({
        defaultValues: {
            deliveryAddress: '',
            buyerPhoneNumber: '',
            buyerName: '',
            orderNotes: '',
            billing: false,
        },
    })

    useEffect(() => {
        getDataInfoUser(categoryId).then((dataUser: any) => {
            console.log('dataUserdsdsdsdsdsad', dataUser)
            const newData = {...dataUser, addressContract: dataUser.address}
            setData(newData)
            setValue('deliveryAddress', newData.addressContract)
            setValue('buyerPhoneNumber', newData.phoneNumber1)
            setValue('buyerName', newData.name)
            setValue('orderNotes', newData.orderNotes ?? '')
        })
    }, [categoryId])

    return {data, control, handleSubmit, setValue, watch}
}
