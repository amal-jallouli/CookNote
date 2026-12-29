// "r-001" devient "cooknote://recipe/r-001", le format lu par parseRecipeQr
function buildRecipeQr(recipeId: string): string {
    return `cooknote://recipe/${recipeId}`
}

export {
    buildRecipeQr,
}
