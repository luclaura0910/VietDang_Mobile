import {Text} from 'native-base'
import React from 'react'
import {buildNumber, buildVersion} from '../../../appVersion.json'

const VersionApp = () => {
    return (
        <>
            <Text
                textAlign={'center'}
                color={'amber.500'}
            >{`Version ${buildVersion} buildNumber ${buildNumber}`}</Text>
            <Text textAlign={'center'}>Design and Deploy by Grooo</Text>
        </>
    )
}

export {VersionApp}
