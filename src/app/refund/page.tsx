// app/refund-policy/page.tsx
import React from "react";
import {
  HiOutlineShieldCheck,
  HiOutlineExclamationCircle,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineRefresh,
  HiOutlineDocumentText,
} from "react-icons/hi";

export const metadata = {
  title: "Refund & Reprint Policy | Clothings Bee",
  description:
    "Refund & Reprint Policy for Clothings Bee, a brand of S Creative LLC.",
};

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Section */}
        <header className="border-b border-orange-[#FD3B29]/30 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-[#FD3B29]/50 text-[#FD3B29] text-xs font-semibold uppercase tracking-wider mb-4">
            <HiOutlineShieldCheck className="w-4 h-4 text-[#FD3B29]" />
            <span>Customer Protection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Refund &amp; <span className="text-[#FD3B29]">Reprint Policy</span>
          </h1>

          <p className="mt-3 text-sm text-[#FD3B29] font-medium">
            Last Updated: December 10, 2026
          </p>

          <div className="mt-6 space-y-4 text-white/90 leading-relaxed text-base sm:text-lg">
            <p>
              At{" "}
              <strong className="text-[#FD3B29] font-semibold">
                Clothings Bee
              </strong>
              , a brand of{" "}
              <span className="text-white font-medium">S Creative LLC</span>,
              customer satisfaction and product quality are our priorities.
            </p>
            <p>
              All our products are custom-made according to the designs,
              colours, sizes, and specifications approved by the customer.
              Because each order is specially produced for you, custom-made
              items are generally non-refundable once production has started,
              except in cases of verified production errors or other issues
              covered by this policy.
            </p>
          </div>
        </header>

        {/* Policy Sections */}
        <div className="space-y-10">
          {/* 1. Custom Orders & Refund Policy */}
          <section className="border border-white/15 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                1
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Custom Orders &amp; Refund Policy
              </h2>
            </div>
            <div className="space-y-4 text-white/85 leading-relaxed">
              <p>
                Before production begins, we will share a production-ready
                mockup or design preview for your approval. Once you approve the
                design and production begins, your order is considered
                confirmed.
              </p>
              <p>
                As every item is made specifically to your requirements, we
                cannot accept returns or offer refunds simply because of a
                change of mind, incorrect customer-approved specifications, or
                personal preference after delivery.
              </p>
              <p className="text-[#FD3B29] font-medium">
                However, we stand behind the quality of our products and will
                resolve eligible issues as outlined below.
              </p>
            </div>
          </section>

          {/* 2. Eligible Issues */}
          <section className="border border-white/15 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                2
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Eligible Issues
              </h2>
            </div>
            <p className="text-white/85 mb-5">
              We will offer a{" "}
              <span className="text-[#FD3B29] font-semibold">free reprint</span>{" "}
              or a{" "}
              <span className="text-[#FD3B29] font-semibold">full refund</span>{" "}
              if your order is affected by any of the following verified issues:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HiOutlineCheckCircle className="w-5 h-5 text-[#FD3B29] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#FD3B29]">
                    Damaged or defective products:
                  </strong>{" "}
                  <span className="text-white/85">
                    Your items arrive damaged or have a manufacturing defect.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiOutlineCheckCircle className="w-5 h-5 text-[#FD3B29] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#FD3B29]">Incorrect items:</strong>{" "}
                  <span className="text-white/85">
                    You receive products that are different from the approved
                    order specifications due to our mistake.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiOutlineCheckCircle className="w-5 h-5 text-[#FD3B29] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#FD3B29]">Lost shipments:</strong>{" "}
                  <span className="text-white/85">
                    Your parcel is confirmed lost in transit and cannot be
                    delivered.
                  </span>
                </div>
              </li>
            </ul>
            <p className="mt-5 text-sm text-white/70 italic border-t border-white/10 pt-4">
              All claims are subject to review and verification.
            </p>
          </section>

          {/* 3. How to Submit a Claim */}
          <section className="border border-orange-[#FD3B29]/40 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                3
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                How to Submit a Claim
              </h2>
            </div>
            <p className="text-white/85 mb-4">
              If you experience any of the issues listed above, please contact
              us within{" "}
              <span className="text-[#FD3B29] font-semibold">
                7 calendar days
              </span>{" "}
              of delivery.
            </p>

            <div className="my-5 p-4 rounded-xl border border-orange-[#FD3B29]/40 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <HiOutlineMail className="w-5 h-5 text-[#FD3B29]" />
                <span className="text-sm text-white/80">Claims Email:</span>
              </div>
              <a
                href="mailto:sales.clothingsbee@gmail.com"
                className="text-[#FD3B29] hover:text-orange-300 font-semibold underline underline-offset-4 transition-colors"
              >
                sales.clothingsbee@gmail.com
              </a>
            </div>

            <p className="text-white font-medium mb-3">Please include:</p>
            <ul className="space-y-2.5 text-white/85 mb-5">
              <li className="flex items-center gap-2.5">
                <HiOutlineDocumentText className="w-4 h-4 text-[#FD3B29] shrink-0" />
                <span>Your order number.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <HiOutlineDocumentText className="w-4 h-4 text-[#FD3B29] shrink-0" />
                <span>A clear description of the issue.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <HiOutlineDocumentText className="w-4 h-4 text-[#FD3B29] shrink-0" />
                <span>
                  Clear photographs showing the damaged, defective, or incorrect
                  items, where applicable.
                </span>
              </li>
            </ul>

            <div className="flex items-center gap-2 text-sm text-[#FD3B29] font-medium">
              <HiOutlineClock className="w-4 h-4 text-[#FD3B29] shrink-0" />
              <span>
                Our team aims to respond within 24 hours on business days.
              </span>
            </div>
          </section>

          {/* 4. Resolution & Refund Processing */}
          <section className="border border-white/15 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                4
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Resolution &amp; Refund Processing
              </h2>
            </div>
            <p className="text-white/85 mb-5">
              Once we review and confirm your claim, you may choose one of the
              following solutions:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="border border-orange-[#FD3B29]/40 rounded-xl p-5">
                <div className="flex items-center gap-2 text-[#FD3B29] font-bold mb-2">
                  <HiOutlineRefresh className="w-5 h-5 text-[#FD3B29]" />
                  <span>Free Reprint</span>
                </div>
                <p className="text-sm text-white/85 leading-relaxed">
                  We will reproduce the affected items at no additional product
                  cost.
                </p>
              </div>

              <div className="border border-orange-[#FD3B29]/40 rounded-xl p-5">
                <div className="flex items-center gap-2 text-[#FD3B29] font-bold mb-2">
                  <HiOutlineShieldCheck className="w-5 h-5 text-[#FD3B29]" />
                  <span>Full Refund</span>
                </div>
                <p className="text-sm text-white/85 leading-relaxed">
                  We will refund the eligible order amount to your original
                  payment method.
                </p>
              </div>
            </div>

            <p className="text-white/85 leading-relaxed">
              Approved refunds will be processed within{" "}
              <span className="text-[#FD3B29] font-semibold">
                5 business days
              </span>
              . Depending on your bank or payment provider, the credit may take
              an additional{" "}
              <span className="text-[#FD3B29] font-semibold">
                5–10 business days
              </span>{" "}
              to appear in your account.
            </p>
          </section>

          {/* 5. Order Cancellations */}
          <section className="border border-white/15 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                5
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Order Cancellations
              </h2>
            </div>
            <div className="space-y-4 text-white/85 leading-relaxed">
              <div className="flex items-start gap-3">
                <HiOutlineCheckCircle className="w-5 h-5 text-[#FD3B29] shrink-0 mt-0.5" />
                <p>
                  Orders may be cancelled for a full refund before production
                  begins.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <HiOutlineXCircle className="w-5 h-5 text-[#FD3B29] shrink-0 mt-0.5" />
                <p>
                  Once you approve the final mockup and production starts,
                  cancellations are no longer eligible for a refund because
                  materials, labour, and production resources have already been
                  committed to your custom order.
                </p>
              </div>
            </div>
          </section>

          {/* 6. Customer Support & Dispute Resolution */}
          <section className="border border-white/15 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                6
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Customer Support &amp; Dispute Resolution
              </h2>
            </div>
            <div className="space-y-4 text-white/85 leading-relaxed">
              <p>
                We value every customer and want you to have a positive
                experience with{" "}
                <span className="text-[#FD3B29] font-medium">
                  Clothings Bee
                </span>
                .
              </p>
              <p className="flex items-start gap-3">
                <HiOutlineExclamationCircle className="w-5 h-5 text-[#FD3B29] shrink-0 mt-1" />
                <span>
                  If you experience any problems with your order, we kindly ask
                  you to contact our support team before initiating a payment
                  dispute with your bank or payment provider.
                </span>
              </p>
              <p>
                We are committed to reviewing legitimate concerns fairly and
                resolving valid issues as quickly as possible.
              </p>
            </div>
          </section>

          {/* 7. Contact Information */}
          <section className="border border-orange-[#FD3B29]/50 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg border border-orange-[#FD3B29] text-[#FD3B29] font-bold text-sm">
                7
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Contact Information
              </h2>
            </div>

            <div className="space-y-4 text-white/90">
              <div>
                <h3 className="text-lg font-bold text-[#FD3B29]">
                  Clothings Bee
                </h3>
                <p className="text-sm text-white/75">
                  A brand of S Creative LLC
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <HiOutlineLocationMarker className="w-5 h-5 text-[#FD3B29] shrink-0 mt-0.5" />
                  <span>75 E 3rd St, Sheridan, WY 82801, USA</span>
                </div>

                <div className="flex items-center gap-3">
                  <HiOutlineMail className="w-5 h-5 text-[#FD3B29] shrink-0" />
                  <a
                    href="mailto:sales.clothingsbee@gmail.com"
                    className="text-[#FD3B29] hover:text-orange-300 transition-colors"
                  >
                    sales.clothingsbee@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <HiOutlinePhone className="w-5 h-5 text-[#FD3B29] shrink-0" />
                  <a
                    href="tel:+14255484872"
                    className="text-[#FD3B29] hover:text-orange-300 transition-colors"
                  >
                    +1 (425) 548-4872
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <footer className="border-t border-orange-[#FD3B29]/30 pt-8 text-center">
          <p className="text-white/90 font-medium">
            Thank you for choosing{" "}
            <span className="text-[#FD3B29] font-bold">Clothings Bee</span>. We
            appreciate your trust and business!
          </p>
        </footer>
      </div>
    </main>
  );
}
