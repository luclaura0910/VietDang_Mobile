import {Colors} from '@/common'
import {
    Circle,
    Path,
    RoundedRect,
    SkFont,
    Text as SkiaText,
    Line as SkiaLine,
} from '@shopify/react-native-skia'
import * as React from 'react'
import {Dimensions} from 'react-native'
import {type SharedValue} from 'react-native-reanimated'
// import fontF from '../../../../../ios/Fonts/FontAwesome.ttf'
import {useDerivedValue} from 'react-native-reanimated'

// Tooltip hiển thị vị trí và giá trị

interface ToolTipProps {
    x: SharedValue<number>
    values: Record<
        string,
        {
            value: SharedValue<number>
            position: SharedValue<number>
        }
    >
    month: {
        value: SharedValue<number>
        position: SharedValue<number>
    }
    font: SkFont
    keyPosition: string
    keySecondLineRevenue?: string
    keySecondLineTotalOrder?: string
    keyThirdLineRevenue?: string
    keyThirdLineTotalOrder?: string
    isHideTotalOrder?: boolean
    marginCircleX?: number // can be + to right or - to left
}

const DOT = ({x, y, color, font}) => {
    const textHeight = font.getSize()
    const posX = useDerivedValue(() => x.value - 10, [x])
    const posY = useDerivedValue(() => y.value - textHeight / 2, [x])
    return (
        <RoundedRect
            x={posX} // Dịch về trái để căn giữa
            y={posY} // Dịch lên trên để căn giữa
            width={5}
            height={5}
            r={5} // Bo tròn để thành hình tròn
            color={color}
        />
    )
}

// Giả lập đo chiều rộng chữ

export const ToolTipChart: React.FC<ToolTipProps> = ({
    x,
    values,
    month,
    font,
    keyPosition,
    keySecondLineRevenue = '', 
    keyThirdLineRevenue = '',
    keySecondLineTotalOrder = '',
    keyThirdLineTotalOrder = '',
    isHideTotalOrder = false,
    marginCircleX = 0
}) => {
    const padding = 8
    const gap = 10
    const lineSpacing = 5
    const textHeight = font.getSize()
    // Kích thước tam giác
    const triangleWidth = 8
    const triangleHeight = 4

    // Giá trị text (thêm `textMonth` cho "Tháng: ...")
    const textMonth = useDerivedValue(
        () => `Tháng: ${month.value.value.toFixed(0)}`,
    )
    // !Text
    const textSecondRow = useDerivedValue(() => {
        const {value} = values[keySecondLineRevenue]?.value || 0
        let money = ''
        if (value < 1000) {
            money = `${value.toFixed(0)} đồng`
        } else if (value < 1_000_000) {
            money = `${Math.round((value / 1000) * 100) / 100} nghìn`
        } else {
            money = `${Math.round((value / 1_000_000) * 100) / 100} triệu`
        }

        let right: string = ''
        if(!isHideTotalOrder) {
            const {value: rawTotalOrders = 0} = values[keySecondLineTotalOrder]?.value || {}
            right = ` - ${rawTotalOrders.toFixed(0)} đơn`
        }
        return `${money}${right}`
    })

    const textThirdRow = useDerivedValue(() => {
        const {value} = values[keyThirdLineRevenue]?.value || 0
        let money = ''
        if (value < 1000) {
            money = `${value.toFixed(0)} đồng`
        } else if (value < 1_000_000) {
            money = `${Math.round((value / 1000) * 100) / 100} nghìn`
        } else {
            money = `${Math.round((value / 1_000_000) * 100) / 100} triệu`
        }

        let right: string = ''
        if(!isHideTotalOrder) {
            const {value: rawTotalOrdersPick = 0} = values[keyThirdLineTotalOrder]?.value || {}
            right = ` - ${rawTotalOrdersPick.toFixed(0)} đơn`
        }
        return `${money}${right}`
    })

    // !Kích thước
    // Đo kích thước text
    const textWidthMonth = useDerivedValue(
        () => font.measureText(textMonth.value).width,
        [textMonth],
    )

    const textWidthHigh = useDerivedValue(
        () => font.measureText(textSecondRow.value).width,
        [textSecondRow],
    )

    const textWidthLow = useDerivedValue(
        () => font.measureText(textThirdRow.value).width,
        [textThirdRow],
    )

    // Kích thước của tooltip
    const rectWidth = useDerivedValue(
        () =>
            Math.max(
                textWidthMonth.value,
                textWidthHigh.value,
                textWidthLow.value,
            ) +
            padding * 4,
        [textWidthMonth, textWidthHigh, textWidthLow],
    )

    // **Cập nhật chiều cao tooltip**
    const rectHeight = useDerivedValue(
        () => textHeight * 3 + lineSpacing * 2 + padding * 2, // 3 dòng text
        [],
    )

    // !Vị trí
    // Vị trí chấm tròn
    const computedX = useDerivedValue(() => {
        return x.value + marginCircleX;
      });
    const circleX = computedX
    const key: any = keyPosition
    const circleY = useDerivedValue(() => {
        return values[key]?.position?.value || 0})

    // Vị trí tooltip
    const screenWidth = Dimensions.get('window').width - 52

    const rectX = useDerivedValue(() => {
        let posX = circleX.value - rectWidth.value / 2

        // Điều chỉnh nếu tooltip tràn khỏi màn hình
        if (posX < 32 +gap - marginCircleX) {
            posX = 32 + gap - marginCircleX // Giữ tooltip không bị tràn trái
        }
        if (posX + rectWidth.value > screenWidth) {
            posX = screenWidth - rectWidth.value // Giữ tooltip không bị tràn phải
        }

        return posX
    }, [circleX, rectWidth])

    const rectY = useDerivedValue(() => {
        const defaultY = circleY.value - rectHeight.value - gap - marginCircleX

        // Nếu tooltip tràn lên trên, đặt nó xuống dưới chấm tròn
        if (defaultY < 0) {
            return circleY.value + gap
        }
        return defaultY
    }, [circleY, rectHeight])

    // Vị trí tam giác
    const triangleX = useDerivedValue(() => {
        return circleX.value - triangleWidth / 2 // Căn giữa tam giác với chấm tròn
    }, [circleX])

    const triangleY = useDerivedValue(() => {
        // Nếu chấm tròn nằm trên tooltip, tam giác nằm dưới tooltip
        if (circleY.value < rectY.value) {
            return rectY.value // Đỉnh tam giác chạm mép trên tooltip
        }
        // Nếu chấm tròn nằm dưới tooltip, tam giác nằm trên tooltip
        return rectY.value + rectHeight.value // Đỉnh tam giác chạm mép dưới tooltip
    }, [circleY, rectY, rectHeight])

    // **Cập nhật vị trí text**
    const textX = useDerivedValue(() => {
        return rectX.value + padding + 10 // Đồng bộ theo rectX
    }, [rectX, padding])

    // Vị trí Y của text tháng
    const textFirstY = useDerivedValue(
        () => rectY.value + padding + textHeight,
        [rectY],
    )
    // Vị trí Y của text đơn hàng chính
    const textSecondY = useDerivedValue(
        () => textFirstY.value + textHeight + lineSpacing,
        [textFirstY],
    )
    // Vị trí Y của text đơn hàng soạn hộ
    const textThirdY = useDerivedValue(
        () => textSecondY.value + textHeight + lineSpacing,
        [textSecondY],
    )

    // ! Render
    // Tạo đường path cho tam giác
    const trianglePath = useDerivedValue(() => {
        return `M ${triangleX.value},${triangleY.value} 
        L ${triangleX.value + triangleWidth},${triangleY.value} 
        L ${triangleX.value + triangleWidth / 2},${
            rectY.value < circleY.value
                ? triangleY.value + triangleHeight
                : triangleY.value - triangleHeight
        } 
        Z`
    }, [triangleX, triangleY, rectY, circleY])

    return (
        <>
            {/* Đường kẻ dọc chạy toàn bộ chiều cao biểu đồ */}
            <SkiaLine
                p1={useDerivedValue(() => ({x: x.value, y: 0}))}
                p2={useDerivedValue(() => ({x: x.value, y: 210}))}
                color={Colors.orange}
                strokeWidth={1}
                opacity={0.5}
            />
            {/* Tooltip Box */}
            <RoundedRect
                x={rectX}
                y={rectY}
                width={rectWidth}
                height={rectHeight}
                color="rgba(0, 0, 0)"
                r={4}
            />

            {/* Mũi nhọn */}
            <Path path={trianglePath} color="rgba(0, 0, 0)" />

            {/* Text */}
            {/* Tháng */}
            <SkiaText
                font={font}
                x={textX}
                y={textFirstY}
                text={textMonth}
                color="white"
            />

            {/* Đơn hàng chính */}
            <DOT x={textX} y={textSecondY} color={Colors.orange} font={font} />
            <SkiaText
                font={font}
                x={textX}
                y={textSecondY}
                text={textSecondRow}
                color="white"
            />

            {/* Đơn hàng soạn hộ */}
            <DOT x={textX} y={textThirdY} color={Colors.blue2} font={font} />
            <SkiaText
                font={font}
                x={textX}
                y={textThirdY}
                text={textThirdRow}
                color="white"
            />

            {/* Chấm tròn */}
            <Circle cx={circleX} cy={circleY} r={6} color="white" />
            <Circle cx={circleX} cy={circleY} r={4} color={Colors.orange} />
        </>
    )
}
