export const generateShortCode = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let randomIndex = null;
    let charString = "";
    for (let i = 0; i < 6; i++) {
        randomIndex = Math.floor(Math.random() * chars.length);
        charString += chars[randomIndex];
    }
    return charString;
}

export const formatShortUrl = (shortCode) => {
    const baseUrl = process.env.BASE_URL || "http://localhost:3000";
    return `${baseUrl}/${shortCode}`;
}

export const isValidUrl = (input) => {
    try {
        const parsed = new URL(input);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    }

    catch (error) {
        return false;
    }
}