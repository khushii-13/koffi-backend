import { Request, Response } from 'express';

export class HealthController {
  public healthCheck(req: Request, res: Response): void {
    res.status(200).json({
      status: 'ok',
    });
  }
}
