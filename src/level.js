// import Player from './player.js';
// import Enemy from './enemy.js';
// import Bullet from './balas.js';

// export default class Level extends Phaser.Scene {
//     constructor() {
//         super({ key: 'Level' });
//         this.backgroundSpeed = 20; // Velocidad del fondo
//         this.levelHeight = 5 * 376; // Altura del nivel (5 pantallas, un valor arbitrario para tener un fin)
//         this.enemiesPerScreen = 3;
//         this.maxEnemies = 15; // Número total de enemigos a generar para que el nivel termine
//         this.enemiesCreated = 0;
//         this.enemiesAlive = 0;
//     }

//     init(data) {
//         this.numPlayers = data.numPlayers || 1;
//     }

//     create() {
//         const { width, height } = this.scale;

//         // 1. Fondo de la escena que se mueve (para dar sensación de avance)
//        this.background = this.add.tileSprite(width / 2, 0, width, this.levelHeight, 'background').setOrigin(0.5, 0);
//         // Inicializa para mostrar el final del TileSprite (la parte inferior del mapa)
//         this.background.tilePositionY = this.levelHeight - height;

//         this.background.setDepth(-1);

//         // 2. Jugador con movimiento y ataque
//         this.cursors = {
//             W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
//             A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
//             S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
//             D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
//             SPACE: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE) // Tecla de disparo
//         };

//         const playerStartX = width / 2;
//         const playerStartY = height * 0.8;
        
//         this.player = new Player(this, playerStartX, playerStartY, 'twinbee', this.cursors);
//         this.alivePlayers = [this.player];

//         // Pool de objetos para balas (mínimo, sin usar Groups de Phaser)
//         this.bulletPool = [];
//         for (let i = 0; i < 10; i++) { // Capacidad de 10 balas, suficiente para el mínimo
//             this.bulletPool.push(new Bullet(this, 0, 0));
//         }
        
//         // Grupo de enemigos
//         this.enemies = this.physics.add.group({
//         classType: Enemy,
//         runChildUpdate: true
//     });

//     // Colisiones (ya estaban correctas)
//     this.physics.add.overlap(this.bulletPool, this.enemies, this.hitEnemy, null, this);
//     this.physics.add.overlap(this.player, this.enemies, this.hitPlayer, null, this);

//     // Generación básica de enemigos
//     this.enemySpawnTimer = this.time.addEvent({
//         delay: 1500, // Cada 1.5 segundos
//         callback: this.spawnEnemy,
//         callbackScope: this,
//         loop: true
//     });

//         this.isGameOver = false;
//     }

//     update(time, delta) {
//         if (this.isGameOver) return;
        
//         // 1. Movimiento del fondo (avanzar en el nivel)
//         // Restamos para que el mapa se mueva "hacia arriba" (dando sensación de que el jugador avanza)
//         this.background.tilePositionY -= this.backgroundSpeed * (delta / 1000);
        
//         // 2. Fin del juego al llegar al final del recorrido
//         // La victoria ocurre cuando tilePositionY es menor o igual a 0.
//         if (this.background.tilePositionY <= 0) {
//             // Condición de Victoria: Se ha llegado al final del recorrido
//             this.gameOver(true); 
//             // Asegúrate de que tilePositionY no se vuelva negativo
//             this.background.tilePositionY = 0;
//         }
//     }

//     // --- Métodos de Game Over ---
    
//     // Método para terminar el juego (Victoria o Derrota)
//     gameOver(isVictory) {
//         if (this.isGameOver) return;
//         this.isGameOver = true;
        
//         // Pausar generación de enemigos
//         if (this.enemySpawnTimer) this.enemySpawnTimer.destroy();
        
//         const message = isVictory ? "Victory" : "Defeat";
//         const color = isVictory ? '#00FF00' : '#FF0000';
        
//         // Mostrar texto de fin de juego
//         const resultText = this.add.text(this.scale.width / 2, this.scale.height / 2, message, {
//             fontFamily: 'gummy',
//             fontSize: '60px',
//             color: color,
//         }).setOrigin(0.5);
        
//         // Ocultar jugadores al ganar, o mantenerlos para la pantalla de derrota
//         if (isVictory) {
//             this.alivePlayers.forEach(p => p.setVisible(false));
//         }

//         // Volver a la pantalla de título después de 3 segundos
//         this.time.delayedCall(3000, () => {
//             this.scene.start('Title');
//         }, [], this);
//     }
    
//     playerDied() {
//         this.alivePlayers = this.alivePlayers.filter(p => p.isAlive);
        
//         // Si no quedan jugadores vivos, es derrota
//         if (this.alivePlayers.length === 0) {
//             this.gameOver(false); // Derrota
//         }
//     }

//     // --- Métodos de Juego ---
    
//     // Lógica de disparo del jugador
//     playerShoot(x, y) {
//         // Busca una bala inactiva en la pool
//         let bullet = this.bulletPool.find(b => !b.active);

//         if (bullet) {
//             // Activa la bala si encuentra una disponible
//             bullet.fire(x, y - this.player.height / 2); // Dispara desde la posición del jugador
//         }
//     }

//     // Lógica de colisión bala-enemigo
//     hitEnemy(bullet, enemy) {
//         bullet.disable(); // La bala desaparece al impactar
//         enemy.hitByBullet(); // El enemigo es destruido
//     }

//     // Lógica de colisión jugador-enemigo
//     hitPlayer(player, enemy) {
//         player.die(); // El jugador es destruido
//         enemy.hitByBullet(); // El enemigo es destruido al chocar con el jugador (simplificación)
//     }

//     // Generación de enemigo básico
//     spawnEnemy() {
//         if (this.enemiesCreated >= this.maxEnemies) {
//             // ...
//             return;
//         }
        
//         // Posición X aleatoria en la parte superior de la escena
//         const x = Phaser.Math.Between(0, this.scale.width);
//         const y = -20; 
        
//         // Si el enemigo se crea correctamente dentro de su constructor, 
//         // solo necesitamos añadirlo al grupo.
//         // La llamada al constructor (new Enemy) ya lo añade a la escena y le da física.
//         this.enemies.add(new Enemy(this, x, y)); 
        
//         this.enemiesCreated++;
//         this.enemiesAlive++;
//     }
    
//     // Método llamado cuando un enemigo es destruido o sale de la pantalla
//     enemyDestroyed() {
//         this.enemiesAlive--;
//     }
// }




 import Player from './player.js';
 import Enemy from './enemy.js';
 import Bala from './balas.js';

 export default class Level extends Phaser.Scene{
     constructor(){
         super({key: 'level'})
        
     }
     create(){
         this.bulletsGroup = this.physics.add.group({
             classType: Bala, // Decimos que el grupo contiene objetos Bala
             runChildUpdate: true,
             // maxSize: 100 // Opcional: límite de balas
         }); 
        
         this.enemiesGroup = this.physics.add.group({
             classType: Enemy, // Decimos que el grupo contiene objetos Enemy
             runChildUpdate: true,
             // maxSize: 50 // Opcional: límite de enemigos
         });

         this.physics.world.gravity.y = 0;

         this.background=this.add.image(0, 0, "background").setOrigin(0,0);

         this.player= new Player(this, this.game.config.width/2-8, 240, 'player1').setOrigin(0,0);
        
         this.enemiesGroup.get( Phaser.Math.Between(0,this.game.config.width), 0, "enemy");
         //this.enemiesGroup.add( new Enemy (this, Phaser.Math.Between(0,this.game.config.width),0, "enemy"))
        

         this.physics.add.overlap(this.bulletsGroup, this.enemiesGroup, this.bulletHitEnemy, null, this);
     }
     bulletHitEnemy(bullet, enemy){
         bullet.destroy();
         enemy.destroy();
     }
 }