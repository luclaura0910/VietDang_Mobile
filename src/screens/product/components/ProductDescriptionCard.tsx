import React, {memo, useState, useRef, useEffect} from 'react'
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    LayoutChangeEvent,
    useWindowDimensions,
    findNodeHandle,
    UIManager,
    Dimensions,
} from 'react-native'
import RenderHtml from 'react-native-render-html'
import LinearGradient from 'react-native-linear-gradient'
import WebView from 'react-native-webview'
import {useTranslation} from 'react-i18next'
import {Colors} from '@/common'
import {IconVector} from '@/components'

interface ProductDescriptionCardProps {
    titleCard?: string
    content?: string
    onCollapse: () => void
}

const MAX_HEIGHT = 150
const FADE_OVERLAY = 100

// YouTube URL patterns
const YOUTUBE_PATTERNS = [
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/g,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/g,
]

// Extract YouTube video ID from various URL formats
const extractYouTubeId = (url: string): string | null => {
    for (const pattern of YOUTUBE_PATTERNS) {
        const match = url.match(pattern)
        if (match) {
            const idMatch = url.match(
                /(?:v=|embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
            )
            return idMatch ? idMatch[1] : null
        }
    }
    return null
}

// Parse content to find YouTube links and create preview components
const parseContentWithYouTube = (content: string, width: number) => {
    if (!content) return null

    const components: JSX.Element[] = []
    let lastIndex = 0
    let componentKey = 0

    // Find YouTube URLs in the content
    const youtubeMatches: Array<{url: string; index: number; id: string}> = []

    // Check for iframe embeds
    const iframeRegex =
        /<iframe[^>]*src=["']([^"']*youtube[^"']*)["'][^>]*><\/iframe>/gi
    let iframeMatch
    while ((iframeMatch = iframeRegex.exec(content)) !== null) {
        const videoId = extractYouTubeId(iframeMatch[1])
        if (videoId) {
            youtubeMatches.push({
                url: iframeMatch[0],
                index: iframeMatch.index,
                id: videoId,
            })
        }
    }

    // Check for anchor tags with YouTube links
    const anchorRegex =
        /<a[^>]*href=["']([^"']*youtube[^"']*)["'][^>]*>.*?<\/a>/gi
    let anchorMatch
    while ((anchorMatch = anchorRegex.exec(content)) !== null) {
        const videoId = extractYouTubeId(anchorMatch[1])
        if (videoId) {
            youtubeMatches.push({
                url: anchorMatch[0],
                index: anchorMatch.index,
                id: videoId,
            })
        }
    }

    // Sort matches by index
    youtubeMatches.sort((a, b) => a.index - b.index)

    // Process matches and create components
    youtubeMatches.forEach((match) => {
        // Add content before this YouTube link
        if (match.index > lastIndex) {
            const beforeContent = content.substring(lastIndex, match.index)
            if (beforeContent.trim()) {
                components.push(
                    <RenderHtml
                        key={`html-${componentKey++}`}
                        contentWidth={width}
                        source={{html: beforeContent}}
                    />,
                )
            }
        }

        // Add YouTube preview
        components.push(
            <View
                key={`youtube-${componentKey++}`}
                style={styles.youtubeContainer}
            >
                <WebView
                    style={styles.youtubeWebView}
                    source={{
                        html: `
                            <!DOCTYPE html>
                            <html>
                            <head>
                                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                <style>
                                    body { margin: 0; padding: 0; }
                                    .video-container {
                                        position: relative;
                                        width: 100%;
                                        height: 0;
                                        padding-bottom: 56.25%; /* 16:9 aspect ratio */
                                    }
                                    .video-container iframe {
                                        position: absolute;
                                        top: 0;
                                        left: 0;
                                        width: 100%;
                                        height: 100%;
                                        border: none;
                                    }
                                </style>
                            </head>
                            <body>
                                <div class="video-container">
                                    <iframe 
                                        src="https://www.youtube.com/embed/${match.id}?rel=0&modestbranding=1"
                                        allowfullscreen>
                                    </iframe>
                                </div>
                            </body>
                            </html>
                        `,
                    }}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    startInLoadingState={true}
                    scalesPageToFit={true}
                    scrollEnabled={false}
                />
            </View>,
        )

        lastIndex = match.index + match.url.length
    })

    // Add remaining content after last YouTube link
    if (lastIndex < content.length) {
        const remainingContent = content.substring(lastIndex)
        if (remainingContent.trim()) {
            components.push(
                <RenderHtml
                    key={`html-${componentKey++}`}
                    contentWidth={width}
                    source={{html: remainingContent}}
                />,
            )
        }
    }

    // If no YouTube links found, return original content
    if (components.length === 0) {
        return <RenderHtml contentWidth={width} source={{html: content}} />
    }

    return <View>{components}</View>
}

const ProductDescriptionCard = ({
    titleCard = '',
    content = '',
    onCollapse,
}: ProductDescriptionCardProps) => {
    const {width} = useWindowDimensions()
    const [isExpanded, setIsExpanded] = useState(false)
    const [contentHeight, setContentHeight] = useState(0)
    const [showMore, setShowMore] = useState(false)
    const hasMeasured = useRef(false)
    const containerRef = useRef<View>(null)
    const {t} = useTranslation()

    const handleExpand = () => {
        if (isExpanded) {
            onCollapse()
        }
        setIsExpanded(!isExpanded)
    }

    const onContentLayout = (event: LayoutChangeEvent) => {
        if (hasMeasured.current) return

        const height = event.nativeEvent.layout.height
        setContentHeight(height)

        if (height > MAX_HEIGHT) {
            setShowMore(true)
        }

        hasMeasured.current = true
    }

    useEffect(() => {
        hasMeasured.current = false
        setContentHeight(0)
        setShowMore(false)
    }, [content])

    return (
        <View style={styles.container} ref={containerRef}>
            <Text style={styles.txtProductDescription}>{titleCard}</Text>
            <View style={styles.border} />

            <View
                style={[
                    styles.contentWrapper,
                    !isExpanded && contentHeight > MAX_HEIGHT
                        ? {maxHeight: MAX_HEIGHT}
                        : null,
                ]}
                onLayout={onContentLayout}
            >
                {content ? (
                    parseContentWithYouTube(content, width)
                ) : (
                    <Text style={styles.updating}>{t('updating')}</Text>
                )}
            </View>

            {showMore && (
                <View style={styles.bottomWrapper}>
                    {!isExpanded && (
                        <LinearGradient
                            colors={[
                                'rgba(228, 228, 228, 0)',
                                'rgba(228, 228, 228, 0.3)',
                                'rgba(228, 228, 228, 0.6)',
                                'rgba(228, 228, 228, 0.9)',
                                'rgba(228, 228, 228, 1)',
                            ]}
                            style={styles.fadeOverlay}
                        />
                    )}
                    <TouchableOpacity
                        onPress={handleExpand}
                        style={styles.toggleWrapper}
                    >
                        <Text style={styles.toggleText}>
                            {isExpanded ? 'Thu gọn' : 'Xem thêm'}
                        </Text>
                        {isExpanded ? (
                            <IconVector
                                name="chevron-up"
                                size={20}
                                color={Colors.primary[500]}
                            />
                        ) : (
                            <IconVector
                                name="chevron-down"
                                size={20}
                                color={Colors.primary[500]}
                            />
                        )}
                    </TouchableOpacity>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    updating: {
        paddingTop: 16,
    },
    container: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#fff',
        paddingHorizontal: 12,
        paddingVertical: 12,
        marginTop: 24,
        backgroundColor: 'rgba(228, 228, 228, 0.5)',
        overflow: 'hidden',
    },
    txtProductDescription: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    border: {
        height: 1,
        backgroundColor: '#fff',
        width: '100%',
        marginTop: 16,
    },
    contentWrapper: {
        overflow: 'hidden',
    },
    bottomWrapper: {
        marginTop: 10,
        position: 'relative',
        alignItems: 'center',
    },
    fadeOverlay: {
        height: FADE_OVERLAY,
        position: 'absolute',
        borderRadius: 16,
        bottom: -12,
        left: -12,
        right: -12,
        zIndex: 0,
    },
    toggleWrapper: {
        zIndex: 1,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    toggleText: {
        color: Colors.primary[500],
        fontWeight: '500',
        fontSize: 14,
    },
    youtubeContainer: {
        marginVertical: 8,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#000',
    },
    youtubeWebView: {
        height: 200,
        backgroundColor: 'transparent',
    },
})

export default memo(ProductDescriptionCard)
