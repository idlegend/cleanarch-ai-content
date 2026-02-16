// import Flutterwave from "flutterwave-node-v3";

// export class FlutterwaveService {
//   private flw;

//   constructor() {
//     this.flw = new Flutterwave(
//       process.env.FLW_PUBLIC_KEY!,
//       process.env.FLW_SECRET_KEY!
//     );
//   }

//   async createCheckout(user: any, plan: string) {
//     const plans: any = {
//       pro: 2000,
//       premium: 5000,
//     };

//     const amount = plans[plan];

//     if (!amount) throw new Error("Invalid plan selected");

//     const payload = {
//       tx_ref: `tx-${Date.now()}`,
//       amount,
//       currency: "NGN",
//       redirect_url: process.env.FLW_REDIRECT_URL,
//       customer: {
//         email: user.email,
//         name: user.name,
//       },
//       meta: {
//         userId: user.id,
//         plan,
//       },
//     };

//     const response = await this.flw.PaymentLink.create(payload);
//     return response.data.link;
//   }
// }


import axios from "axios";

export class FlutterwaveService {
  async createCheckout(user: any, plan: string) {
    const plans: any = { pro: 2000, premium: 5000 };

    const response = await axios.post(
      "https://api.flutterwave.com/v3/payments",
      {
        tx_ref: `tx-${Date.now()}`,
        amount: plans[plan],
        currency: "NGN",
        redirect_url: process.env.FLW_REDIRECT_URL,
        customer: {
          email: user.email,
          name: user.name,
        },
        meta: {
          userId: user.id,
          plan,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
        },
      }
    );

    return response.data.data.link;
  }
}
