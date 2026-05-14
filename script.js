let totalDiario = 0;
let numeroVentas = 0;
const META = 500;
// la funcion de calcularventa registrar las variables de cantidad y precio unitario, luego calcula el total de la venta 
// aplicando los descuentos correspondientes, acumula el total diario y el numero de ventas, y 
// finalmente muestra un resumen detallado de la compra individual y el resumen diario en la pagina web.
function calcularVenta() {
    let cantidad = parseInt(prompt("Ingrese la cantidad de anticuchos: "));
    let preciounitario = parseFloat(prompt("Ingresa el precio unitario: "));

    let totalventa = cantidad * preciounitario;
    let descuento = false;

    if (cantidad > 10) {
        totalventa = totalventa - (totalventa * 0.05);
        descuento = true;
    } else if (totalventa > 100) {
        totalventa = totalventa - (totalventa * 0.10);
        descuento = true;
    }

    // Acumula el total diario y numero de ventas
    totalDiario += totalventa;
    numeroVentas++;

    // Muestra el resultado individual
    let resultado = "<h2>Registro de la compra de anticuchos</h2>";
    resultado += "<p>[Si la cantidad de anticuchos es mayor a 10, hay descuento de 5%]</p>";
    resultado += "<p>[Si el total de venta es mayor a S/100, hay descuento de 10%]</p>";
    resultado += "<p>Cantidad de anticuchos: " + cantidad + "</p>";
    resultado += "<p>Precio Unitario: S/" + preciounitario.toFixed(2) + "</p>";
    resultado += "<p>Precio Total: S/" + totalventa.toFixed(2) + "</p>";
    resultado += "<p>" + (descuento ? "Descuento aplicado" : "No se aplica descuento") + "</p>";

    // Muestra el acumulado de ventas diaria que el usuario va registrando hasta llegar a la meta de S/500
    resultado += "<h2>Resumen Diario</h2>";
    resultado += "<p>Total diario: S/" + totalDiario.toFixed(2) + "</p>";
    resultado += "<p>Número de ventas: " + numeroVentas + "</p>";
    resultado += "<p>Meta: S/" + META + " - " + (totalDiario >= META ? "Meta alcanzada" : "Meta no alcanzada") + "</p>";

    document.getElementById("resultados").innerHTML = resultado;
}
