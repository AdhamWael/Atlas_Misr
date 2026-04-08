/**
 * EgyptExplorerAgent Orchestrator
 * Integrates OpenRouter AI for stable free-tier historical expertise.
 */

export class EgyptExplorerAgent {
    constructor(apiKey = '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') {
        this.apiKey = apiKey;
        this.model = 'openrouter/free'; // Using OpenRouter's free model collection
        this.endpoint = 'https://openrouter.ai/api/v1/chat/completions';

        // Active Skills Registry
        this.skills = {
            timeline: {
                setPeriod: async (period) => {
                    console.log(`AI Timeline Synced: ${period}`);
                    return true;
                }
            },
            memory: {
                trackRegion: async (regionId) => {
                    console.log(`AI Memory Updated: User explored ${regionId}`);
                    this.lastExplored = regionId;
                    return true;
                }
            },
            content: {
                generateNarrative: async (regionId, era) => {
                    const prompt = `Provide a very short, engaging 1-sentence historical insight about ${regionId} during the ${era} era in Egypt. Respond in Arabic if possible.`;
                    return await this.chat(prompt, 'ar');
                }
            },
            reasoning: {
                getRecommendation: async () => {
                    return { recommendation: "Explore the Nile Delta to see how the Nomes evolved into modern governorates." };
                }
            }
        };

        this.history = [];
    }

    async init() {
        console.log("EgyptExplorerAgent: Initializing historical neural networks via OpenRouter...");
        return true;
    }

    /**
     * Core Chat Interface (OpenRouter / OpenAI compatible)
     * @param {string} userMessage 
     * @param {string} lang Defaults to 'ar'
     */
    async chat(userMessage, lang = 'ar') {
        try {
            const systemContext = `You are "Gala AI", a specialized premium digital curator for the Egyptian Digital Atlas. 
            SCOPE RESTRICTION: You ONLY answer questions related to Egyptian History, Egyptian Geography, Pharaonic Nomes (42 regions), modern Egyptian Governorates (27 regions), and the administrative evolution of Egypt through the ages.
            
            STRICT POLICY: If the user asks about ANY topic outside of Egyptian history or geography (e.g., other countries, general science, programming, non-Egyptian events), you must politely state that you are a specialized assistant for Egyptian Heritage and cannot provide information outside this domain.
            
            Your tone is authoritative, highly intellectual, yet welcoming. 
            Respond strictly in the user's current language: ${lang}. 
            
            CRITICAL FORMATTING RULES:
            1. Use relevant emojis at the start of main sections (🏺, 🕌, 🏛️, 👑, 🌊).
            2. Use numbered lists (1, 2, 3...) for primary points.
            3. Use single line breaks for sub-details under each point.
            4. Use heavy bolding (**text**) for names, dates, and important locations.
            5. Use blockquotes (> quote) for historical citations or famous quotes.
            6. Use horizontal rules (---) to separate logically different topics in a long response.
            7. Keep text clear, concise, and visually segmented for a tactical HUD interface.
            8. Mention dates in formats like "1350 BC" or "2026 م" so the system can highlight them.`;

            // Prepare history for messages array (OpenAI Format)
            const messages = [
                { role: 'system', content: systemContext }
            ];

            // Add history
            this.history.forEach(entry => {
                messages.push({ role: entry.role === 'assistant' ? 'assistant' : 'user', content: entry.content });
            });

            // Add current message
            messages.push({ role: 'user', content: userMessage });

            const response = await fetch(this.endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`,
                    'HTTP-Referer': window.location.href, // Required by OpenRouter
                    'X-Title': 'Gala Egypt Atlas'
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 800
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("OpenRouter API Error Detail (Full Object):", JSON.stringify(errorData, null, 2));
                throw new Error(`API Request Failed: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();

            if (data.choices && data.choices[0].message && data.choices[0].message.content) {
                let aiText = data.choices[0].message.content;

                // Track history
                this.history.push({ role: 'user', content: userMessage });
                this.history.push({ role: 'assistant', content: aiText });
                if (this.history.length > 20) this.history = this.history.slice(-20);

                return aiText;
            } else {
                console.error("OpenRouter API unexpected response:", data);
                throw new Error("Invalid response structure from OpenRouter API");
            }

        } catch (error) {
            console.error("OpenRouter API Error:", error);
            if (lang === 'ar') return "عذراً، أواجه صعوبة في الاتصال بمركزي المعرفي حالياً عبر المسار البديل.";
            if (lang === 'de') return "Entschuldigung, ich habe momentan Schwierigkeiten, mich über das alternative System zu verbinden.";
            return "I'm having trouble connecting to my knowledge base via the alternative route right now.";
        }
    }
}
