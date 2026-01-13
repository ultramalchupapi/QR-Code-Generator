const HTMLform = document.querySelector('.html-form');
const inpBox = document.getElementById('text-input');
let url = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data='
const img = document.getElementById('qr-code');
const qrContainer = document.getElementById('qr-code-container');

HTMLform.addEventListener('submit', (e)=>{
    e.preventDefault();

    if(inpBox.value == ''){
        inpBox.classList.add('error');
        setInterval(() => {inpBox.classList.remove('error')}, 1000);
    }else{
        img.src = `${url + inpBox.value}`;
        qrContainer.style.display = 'block';
        inpBox.value = '';
    }
    
    
})



