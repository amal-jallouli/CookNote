module.exports = {
    presets: ["module:@react-native/babel-preset"],
    plugins: [
        // Alias @/ vers src/ (le meme que dans tsconfig.json)
        ["module-resolver", { root: ["./"], alias: { "@": "./src" } }],
    ],
}
