document.addEventListener("DOMContentLoaded", () => {
    // ========================================================================
    // 1. Project Category Tab Filtering
    // ========================================================================
    const tabButtons = document.querySelectorAll(".tab-btn");
    const projectCards = document.querySelectorAll(".project-card");

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            // Update active button state & ARIA attributes
            tabButtons.forEach((btn) => {
                const isSelected = btn === button;
                btn.classList.toggle("active", isSelected);
                btn.setAttribute("aria-selected", String(isSelected));
            });

            // Filter project cards
            projectCards.forEach((card) => {
                const categories = (card.dataset.category || "").split(/\s+/);
                const matches = selectedFilter === "all" || categories.includes(selectedFilter);
                card.style.display = matches ? "" : "none";
            });
        });
    });

    // ========================================================================
    // 2. Copy Email to Clipboard
    // ========================================================================
    const copyBtn = document.getElementById("email-copy-btn");
    const emailElement = document.getElementById("email-address");

    if (copyBtn && emailElement) {
        const originalHTML = copyBtn.innerHTML;
        let resetTimeout;

        copyBtn.addEventListener("click", async () => {
            const emailText = emailElement.textContent.trim();

            try {
                await navigator.clipboard.writeText(emailText);
            } catch {
                // Fallback for non-HTTPS or restricted contexts
                const tempInput = document.createElement("input");
                tempInput.value = emailText;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand("copy");
                document.body.removeChild(tempInput);
            }

            copyBtn.textContent = "Copied!";
            clearTimeout(resetTimeout);
            resetTimeout = setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
            }, 2000);
        });
    }
});