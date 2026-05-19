// OBTENIENDO LIENZO
var dibujo = document.getElementById("myCanvas");
var tablero = dibujo.getContext("2d");

// definiendo movimiento y tamaño
var x = dibujo.width/2;
var y = dibujo.height-30;
tamaño = 10;

//incremento y decremento para usar en la funcion
dx = 4;
dy = -3;
// positivo hacia abajo y a la izquierda, negativo hacia arriba


//variable para el puntaje
var puntaje = 0;
//varable para vidas
var vidas = 2;


//Crecion de ladrillos
var columas_ladrillo = 5;
var filas_ladrillo = 3;
var ancho_ladrillo = 75;
var altura_ladrillo = 20;
var relleno_ladrillo = 10;
var ubicacion_arriba = 30;
var ubicacion_izquierda = 30;


//Almacenar columnas y filas en la matriz
var ladrillos = [];
	for (c=0; c<columas_ladrillo; c++) {
		ladrillos[c] = [];
		for (f = 0; f<filas_ladrillo; f++) {
			ladrillos[c][f] = {x:0,y:0, status: 1};
		}
	}

//raqueta
var altura_raqueta = 10;
var ancho_raqueta = 75;
var posicionRX = (dibujo.width-ancho_raqueta)/2;
//teclado
var tecla_derecha = false;
var tecla_izquierda = false;

//evento tecla presionada y evento tecla liberada
document.addEventListener( "keydown", teclaPresionada, false);
document.addEventListener("keyup", teclaLiberada, false);




//Funciones para teclas de los addEventListener
function teclaPresionada (evento) {

	//console.log(evento); //mostrar todos los atributos del evento que dispara la funcion
  console.log(evento.key); //mostrar especiificamente el atributo del evento que esta en el escuchador, en este caso el key del evento keyup
  console.log(evento.keyCode); //mostrar especiificamente el atributo del evento que esta en el escuchador, en este caso el keycode del evento keyup

	if (evento.keyCode == 39) {
		tecla_derecha = true;
	}
	else if(evento.keyCode == 37){
		tecla_izquierda = true;
	}
}

function teclaLiberada (evento) {
	if (evento.keyCode == 39) {
		tecla_derecha = false;
	}
	else if(evento.keyCode == 37){
		tecla_izquierda = false;
	}	
}



//pelota
function dibujandoPelota () {
	// creando la bolita

	tablero.beginPath();
	tablero.arc(x,y,tamaño,0,Math.PI*2);
	tablero.fillStyle = "#0095DD";
	tablero.fill();
	tablero.closePath();
}

function dibujarRaqueta () {
	tablero.beginPath();
	tablero.rect(posicionRX, dibujo.height-altura_raqueta, ancho_raqueta, altura_raqueta );
	tablero.fillStyle = "#0095DD";
	tablero.fill();
	tablero.closePath();
}


// Ciclo para ladrillos en la funcion para dibujarladrillos 
function dibujandoLadrillos() {

for (c=0; c<columas_ladrillo; c++) {
	for (f=0; f<filas_ladrillo; f++) {
		if (ladrillos[c][f].status == 1) {
		//variables para el cambio de posicion
		var ladrilloX = (c*(ancho_ladrillo + relleno_ladrillo))+ ubicacion_izquierda;//0(75+10)+30--- 85 en 85
		var ladrilloY = (f*(altura_ladrillo + relleno_ladrillo)) + ubicacion_arriba; //0(20+10)+30--- 30 en 30
		ladrillos[c][f].x = ladrilloX;
		ladrillos[c][f].y = ladrilloY;
		tablero.beginPath();
		tablero.rect(ladrilloX,ladrilloY,ancho_ladrillo, altura_ladrillo)		;
		tablero.fillStyle = "#0095DD";
		tablero.fill();
		tablero.closePath();
			}
		}
	}
}


// funcion para choque
function deteccionChoque (){
	for (c=0; c<columas_ladrillo; c++){
		for (f=0; f<filas_ladrillo; f++){
		var b = ladrillos[c][f];

		if (b.status == 1) {
			if (x > b.x && x < b.x + ancho_ladrillo && y > b.y && y < b.y + altura_ladrillo){
				dy= -dy;
				b.status = 0;
				puntaje++;

				if (puntaje == columas_ladrillo*filas_ladrillo) {
					alert("Has ganado!!!, felicidades");
					document.location.reload();
				}


			
				}	
			}


			
		}	
	}
}

// dibujando tablero de puntaje
function dibujandoPuntaje(){
	tablero.font = "16px Arial";
	tablero.fillStyle = "#0095DD";
	tablero.fillText("Puntaje:" + puntaje,8,20);
}


function dibujandoVidas() {
	tablero.font = "16px Arial";
	tablero.fillStyle = "#0095DD";
	tablero.fillText("Vidas:" + vidas, dibujo.width-65,20);
}


																																								
function limpiar (argument) {
//Borrar el rastro que deja la bola	
	tablero.clearRect(0,0,dibujo.width, dibujo.height)	
	dibujandoLadrillos();
	dibujandoPelota();
	dibujarRaqueta();
	deteccionChoque();
	dibujandoPuntaje();
	dibujandoVidas();


	//Colision en las paredes

	if(x + dx > dibujo.width-tamaño || x + dx < tamaño) {
        dx = -dx;
    }
	if (y + dy < tamaño) {
		dy = -dy;
	}
	//pared GameOver
	else if(y  > dibujo.height-tamaño){
		if (x  > posicionRX && x  < posicionRX + ancho_raqueta) {
			dy = -dy;
		}
		else{
			vidas--;
			if(vidas < 0 ){
			alert("Has perdido con un puntaje de " + puntaje);
			document.location.reload();		
			}
			
			else { 
				x = dibujo.width/2;
				y = dibujo.height-30;
				dx = 2;
				dy = -3;

				posicionRX = (dibujo.width - ancho_raqueta)/2;

			}
		}
	}

	if(tecla_derecha && posicionRX < dibujo.width-ancho_raqueta ) {
        posicionRX += 7;
    }
    else if(tecla_izquierda && posicionRX>0) {
        posicionRX -= 7;
    }

	x = x + dx;
	y = y +  dy;
	// repetirfuncion con una velocidad de fotogramas del navegador
	requestAnimationFrame(limpiar);

}
// inicio de ejecucion
limpiar();