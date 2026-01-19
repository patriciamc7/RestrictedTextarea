
document.querySelector('.message').addEventListener('input', function() {
    document.querySelector('p').innerText = document.querySelector('.message').value.length +"/" + document.querySelector('.message').getAttribute('maxlength');
    if (document.querySelector('.message').value.length === +document.querySelector('.message').getAttribute('maxlength'))
    {
        document.querySelector('.message').classList.add('error');
        document.querySelector('.textLimit').classList.add('error');
    }
    if (document.querySelector('.error') !== null && document.querySelector('.message').value.length < +document.querySelector('.message').getAttribute('maxlength')){
        document.querySelector('.message').classList.remove('error');
        document.querySelector('.textLimit').classList.remove('error');
    }
})

