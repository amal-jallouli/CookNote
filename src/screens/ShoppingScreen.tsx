import { useMemo } from "react"
import { Alert, StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import OrganismShoppingList from "@/components/organisms/OrganismShoppingList"
import AppLayout from "@/components/templates/AppLayout"
import type { AppTabScreenProps } from "@/navigation/types"
import { useShoppingCounter, useShoppingItems, useShoppingStore } from "@/store/useShoppingStore"
import { spacing } from "@/theme"
import { groupByRecipe } from "@/utils/groupByRecipe"

function ShoppingScreen(props: AppTabScreenProps<"ShoppingTab">) {
    const { navigation } = props
    const items = useShoppingItems()
    const { checked, total } = useShoppingCounter()
    const toggleItem = useShoppingStore((state) => state.toggleItem)
    const removeChecked = useShoppingStore((state) => state.removeChecked)
    const clearAll = useShoppingStore((state) => state.clearAll)
    const sections = useMemo(() => groupByRecipe(items), [items])

    const onClearAll = () => {
        Alert.alert("Tout vider", "Voulez-vous vider toute la liste de courses ?", [
            { text: "Annuler", style: "cancel" },
            { text: "Tout vider", style: "destructive", onPress: clearAll },
        ])
    }

    return <AppLayout
        title="Courses"
        behavior="fixed"
        onProfile={() => navigation.navigate("Profile")}
        safeEdges={["top"]}
    >
        {total > 0 && <View style={styles.top}>
            <AtomText text={`${checked} / ${total} articles achetés`} position="center" />
            <AtomButton
                type="secondary"
                text="Supprimer les articles cochés"
                onPress={removeChecked}
                disabled={checked === 0}
            />
            <AtomButton type="danger" text="Tout vider" onPress={onClearAll} />
        </View>}
        <View style={styles.content}>
            <OrganismShoppingList sections={sections} onToggle={toggleItem} />
        </View>
    </AppLayout>
}

const styles = StyleSheet.create({
    top: {
        gap: spacing.sm,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
    },
    content: {
        flex: 1,
    },
})

export default ShoppingScreen
