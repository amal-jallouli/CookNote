// "2026-12-29T..." devient "29/12/2026"
function formatDate(isoDate: string): string {
    const date = new Date(isoDate)
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    return `${day}/${month}/${date.getFullYear()}`
}

// "29/12/2026" devient une date ISO, ou null si la date n'existe pas
function parseDate(value: string): string | null {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim())
    if (match === null) return null
    const [, day, month, year] = match
    const date = new Date(Number(year), Number(month) - 1, Number(day), 12)
    // new Date(2026, 1, 31) passe au mois suivant : on verifie l'aller-retour
    const isoDate = date.toISOString()
    return formatDate(isoDate) === value.trim() ? isoDate : null
}

export {
    formatDate,
    parseDate,
}
