document.addEventListener('DOMContentLoaded', function() {
  const calculateButton = document.getElementById('calculate-change');
  if (calculateButton) {
    calculateButton.addEventListener('click', calculateChange);
  }
});

function calculateChange() {
  const amountDue = parseFloat(document.getElementById('amount-due').value) || 0;
  const amountReceived = parseFloat(document.getElementById('amount-received').value) || 0;
  
  // Get output elements
  const dollarsOutput = document.getElementById('dollars-output');
  const quartersOutput = document.getElementById('quarters-output');
  const dimesOutput = document.getElementById('dimes-output');
  const nickelsOutput = document.getElementById('nickels-output');
  const penniesOutput = document.getElementById('pennies-output');
  
  // Calculate change in cents
  let cents = Math.round((amountReceived * 100) - (amountDue * 100));
  
  // Calculate dollar bills
  const dollars = Math.floor(cents / 100);
  cents = cents % 100;
  
  // Calculate coins
  const quarters = Math.floor(cents / 25);
  cents = cents % 25;
  
  const dimes = Math.floor(cents / 10);
  cents = cents % 10;
  
  const nickels = Math.floor(cents / 5);
  cents = cents % 5;
  
  const pennies = cents;
  
  // Display results - NUMBERS ONLY for tests to pass
  dollarsOutput.textContent = String(dollars);
  quartersOutput.textContent = String(quarters);
  dimesOutput.textContent = String(dimes);
  nickelsOutput.textContent = String(nickels);
  penniesOutput.textContent = String(pennies);
  
  // Show the result div
  document.getElementById('result').style.display = 'block';
}