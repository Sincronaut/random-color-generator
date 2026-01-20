const btn = document.getElementById('generate-btn');
const h2 = document.getElementById('color-code');

btn.addEventListener('click', function() {
    const red = Math.floor(Math.random() * 255);
    const green = Math.floor(Math.random() * 255);
    const blue = Math.floor(Math.random() * 255);
    document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
    h2.innerText = `rgb(${red}, ${green}, ${blue})`;

})