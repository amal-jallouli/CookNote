import { useEffect } from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import BootSplash from "react-native-bootsplash"
import { useStoresHydrated } from "@/hooks/useStoresHydrated"
import AppTabs from "@/navigation/AppTabs"
import AuthStack from "@/navigation/AuthStack"
import type { RootStackParamList } from "@/navigation/types"
import CameraScreen from "@/screens/CameraScreen"
import ProfileScreen from "@/screens/ProfileScreen"
import ScanScreen from "@/screens/ScanScreen"
import { useCurrentUserId } from "@/store/useAuthStore"

const Stack = createNativeStackNavigator<RootStackParamList>()

function RootNavigator() {
    const hydrated = useStoresHydrated()
    const isAuthenticated = useCurrentUserId() !== null

    useEffect(() => {
        if (hydrated) void BootSplash.hide({ fade: true })
    }, [hydrated])

    // Le splash natif reste visible tant que les stores ne sont pas restaures
    if (!hydrated) return null

    // On ne navigue jamais a la main apres la connexion : le store decide
    return <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated
            ? <Stack.Group>
                <Stack.Screen name="Main" component={AppTabs} />
                <Stack.Screen name="Profile" component={ProfileScreen} />
                <Stack.Screen
                    name="Scan"
                    component={ScanScreen}
                    options={{ presentation: "modal" }}
                />
                <Stack.Screen
                    name="Camera"
                    component={CameraScreen}
                    options={{ presentation: "fullScreenModal" }}
                />
            </Stack.Group>
            : <Stack.Screen name="Auth" component={AuthStack} />
        }
    </Stack.Navigator>
}

export default RootNavigator
