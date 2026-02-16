import { FlutterwaveService } from "../../infrastructure/repositories/services/FlutterwaveService";
export class CreateCheckoutSession {
  private flutterwave = new FlutterwaveService();

  async execute(user: any, plan: string) {
    return await this.flutterwave.createCheckout(user, plan);
  }
}