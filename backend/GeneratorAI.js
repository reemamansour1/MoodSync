// OpenAI API Configuration
const OPENAI_API_KEY = 'MoodsyncKey'; // Replace with your actual API key
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Send mood data to OpenAI and get personalized response
 * @param {string} userName - Name of the user
 * @param {string} mood - Current mood (e.g., "happy", "sad", "anxious")
 * @param {string} notes - Additional notes from user
 * @returns {Promise<string>} - AI generated response
 */
async function getMoodInsight(userName, mood, notes = '') {
    try {
        // Prepare the message for OpenAI
        const userMessage = `User ${userName} is feeling ${mood}. ${notes ? 'Additional context: ' + notes : ''}`;
        
        // Make API request to OpenAI
        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini', // Cheapest model
                messages: [
                    {
                        role: 'system',
                        content: 'You are a supportive and empathetic mood tracking assistant. Provide brief, encouraging responses to help users understand and manage their emotions. Keep responses under 100 words.'
                    },
                    {
                        role: 'user',
                        content: userMessage
                    }
                ],
                max_tokens: 150, // Limit tokens to save costs
                temperature: 0.7 // Creativity level (0-2)
            })
        });

        // Check if request was successful
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        // Parse the response
        const data = await response.json();
        const aiMessage = data.choices[0].message.content;
        
        return aiMessage;

    } catch (error) {
        console.error('Error calling OpenAI:', error);
        return 'Sorry, I couldn\'t generate a response right now. Please try again later.';
    }
}

/**
 * Example: Get mood suggestions for couples
 * @param {string} user1Mood - First user's mood
 * @param {string} user2Mood - Second user's mood
 * @returns {Promise<string>} - Suggestions for the couple
 */
async function getCoupleMoodSuggestions(user1Mood, user2Mood) {
    try {
        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a relationship and mood coach. Provide brief, actionable suggestions for couples based on their current moods.'
                    },
                    {
                        role: 'user',
                        content: `One partner is feeling ${user1Mood} and the other is feeling ${user2Mood}. What activities or approaches would help them connect and support each other?`
                    }
                ],
                max_tokens: 200,
                temperature: 0.8
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;

    } catch (error) {
        console.error('Error calling OpenAI:', error);
        return 'Unable to generate suggestions at this time.';
    }
}

/**
 * Example usage in your HTML page:
 * 
 * // When user submits their mood
 * document.getElementById('submitMood').addEventListener('click', async () => {
 *     const userName = 'Reema';
 *     const mood = document.getElementById('moodInput').value;
 *     const notes = document.getElementById('notesInput').value;
 *     
 *     // Show loading state
 *     document.getElementById('aiResponse').textContent = 'Thinking...';
 *     
 *     // Get AI insight
 *     const insight = await getMoodInsight(userName, mood, notes);
 *     
 *     // Display response
 *     document.getElementById('aiResponse').textContent = insight;
 * });
 */

// Export functions for use in your project
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getMoodInsight, getCoupleMoodSuggestions };
}