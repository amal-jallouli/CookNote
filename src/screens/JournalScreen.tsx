import { useMemo } from "react"
import { StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import OrganismJournalList from "@/components/organisms/OrganismJournalList"
import AppLayout from "@/components/templates/AppLayout"
import type { JournalStackScreenProps } from "@/navigation/types"
import { useJournalEntries } from "@/store/useJournalStore"
import { spacing } from "@/theme"

function JournalScreen(props: JournalStackScreenProps<"Journal">) {
    const { navigation } = props
    const entries = useJournalEntries()
    // Plus recente en premier. sort modifie le tableau : on trie une copie.
    const sortedEntries = useMemo(
        () => [...entries].sort((first, second) => second.date.localeCompare(first.date)),
        [entries],
    )

    return <AppLayout
        title="Carnet"
        behavior="fixed"
        onProfile={() => navigation.navigate("Profile")}
        safeEdges={["top"]}
    >
        <View style={styles.top}>
            <AtomButton text="Nouvelle entrée" onPress={() => navigation.navigate("NewJournalEntry")} />
        </View>
        <View style={styles.content}>
            <OrganismJournalList
                entries={sortedEntries}
                onSelect={(id) => navigation.navigate("JournalEntryDetail", { id })}
            />
        </View>
    </AppLayout>
}

const styles = StyleSheet.create({
    top: {
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
    },
    content: {
        flex: 1,
    },
})

export default JournalScreen
