<script>

const water = document.getElementById('luis2.head.156098112015')
const selfref = document.getElementById('luis2.head.156098148398')

const dw = document.body.clientWidth
const dh = document.body.clientHeight

const dcw = (dw/2) - (selfref.offsetWidth/2)
const dch = (dh/2) + (selfref.offsetHeight/2)

let btnSpin = 0

let speed = 20

let x = dcw
let y = dch

let radius = dcw
let angle = 0

function loop() {

    x = dcw + Math.cos(angle * Math.PI / 180) * 300
    y = dch + Math.sin(angle * Math.PI / 180) * 200

    selfref.style.left = x + "px"
    selfref.style.top  = y + "px"

    angle+=0.08
    if (angle>360) angle = 0

    btnSpin += 0.005
    water.style.backgroundPosition = btnSpin*10 + 'px ' + (5*Math.sin(btnSpin)) + 'px'

    requestAnimationFrame(loop);
}

//loop()

body.onclick = function(){ 
  loop()
}



</script>