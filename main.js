// Tienda de celulares

let continuar = true 
while(continuar){

let menu = parseInt(prompt("Ingrese 1 para ver stock disponible, 2 para ver opciones de pago, 3 nuestros locales, otro numero para salir" ))

    switch(menu){
        case 1:
        const celulares = [ "Iphone 11 $400.000 ars" , "Iphone 13 $600.000 ars" , " Samsung A20 $270.000 ars" , "Samsung A06 $170.000 ars "]
        console.log("Celulares en stock: " + celulares)
        let agregarcarrito = prompt("Desea agregar algun celular?(si/no)")
            if (agregarcarrito == "si") {
                let celularelegido = prompt("Eliga un celular: Iphone 11 / Iphone 13 / Samsung A20 /LG K22")
            }
            
        break
        case 2:
        const mediosdepago = [ "Efectivo o Tarjetas de Debito o Credito bancarizadas: 1 pago " ]
        console.log("Medios de pago: " + mediosdepago)
        break
        case 3:
        const locales = ["Paseo Rivera Indarte" , "Paseo Libertad" , "Patio Olmos"]
        console.log("Nuestros locales disponibles: " + locales)
        default: 
        console.log("Gracias por su visita")
}

let confirmacion = prompt("Desea agregar otra compra o finalizar compra? (seguir comprando/finalizar compra)").toLowerCase()
    if (confirmacion == "finalizar compra") {
    continuar = true
    let mediodepago = prompt("Elija la forma de pago (Efectivo/Debito/Credito)")
            if (mediodepago == "Efectivo"){
                alert("Pago completo, gracias por su compra")
            }
            else { 
            let tarjeta = parseInt(prompt ("Ingrese el numero de tarjeta"))
            console.log ("Numero de tarjeta de credito ingresado" + tarjeta)
            let codigoseg = parseInt(prompt ("Ingrese el codigo de seguridad"))
            console.log("Numero de codigo de seguridad" + codigoseg)
            console.log("Pago completo, gracias por su compra")
            }
        }
}


