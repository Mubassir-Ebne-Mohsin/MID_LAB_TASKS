document.getElementById('analyzeBtn').addEventListener('click', function() {
    let inputText = document.getElementById('textInput').value;
    let resultsDiv = document.getElementById('results');

    if (inputText.trim() === "") {
        resultsDiv.innerHTML = '<p style="color: red;"><strong>Please enter some text to analyze!</strong></p>';
        return; 
    }

    let charCount = inputText.length;
    let trimmedInput = inputText.trim(); 
    
    let wordsArray = trimmedInput.split(' ');
    
let wordCount = (trimmedInput === "") ? 0 : wordsArray.length;

    let reversedText = inputText.split('').reverse().join('');


    resultsDiv.innerHTML = `
        <h2>Analysis Summary</h2>
        <p>Total Characters: <strong>${charCount}</strong></p>
        <p>Total Words (Approx.): <strong>${wordCount}</strong></p>
        
        
        <h3>Reversed Text:</h3>
        <div class="reversed-text">${reversedText}</div>
    `;
});