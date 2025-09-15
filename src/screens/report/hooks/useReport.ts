import {useTranslation} from '@/core'
import {useMemo} from 'react'

export const useReport = () => {
    const {t} = useTranslation()

    const listReportType = useMemo(
        () => [
            {
                id: 1,
                title: t('report.debtComparison'),
            },
        ],
        [],
    )

    return {listReportType}
}

export default useReport
