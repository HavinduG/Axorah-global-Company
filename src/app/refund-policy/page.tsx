import { LegalPage } from "@/components/layout/LegalPage";

export const metadata = {
  title: "Refund Policy | ZenonTec",
  description:
    "How ZenonTec handles cancellations, unused advances, service issues and billing errors.",
};

export default function RefundPolicyPage() {
  return <LegalPage slug="refund-policy" />;
}
