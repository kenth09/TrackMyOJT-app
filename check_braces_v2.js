
const fs = require('fs');

const filename = 'e:/AndroidStudioProjects/TrackMyOJT/app/src/main/java/com/example/trackmyojt/ui/screens/LogsScreen.kt';

fs.readFile(filename, 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const lines = data.split('\n');
    let stack = [];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            const char = line[j];
            if (char === '{') {
                stack.push(i + 1);
            } else if (char === '}') {
                if (stack.length === 0) {
                    console.log(`Extra closing brace at line ${i + 1}`);
                    // return; // Keep going to find all errors
                } else {
                    stack.pop();
                }
            }
        }
    }
    if (stack.length > 0) {
        console.log(`Unclosed braces at lines: ${stack}`);
    } else {
        console.log("Braces are balanced");
    }
});
