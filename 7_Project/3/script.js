const clock = document.getElementById('clock')

setInterval( function() {
  let date = new Date()
  // console.log(date.toLocaleTimeString())
  // this is executed in console by default not preview in page
  
  clock.innerHTML = date.toLocaleTimeString()
  
} , 1000)