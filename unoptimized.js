const fs = require('fs');
const path = require('path');

function runLab() {
    console.time('Unoptimized Execution Time');

    // 1. Bottleneck: Synchronous, blocking file reading
    const dataPath = path.join(__dirname, 'data.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const users = JSON.parse(rawData);

    // 2. Bottleneck: O(N^2) Nested lookup simulation
    // Imagine checking duplicates or processing permissions via nested loops
    let userCount = 0;
    for (let i = 0; i < users.length; i++) {
        // Simulating a heavy lookup matching users against the array repeatedly
        const match = users.find(u => u.id === users[i].id);
        if (match) {
            userCount++;
        }
    }

    console.log(`Processed ${userCount} users.`);
    console.timeEnd('Unoptimized Execution Time');
}

runLab();