// export default class Bullet extends Phaser.GameObjects.Sprite {
//     constructor(scene, x, y) {
//         super(scene, x, y, 'bullet');
//         this.scene.add.existing(this);
//         this.scene.physics.add.existing(this);
        
//         this.speed = 300; // Velocidad de la bala
        
//         this.body.setSize(this.width, this.height, true); // Ajuste del cuerpo de física
//         this.body.setVelocityY(-this.speed); // Moverse hacia arriba (eje vertical)
//         this.setActive(false).setVisible(false); // Inicialmente en la pool
//     }
    
//     // Método para reiniciar la bala y "activarla"
//     fire(x, y) {
//         this.body.reset(x, y); // Reposiciona la bala
//         this.setActive(true);
//         this.setVisible(true);
//         this.body.setVelocityY(-this.speed); // Asegura el movimiento
//     }

//     preUpdate(time, delta) {
//         super.preUpdate(time, delta);
        
//         // Si la bala sale fuera de la escena (por arriba), debe "desaparecer"
//         if (this.y < 0) {
//             this.disable();
//         }
//     }
    
//     // Método para "desactivar" la bala y devolverla a la pool
//     disable() {
//         this.setActive(false);
//         this.setVisible(false);
//         this.body.setVelocity(0);
//     }
// }




 export default class Bala extends Phaser.Physics.Arcade.Sprite{
     constructor(scene, x, y, texture){
         super(scene, x, y, texture)

         this.scene.add.existing(this);
         this.scene.physics.add.existing(this);

         this.scene=scene
         this.speed=150;
         this.body.setVelocityY(-this.speed);

     }

     preUpdate(t,dt){
         super.preUpdate(t,dt)
         if(this.y<0){
             console.log("bala destruida")
             this.destroy();
         }
     }
 }