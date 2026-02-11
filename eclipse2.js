


<script>

let open = false
let loaded = false

let notfound = document.getElementById('luis_eclipse.head.156089748910')

let door = document.getElementById('luis_eclipse.head.156091595096')

let water = document.getElementById('luis_eclipse.head.156089457687')
let water2 = document.getElementById('luis_eclipse.head.15609181907')

let btn = document.getElementById('luis_eclipse.head.156096223242')
let im = document.getElementById('luis_eclipse.head.156091639218')
let kr = document.getElementById('luis_eclipse.head.156091646321')

btn.style.opacity = 1
btn.style.transform = "rotate3d(0,0,0,0deg)"

im.style.display = 'none'

water2.style.opacity = 0

water.style.opacity = 0


// btn.onclick = function(){ 
//   open = true
//   loaded = false
// }


let btnSpin = 0

let waterAlpha = 0
let water2Alpha = 0



// water
setInterval( ()=>{
  if (!open) return
  if (!loaded) return

  waterAlpha += 0.05
  let op = 0.7 +  (0.5 * Math.sin(waterAlpha))
  water.style.opacity=op; 
}, 100)

// water2 splash
setInterval( ()=>{
  if (!open) return
  if (!loaded) return

  //water2.style.mixBlendMode = 'darken'
  water2.style.opacity = Math.random() * 0.4
  //water2.style.display = (water2.style.display=='none') ? 'block' : 'none'

  let op = 0.4 +  (0.2 * Math.cos(waterAlpha))
  water2.style.opacity=op; 

}, 50)




// button spin
setInterval( ()=>{

  if (!open) return

  btnSpin += 0.05
  notfound.style.backgroundPosition = btnSpin*10 + 'px ' + btnSpin + 'px'

  water2.style.backgroundPosition = btnSpin*5 + 'px ' + btnSpin*3 + 'px'

  return

  // if (loaded) return

  // if (btnSpin > 2) {
  //   loaded = true
  //   kr.style.display = 'none'
  //   im.style.display = 'block'
  //   btn.style.display = 'none'
  //   door.style.display = 'none'
  // }

//  btn.style.transform = "rotate3d(1,1,1,"+ btnSpin  +"turn)";
  // btn.style.transform = "scale("+Math.sin(btnSpin)+")"
  
}, 100)


// replace btn image with a real button

btn.firstElementChild.remove()
let b = document.createElement('button')
b.textContent = 'toc'
b.style.width = '300px'
b.style.height = '60px'

b.style.fontSize = '2em'
b.style.background = 'lightgray'
b.style.borderRadius = '5px'
b.style.borderLeft = '0px'

btn.appendChild(b)



// buton tocks 

let tocs = 0

b.onclick = function() {
  tocs += 1
  b.textContent += ' toc'

  if (tocs >= 3) {
    open = true
    loaded = true

    kr.style.display = 'none'
    im.style.display = 'block'
    btn.style.display = 'none'
    door.style.display = 'none'
  }
  
}


</script>




