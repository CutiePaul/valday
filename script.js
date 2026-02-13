document.querySelector('#letter-container').addEventListener("click", () => {
    var container = document.querySelector('#letter-container');
    container.classList.add("disabled");

    container.querySelector('img').src = "images/letter_opened.png";
    container.querySelector('h1').classList.add("hidden")
    container.querySelector('img').classList.add("hidden")

    var audio = new Audio();
    audio.src = "sounds/open.mp3";
    audio.load();
    audio.play();

    setTimeout(showWelcome, 1000);
});

function showWelcome() {
    document.querySelector('#welcome-container').classList.remove("hidden");
}

document.querySelector('#no-button').addEventListener("click", () => {
    var audio = new Audio();
    audio.src = "sounds/no.mp3";
    audio.load();
    audio.play();
    
    var w = window.innerWidth;
    var h = window.innerHeight;

    var x = Math.round( Math.random() * w);
    var y = Math.round( Math.random() * h);

    x = clamp(x, w - (w-256), w-256)
    y = clamp(y, h - (h-128), h-128)

    const button = document.querySelector('#no-button');
    button.style.position = "absolute"
    document.querySelector('body').appendChild(button);

    button.style.top = `${y}px`;
    button.style.left = `${x}px`;
});

document.querySelector('#yes-button').addEventListener("click", () => {
    var audio = new Audio();
    audio.src = "sounds/yes.mp3";
    audio.load();
    audio.play();

    var interval = setInterval(showHeartRain, 400);

    document.querySelector('#welcome-container').classList.add("hidden");
    document.querySelector('#no-button').classList.add("hidden");
    setTimeout(() => {
        var audio = new Audio();
        audio.src = "sounds/sucess.mp3";
        audio.load();
        audio.play();
        document.querySelector('#end-container').classList.remove("hidden");
    }, 500);

    setTimeout(() => {
        clearInterval(interval)
    }, 10000);
});

const showHeartRain = () => {
  const heart = document.createElement('div');
  heart.textContent = Math.random() <= 0.5 ? '❤️' : '🥰';
  heart.classList.add('heart');
  heart.style.left = clamp(Math.round( Math.random() * innerWidth), innerWidth - (innerWidth-96), innerWidth-96) + 'px';
  document.querySelector('body').appendChild(heart);

  setTimeout(() => {
    heart.classList.add('hidden');
    setTimeout(() => {
        heart.remove();
    }, 1000);

  }, 5000);
};

function clamp(num, lower, upper) {
    return Math.min(Math.max(num, lower), upper);
}