const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2,'0');
const dd = String(today.getDate()).padStart(2,'0');
document.getElementById('dob').max = `${yyyy}-${mm}-${dd}`;

function calculateAge(){
    const dobInput = document.getElementById('dob').value;
    const errorMsg = document.getElementById('errorMsg');

    if (!dobInput){
        errorMsg.style.display="block";
        errorMsg.textContent = "Please pick a date first!";
        return;
    }

    const birthDate = new Date(dobInput);
    const currentDate = new Date();

    if(birthDate > currentDate){
        errorMsg.style.display="block";
        errorMsg.textContent = "You haven't been born yet!";
        return;
    }

    errorMsg.style.display="none";

    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    if(days < 0){
        months--;
        const previousMonth =new Date(currentDate.getFullYear(),currentDate.getMonth(),0);
        days +=previousMonth.getDate();
    }

    if (months < 0){
        years--;
        months += 12;
    }

    animateValue("years",years);
    animateValue("months",months);
    animateValue("days",days);
}

function animateValue(id,endValue){
    const obj = document.getElementById(id);
    let startValue = 0;
    let duration = 800

    if(endValue === 0){
        obj.textContent = "00";
        return;
    }

    let startTime = null;
    
    function step(currentTime){
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration,1);
      const currentValue = Math.floor(progress * (endValue - startValue) + startValue);

      obj.textContent = currentValue < 10 ? "0" + currentValue : currentValue;

      if(progress < 1){
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
}