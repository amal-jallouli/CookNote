type OrganismHeaderProps = {
    title: string
    // Bouton retour affiche seulement si onBack est fourni
    onBack?: () => void
    // Bouton profil affiche seulement si onProfile est fourni
    onProfile?: () => void
}

export type {
    OrganismHeaderProps,
}
