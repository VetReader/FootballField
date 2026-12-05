let field = document.getElementById("field");
let ball = document.getElementById("ball");






console.log(field);
field.onclick = function (event) {
    console.log(event);

    let fieldSize = field.getBoundingClientRect();

    let relativeX = event.clientX - fieldSize.left;
    let relativeY = event.clientY - fieldSize.top;

    let ballX = relativeX - ball.offsetWidth / 2;
    let ballY = relativeY - ball.offsetHeight / 2;

    ball.style.left = ballX + 'px';
    ball.style.top = ballY + 'px';

  

};