function verifyDate() {
    const day = document.getElementById('day').value;
    const month = document.getElementById('month').value;
    const year = document.getElementById('year').value;
    const hour = document.getElementById('hour').value;
    const minute = document.getElementById('minute').value;

    // التأكد من التاريخ والوقت: 29 / 7 / 2026 - الساعة 6:22
    if (day == 29 && month == 7 && year == 2026 && hour == 6 && minute == 22) {
        document.getElementById('secret-btn-container').style.display = 'block';
        document.getElementById('error').style.display = 'none';
    } else {
        document.getElementById('error').style.display = 'block';
        document.getElementById('secret-btn-container').style.display = 'none';
        document.getElementById('poem-box').style.display = 'none';
    }
}

function showPoem() {
    document.getElementById('poem-box').style.display = 'block';
}
