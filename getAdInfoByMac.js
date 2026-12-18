const axios = require('axios');
const fs = require('fs');
const path = require('path');

// const name = "AdEventStarted"
// const name = "onAdTimeout"
const name = "AdEventCompleted"
// const name = "AdEventFailed"
// const name = "AdEventSkip"


const packageName='cn.coolplay.launcher'

// Define multiple time ranges
const timeRanges = [
    { start: '2025-01-18 14:46', end: '2025-01-20 16:46' },
];
// Function to convert hex string to colon-separated format
function convertToColonSeparated(hexString) {
    return hexString.match(/.{1,2}/g).join(':');
}

// Function to read the token from local storage
function readToken() {
    const tokenFilePath = path.join(__dirname, 'token.json');
    if (fs.existsSync(tokenFilePath)) {
        const tokenData = fs.readFileSync(tokenFilePath, 'utf-8');
        return JSON.parse(tokenData).token;
    }
    return null;
}

// Main function to perform login and fetch data
async function fetchData() {
    const username = 'coolplay';
    const password = '222222';
    const deviceIdsHex = [
        '9C00D3BE237E',
        '9C00D3BE237F',
        '9C00D3BE2380',
        '9C00D3BE2381',
        '9C00D3BE2382',
        '9C00D3BE2383',
        '9C00D3BE2384',
        '9C00D3BE2385',
        '9C00D3BE2386',
        '9C00D3BE2387',
        '9C00D3BE2388',
        '9C00D3BE2389',
        '9C00D3BE238A',
        '9C00D3BE238B',
        '9C00D3BE238C',
        '9C00D3BE238D',
        '9C00D3BE238E',
        '9C00D3BE238F',
        '9C00D3BE2390'
    ];

    let token = readToken();
    let results = {};

    try {
        // Step 1: If no token, login to get a new token
        if (!token) {
            const loginResponse = await axios.post('https://adminapi.ci-ads.com/api/passport/login', {
                username,
                password
            }, {
                headers: {
                    'Accept': '*/*',
                    'Content-Type': 'application/json'
                }
            });

            token = loginResponse.data.data.token; // Adjust based on actual response structure

            // Step 2: Store the token locally
            const tokenFilePath = path.join(__dirname, 'token.json');
            fs.writeFileSync(tokenFilePath, JSON.stringify({ token }), 'utf-8');
            console.log('Token stored locally in token.json');
        } else {
            console.log('Using existing token from token.json');
        }

        // Initialize results for each device ID
        for (const deviceIdHex of deviceIdsHex) {
            results[deviceIdHex] = Array(timeRanges.length).fill(0); // Initialize with zeros
        }

        // Step 3: Fetch the event list for each device ID and each time range
        for (let i = 0; i < timeRanges.length; i++) {
            const { start, end } = timeRanges[i];

            for (const deviceIdHex of deviceIdsHex) {
                const deviceId = convertToColonSeparated(deviceIdHex);

                const eventResponse = await axios.get(`https://adminapi.ci-ads.com/api/revenue/event/list`, {
                    params: {
                        currentPage: 1,
                        deviceId: deviceId,
                        pageSize: 10,
                        start: start,
                        end: end,
                        name: name,
                        packageName: packageName
                    },
                    headers: {
                        'Accept': '*/*',
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'cookie': `cp-cache-token=${token}`,
                        'Authorization': `Basic Y29vbHBsYXk6eDIzdTQ1SzY=` // Include token if required
                    }
                });

                if (eventResponse.data.code === 0 && eventResponse.data.data) {
                    results[deviceIdHex][i] = eventResponse.data.data.total; // Store the total for the current time range
                }else{
                    console.log('eventResponse.data.code',eventResponse.data.code)
                }
            }
        }

        // Generate CSV output
        let csvOutput = '设备编号,' + timeRanges.map(range => `${range.start} - ${range.end}`).join(',') + '\n';
        for (const deviceIdHex of deviceIdsHex) {
            csvOutput += `${deviceIdHex},${results[deviceIdHex].join(',')}\n`;
        }

        // Write CSV to file
        const csvFilePath = path.join(__dirname, `${name}.csv`);
        fs.writeFileSync(csvFilePath, csvOutput.trim(), 'utf-8');
        console.log('CSV file created at:', csvFilePath);

    } catch (error) {
        console.error('Error fetching data:', error.response ? error.response.data : error.message);
    }
}

// Execute the main function
fetchData();