# Razorpay Test Project

This example project demonstrates how to integrate **Razorpay** with **Payload CMS Ecommerce** using the **@codenik/payload-razorpay** adapter.

It is intended as a reference implementation to help you quickly set up, test, and understand the Razorpay payment flow in a Payload Ecommerce application.

## Purpose

This project is designed to:

* Demonstrate Razorpay integration with Payload CMS Ecommerce.
* Provide a working reference implementation.
* Help developers understand the payment workflow.
* Make it easy to test the plugin before integrating it into production projects.

## Prerequisites

Before running this project, make sure you have:

* Node.js 20+
* PNPM
* PostgreSQL
* A Razorpay account
* Razorpay Test API Keys

## Installation

Clone the repository and install the dependencies:

```bash
pnpm install
```

## Environment Variables

Create a `.env` file and configure your environment variables.

Example:

```env
RAZORPAY_PUBLISHABLE_KEY=rzp_test_xxxxxxxxx
RAZORPAY_SECRET_KEY=xxxxxxxxxxxxxxxx

DATABASE_URI=postgres://...

PAYLOAD_SECRET=your-secret
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

> **Important:** Use your **Razorpay Test Keys** while testing. Do not use production keys during development.

## Running the Project

Start the development server:

```bash
pnpm dev
```

Open your browser:

```
http://localhost:3000
```

## Testing Payments

1. Add products to the cart.
2. Proceed to checkout.
3. Select **Razorpay** as the payment method.
4. Complete the payment using Razorpay Test Mode.
5. Verify that the order and transaction are created successfully.

## Test Cards

Use Razorpay's official test cards while testing payments.

For the latest list of test cards and UPI IDs, refer to the Razorpay documentation.

## Plugin

This example uses the following package:

```
@codenik/payload-razorpay
```

Plugin documentation:

https://github.com/codenikin/payload-razorpay

## Need Help?

If you encounter any issues or have suggestions, please create an issue in the GitHub repository.

Contributions and feedback are always welcome.

## License

This example project is provided for testing and educational purposes.
