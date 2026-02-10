function getOrdinal(n) {
    if (n > 3 && n < 21) return n + "th";
    switch (n % 10) {
        case 1: return n + "st";
        case 2: return n + "nd";
        case 3: return n + "rd";
        default: return n + "th";
    }
}

function generate(){

    // NAME
    document.getElementById('certName').innerText =
        document.getElementById('name').value.toUpperCase();

    // SEMINAR
    document.getElementById('certSeminar').innerText =
        document.getElementById('seminar').value;

    // LOCATION
    document.getElementById('certLocation').innerText =
        document.getElementById('location').value;

    // SPEAKER
    document.getElementById('certSpeaker').innerText =
        document.getElementById('speaker').value.toUpperCase();

    // DATE (NEW FORMAT)
    const dateInput = new Date(document.getElementById('date').value);
    const day = dateInput.getDate();
    const month = dateInput.toLocaleString('en-US', { month: 'long' });
    const year = dateInput.getFullYear();

    document.getElementById('certDay').innerText = getOrdinal(day);
    document.getElementById('certMonthYear').innerText = month + " " + year;
}

function printCert(){
    window.print();
}
