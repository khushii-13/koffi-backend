import express, { Application } from 'express';
import { HealthRouter } from './modules/health/health.route';

export class App {
  public app: Application;
  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
  }

  initializeMiddlewares(): void {
    this.app.use(express.json());
  }
  initializeRoutes(): void {
    this.app.use('/', new HealthRouter().router);
  }
}
