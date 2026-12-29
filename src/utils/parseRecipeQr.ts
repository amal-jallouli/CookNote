// "cooknote://recipe/r-001" devient "r-001", ou null si le QR n'est pas le notre
function parseRecipeQr(value: string): string | null {
    const match = /^cooknote:\/\/recipe\/([^/\s]+)$/.exec(value.trim())
    return match?.[1] ?? null
}

export {
    parseRecipeQr,
}
