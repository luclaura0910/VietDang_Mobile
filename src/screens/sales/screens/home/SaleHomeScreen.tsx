import {Colors, showToast, Spacing, startFeature} from '@/common'
import React, {memo, Suspense, useCallback, useEffect, useState} from 'react'
// import {getAllCartFromBE} from '../cart/helper'
import {ic_account} from '@/assets'
import {BaseImage} from '@/components'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Authentication} from '@/core'
import {saleDraftOrderActions} from '@/ducks'
import FabSalePickCart from '@/screens/home/components/FabSalePickCart'
import FabChatSupport from '@/screens/home/components/FabChatSupport'
import {getCategories} from '@/screens/home/helper'
import {getDataLogin} from '@/screens/setting/helpers'
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useDispatch} from 'react-redux'
import ReportBarChart from '../../components/charts/ReportBarChart'
import RevenueLineChart from '../../components/charts/RevenueLineChart'
import SaleMultilineChart from '../../components/charts/SaleMultilineChart'
import SaleCardContainer from '../../components/SaleCardContainer'
import SaleHeader from '../../components/SaleHeader'
import YearSelectionChip from '../../components/YearSelectionChip'
import {
    getAnalyticOverview,
    getAnalyticSaleOverview,
    getNewCustomer,
    getReportSale,
} from '../../helper'
import SaleSummaryItem from './components/SaleSummaryItem'

const CONFIG_SCREEN = [
    {Comp: require('@/screens/home/components/HeaderSection').default},
    {Comp: require('@/screens/home/components/CardSection').default},
]

const SaleHomeScreen: React.FC = () => {
    const dispatch = useDispatch()
    const [dataUser, setDataUser] = useState<any>({})
    const keyExtractor = useCallback((item, index) => `${item}_${index}`, [])
    const [currentYearOverView, setCurrentYearOverView] = useState(null)
    const safeAreaInsets = useSafeAreaInsets()
    const [overviewYear, setOverviewYear] = useState<number>(
        new Date().getFullYear(),
    )
    const [overviewSaleYear, setOverviewSaleYear] = useState<number>(
        new Date().getFullYear(),
    )
    const [dataSales, setDataSales] = useState([])
    const [reportSaleData, setReportSaleData] = useState([])
    const [reportSaleYear, setReportSaleYear] = useState<number>(
        new Date().getFullYear(),
    )
    const [newCustomerData, setNewCustomerData] = useState([])
    const [pageCustomer, setPageCustomer] = useState(0)
    const [hasMoreCustomer, setHasMoreCustomer] = useState(true)

    useEffect(() => {
        // const task = new TaskQueue({concurrentTask: 1})
        // task.addTask(getAllCartFromBE, TaskPriority.MEDIUM)
        // task.start()
        setDataUser(Authentication.getAuthn() || {})
        // getDisplayGroup((dGroup) => {
        //     // do nothing
        // })
        getCategories((categories) => {
            // do nothing
        })
        getDataLogin()
            .then((userProfile) => {
                if (Authentication.getAuthn().accountType === 'STAFF') {
                    Authentication.setStaffData((userProfile as any)?.staffId)
                }
            })
            .catch(() => {})
        setTimeout(() => {
            getOverviewAnalitic()
            getSaleOverview()
            getSaleReport()
            getNewCustomerData()
        }, 2000)
    }, [])

    const getOverviewAnalitic = (year = overviewYear) => {
        const staff = Authentication.getStaffData()
        const saleId = staff?.staffId
        if (saleId) {
            getAnalyticOverview({
                saleId: saleId,
                year: overviewYear,
            }).then((res) => {
                setCurrentYearOverView(res.response)
            })
        }
    }

    const getSaleOverview = () => {
        const staff = Authentication.getStaffData()
        const saleId = staff?.staffId
        if (saleId) {
            getAnalyticSaleOverview({
                saleId: saleId,
                year: overviewSaleYear,
            }).then((res) => {
                progressDataSales(res.response, overviewSaleYear)
            })
        }
    }

    const getSaleReport = () => {
        const staff = Authentication.getStaffData()
        const saleId = staff?.staffId
        if (saleId) {
            getReportSale({
                saleId: saleId,
                year: reportSaleYear,
            }).then((res) => {
                console.log('res', res)
                progressDataReport(res.response)
            })
        }
    }

    const getNewCustomerData = () => {
        const staff = Authentication.getStaffData()
        const saleId = staff?.staffId
        if (saleId) {
            getNewCustomer({
                saleId: saleId,
            }).then((res) => {
                console.log('res', res)
                setNewCustomerData(res.response.items)
                setPageCustomer(1)
            })
        }
    }

    const progressDataSales = (data: any, year: number) => {
        interface GroupedData {
            month: number
            year: number
            revenue: number | null
            totalOrders: number | null
            revenuePick: number | null
            totalOrdersPick: number | null
        }

        const groupedData: Record<string, GroupedData> = {}

        // Initialize data for all 12 months
        for (let month = 1; month <= 12; month++) {
            const key = `${month}-${overviewYear}`
            groupedData[key] = {
                month: month,
                year: overviewYear,
                revenue: 0,
                totalOrders: 0,
                revenuePick: 0,
                totalOrdersPick: 0,
            }
        }

        // Fill in actual data where it exists
        data?.forEach((item) => {
            if (!item?.month || !item?.year) return

            const key = `${item.month}-${item.year}`
            if (!groupedData[key]) {
                groupedData[key] = {
                    month: item.month,
                    year: item.year,
                    revenue: 0,
                    totalOrders: 0,
                    revenuePick: 0,
                    totalOrdersPick: 0,
                }
            }

            if (item.baseCartType === 'MAIN') {
                groupedData[key].revenue = item.revenue || 0
                groupedData[key].totalOrders = item.totalOrders || 0
            } else if (item.baseCartType === 'PICK') {
                groupedData[key].revenuePick = item.revenue || 0
                groupedData[key].totalOrdersPick = item.totalOrders || 0
            }
        })

        const newData = Object.values(groupedData).filter(
            (item): item is GroupedData => item.month !== null,
        )

        const returnData = newData
            .filter((item) => item.year === year)
            .sort((a, b) => a.month - b.month)
            .map((item, index) => {
                return {
                    x: item.month,
                    y: item.revenue ? item.revenue / 1000000 : 0,
                    old: item.revenuePick ? item.revenuePick / 1000000 : 0,
                    rawRevenue: item.revenue,
                    rawTotalOrders: item.totalOrders,
                    rawRevenuePick: item.revenuePick,
                    rawTotalOrdersPick: item.totalOrdersPick,
                }
            })
        setDataSales(returnData)
    }

    const progressDataReport = (data: any) => {
        const newData = data.map((item) => {
            return {
                x: item.month,
                y:
                    item.mobileRevenue / 1000000 < 1
                        ? item.mobileRevenue / 1000000
                        : item.mobileRevenue / 1000000 || 0,
                old:
                    item.webRevenue / 1000000 < 1
                        ? item.webRevenue / 1000000
                        : item.webRevenue / 1000000 || 0,
                // valueRaw: item,
                rawMobile: item.mobileRevenue || 0,
                rawWeb: item.webRevenue || 0,
            }
        })
        setReportSaleData(newData)
    }

    useEffect(() => {
        getOverviewAnalitic()
    }, [overviewYear])

    useEffect(() => {
        getSaleReport()
    }, [reportSaleYear])

    useEffect(() => {
        getSaleOverview()
    }, [overviewSaleYear])

    const renderItem = ({item, index}) => {
        return (
            <View
                style={{
                    height: 50,
                    flexDirection: 'row',
                    gap: 12,
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                }}
            >
                <BaseImage
                    source={ic_account}
                    style={{
                        width: 50,
                        height: 50,
                        borderRadius: 25,
                        backgroundColor: Colors.backgroundColor5,
                    }}
                />
                <View
                    style={{
                        flexGrow: 1,
                        justifyContent: 'space-between',
                        height: '85%',
                        width: '50%',
                    }}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '500',
                            color: Colors.text3,
                        }}
                    >
                        {item.name}
                    </Text>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text2,
                        }}
                    >
                        {`Mã ID#${item.code}`}
                    </Text>
                </View>
                {/* <BaseIcon source={ic_letter_black} size={20} /> */}
            </View>
        )
    }
    const renderSeparator = () => {
        return <View style={{height: 20}} />
    }

    const renderEmpty = () => {
        return (
            <Text style={{textAlign: 'center', color: Colors.text2}}>
                Không có khách hàng mới gần đây
            </Text>
        )
    }

    const gotoCart = () => {
        startFeature({feature: 'SaleCart'})
    }

    const goToNotification = () => {
        // startFeature({feature: 'Notification'})
        startFeature({feature: 'SaleNewNotification'})
    }

    const gotoDraftOrder = () => {
        dispatch(saleDraftOrderActions.resetCart())
        startFeature({feature: 'SaleDraftOrder'})
    }

    const renderRevenueChange = (current: number, previous: number) => {
        // Handle cases where either value is null/undefined
        if (
            current === null ||
            current === undefined ||
            previous === null ||
            previous === undefined
        ) {
            return '0%'
        }

        // When previous is 0
        if (previous === 0) {
            if (current === 0) return '0%'
            return '+100%'
        }

        // Calculate percentage change
        const percentageChange =
            ((current - previous) / Math.abs(previous)) * 100
        const sign = percentageChange > 0 ? '+' : ''
        return `${sign}${percentageChange.toFixed(2)}%`
    }

    const checkRevenue = (current: number, previous: number) => {
        // Handle null/undefined values
        if (
            current === null ||
            current === undefined ||
            previous === null ||
            previous === undefined
        ) {
            return true
        }

        // Compare the actual values
        return current >= previous
    }
    const formatRevenue = (revenue: number) => {
        return `${
            revenue >= 1000000000
                ? `${Math.floor(revenue / 1000000000).toLocaleString('vi-VN', {
                      maximumFractionDigits: 0,
                  })} tỷ ${Math.floor(
                      (revenue % 1000000000) / 1000000,
                  ).toLocaleString('vi-VN', {
                      maximumFractionDigits: 3,
                  })} tr`
                : (revenue / 1000000).toLocaleString('vi-VN', {
                      maximumFractionDigits: 3,
                  }) + ' tr'
        }`
    }
    const renderOverView = () => {
        return (
            <>
                <View style={styles.summaryHeader}>
                    <Text style={styles.summaryText}>Tổng quan</Text>
                    <YearSelectionChip
                        currentValue={overviewYear}
                        setCurrentValue={setOverviewYear}
                    />
                </View>
                <SaleCardContainer
                    style={{marginTop: 12, flexDirection: 'column', gap: 12}}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '400',
                            color: Colors.text3,
                        }}
                    >
                        Tổng doanh thu
                    </Text>
                    <View style={{flexDirection: 'row', gap: 12}}>
                        <Text
                            style={{
                                fontSize: 20,
                                fontWeight: '500',
                                color: Colors.text3,
                            }}
                        >
                            {formatRevenue(
                                currentYearOverView?.currentYearRevenue || 0,
                            )}
                        </Text>
                        <View
                            style={[
                                {
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: 8,
                                    paddingHorizontal: 8,
                                    backgroundColor: checkRevenue(
                                        currentYearOverView?.currentYearRevenue ||
                                            0,
                                        currentYearOverView?.previousYearRevenue ||
                                            0,
                                    )
                                        ? Colors.green2o2
                                        : Colors.red2o2,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    {
                                        fontSize: 10,
                                        fontWeight: '500',
                                    },
                                    {
                                        color: checkRevenue(
                                            currentYearOverView?.currentYearRevenue ||
                                                0,
                                            currentYearOverView?.previousYearRevenue ||
                                                0,
                                        )
                                            ? Colors.green2
                                            : Colors.red2,
                                    },
                                ]}
                            >
                                {renderRevenueChange(
                                    currentYearOverView?.currentYearRevenue ||
                                        0,
                                    currentYearOverView?.previousYearRevenue ||
                                        0,
                                )}
                            </Text>
                        </View>
                    </View>
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: '400',
                            color: Colors.text2,
                        }}
                    >
                        So với cùng kỳ năm ngoái
                    </Text>
                    <View
                        style={[
                            {
                                position: 'absolute',
                                top: 12,
                                right: 12,
                                bottom: 12,
                                aspectRatio: 3 / 2,
                            },
                            {alignItems: 'center', justifyContent: 'center'},
                        ]}
                    >
                        <RevenueLineChart />
                    </View>
                </SaleCardContainer>
                <View style={{marginTop: 12, flexDirection: 'row', gap: 12}}>
                    <SaleSummaryItem
                        title="Tổng bán"
                        data={{
                            total: formatRevenue(
                                currentYearOverView?.currentYearSales || 0,
                            ),
                            percent: renderRevenueChange(
                                currentYearOverView?.currentYearSales || 0,
                                currentYearOverView?.previousYearSales || 0,
                            ),
                            lastYear: formatRevenue(
                                currentYearOverView?.currentYearSales -
                                    currentYearOverView?.previousYearSales || 0,
                            ),
                            check: checkRevenue(
                                currentYearOverView?.currentYearSales || 0,
                                currentYearOverView?.previousYearSales || 0,
                            ),
                        }}
                    />
                    <SaleSummaryItem
                        title="Tổng số đơn"
                        data={{
                            total: currentYearOverView?.currentYearOrders || 0,
                            percent: renderRevenueChange(
                                currentYearOverView?.currentYearOrders || 0,
                                currentYearOverView?.previousYearOrders || 0,
                            ),
                            lastYear:
                                currentYearOverView?.currentYearOrders -
                                    currentYearOverView?.previousYearOrders ||
                                0,
                            check: checkRevenue(
                                currentYearOverView?.currentYearOrders || 0,
                                currentYearOverView?.previousYearOrders || 0,
                            ),
                        }}
                    />
                </View>
                <View style={{marginTop: 12, flexDirection: 'row', gap: 12}}>
                    <SaleSummaryItem
                        title="Tổng hàng hoá"
                        data={{
                            total: 0,
                            percent: 0,
                            lastYear: 0,
                        }}
                    />
                    <SaleSummaryItem
                        title="Tổng khách hàng mới"
                        data={{
                            total:
                                currentYearOverView?.customersAnalytics
                                    ?.newCustomersCount || 0,
                            percent: renderRevenueChange(
                                currentYearOverView?.customersAnalytics
                                    ?.newCustomersCount || 0,
                                currentYearOverView?.customersAnalytics
                                    ?.customersCountPreviousYear || 0,
                            ),
                            lastYear:
                                currentYearOverView?.customersAnalytics
                                    ?.newCustomersCount -
                                currentYearOverView?.customersAnalytics
                                    ?.customersCountPreviousYear,
                            check: checkRevenue(
                                currentYearOverView?.customersAnalytics
                                    ?.newCustomersCount || 0,
                                currentYearOverView?.customersAnalytics
                                    ?.customersCountPreviousYear || 0,
                            ),
                        }}
                    />
                </View>
            </>
        )
    }
    const renderReportSale = useCallback(() => {
        return (
            <SaleCardContainer style={{marginTop: 12}}>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '500',
                            color: Colors.text3,
                        }}
                    >
                        Báo cáo bán hàng
                    </Text>
                    <YearSelectionChip
                        currentValue={reportSaleYear}
                        setCurrentValue={setReportSaleYear}
                    />
                </View>
                <View
                    style={{
                        width: '100%',
                        height: 300,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <ReportBarChart data={reportSaleData} />
                </View>
            </SaleCardContainer>
        )
    }, [reportSaleYear, reportSaleData])

    const renderSaleOverview = useCallback(() => {
        return (
            <SaleCardContainer style={{marginTop: 12}}>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: '500',
                            color: Colors.text3,
                        }}
                    >
                        Số liệu bán hàng
                    </Text>
                    <YearSelectionChip
                        currentValue={overviewSaleYear}
                        setCurrentValue={setOverviewSaleYear}
                    />
                </View>
                <View
                    style={{
                        width: '100%',
                        height: 300,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <SaleMultilineChart data={dataSales} />
                </View>
            </SaleCardContainer>
        )
    }, [dataSales, overviewSaleYear])
    const loadMoreCustomer = () => {
        const staff = Authentication.getStaffData()
        const saleId = staff?.staffId
        if (saleId && hasMoreCustomer) {
            getNewCustomer({
                saleId: saleId,
                page: pageCustomer,
                showLoading: true,
            }).then((res) => {
                setPageCustomer(pageCustomer + 1)
                if (res.response.items.length > 0) {
                    setNewCustomerData([
                        ...newCustomerData,
                        ...res.response.items,
                    ])
                } else {
                    setHasMoreCustomer(false)
                    showToast({message: 'Đã tải hết khách hàng mới'})
                }
            })
        }
    }
    return (
        <View style={[styles.container, {paddingTop: safeAreaInsets.top}]}>
            <SaleHeader
                title={'Chào mừng quay lại'}
                username={`${dataUser?.name}`}
                onPressNavigateCart={() => {
                    startFeature({feature: 'ListOrderSaleTab'})
                }}
                onPressNotification={goToNotification}
            />
            <ScrollView
                style={styles.body}
                contentContainerStyle={styles.contentContainerStyle}
                refreshControl={
                    <RefreshControl
                        refreshing={false}
                        onRefresh={() => {
                            getOverviewAnalitic()
                            getSaleOverview()
                            getSaleReport()
                            getNewCustomerData()
                        }}
                    />
                }
            >
                {renderOverView()}
                {renderSaleOverview()}
                {renderReportSale()}
                {/* <SaleCardContainer style={{marginTop: 12}}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '500',
                                color: Colors.text3,
                            }}
                        >
                            Tỷ trọng sản phẩm
                        </Text>
                        <YearSelectionChip
                            currentValue={overviewYear}
                            setCurrentValue={setOverviewYear}
                        />
                    </View>
                    <View
                        style={{
                            width: '100%',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <ProportionDonutChart />
                    </View>
                </SaleCardContainer> */}
                <SaleCardContainer style={{marginTop: 12}}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '500',
                                color: Colors.text3,
                            }}
                        >
                            Khách hàng mới
                        </Text>
                        {/* <BaseTouchable>
                            <BaseIcon source={ic_three_dots} size={20} />
                        </BaseTouchable> */}
                    </View>
                    <FlatList
                        style={{marginTop: 12}}
                        data={newCustomerData}
                        renderItem={renderItem}
                        keyExtractor={keyExtractor}
                        keyboardDismissMode={'on-drag'}
                        keyboardShouldPersistTaps={'never'}
                        bounces={false}
                        showsVerticalScrollIndicator={false}
                        ItemSeparatorComponent={renderSeparator}
                        ListEmptyComponent={renderEmpty}
                    />
                    <BaseTouchable
                        onPress={() => {
                            loadMoreCustomer()
                        }}
                    >
                        <Text
                            style={{
                                width: '100%',
                                fontSize: 14,
                                fontWeight: '500',
                                textAlign: 'center',
                                marginTop: 20,
                                color: Colors.orange,
                            }}
                        >
                            Xem thêm
                        </Text>
                    </BaseTouchable>
                </SaleCardContainer>
            </ScrollView>
            <Suspense fallback={<ActivityIndicator />}>
                <FabSalePickCart />
                {/* <FabChatSupport /> */}
            </Suspense>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor5,
    },
    body: {
        flex: 1,
        backgroundColor: Colors.backgroundColor5,
        padding: 12,
    },
    contentContainerStyle: {
        paddingBottom: Spacing[40],
        backgroundColor: Colors.backgroundColor5,
    },
    summaryHeader: {
        height: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    summaryText: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.text3,
    },
    yearContainer: {
        height: 24,
        borderRadius: 12,
        borderColor: Colors.border2,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
        gap: 4,
    },
    yearText: {
        fontSize: 10,
        fontWeight: '400',
        color: Colors.text3,
    },
})

export default memo(SaleHomeScreen)
