'use server';

export async function get () {
    const apiKey = process.env.SERVICE_API_KEY; 
    const res = await fetch(
        "https://quizapi.io/api/v1/questions?quiz_id=cmubfa8qt00narkutoy9c8byk&include_answers=true", {
        headers: 
            { 
                "Authorization": `Bearer ${apiKey}` 
        }
    });
    const questions = await res.json();
    return questions
}

get().then(questions => console.log(questions.data[0]))