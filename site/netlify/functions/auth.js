const URL = "https://ruling-locust-104275.upstash.io";
const TOKEN = "gQAAAAAAAZdTAAIgcDIxNTMxMTdhZGU3OWE0ODMxOGI3YWEyNDNhZGY1ZjdjZA";
const PASS = "illia_DqwEoC6BcZ5ejKV3oHlN8QRkITbxcZrGLH5Z06ji5oN5yfYkjk9SBGx6AIGZpoXhXhhNjfgjtaPmkwpVusdCsUihjliDMKJy264OiNpFYsiMbsGAFRFSwZewKJrNd2iaIcISpQRVQll8mAUYjhHmCO53sfdXu6YFyCS2X4YGYB4sT5S4E8jdpBBM4I1kJ6RVBTcxZllT4bPKDJyzTeqTmKV6T16BQMCKYoRQELwe0GEKXoKNOaIkTf4tqFf36tEo";

exports.handler = async (event) => {
    const headers = { 
        'Access-Control-Allow-Origin': '*', 
        'Content-Type': 'application/json' 
    };

    if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers };

    try {
        const data = JSON.parse(event.body);

        // Генерация на 24 часа
        if (data.action === "generate") {
            const key = "IV3-" + Math.random().toString(36).substr(2, 8).toUpperCase();
            await fetch(`${URL}/set/${key}/active/EX/86400`, { headers: { Authorization: `Bearer ${TOKEN}` } });
            return { statusCode: 200, headers, body: JSON.stringify({ key }) };
        }

        // Генерация навсегда
        if (data.action === "generate_forever") {
            if (data.password !== PASS) return { statusCode: 403, headers, body: "{}" };
            const key = "IV3-VIP-" + Math.random().toString(36).substr(2, 8).toUpperCase();
            await fetch(`${URL}/set/${key}/active`, { headers: { Authorization: `Bearer ${TOKEN}` } });
            return { statusCode: 200, headers, body: JSON.stringify({ key }) };
        }

        // Проверка ключа
        if (data.action === "check") {
            const res = await fetch(`${URL}/get/${data.key}`, { headers: { Authorization: `Bearer ${TOKEN}` } });
            const json = await res.json();
            return { statusCode: 200, headers, body: JSON.stringify({ status: json.result === "active" ? "success" : "invalid" }) };
        }
    } catch (e) {
        return { statusCode: 500, headers, body: JSON.stringify({ error: e.message }) };
    }
};