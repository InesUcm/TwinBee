// export default class Boot extends Phaser.Scene {
//     constructor() {
//         super({ key: 'Boot' });
//     }

//     preload() {
//         // Carga de imágenes
//         this.load.image('twinbee', './assets/images/twinbee.png'); // Jugador 1
//         this.load.image('enemy', './assets/images/enemy.png');     // Enemigo (usaremos solo el primer frame si es spritesheet)
//         this.load.image('bullet', './assets/images/bullet.png');   // Disparo/Bala
//         this.load.image('background', './assets/images/background.png'); // Fondo de la escena

//         // Se carga la fuente (aunque ya está en el HTML/CSS, la añadimos por si acaso)
//         this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
//     }

//     create() {
//         // Configuramos la fuente 'gummy' para usarla en el juego
//         WebFont.load({
//             custom: {
//                 families: ['gummy']
//             },
//             active: () => {
//                 // Una vez que la fuente está lista, pasamos a la escena de Título
//                 this.scene.start('Title');
//             }
//         });
//     }
// }





 export default class Boot extends Phaser.Scene{
     constructor(){
         super({key: 'boot'})
     }

     preload(){
         this.load.image("background","./assets/images/background.png")
         this.load.spritesheet('player1', 'assets/images/twinbee.png', {
             frameWidth: 16, 
             frameHeight: 16
         });
         this.load.spritesheet('enemy', 'assets/images/enemy.png', {
             frameWidth: 16, 
             frameHeight: 16
         });
         this.load.image("bullet","./assets/images/bullet.png")
     }
     create() {
 		this.scene.start('tittle');
 	}
 }