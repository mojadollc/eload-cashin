import LandingNav from "@/app/landing/nav";
import LandingFooter from "@/app/landing/footer";

export const metadata = {
  title: "Request Account Deletion | CashIn Tap",
  description: "Request deletion of your CashIn Tap account and associated data.",
};

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-white text-[#17202A]">
      <LandingNav />

      <section className="pt-32 pb-12 bg-gradient-to-br from-red-50 via-white to-blue-50/20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-wider mb-3">Account</p>
          <h1 className="text-5xl font-extrabold mb-4">Delete Your Account</h1>
          <p className="text-gray-500">We&apos;re sorry to see you go.</p>
        </div>
      </section>

      <section className="py-12 pb-20 max-w-2xl mx-auto px-4 sm:px-6 space-y-10">

        <div>
          <h2 className="text-xl font-bold mb-3">What gets deleted</h2>
          <ul className="text-gray-600 text-sm leading-relaxed space-y-2">
            <li>✓ Your profile information (name, mobile number, email)</li>
            <li>✓ Your wallet and account number</li>
            <li>✓ Your MPIN and security settings</li>
            <li>✓ Your linked sessions and devices</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">What we are required to retain</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Under the Anti-Money Laundering Act (AMLA) and BSP regulations, transaction records and financial logs must be retained for a minimum of <strong>5 years</strong> even after account deletion. These records are kept securely and are not used for any other purpose.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Before you request deletion</h2>
          <ul className="text-gray-600 text-sm leading-relaxed space-y-2">
            <li>• Make sure your wallet balance is <strong>₱0.00</strong> — remaining balance cannot be recovered after deletion.</li>
            <li>• Any pending transactions or holds must be completed or cancelled first.</li>
            <li>• Account deletion is <strong>irreversible</strong>. You will need to register again if you wish to use CashIn Tap in the future.</li>
          </ul>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-2">How to request deletion</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Send an email to our support team with the subject line <strong>&quot;Account Deletion Request&quot;</strong> and include your registered mobile number. We will process your request within <strong>7 business days</strong>.
          </p>
          <a
            href="mailto:support@cashin-tap.com?subject=Account%20Deletion%20Request"
            className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Email Us to Delete Account
          </a>
          <p className="text-gray-400 text-xs mt-3">support@cashin-tap.com</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Questions?</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            If you have any questions about the deletion process or your data, contact our Data Protection Officer at{" "}
            <a href="mailto:dpo@cashin-tap.com" className="text-[#038E80] underline">dpo@cashin-tap.com</a>.
          </p>
        </div>

      </section>

      <LandingFooter />
    </div>
  );
}
