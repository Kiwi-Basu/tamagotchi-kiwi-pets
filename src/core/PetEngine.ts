import { Pet } from "../entities/Pet";
import { PetLoop } from "./PetLoop"

export class PetEngine {
  
  private pet = new Pet();
  private petLoop = new PetLoop(this.pet);

  constructor() {
    console.log("Pet Engine Created")
  }
  public start() {
    console.log("Pet Engine Started")
    
    this.petLoop.start(); 
  }
  public stop() {
    console.log("Pet Engine Stopped")

    this.petLoop.stop();
  }
}