function array_funtcion() {

    //get form values into array.
    let array = document.forms["input_array"];

    //store initial array's values.
    let init_arr = [];
    for (x = 0; x < array.length; x++) {
        init_arr[x] = array[x].value;
    }

    //sort array (DESC). 
    for (i = 0; i < array.length; i++) {
            
        for (j = 0; j < array.length-1; j++) {
                
            if (parseFloat(array[j].value) < parseFloat(array[j+1].value)) {
                
                let temp = array[j].value;
                array[j].value = array[j+1].value;
                array[j+1].value = temp;
            }
        }
    }
    
    //set sorted array values in html elements.
    for (n = 0; n < array.length; n++) {
        let cell_num = document.getElementsByClassName("num")[n];
        cell_num.innerHTML = String(array[n].value);
    }

    //set max value of array in html element.
    let max = String(array[0].value);
    document.getElementById("max_value").innerHTML = max;

    //find and set second max value of array in html element.
    for (index = 0; index < array.length; index++) {

        if (String(array[index].value) != String(array[index+1].value)) {
                
            document.getElementById("second_max").innerHTML = array[index+1].value;

            //set initial values to form.
            for (y = 0; y < array.length; y++) {
                array[y].value = init_arr[y];
            }

            //terminate all!
            return false;
            //break;
        }
    }
}


function add_element() {
    
    let my_array = document.forms["input_array"];
    let input_text = document.createElement("INPUT");

    input_text.setAttribute("type", "text");
    input_text.setAttribute("name", "number");

    my_array.append(input_text);

    let p = document.createElement("p");
    p.setAttribute("class", "num");
    //console.log(p);

    let array_cont = document.getElementById("sorted_content");
    array_cont.append(p);
    //console.log(array_cont);
}


function remove_element() {
    let form = document.forms["input_array"];
    
    if (form.length < 2) {

        alert("Warning: one dimensional arrays cannot be solved!");
    }
    else {
        
        form.removeChild(form.lastElementChild);
        //console.log(form.length);
        
        let array_cont = document.getElementById("sorted_content");
        array_cont.removeChild(array_cont.lastElementChild);
    }    
}


