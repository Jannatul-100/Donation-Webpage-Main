function isValidAmount(input) {
  // Regex explanation:
  // ^ and $ anchors mean "start" and "end" of the string
  // \d+ means one or more digits
  // (\.\d+)? means optional decimal point followed by one or more digits
  // So this matches numbers like: 1000, 1000.50, 0.75 but NOT 1000aa or aa1000
  const regex =  /^\d+$/;
  return regex.test(input);
}


function getInputFieldValueById(id){
    const inputValue = document.getElementById(id).value.trim();
    if (!isValidAmount(inputValue)) {
        alert('Invalid Donation Amount');
        return;
    }
    const inputNumber = parseFloat(inputValue);
    return inputNumber;
}

function getTextFieldValueById(id){
    const textValue = document.getElementById(id).innerText;
    const textNumber = parseFloat(textValue);
    return textNumber;
}

// button click function
function showSectionById(id){
    document.getElementById('main-cards').classList.add('hidden');
    document.getElementById('history-section').classList.add('hidden');

    // show the selected section
    document.getElementById(id).classList.remove('hidden');
}


document.addEventListener('DOMContentLoaded', function() {
    const donationBtn = document.getElementById('show-donation');
    const historyBtn = document.getElementById('show-history');

    donationBtn.addEventListener('click', function(){
        showSectionById('main-cards');

        // highlight donation button
        donationBtn.classList.add('bg-[#cbff86]');
        // // reset history button
        historyBtn.classList.remove('bg-[#cbff86]');
    });

    historyBtn.addEventListener('click', function(){
        showSectionById('history-section');

        // highlight history button
        historyBtn.classList.add('bg-[#cbff86]');
        // reset donation button
        donationBtn.classList.remove('bg-[#cbff86]');
    });

});
