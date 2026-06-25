const readline = require("readline");

// CLI interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Encrypt function (Caesar Cipher)
function encrypt(text, shift) {
    return text
        .split("")
        .map(char => {
            if (char.match(/[a-z]/i)) {
                let code = char.charCodeAt(0);

                // Uppercase
                if (code >= 65 && code <= 90) {
                    return String.fromCharCode(((code - 65 + shift) % 26) + 65);
                }

                // Lowercase
                if (code >= 97 && code <= 122) {
                    return String.fromCharCode(((code - 97 + shift) % 26) + 97);
                }
            }
            return char;
        })
        .join("");
}

// Decrypt function
function decrypt(text, shift) {
    return encrypt(text, (26 - shift) % 26);
}

// User input
rl.question("Enter text to encrypt: ", (text) => {
    rl.question("Enter shift key (number): ", (shiftInput) => {

        const shift = parseInt(shiftInput);

        if (isNaN(shift)) {
            console.log("Error: Shift key must be a valid number.");
            rl.close();
            return;
        }

        const encrypted = encrypt(text, shift);
        const decrypted = decrypt(encrypted, shift);

        console.log("\n Encrypted Text:", encrypted);
        console.log("Decrypted Text:", decrypted);

        rl.close();
    });
});