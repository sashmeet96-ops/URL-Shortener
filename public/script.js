const shortenForm = document.getElementById("shortenForm");
const urlInput = document.getElementById("urlInput");
const errorMessage = document.getElementById("errorMessage");
const resultBox = document.getElementById("resultBox");
const shortLink = document.getElementById("shortLink");
const copyBtn = document.getElementById("copyBtn");

shortenForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorMessage.hidden = true;
    resultBox.hidden = true;
    const longUrl = urlInput.value.trim();
    try {
        const response = await fetch("/shorten", {
            method: "POST",
            headers: { 'Content-Type': "application/json" },
            body: JSON.stringify({ originalUrl: longUrl })
        });

        const data = await response.json();
        if (!response.ok) {
            errorMessage.textContent = data.error;
            errorMessage.hidden = false;
            return;
        }

        shortLink.href = data.shortUrl;
        shortLink.textContent = data.shortUrl;
        resultBox.hidden = false;
    }
    catch (error) {
        errorMessage.textContent = "Could not reach the server. Please try again";
        errorMessage.hidden = false;
    }
});

copyBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(shortLink.href);
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
        copyBtn.textContent = "Copy";
    }, 1500);
});