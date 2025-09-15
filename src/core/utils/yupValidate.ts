import * as yup from 'yup'
import i18next from 'i18next'

export const requireField = (field: string) => {
    return i18next.t('error.require', {field}) || ''
}
const trimTransform = (value: any, originalValue: any) => {
    if (typeof originalValue === 'string') {
        return originalValue.trim()
    }
    return originalValue
}

const yupValidate = {
    username: () =>
        yup
            .string()
            .transform(trimTransform)
            .required(() => requireField('tên đăng nhập')),
    password: () =>
        yup
            .string()
            .transform(trimTransform)
            .required(() => requireField('đúng mật khẩu')),
    newPassword: () =>
        yup
            .string()
            .transform(trimTransform)
            .required(() => requireField('đúng mật khẩu'))
            .matches(
                /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%])[A-Za-z0-9@#$%]{8,20}$/,
                "Mật khẩu không đúng yêu cầu"
            ),
    confirmPassword: () => 
        yup 
            .string()
            .transform(trimTransform)
            .required(() => requireField('đúng mật khẩu'))
            .oneOf([yup.ref("newPassword")], 'Mật khẩu không giống'),
}

export default yupValidate
