export interface RazorpayAdapterArgs {
  /**
   * Razorpay Key ID
   * Example: rzp_test_xxxxxxxxx
   */
  keyId: string

  /**
   * Razorpay Key Secret
   */
  keySecret: string

  /**
   * Default currency
   * Defaults to INR
   */
  currency?: string

  /**
   * Razorpay webhook secret
   */
  webhookSecret?: string

  /**
   * App information (optional)
   */
  appInfo?: {
    name: string
    version?: string
    url?: string
  }
}