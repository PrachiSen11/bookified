import {PricingTable} from "@clerk/nextjs";
import {PLANS} from "@/lib/subscription-constants";

export default function SubscriptionsPage() {
    return (
        <main className="clerk-subscriptions">
            <section className="pricing-table-intro">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                    Bookified plans
                </p>
                <h1 className="page-title-xl">Make every book a conversation</h1>
                <p className="page-description text-[var(--text-secondary)]">
                    Choose the reading plan that fits you. You can change your plan whenever you need.
                </p>
            </section>

            <div className="pricing-table-wrap">
                <PricingTable
                    for="user"
                    highlightedPlan={PLANS.STANDARD}
                    appearance={{
                        variables: {
                            colorPrimary: "#663820",
                            colorBackground: "#ffffff",
                            colorForeground: "#212a3b",
                            colorMutedForeground: "#3d485e",
                            borderRadius: "12px",
                            fontFamily: "var(--font-mona-sans)",
                        },
                    }}
                />
            </div>
        </main>
    );
}
