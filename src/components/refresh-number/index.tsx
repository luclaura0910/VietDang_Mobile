import {Colors} from '@/common'
import React, {memo, useCallback, useEffect, useMemo, useRef} from 'react'
import {StyleSheet, TextInput, TextStyle, ViewStyle} from 'react-native'

const formatFn = (value) => {
    return String(value)
}

const TYPE_ANIMATED = {
    randomRefresh: 'randomRefresh',
    linearRefresh: 'linearRefresh',
}

type Props = {
    formatter?: Function
    style?: TextStyle & ViewStyle
    steps?: number
    time?: number
    value?: number
    showAnimated?: boolean
    type?: keyof typeof TYPE_ANIMATED
}

const RefreshNumberTemp = (props: Props) => {
    const {
        formatter = formatFn,
        style,
        steps = 15,
        time = 17,
        value,
        type = TYPE_ANIMATED.linearRefresh,
        showAnimated = true,
    } = props || {}

    const viewValue = useRef<any>(value)
    const textInputRef = useRef<any>(null)
    const isFirst = useRef(true)
    const timerRef = useRef<any>()
    const minWidth = useMemo(() => formatter(value).length * 10, [value])

    const animated = useCallback(
        (value) => {
            const ConfigAnimated = {
                [TYPE_ANIMATED.randomRefresh]: randomRefresh,
                [TYPE_ANIMATED.linearRefresh]: linearRefresh,
            }
            return ConfigAnimated[type](value)
        },
        [type],
    )

    const maybeClearInterval = () => {
        if (undefined !== timerRef.current) {
            clearInterval(timerRef.current)
            timerRef.current = undefined
        }
    }

    const linearRefresh = (value) => {
        if (viewValue.current === value) return

        const minimumStep = value - viewValue.current > 0 ? 1 : -1
        const stepSize = Math.floor((value - viewValue.current) / steps)

        const valuePerStep =
            minimumStep > 0
                ? Math.max(stepSize, minimumStep)
                : Math.min(stepSize, minimumStep)

        const clampValue =
            minimumStep === 1
                ? Math.min.bind(undefined, value)
                : Math.max.bind(undefined, value)

        timerRef.current = setInterval(() => {
            viewValue.current = Math.floor(
                clampValue(viewValue.current + valuePerStep),
            )
            setTextValue(viewValue.current)
            if (
                (minimumStep === 1 && viewValue.current >= value) ||
                (minimumStep === -1 && viewValue.current <= value)
            ) {
                maybeClearInterval()
            }
        }, time)
    }

    const randomRefresh = (value) => {
        const minValue = +Array(String(value).length).fill(1).join('')
        const maxValue = +Array(String(value).length).fill(9).join('')
        const arrayValue = Array.from(Array(steps), () =>
            getRandomInt(minValue, maxValue),
        )
        timerRef.current = setInterval(() => {
            setTextValue(arrayValue.shift())
            if (arrayValue.length === 0) {
                setTextValue(value)
                maybeClearInterval()
            }
        }, time)
    }

    const setTextValue = (number) => {
        textInputRef.current?.setNativeProps({
            text: formatter(number),
        })
    }

    const getRandomInt = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    useEffect(() => {
        if (isFirst.current) {
            isFirst.current = false
            return
        }
        if (showAnimated) animated(value)
        else setTextValue(value)

        isFirst.current = false
        return () => maybeClearInterval()
    }, [value, showAnimated])

    return (
        <TextInput
            style={[styles.font, {minWidth}, style]}
            ref={textInputRef}
            editable={false}
            value={formatter(viewValue.current)}
        />
    )
}

const styles = StyleSheet.create({
    font: {
        fontSize: 16,
        color: Colors.black_17,
        padding: 0,
        fontWeight: 'bold',
        alignSelf: 'flex-end',
    },
})

export const RefreshNumber = memo(RefreshNumberTemp)
