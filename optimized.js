const fs = require('fs').promises;
const path = require('path');

async function runLab() {
    console.time('Optimized Execution Time');

    try {
        // 1. Optimization: Asynchronous, non-blocking file reading
        const dataPath = path.join(__dirname, 'data.json');
        const rawData = await fs.readFile(dataPath, 'utf-8');
        const users = JSON.parse(rawData);

        // 2. Optimization: O(N) Lookup using a Map (Hash Table)
        const userMap = new Map(users.map(u => [u.id, u]));
        
        let userCount = 0;
        for (const user of users) {
            // Map lookup is O(1) instead of O(N) Array.find()
            if (userMap.has(user.id)) {
                userCount++;
            }
        }

        console.log(`Processed ${userCount} users.`);
    } catch (error) {
        console.error('Error processing data:', error);
    }

    console.timeEnd('Optimized Execution Time');
}

runLab();