let activation = false;

function mas() {
    if ( activation === false){
        document.getElementById("ventana").style.display = 'block';
        activation = true;

    }

    else if( activation === true){
        document.getElementById("ventana").style.display = 'none';
        activation = false;

    }
}