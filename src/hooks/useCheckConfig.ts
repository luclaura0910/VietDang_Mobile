import {useEffect, useState} from 'react'
import {getKey, setKey} from '@/common/utils/asyncStorage'
import {getMobileConfig, getMobileConfigFromApi} from '@/screens/home/helper'
import {buildVersion} from '../../appVersion.json'

interface UpdateConfig {
    repeat: number
    status: number
    version: string
}

interface AppUpdateConfig {
    app_update: {
        force: UpdateConfig
        optional: UpdateConfig
    }
}

export const useCheckConfig = () => {
    const [isChecking, setIsChecking] = useState(false)
    const [updateConfig, setUpdateConfig] = useState<AppUpdateConfig | null>(
        null,
    )
    const [showUpdateModal, setShowUpdateModal] = useState(false)
    const [isForceUpdate, setIsForceUpdate] = useState(false)
    const [updateVersion, setUpdateVersion] = useState('')

    const checkForUpdates = async () => {
        try {
            setIsChecking(true)
            const result = await getMobileConfigFromApi()
            // Handle axios response structure - could be result.response or result.data
            const config = result?.response?.value || null

            if (config && config?.force && config?.optional) {
                setUpdateConfig(config)
                handleUpdateCheck(config)
            } else {
                checkForUpdatesFallback()
            }
        } catch (error) {
            checkForUpdatesFallback()
        } finally {
            setIsChecking(false)
        }
    }

    const checkForUpdatesFallback = async () => {
        try {
            setIsChecking(true)
            const result = await getMobileConfig()
            // Handle axios response structure - could be result.response or result.data
            const config = result?.response || result?.data || result

            if (config?.app_update) {
                setUpdateConfig(config)
                handleUpdateCheck(config.app_update)
            }
        } catch (error) {
            const config = error?.response || error?.data || error

            if (config?.app_update) {
                setUpdateConfig(config)
                handleUpdateCheck(config.app_update)
            }
        } finally {
            setIsChecking(false)
        }
    }

    // Function to compare version strings (x.x.x format)
    const compareVersions = (
        currentVersion: string,
        targetVersion: string,
    ): number => {
        const current = currentVersion.split('.').map(Number)
        const target = targetVersion.split('.').map(Number)

        for (let i = 0; i < Math.max(current.length, target.length); i++) {
            const currentPart = current[i] || 0
            const targetPart = target[i] || 0

            if (currentPart < targetPart) return -1
            if (currentPart > targetPart) return 1
        }
        return 0
    }

    // Helper function to get display count from AsyncStorage
    const getDisplayCount = async (version: string): Promise<number> => {
        try {
            const key = `${version}-COUNT_REPEAT`
            const count = await getKey(key)
            return count ? parseInt(count, 10) : 0
        } catch (error) {
            console.log('Error getting display count:', error)
            return 0
        }
    }

    // Helper function to increment display count in AsyncStorage
    const incrementDisplayCount = async (version: string): Promise<void> => {
        try {
            const key = `${version}-COUNT_REPEAT`
            const currentCount = await getDisplayCount(version)
            await setKey(key, (currentCount + 1).toString())
        } catch (error) {
            console.log('Error incrementing display count:', error)
        }
    }

    const handleUpdateCheck = async (appUpdate: any) => {
        const {force, optional} = appUpdate
        // Check for force update first - show modal if buildVersion < force.version
        if (
            Number(force.status) == 1 &&
            compareVersions(buildVersion, force.version) < 0
        ) {
            setIsForceUpdate(true)
            setUpdateVersion(force.version)
            setShowUpdateModal(true)
            return
        }

        // Check for optional update - show modal if buildVersion < optional.version
        if (
            Number(optional.status) == 1 &&
            compareVersions(buildVersion, optional.version) < 0
        ) {
            // Check repeat logic for optional updates
            if (Number(optional.repeat) == 0) {
                // Show only once per version - check if already shown
                const displayCount = await getDisplayCount(buildVersion)
                if (displayCount > 0) {
                    // Already shown for this version, don't show again
                    return
                }
            }
            // For repeat = 1 or repeat = 0 (first time), show the modal
            setIsForceUpdate(false)
            setUpdateVersion(optional.version)
            setShowUpdateModal(true)
        }
    }

    const handleUpdatePress = () => {
        setShowUpdateModal(false)
    }

    const handleLaterPress = async () => {
        // If it's an optional update with repeat = 0, increment display count
        if (
            !isForceUpdate &&
            Number(updateConfig?.app_update?.optional?.repeat) == 0
        ) {
            await incrementDisplayCount(buildVersion)
        }
        setShowUpdateModal(false)
    }

    useEffect(() => {
        // Auto-check for updates when hook is initialized
        checkForUpdates()
    }, [])

    return {
        isChecking,
        updateConfig,
        showUpdateModal,
        isForceUpdate,
        updateVersion,
        checkForUpdates,
        handleUpdatePress,
        handleLaterPress,
    }
}
