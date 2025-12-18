// Output helper function
function output(message) {
    const outputDiv = document.getElementById('output');
    outputDiv.textContent += message + '\n';
}

function clearOutput() {
    document.getElementById('output').textContent = '';
}

// Test /hello endpoint
function testHello() {
    clearOutput();
    output('=== Testing /hello endpoint ===\n');

    fetch('http://localhost:8080/hello')
        .then(response => {
            output(`Status: ${response.status} ${response.statusText}`);
            output(`Content-Type: ${response.headers.get('Content-Type')}`);

            // Display all headers
            output('\nAll Headers:');
            for (let [key, value] of response.headers) {
                output(`  ${key}: ${value}`);
            }

            return response.text();
        })
        .then(body => {
            output(`\nRaw Body: ${body}`);
        })
        .catch(error => {
            output(`\nError: ${error.message}`);
        });
}

// Test /user-data endpoint - See exactly what Chrome receives
function testUserData() {
    clearOutput();
    output('=== Testing /user-data endpoint ===\n');

    fetch('http://localhost:8080/user-data')
        .then(response => {
            // Status
            output(`Status: ${response.status} ${response.statusText}`);

            // Headers
            output(`Content-Type: ${response.headers.get('Content-Type')}`);
            output(`Custom Header: ${response.headers.get('X-Custom-Header')}`);
            output(`Cache-Control: ${response.headers.get('Cache-Control')}`);

            // All headers
            output('\nAll Headers:');
            for (let [key, value] of response.headers) {
                output(`  ${key}: ${value}`);
            }

            // Body
            return response.text();
        })
        .then(body => {
            output(`\nRaw Body: ${body}`);
            const parsed = JSON.parse(body);
            output(`\nParsed Data:`);
            output(`  Name: ${parsed.name}`);
            output(`  Email: ${parsed.email}`);
            output(`  Timestamp: ${parsed.timestamp}`);
            output(`  Date: ${new Date(parsed.timestamp).toLocaleString()}`);
        })
        .catch(error => {
            output(`\nError: ${error.message}`);
            output('\nMake sure the backend server is running on http://localhost:8080');
        });
}

// Example of the original code from the user's request
function originalExample() {
    console.log('=== Original Example ===');

    // See exactly what Chrome receives
    fetch('http://localhost:8080/user-data')
        .then(response => {
            // Status
            console.log('Status:', response.status, response.statusText);

            // Headers
            console.log('Content-Type:', response.headers.get('Content-Type'));
            console.log('Custom Header:', response.headers.get('X-Custom-Header'));

            // All headers
            for (let [key, value] of response.headers) {
                console.log(`${key}: ${value}`);
            }

            // Body
            return response.text();
        })
        .then(body => {
            console.log('Raw Body:', body);
            console.log('Parsed:', JSON.parse(body));
        });
}

// Console output example (as documented in the original request):
/*
Expected Console Output:
Status: 200 OK
Content-Type: application/json
Custom Header: MyValue
content-type: application/json
x-custom-header: MyValue
date: Tue, 16 Dec 2024 10:30:45 GMT
Raw Body: {"name":"John Doe","email":"john@example.com","timestamp":1734348645000}
Parsed: {name: 'John Doe', email: 'john@example.com', timestamp: 1734348645000}
*/
