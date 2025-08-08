function isPalindrome(str) {
      const cleaned = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
      
      const reversed = cleaned.split('').reverse().join('');
      return cleaned === reversed;
    }

    document.getElementById('check-btn').addEventListener('click', () => {
      const input = document.getElementById('text-input').value;

      if (!input) {
        alert('Please input a value.');
        return;
      }

      const resultDiv = document.getElementById('result');

      if (isPalindrome(input)) {
        resultDiv.textContent = `${input} is a palindrome.`;
      } else {
        resultDiv.textContent = `${input} is not a palindrome.`;
      }
    });
