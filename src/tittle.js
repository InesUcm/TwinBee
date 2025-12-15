// export default class Title extends Phaser.Scene {
//     constructor() {
//         super({ key: 'Title' });
//     }

//     create() {
//         const { width, height } = this.scale;

//         // Título del juego (texto simple)
//         this.add.text(width / 2, height * 0.25, 'TwinBee', {
//             fontFamily: 'gummy',
//             fontSize: '50px',
//             color: '#FF00FF',
//         }).setOrigin(0.5);

//         // Botón para empezar el juego (solo "1 player" para el mínimo)
//         const startButton = this.add.text(width / 2, height * 0.75, '1 player', {
//             fontFamily: 'gummy',
//             fontSize: '30px',
//             color: '#00FFFF'
//         }).setOrigin(0.5);

//         // Hacemos que el texto sea interactivo para que actúe como botón
//         startButton.setInteractive({ useHandCursor: true });

//         // Evento al hacer clic en el botón
//         startButton.on('pointerdown', () => {
//             // Se inicia la escena de juego (Level) con un parámetro para 1 jugador
//             this.scene.start('Level', { numPlayers: 1 });
//         });

//         // Estilo visual básico al pasar el ratón (opcional pero ayuda a la usabilidad)
//         startButton.on('pointerover', () => {
//             startButton.setStyle({ fill: '#FF00FF' });
//         });

//         startButton.on('pointerout', () => {
//             startButton.setStyle({ fill: '#00FFFF' });
//         });
//     }
// }





 export default class Tittle extends Phaser.Scene{
     constructor(){
         super({key: 'tittle'})
    }
     create() {
 		this.tittle = this.add.text(45,55,"TwinBee", {fontSize: 45, fontFamily: 'gummy',fill: '#f90397ff'}).setOrigin(0,0);
		
         const players1 = this.add.text(75, 100, '1 player', { fontSize: '25px', fill: 'rgb(255, 255, 255)', fontFamily: 'gummy'})
         .setInteractive().setOrigin(0,0);
         players1.on('pointerover', () => {
             players1.setStyle({ fill: 'rgb(255, 255, 143)' });
         });
         players1.on('pointerout', () => {
             players1.setStyle({ fill: 'rgb(255, 255, 255)' });
         });
         players1.on('pointerdown', () => {
             this.scene.run('level');
             this.scene.sleep('tittle');
          });

          const players2 = this.add.text(75, 120, '2 players', { fontSize: '25px', fill: 'rgb(255, 255, 255)', fontFamily: 'gummy'})
         .setInteractive().setOrigin(0,0);
         players2.on('pointerover', () => {
             players2.setStyle({ fill: 'rgb(255, 255, 143)' });
         });
         players2.on('pointerout', () => {
             players2.setStyle({ fill: 'rgb(255, 255, 255)' });
         });
         players2.on('pointerdown', () => {
             this.scene.run('level');
             this.scene.sleep('tittle');
        });
	}
}