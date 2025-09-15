import {Spacing, setShowContact} from '@/common'
import {IconVector} from '@/components'
import {useTranslation} from '@/core'
import {HStack, Text, View} from 'native-base'
import React, {FC, memo, useEffect, useMemo, useRef} from 'react'
import {StyleSheet} from 'react-native'
import WebView from 'react-native-webview'

const ContactInfo: FC<any> = () => {
    const webRef = useRef<any>(null)

    const {t} = useTranslation()

    useEffect(() => {
        return () => setShowContact(true)
    }, [])

    const DATA = useMemo(
        () => [
            {
                title: t('setting.headquarters'),
                content: [
                    {
                        icon: 'home',
                        text: t('setting.headquartersAddress'),
                    },
                    {
                        icon: 'phone',
                        text: '+84 28 6292 2245',
                    },
                    {
                        icon: 'fax',
                        text: 'info@vietdangdental.com',
                    },
                    {
                        icon: 'earth',
                        text: 'www.vietdangdental.com',
                    },
                ],
            },
            {
                title: t('setting.branchHaNoi'),
                content: [
                    {
                        icon: 'home',
                        text: t('setting.branchHaNoiAddress'),
                    },
                    {
                        icon: 'phone',
                        text: '(024) 6650 8458',
                    },
                    {
                        icon: 'fax',
                        text: 'info@vietdangdental.com',
                    },
                    {
                        icon: 'earth',
                        text: 'www.vietdangdental.com',
                    },
                ],
            },
        ],
        [],
    )

    return (
        <View flex={1}>
            {DATA?.map?.((item, index) => (
                <View
                    style={{marginVertical: Spacing[2]}}
                    key={`content_${index}`}
                >
                    <Text fontSize={'2xl'} bold>
                        {item.title}
                    </Text>
                    {item.content.map((itemContent, indexContent) => (
                        <View key={`content_${index}_${indexContent}`}>
                            <HStack>
                                <IconVector
                                    style={{marginRight: Spacing[2]}}
                                    name={itemContent.icon}
                                />
                                <Text flex={1}>{itemContent.text}</Text>
                            </HStack>
                        </View>
                    ))}
                </View>
            ))}
            <WebView
                ref={webRef}
                style={styles.styleWeb}
                containerStyle={styles.containerWeb}
                source={{html, baseUrl}}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    styleWeb: {backgroundColor: 'transparent'},
    containerWeb: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
})

export default memo(ContactInfo)

const html = `<html><meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=yes" /><script>
(function(w,d,u){
        var s=d.createElement('script');s.async=true;s.src=u+'?'+(Date.now()/60000|0);
        var h=d.getElementsByTagName('script')[0];h.parentNode.insertBefore(s,h);
})(window,document,'https://office.vietdangdental.com/upload/crm/site_button/loader_6_6ga06r.js');

localStorage.setItem("b24-form-field-stored-values", '{"type":{"phone":"+0 (969) 122-238"},"name":{"LEAD_PHONE":"+0 (969) 122-238","LEAD_UF_CRM_LEAD_1669792575273":"manager"}}');
</script></html>`

const baseUrl = 'https://vietdangdental.com/'
