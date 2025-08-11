//noakhali donation card
document.getElementById('btn-click-noakhali').addEventListener('click', function(event){
    event.preventDefault();

    const addMoneyNoakhali = getInputFieldValueById('noakhali-input-amount');
    const fundBalance = getTextFieldValueById('noakhali-donate-money');
    const currentAmount = getTextFieldValueById('current-balance');

    //validate the add money is number or not
    if(isNaN(addMoneyNoakhali) || addMoneyNoakhali <= 0 || addMoneyNoakhali > currentAmount){
        alert('Invalid Donation Amount');
        return;
    }

    // Check if current balance is already zero before any donation
    if (currentAmount === 0) {
        alert('You have no money to donate');
        return;
    }

    //add noakhali donate money with current noakhali fund
    const newBalance = fundBalance + addMoneyNoakhali;
    document.getElementById('noakhali-donate-money').innerText = newBalance;

    //minus money from current balance
    const currentNewBalance = currentAmount - addMoneyNoakhali;

      //validate the update money, if its less then 0 stop there no update in the website
    if( currentNewBalance < 0){
        alert('You do not have enough money to donate');
        return;
    }

    document.getElementById('current-balance').innerText = currentNewBalance;

    // Only show modal when everything is fine
    document.getElementById('my_modal_4').showModal();

     // Create new history card for this donation for noakhali
    const historyCard = document.createElement('div');
    historyCard.classList.add('p-5', 'md:p-8', 'rounded-lg', 'border', 'border-gray-200', 'space-y-4', 'mb-2', 'md:mb-4', 'bg-white');

    const donationText = document.createElement('p');
    donationText.classList.add('text-lg','md:text-2xl', 'font-bold');
    donationText.innerText = `${addMoneyNoakhali} Taka is Donated for Flood at Noakhali, Bangladesh`;

    const donationDate = document.createElement('p');
    donationDate.classList.add('text-sm', 'text-gray-500');
    donationDate.innerText = `Date: ${new Date().toString()}`;

    historyCard.appendChild(donationText);
    historyCard.appendChild(donationDate);

    document.getElementById('history-card').appendChild(historyCard);
    document.getElementById('history-card').appendChild(currentDate);

});


//feni donation card
document.getElementById('btn-click-feni').addEventListener('click', function(event){
    event.preventDefault();

    const addMoneyFeni = getInputFieldValueById('feni-input-amount');
    const fundBalance = getTextFieldValueById('feni-donate-money');
    const currentAmount = getTextFieldValueById('current-balance');

    //validate the add money is number or not
    if(isNaN(addMoneyFeni) || addMoneyFeni <= 0 || addMoneyFeni > currentAmount){
        alert('Invalid Donation Amount');
        return;
    }

    // Check if current balance is already zero before any donation
    if (currentAmount === 0) {
        alert('You have no money to donate');
        return;
    }

    //add feni donate money with current feni fund
    const newBalance = fundBalance + addMoneyFeni;
    document.getElementById('feni-donate-money').innerText = newBalance;

    //minus money from current balance
    const currentNewBalance = currentAmount - addMoneyFeni;

     //validate the update money, if its less then 0 stop there no update in the website
    if( currentNewBalance < 0){
        alert('You do not have enough money to donate');
        return;
    }

    document.getElementById('current-balance').innerText = currentNewBalance;

    // Only show modal when everything is fine
    document.getElementById('my_modal_4').showModal();

    // Create new history card for this donation for feni
    const historyCard = document.createElement('div');
    historyCard.classList.add('p-5', 'md:p-8', 'rounded-lg', 'border', 'border-gray-200', 'space-y-4','mb-2', 'md:mb-4', 'bg-white');

    const donationText = document.createElement('p');
    donationText.classList.add('text-lg','md:text-xl', 'font-bold');
    donationText.innerText = `${addMoneyFeni} Taka is Donated for Flood Relief in Feni, Bangladesh`;

    const donationDate = document.createElement('p');
    donationDate.classList.add('text-sm', 'text-gray-500');
    donationDate.innerText = `Date: ${new Date().toString()}`;

    historyCard.appendChild(donationText);
    historyCard.appendChild(donationDate);

    document.getElementById('history-card').appendChild(historyCard);
    document.getElementById('history-card').appendChild(currentDate);

});


//quota donation card
document.getElementById('btn-click-quota').addEventListener('click', function(event){
    event.preventDefault();

    const addMoneyQuota = getInputFieldValueById('quota-input-amount');
    const fundBalance = getTextFieldValueById('quota-donate-money');
    const currentAmount = getTextFieldValueById('current-balance');

    //validate the add money is number or not
    if(isNaN(addMoneyQuota) || addMoneyQuota <= 0 || addMoneyQuota > currentAmount){
        alert('Invalid Donation Amount');
        return;
    }

    // Check if current balance is already zero before any donation
    if (currentAmount === 0) {
        alert('You have no money to donate');
        return;
    }


    //add quota donate money with current fund
    const newBalance = fundBalance + addMoneyQuota;
    document.getElementById('quota-donate-money').innerText = newBalance;

    //minus money from current balance
    const currentNewBalance = currentAmount - addMoneyQuota;

    //validate the update money, if its less then 0 stop there no update in the website
    if( currentNewBalance < 0){
        alert('You do not have enough money to donate');
        return;
    }

    document.getElementById('current-balance').innerText = currentNewBalance;

    
    // Only show modal when everything is fine
    document.getElementById('my_modal_4').showModal();

    // Create new history card for this donation for quota
    const historyCard = document.createElement('div');
    historyCard.classList.add('p-5', 'md:p-8', 'rounded-lg', 'border', 'border-gray-200', 'space-y-4', 'mb-2', 'md:mb-4', 'bg-white');

    const donationText = document.createElement('p');
    donationText.classList.add('text-lg','md:text-xl', 'font-bold');
    donationText.innerText = `${addMoneyQuota} Taka is Donated for Aid for Injured in the Quota Movement, Bangladesh`;

    const donationDate = document.createElement('p');
    donationDate.classList.add('text-sm', 'text-gray-500');
    donationDate.innerText = `Date: ${new Date().toString()}`;

    historyCard.appendChild(donationText);
    historyCard.appendChild(donationDate);

    document.getElementById('history-card').appendChild(historyCard);
    document.getElementById('history-card').appendChild(currentDate);
    
});
