function fitQuotes() {
    const deck = document.querySelector(".reveal .slides");
    if (!deck || deck.clientHeight === 0) return;

    const maxHeight = deck.clientHeight;

    document.querySelectorAll(".reveal .slides section").forEach((section) => {
        if (section.clientHeight === 0) return; // versteckte Slide

        const quotes = Array.from(section.querySelectorAll("blockquote")).filter(
            (q) => q.closest("section") === section
        );
        if (quotes.length === 0) return;

        quotes.forEach((q) => (q.style.fontSize = ""));
        const base = parseFloat(getComputedStyle(quotes[0]).fontSize);
        const min = Math.max(14, base * 0.4);
        let size = base;

        while (section.scrollHeight > maxHeight && size > min) {
            size = Math.max(min, size - Math.max(1, size * 0.05));
            quotes.forEach((q) => (q.style.fontSize = size + "px"));
        }
    });
}

Reveal.on("ready", fitQuotes);
Reveal.on("slidechanged", fitQuotes);
Reveal.on("resize", fitQuotes);
