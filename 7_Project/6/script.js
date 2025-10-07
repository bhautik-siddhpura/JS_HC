
let col = document.querySelector('.bg')

    function changeCol(col) {
    let val1=Math.ceil(0 + Math.random() * 255);
    let val2=Math.ceil(0 + Math.random() * 255);
    let val3=Math.ceil(0 + Math.random() * 255);

        return `rgb(${val1} ${val2} ${val3})`
    }
    // col.style.backgroundColor = changeCol();
    // col.style.color = changeCol();


let intervalId ;
    function start() {
        intervalId = setInterval( changeAuto, 1000)
        
    function changeAuto() {
        document.body.style.backgroundColor = changeCol()
        // document.body.style.color = changeCol()
    }
    }

    function stop() {
        clearInterval(intervalId)
    }
        
    
document.querySelector('#start').addEventListener('click' , start)

document.querySelector('#stop').addEventListener('click' , stop)
