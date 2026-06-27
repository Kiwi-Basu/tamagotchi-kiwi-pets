export class Pet {
  public name = "kiwi";
  
  public x = 100;
  public y = 100;
  
  public speed = 2;

  constructor() {
    console.log("Pet Created")
  }

  public moveRight() {
    this.x = this.x + this.speed;
  }

  public moveLeft() {
    this.x = this.x - this.speed;
  }

  public moveUP() {
    this.y = this.y + this.speed;
  }
}