const AppError = require('../utils/appError');

const OFFICIAL_EMAIL = "tarnnum0986.be23@chitkara.edu.in";

const getFibonacci = (n) => {
    if (typeof n !== 'number' || n < 0) return null;
    if (n === 0) return [];
    if (n === 1) return [0];
    const series = [0, 1];
    while (series.length < n) {
        const next = series[series.length - 1] + series[series.length - 2];
        series.push(next);
    }
    return series;
};

// 2. Prime Numbers
const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};
const getPrimes = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    if (arr.some(n => typeof n !== 'number' || n < 0 || !Number.isInteger(n))) return null;
    const primes = arr.filter(isPrime);
    return primes;
};

// 3. LCM
const gcd = (a, b) => (!b ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);
const getLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    if (arr.some(n => typeof n !== 'number' || n < 0 || !Number.isInteger(n))) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
    }
    return result;
};

// 4. HCF
const getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    if (arr.some(n => typeof n !== 'number' || n < 0 || !Number.isInteger(n))) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
    }
    return result;
};

// 5. AI (External API - Google Gemini)
const getAIResponse = async (question) => {
    if (typeof question !== 'string') return null;

    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) throw new Error("API Key missing");

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: `Answer this question in exactly one word, no punctuation: ${question}` }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;
        return text.trim().split(/\s+/)[0]; // Ensure one word
    } catch (error) {
        console.error("AI API Error:", error.message);
        throw error; // Propagate to trigger 500
    }
};

exports.handlePost = async (req, res, next) => {
    try {
        const bodyKeys = Object.keys(req.body);
        const allowedKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];

        // Filter keys that are in the allowed list
        const presentKeys = bodyKeys.filter(key => allowedKeys.includes(key));

        // Validation: Exactly one key must be present 
        if (presentKeys.length !== 1 || bodyKeys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                message: "Request must contain exactly one valid key: fibonacci, prime, lcm, hcf, AI"
            });
        }

        const key = presentKeys[0];
        const value = req.body[key];
        let result = null;
        let errorMsg = "";

        switch (key) {
            case 'fibonacci':
                result = getFibonacci(value);
                if (result === null) errorMsg = "Invalid input for fibonacci (must be non-negative number)";
                break;
            case 'prime':
                result = getPrimes(value);
                if (result === null) errorMsg = "Invalid input for prime (must be non-empty array of non-negative integers)";
                break;
            case 'lcm':
                result = getLCM(value);
                if (result === null) errorMsg = "Invalid input for lcm (must be non-empty array of non-negative integers)";
                break;
            case 'hcf':
                result = getHCF(value);
                if (result === null) errorMsg = "Invalid input for hcf (must be non-empty array of non-negative integers)";
                break;
            case 'AI':
                try {
                    result = await getAIResponse(value); // Async call
                    if (result === null) errorMsg = "Invalid input for AI (must be string)";
                } catch (e) {
                    // API failure case
                    return res.status(500).json({
                        is_success: false,
                        official_email: OFFICIAL_EMAIL,
                        message: "AI Service Unavailable"
                    });
                }
                break;
        }

        if (result === null && !errorMsg) {
            // Should verify result isn't null for AI success case too (already handled by catch/if inside case)
            // But if getAIResponse returns null (invalid input type), we need to handle it.
            // We set errorMsg inside the case if needed.
            if (key === 'AI') errorMsg = "Invalid input for AI (must be string)";
        }

        if (errorMsg) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                message: errorMsg
            });
        }

        return res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            message: "Internal Server Error"
        });
    }
};
