import { Pet } from "../entities/Pet";
import { MovementSystem } from "../systems/MovementSystem";


export class PetLoop {
  private movementSystem : MovementSystem;
  private pet : Pet;
  private intervalId : number | null = null;
  
  constructor(pet : Pet) {
    this.pet = pet;
    this.movementSystem = new MovementSystem(pet);
  }
  public start() {
    console.log("Pet Loop Started");

    this.intervalId = window.setInterval(() => {
      this.update();
    },1000/60)
  }

  public stop() {
    console.log("Pet Loop Stopped");

    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
  }

  private update() {
    this.movementSystem.update();
    console.log("Updating ... ");
    console.log(this.pet.x);
  }
}