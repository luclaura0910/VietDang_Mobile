import {WidthScreen} from '@/common'
import TableRenderer, {tableModel} from '@native-html/table-plugin'
import {isEmpty} from 'lodash'
import React, {FC} from 'react'
import RenderHTML, {RenderHTMLProps} from 'react-native-render-html'
import WebView from 'react-native-webview'

const HTMLView: FC<RenderHTMLProps> = ({
    source,
    contentWidth = WidthScreen,
    ...props
}) => {
    if (isEmpty(source)) return null

    return (
        <RenderHTML
            source={source}
            contentWidth={contentWidth}
            {...HTML_PROPS}
            {...props}
        />
    )
}

export {HTMLView}

const HTML_PROPS = {
    WebView,
    renderers: {table: TableRenderer},
    customHTMLElementModels: {table: tableModel},
}
