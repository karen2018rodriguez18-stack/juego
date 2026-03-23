const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class JuegoPiedraPapelTijera {
    constructor() {
        this.opciones = ['piedra', 'papel', 'tijera'];
        this.puntajeJugador1 = 0;
        this.puntajeJugador2 = 0;
        this.rondasJugadas = 0;
        this.maxRondas = 3;
    }

    determinarGanadorRonda(opcion1, opcion2) {
        if (opcion1 === opcion2) {
            return 'empate';
        }

        if (
            (opcion1 === 'piedra' && opcion2 === 'tijera') ||
            (opcion1 === 'papel' && opcion2 === 'piedra') ||
            (opcion1 === 'tijera' && opcion2 === 'papel')
        ) {
            return 'jugador1';
        }

        return 'jugador2';
    }

    validarOpcion(opcion) {
        return this.opciones.includes(opcion.toLowerCase());
    }

    mostrarPuntaje() {
        console.log('\n=== MARCADOR ===');
        console.log(`Jugador 1: ${this.puntajeJugador1} | Jugador 2: ${this.puntajeJugador2}`);
        console.log('================\n');
    }

    verificarGanador() {
        if (this.puntajeJugador1 === 2) {
            console.log('\n🎉 ¡JUGADOR 1 GANA EL JUEGO! 🎉');
            return true;
        } else if (this.puntajeJugador2 === 2) {
            console.log('\n🎉 ¡JUGADOR 2 GANA EL JUEGO! 🎉');
            return true;
        }
        return false;
    }

    jugarRonda() {
        this.rondasJugadas++;
        console.log(`\n--- RONDA ${this.rondasJugadas} ---`);

        rl.question('Jugador 1 - Elige piedra, papel o tijera: ', (opcion1) => {
            opcion1 = opcion1.toLowerCase();

            if (!this.validarOpcion(opcion1)) {
                console.log('❌ Opción inválida. Por favor elige piedra, papel o tijera.');
                this.rondasJugadas--;
                this.jugarRonda();
                return;
            }

            rl.question('Jugador 2 - Elige piedra, papel o tijera: ', (opcion2) => {
                opcion2 = opcion2.toLowerCase();

                if (!this.validarOpcion(opcion2)) {
                    console.log('❌ Opción inválida. Por favor elige piedra, papel o tijera.');
                    this.rondasJugadas--;
                    this.jugarRonda();
                    return;
                }

                console.log(`\nJugador 1 eligió: ${opcion1}`);
                console.log(`Jugador 2 eligió: ${opcion2}`);

                const resultado = this.determinarGanadorRonda(opcion1, opcion2);

                if (resultado === 'empate') {
                    console.log('🤝 ¡Empate en esta ronda!');
                    this.rondasJugadas--;
                } else if (resultado === 'jugador1') {
                    console.log('✅ ¡Jugador 1 gana esta ronda!');
                    this.puntajeJugador1++;
                } else {
                    console.log('✅ ¡Jugador 2 gana esta ronda!');
                    this.puntajeJugador2++;
                }

                this.mostrarPuntaje();

                if (this.verificarGanador()) {
                    rl.close();
                } else {
                    this.jugarRonda();
                }
            });
        });
    }

    iniciar() {
        console.log('🎮 ¡BIENVENIDO AL JUEGO DE PIEDRA, PAPEL O TIJERA! 🎮');
        console.log('Las reglas son simples:');
        console.log('• Piedra vence a Tijera');
        console.log('• Tijera vence a Papel');
        console.log('• Papel vence a Piedra');
        console.log('\n🎯 El primero en ganar 2 rondas será el campeón!\n');
        
        this.jugarRonda();
    }
}

// Iniciar el juego
const juego = new JuegoPiedraPapelTijera();
juego.iniciar();