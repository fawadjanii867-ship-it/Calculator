 var firstValue, secondValue, choice;
    function doit(x) {
        let show = document.getElementById("show");

        if (x.innerText === "AC") {
            show.value = "";
        } 
        else if (x.innerText === "DE") {
            show.value = show.value.slice(0, -1);
        } 
        else {
            show.value += x.innerText;
        }
    }

    function doitt(y) {
        val1 = document.getElementById("show").value;
        document.getElementById("show").value = "";
        choice = y.innerText;
    }

    function dooit() {
        val2 = document.getElementById("show").value;
        document.getElementById("show").value = "";
        switch (choice) {
            case '+':
                var ans = Number(val1) + Number(val2);
                document.getElementById("show").value = ans;
                break;
            case '-':
                var ans = Number(val1) - Number(val2);
                document.getElementById("show").value = ans;
                break;
            case '*':
                var ans = Number(val1) * Number(val2);
                document.getElementById("show").value = ans;
                break;
            case '/':
                var ans = Number(val1) / Number(val2);
                document.getElementById("show").value = ans;
                break;
        }
    }