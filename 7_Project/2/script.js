const form = document.querySelector('form')

// const height = parseInt(document.querySelector('#height').value)
// store empty ele so not use here

form.addEventListener('submit' , function(e) {
    e.preventDefault()
    // in live server not move data so data store in given section

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const result = document.querySelector('#results')
    const print = document.querySelector('#bwg')
    const bmi = (weight / ((height*height)/10000)).toFixed(2)

    if(height === '' || height < 0 || isNaN(height)) {
       results.innerHTML = `Enter valid height ${height}`
    }
    else if(weight === '' || weight < 0 || isNaN(weight)) {
      results.innerHTML = `Enter valid weight ${weight}`
   }
   else if(bmi){
     results.innerHTML = `<span>${bmi}</span>`;

     if(bmi<18.6) {
      bwg.innerHTML = "According to BMI you are in Under Weight";
    }
    else if(bmi>18.6 && bmi<24.9) {
      bwg.innerHTML = "According to BMI you are in Normal Range";
    }
    else{
      bwg.innerHTML = "According to BMI you are in Overweight"
    }
   }
   

})

// {/* <div id="bwg"></div> */}

// Under Weight = Less than 18.6

// Normal Range = 18.6 and 24.9

// Overweight = Greater than 24.9


 