import { AbuseForm } from "@/components/AbuseForm";

export const metadata = {
  title: "Report abuse · Culvert",
  description: "Report a Culvert tunnel being used for phishing, malware, spam or other abuse.",
  alternates: { canonical: "/abuse" },
};

export default function AbusePage() {
  return (
    <>
      <h1 className="text-[38px] leading-[1.1] font-bold md:text-[48px]">Report abuse</h1>
      <p className="mt-4 text-[18px] text-muted">
        Seen a Culvert URL used for phishing, malware or other abuse? Tell us. We aim to act on reports the same day.
      </p>
      <p className="mt-4 text-[16px]">
        Email <a href="mailto:abuse@getculvert.com" className="font-medium underline decoration-orange decoration-2 underline-offset-4">abuse@getculvert.com</a>, or use the form.
      </p>
      <AbuseForm />
    </>
  );
}
