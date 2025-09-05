// This is a sample file with vulnerabilities for testing purposes.

function vulnerableFunction() {
  const userInput = 'some_user_input';
  // High severity issue: Use of eval()
  eval('console.log("Executed: " + userInput)');
}

class User {
  constructor() {
    // Critical severity issue: Hardcoded secret
    this.secret = '12345-super-secret';
  }
}

// Low severity issue: Use of http
const url = 'http://example.com/api/data';

vulnerableFunction();
new User();
