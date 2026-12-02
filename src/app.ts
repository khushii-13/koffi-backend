import express, { Application } from 'express';

export class App {
  public app: Application;
  constructor() {
    this.app = express();
    this.initializeMiddlewares();
  }
  initializeMiddlewares(): void {
    this.app.use(express.json());
  }
}
