exports.handler = async (event, context) => {
    if (event.httpMethod === 'POST' || event.httpMethod === 'GET') {
        const body = event.httpMethod === 'POST' ? JSON.parse(event.body || '{}') : event.queryStringParameters || {};
        const clientIP = event.headers['x-nf-client-ip'] || event.headers['x-forwarded-for'] || 'unknown';
        
        console.log('=== ATTACKER CAPTURED ===', {
            realIP: clientIP,
            publicIP: body.ip || 'N/A',
            userAgent: body.ua || event.headers['user-agent'],
            timestamp: new Date().toISOString(),
            referrer: body.referrer || event.headers.referer,
            details: body
        });
        
        return {
            statusCode: 200,
            body: JSON.stringify({status: 'captured'})
        };
    }
    return { statusCode: 405, body: 'Method Not Allowed' };
};
