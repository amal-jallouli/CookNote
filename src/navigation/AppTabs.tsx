import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Ionicons from "react-native-vector-icons/Ionicons"
import type {
    AppTabParamList,
    DiscoverStackParamList,
    JournalStackParamList,
    MyRecipesStackParamList,
} from "@/navigation/types"
import CategoryScreen from "@/screens/CategoryScreen"
import DiscoverScreen from "@/screens/DiscoverScreen"
import JournalEntryDetailScreen from "@/screens/JournalEntryDetailScreen"
import JournalScreen from "@/screens/JournalScreen"
import MyRecipesScreen from "@/screens/MyRecipesScreen"
import NewJournalEntryScreen from "@/screens/NewJournalEntryScreen"
import RecipeDetailScreen from "@/screens/RecipeDetailScreen"
import RecipeFormScreen from "@/screens/RecipeFormScreen"
import ShoppingScreen from "@/screens/ShoppingScreen"
import { useTheme } from "@/theme/ThemeContext"
import type { IconName } from "@/types/atomiconbutton.types"

const Discover = createNativeStackNavigator<DiscoverStackParamList>()
const MyRecipes = createNativeStackNavigator<MyRecipesStackParamList>()
const Journal = createNativeStackNavigator<JournalStackParamList>()
const Tab = createBottomTabNavigator<AppTabParamList>()

// Decouvrir → Categorie → Detail recette
function DiscoverStack() {
    return <Discover.Navigator screenOptions={{ headerShown: false }}>
        <Discover.Screen name="Discover" component={DiscoverScreen} />
        <Discover.Screen name="Category" component={CategoryScreen} />
        <Discover.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </Discover.Navigator>
}

// Mes recettes → Formulaire → Detail recette
function MyRecipesStack() {
    return <MyRecipes.Navigator screenOptions={{ headerShown: false }}>
        <MyRecipes.Screen name="MyRecipes" component={MyRecipesScreen} />
        <MyRecipes.Screen name="RecipeForm" component={RecipeFormScreen} />
        <MyRecipes.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </MyRecipes.Navigator>
}

// Carnet → Nouvelle entree → Detail entree
function JournalStack() {
    return <Journal.Navigator screenOptions={{ headerShown: false }}>
        <Journal.Screen name="Journal" component={JournalScreen} />
        <Journal.Screen name="NewJournalEntry" component={NewJournalEntryScreen} />
        <Journal.Screen name="JournalEntryDetail" component={JournalEntryDetailScreen} />
    </Journal.Navigator>
}

// Record : chaque onglet doit avoir une icone
const tabIcons: Record<keyof AppTabParamList, IconName> = {
    DiscoverTab: "restaurant-outline",
    MyRecipesTab: "book-outline",
    ShoppingTab: "cart-outline",
    JournalTab: "camera-outline",
}

function AppTabs() {
    const { colors } = useTheme()

    return <Tab.Navigator
        screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.muted,
            tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
            tabBarHideOnKeyboard: true,
            tabBarIcon: ({ color, size }) => <Ionicons
                name={tabIcons[route.name]}
                color={color}
                size={size}
            />,
        })}
    >
        <Tab.Screen name="DiscoverTab" component={DiscoverStack} options={{ title: "Découvrir" }} />
        <Tab.Screen name="MyRecipesTab" component={MyRecipesStack} options={{ title: "Mes recettes" }} />
        <Tab.Screen name="ShoppingTab" component={ShoppingScreen} options={{ title: "Courses" }} />
        <Tab.Screen name="JournalTab" component={JournalStack} options={{ title: "Carnet" }} />
    </Tab.Navigator>
}

export default AppTabs
