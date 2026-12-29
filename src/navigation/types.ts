import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import type { CompositeScreenProps, NavigatorScreenParams } from "@react-navigation/native"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import type { JournalEntry } from "@/types/journal.types"
import type { Category, Recipe } from "@/types/recipe.types"

type AuthStackParamList = {
    Login: undefined
    Register: undefined
}

type DiscoverStackParamList = {
    Discover: undefined
    Category: { category: Category }
    RecipeDetail: { id: Recipe["id"] }
}

type MyRecipesStackParamList = {
    MyRecipes: undefined
    // Sans id : creation. Avec id : modification.
    RecipeForm: { id?: Recipe["id"], photoPath?: string } | undefined
    RecipeDetail: { id: Recipe["id"] }
}

type JournalStackParamList = {
    Journal: undefined
    NewJournalEntry: { recipeId?: Recipe["id"], photoPath?: string } | undefined
    JournalEntryDetail: { id: JournalEntry["id"] }
}

type AppTabParamList = {
    DiscoverTab: NavigatorScreenParams<DiscoverStackParamList>
    MyRecipesTab: NavigatorScreenParams<MyRecipesStackParamList>
    ShoppingTab: undefined
    JournalTab: NavigatorScreenParams<JournalStackParamList>
}

// Ecran qui a ouvert la camera et qui recevra la photo
type CameraTarget = "RecipeForm" | "NewJournalEntry"

type RootStackParamList = {
    Auth: NavigatorScreenParams<AuthStackParamList>
    Main: NavigatorScreenParams<AppTabParamList>
    Profile: undefined
    Scan: undefined
    Camera: { target: CameraTarget }
}

type RootStackScreenProps<T extends keyof RootStackParamList> =
    NativeStackScreenProps<RootStackParamList, T>

type AuthStackScreenProps<T extends keyof AuthStackParamList> = CompositeScreenProps<
    NativeStackScreenProps<AuthStackParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
>

type AppTabScreenProps<T extends keyof AppTabParamList> = CompositeScreenProps<
    BottomTabScreenProps<AppTabParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
>

type DiscoverStackScreenProps<T extends keyof DiscoverStackParamList> = CompositeScreenProps<
    NativeStackScreenProps<DiscoverStackParamList, T>,
    AppTabScreenProps<keyof AppTabParamList>
>

type MyRecipesStackScreenProps<T extends keyof MyRecipesStackParamList> = CompositeScreenProps<
    NativeStackScreenProps<MyRecipesStackParamList, T>,
    AppTabScreenProps<keyof AppTabParamList>
>

type JournalStackScreenProps<T extends keyof JournalStackParamList> = CompositeScreenProps<
    NativeStackScreenProps<JournalStackParamList, T>,
    AppTabScreenProps<keyof AppTabParamList>
>

export type {
    AppTabParamList,
    AppTabScreenProps,
    AuthStackParamList,
    AuthStackScreenProps,
    DiscoverStackParamList,
    DiscoverStackScreenProps,
    JournalStackParamList,
    JournalStackScreenProps,
    MyRecipesStackParamList,
    MyRecipesStackScreenProps,
    RootStackParamList,
    RootStackScreenProps,
}
