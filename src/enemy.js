// export default class Enemy extends Phaser.GameObjects.Sprite {
//     constructor(scene, x, y) {
//         super(scene, x, y, 'enemy'); // <-- ¡Asegúrate que 'enemy' es la clave correcta!
        
//         // **IMPORTANTE:** Estas dos líneas aseguran que el objeto está en la escena y tiene cuerpo de física.
//         this.scene.add.existing(this); 
//         this.scene.physics.add.existing(this); 
        
//         this.speed = 50;
//         this.isAlive = true;
        
//         // Ajustamos la posición inicial y velocidad
//         this.y = y; // Asegúrate de usar la Y que se pasa (-20)
//         this.body.setVelocityY(this.speed);
//     }

//     preUpdate(time, delta) {
//         super.preUpdate(time, delta);
//         if (!this.isAlive) return;

//         // Si el enemigo sale por la parte inferior, "desaparece"
//         if (this.y > this.scene.scale.height + this.height) {
//             this.destroy(); 
//             this.scene.enemyDestroyed(); // Notifica a la escena que ha desaparecido (no destruido por bala)
//         }
//     }

//     // Método para manejar la destrucción del enemigo por una bala
//     hitByBullet() {
//         if (!this.isAlive) return;
//         this.isAlive = false;
//         this.destroy(); // Simplemente destruimos el objeto (sin animación de explosión para el mínimo)
//         this.scene.enemyDestroyed(); // Notifica a la escena
//     }
// }




 export default class Enemy extends Phaser.Physics.Arcade.Sprite{
     constructor(scene, x, y, texture){
         super(scene, x, y, texture)

         this.scene.add.existing(this);
         this.scene.physics.add.existing(this);

         this.speed=40;
         this.body.setVelocityY(this.speed);
         console.log("new enemy")
     }
 }