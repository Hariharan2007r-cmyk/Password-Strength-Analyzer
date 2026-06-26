function checkPassword() {

    let password = document.getElementById("password").value;

    let score = 0;

    let feedback = "";

    // Password Length
    if(password.length >= 8){
        score++;
    }else{
        feedback += "❌ Password should contain at least 8 characters.<br>";
    }

    // Uppercase Letter
    if(/[A-Z]/.test(password)){
        score++;
    }else{
        feedback += "❌ Add an uppercase letter.<br>";
    }

    // Lowercase Letter
    if(/[a-z]/.test(password)){
        score++;
    }else{
        feedback += "❌ Add a lowercase letter.<br>";
    }

    // Number
    if(/[0-9]/.test(password)){
        score++;
    }else{
        feedback += "❌ Add at least one number.<br>";
    }

    // Special Character
    if(/[!@#$%^&*(),.?":{}|<>]/.test(password)){
        score++;
    }else{
        feedback += "❌ Add a special character.<br>";
    }

    let strength = "";

    if(score <= 2){
        strength = "<span style='color:red'>Weak</span>";
    }
    else if(score == 3 || score == 4){
        strength = "<span style='color:orange'>Medium</span>";
    }
    else{
        strength = "<span style='color:green'>Strong</span>";
    }

    document.getElementById("result").innerHTML =
    "<b>Password Length:</b> " + password.length +
    "<br><br><b>Score:</b> " + score + "/5" +
    "<br><br><b>Strength:</b> " + strength +
    "<br><br>" + feedback;
}
