import type { Metadata } from "next";
import PayTransaction from "./PayTransaction";

export const metadata: Metadata = {
  title: "Payment",
  robots: { index: false, follow: false },
};

// Paddle's default payment link. Paddle sends customers here to pay a bill or
// to update their card, with the transaction in ?_ptxn=. Changing this path
// means changing the link in Paddle too (Checkout settings).
const TransactionPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ _ptxn?: string | string[] }>;
}) => {
  const { _ptxn: transaction } = await searchParams;

  return (
    <div className="page-wrap max-w-2xl py-12">
      <PayTransaction hasTransaction={!!transaction} />
    </div>
  );
};

export default TransactionPage;
