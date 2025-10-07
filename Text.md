# JavaScript Example

### Let's Check Time Of India

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="ie=edge" />
    <title>Your Local Time</title>
    <style>
      body {
        background-color: #212121;
        color: #fff;
      }
      .center {
        display: flex;
        height: 100vh;
        justify-content: center;
        align-items: center;
        flex-direction: column;
      }
      #clock {
        color: black;
        font-size: 40px;
        background-color: aqua;
        padding: 20px 50px;
        margin-top: 10px;
        border-radius: 10px;
      }
    </style>
  </head>
  <body>
    <div class="center">
      <div id="banner"><span>Time In India</span></div>
      <div id="clock"></div>
    </div>
    <script src="script.js"></script>
  </body>
</html>


```

```javascript

const clock = document.getElementById('clock')

setInterval( function() {
  let date = new Date()
  // console.log(date.toLocaleTimeString())
  // this is executed in console by default not preview in page
  
  clock.innerHTML = date.toLocaleTimeString()
  
} , 1000)

```



### Checkout Responsive Website --> [zakarTours.com](https://bhautik-siddhpura.github.io/ZakarTours/)