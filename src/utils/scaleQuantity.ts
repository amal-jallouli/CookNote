// Recalcule une quantite pour un autre nombre de personnes (2 decimales maximum)
function scaleQuantity(quantity: number, fromServings: number, toServings: number): number {
    if (fromServings <= 0) return quantity
    return Math.round((quantity * toServings * 100) / fromServings) / 100
}

export {
    scaleQuantity,
}
