import { Pet } from "../entities/Pet";

export class  MovementSystem {
  private pet : Pet;
  
  constructor(pet : Pet) {
    this.pet = pet;
  }

  public update() {
    this.pet.moveRight();
  }

}