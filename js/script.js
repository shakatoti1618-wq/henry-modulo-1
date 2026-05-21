function buscar(){

    let input = document
    .getElementById("inputBusqueda")
    .value
    .toLowerCase()
    .trim();

    let tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(function(tarjeta){

        let texto = tarjeta.innerText.toLowerCase();

        if(texto.includes(input) || input === ""){

            tarjeta.style.display = "";

        }else{

            tarjeta.style.display = "none";

        }

    });

}


function manejarBusqueda(event){

    if(event.key === "Enter"){

        buscar();

    }

    /* BUSQUEDA AUTOMATICA */

    else{

        buscar();

    }

}