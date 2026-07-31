const sampleText = `Artificial intelligence is transforming how organizations analyze language, build products, and serve customers. Modern NLP platforms combine linguistics, machine learning, and human-centered design to create systems that understand text with remarkable depth.`;

async function analyzeText() {
    const input = document.getElementById("inputText").value.trim();

    if (!input) {
        alert("Please enter some text to analyze.");
        return;
    }

    const button = document.getElementById("analyzeBtn");
    button.disabled = true;
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: input })
        });

        const payload = await response.json();
        if (!payload.success) {
            throw new Error(payload.error || "Analysis failed");
        }

        const data = payload.data;

        document.getElementById("sentences").textContent = data.sentences.map((s, i) => `${i + 1}. ${s}`).join("\n\n");
        document.getElementById("keywords").textContent = data.keywords.join(", ");
        document.getElementById("pos").textContent = data.pos.map(item => `${item.word} → ${item.tag}`).join("\n");
        document.getElementById("ner").textContent = data.ner.length ? data.ner.map(item => `${item.text} → ${item.label}`).join("\n") : "No entities found";
        document.getElementById("dependency").textContent = data.dependency.map(item => `${item.word} → ${item.dependency} → ${item.head}`).join("\n");
        document.getElementById("chunks").textContent = data.chunks.length ? data.chunks.join("\n") : "No noun chunks found";

        document.getElementById("sentenceCount").textContent = data.sentence_count;
        document.getElementById("wordCount").textContent = data.word_count;
        document.getElementById("keywordCount").textContent = data.keywords.length;
        document.getElementById("entityCount").textContent = data.ner.length;
    } catch (error) {
        console.error(error);
        alert("Analysis failed. Please try again.");
    } finally {
        button.disabled = false;
        button.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Analyze';
    }
}

document.getElementById("analyzeBtn").addEventListener("click", analyzeText);
document.getElementById("sampleBtn").addEventListener("click", () => {
    document.getElementById("inputText").value = sampleText;
    analyzeText();
});

document.getElementById("inputText").addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key === "Enter") {
        analyzeText();
    }
});

window.addEventListener("load", () => {
    document.getElementById("inputText").focus();
});
