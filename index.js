import OpenAI from 'openai';
import dotenv from 'dotenv';
import readline from 'readline';

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const askQuestion = () => {
    rl.question('You: ', async (input) => {
        if (input.toLowerCase() === 'exit') {
            rl.close();
            return;
        }

        try {
            const completion = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "user", content: input }
                ],
                max_tokens: 1000,
                temperature: 0.7
            });
            
            console.log('ChatGPT:', completion.choices[0].message.content);
        } catch (error) {
            console.log('Error:', error.message);
        }

        askQuestion();
    });
};

console.log('OpenAI ChatBot - Type "exit" to quit');
askQuestion();
