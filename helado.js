<script>

const divs = document.getElementsByTagName('div')

for (let d of divs) {
  let img = d.firstElementChild
  console.log(img)
  if (img!=null) {
    if (img.nodeName == 'IMG') {
      d.style.backgroundImage = 'url('+ img.src + ')'
      d.style.backgroundRepeat = 'no-repeat'
      d.style.backgroundSize = '100% 100%'
      img.remove()
    }
  }
}

</script>