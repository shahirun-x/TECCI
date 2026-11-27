import type { Metadata } from "next";
import InfraTab from "@/components/InfraTab";
import SiteOrientation from "@/components/SiteOrientation";
import { FLOOR_PLATE_LINE, PROJECT_SUMMARY, TOTAL_PARKING, formatIN } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Infrastructure & Specifications",
  description:
    `TECCI Park infrastructure: 3.2 MVA power per block, 72-hour Kirloskar-Cummins backup, Carrier HVAC, Mitsubishi Electric elevators, ${formatIN(TOTAL_PARKING)} car parks, LEED Silver certified green building.`,
  alternates: { canonical: "https://www.teccipark.com/infrastructure" },
};

export default function InfrastructurePage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white">
        <div className="container-wide">
          <p className="text-sm font-medium uppercase tracking-widest text-teal">
            Infrastructure
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold sm:text-5xl">
            Engineered for Enterprise
          </h1>
          <p className="mt-4 max-w-xl text-base font-light text-white/70">
            Every system at TECCI Park — from foundation to façade — is
            specified to Grade A standards.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <InfraTab />
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-wide">
          <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
            Project Summary
          </h2>
          <p className="mt-3 max-w-2xl text-base text-navy/70">
            <span className="font-semibold text-navy">Flexible floor plates:</span>{" "}
            {FLOOR_PLATE_LINE}
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start">
            <div className="overflow-x-auto rounded-lg border border-border bg-white">
              <table className="w-full text-left text-sm">
                <tbody>
                  {PROJECT_SUMMARY.map((row, i) => (
                    <tr
                      key={row.spec}
                      className={i % 2 === 0 ? "bg-white" : "bg-cream/60"}
                    >
                      <td className="w-1/2 border-b border-border px-6 py-4 font-medium text-navy">
                        {row.spec}
                      </td>
                      <td className="border-b border-border px-6 py-4 text-gray">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <SiteOrientation />
          </div>
        </div>
      </section>
    </>
  );
}
