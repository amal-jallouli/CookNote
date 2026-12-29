import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import OrganismHeader from "@/components/organisms/OrganismHeader"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { AppLayoutProps } from "@/types/applayout.types"

function AppLayout(props: AppLayoutProps) {
    const {
        children,
        title,
        behavior = "scroll",
        onBack,
        onProfile,
        safeEdges = ["top", "bottom"],
    } = props
    const { theme, colors } = useTheme()

    return <SafeAreaView
        edges={safeEdges}
        style={[styles.flex, { backgroundColor: colors.background }]}
    >
        <StatusBar barStyle={theme === "dark" ? "light-content" : "dark-content"} />
        <OrganismHeader title={title} onBack={onBack} onProfile={onProfile} />
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            {behavior === "scroll"
                ? <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                >
                    {children}
                </ScrollView>
                : <View style={styles.flex}>{children}</View>
            }
        </KeyboardAvoidingView>
    </SafeAreaView>
}

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        gap: spacing.md,
        padding: spacing.md,
    },
})

export default AppLayout
