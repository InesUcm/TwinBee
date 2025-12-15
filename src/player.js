// export default class Player extends Phaser.GameObjects.Sprite {
//     constructor(scene, x, y, spriteKey, cursors) {
//         super(scene, x, y, spriteKey);
//         this.scene.add.existing(this);
//         this.scene.physics.add.existing(this); // Añade física al jugador

//         this.speed = 100; // Velocidad de movimiento fija
//         this.isAlive = true;
//         this.cursors = cursors; // Teclas de control (W, A, S, D para 1 jugador)

//         // Configuración para que el cuerpo de física sea más pequeño y coincida con el sprite
//         this.body.setSize(this.width * 0.5, this.height * 0.5, true);
//         this.body.setCollideWorldBounds(true); // No debe salirse de la escena de juego

//         this.fireRate = 1000; // 1 bala por segundo (1000ms)
//         this.nextFire = 0;
//     }

//     preUpdate(time, delta) {
//         super.preUpdate(time, delta);
//         if (!this.isAlive) return;

//         this.move();
//         this.checkShoot(time);
//     }

//     move() {
//         this.body.setVelocity(0); // Reinicia velocidad

//         let velX = 0;
//         let velY = 0;

//         // Movimiento en 8 direcciones con W, A, S, D
//         if (this.cursors.W.isDown) {
//             velY = -this.speed;
//         } else if (this.cursors.S.isDown) {
//             velY = this.speed;
//         }

//         if (this.cursors.A.isDown) {
//             velX = -this.speed;
//         } else if (this.cursors.D.isDown) {
//             velX = this.speed;
//         }
        
//         // Aplica la velocidad
//         this.body.setVelocity(velX, velY);
        
//         // Normaliza el vector si se mueve en diagonal para mantener la velocidad
//         this.body.velocity.normalize().scale(this.speed);
//     }

//     checkShoot(time) {
//         // Disparar con la tecla "espacio"
//         if (this.cursors.SPACE.isDown && time > this.nextFire) {
//             this.scene.playerShoot(this.x, this.y); // Llama al método de la escena para disparar
//             this.nextFire = time + this.fireRate; // Actualiza el tiempo del próximo disparo
//         }
//     }

//     // Método para manejar la destrucción del jugador al colisionar con un enemigo
//     die() {
//         if (!this.isAlive) return;
//         this.isAlive = false;
//         this.setVisible(false);
//         this.body.enable = false; // Desactiva la física
        
//         // Notifica a la escena que este jugador ha muerto para comprobar la condición de derrota
//         this.scene.playerDied(); 
//     }
// }





 import Bala from "./balas.js"

 export default class Player extends Phaser.GameObjects.Sprite{
     constructor(scene, x, y, texture){
         super(scene, x, y, texture)

         this.scene.add.existing(this);
         this.scene.physics.add.existing(this);

         this.scene=scene;
         this.speed=30;
         this.haDisparado=false;
        
         this.aKey = this.scene.input.keyboard.addKey("a")
         this.dKey = this.scene.input.keyboard.addKey("d")
         this.wKey = this.scene.input.keyboard.addKey("w")
         this.sKey = this.scene.input.keyboard.addKey("s")
         this.spaceKey = this.scene.input.keyboard.addKey("space")

         this.spaceKey.on('up', ()=>{
             this.dispara()
         })
    }

     create(){
        
     }

     preUpdate(t,dt){
         super.preUpdate(t,dt)

         if(this.aKey.isDown){
             this.body.setVelocityX(-this.speed)
         }
         else if(this.dKey.isDown){
             this.body.setVelocityX(this.speed)
         }
         else if(this.wKey.isDown){
             this.body.setVelocityY(-this.speed)
         }
         else if(this.sKey.isDown){
             this.body.setVelocityY(this.speed)
         }
         else{
             this.body.setVelocity(0,0);
         }
     }

     dispara(){
         this.scene.bulletsGroup.run(this.x+8, this.y-16, 'bullet');
         //this.scene.bulletsGroup.add(new Bala(this.scene, this.x+8, this.y-16, 'bullet'));
     }
 }