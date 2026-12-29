import {
    RiShieldCheckFill,
    RiTimeLine,
    RiToolsLine,
    RiCustomerService2Fill,
    RiMoneyDollarCircleFill,
} from "@remixicon/react";

const stats = [
    { value: "24/7", label: "Emergency coverage", icon: RiTimeLine },
    { value: "10–30", label: "Minute response", icon: RiCustomerService2Fill },
    { value: "10+", label: "Years ASE-certified", icon: RiShieldCheckFill },
    { value: "100%", label: "Transparent pricing", icon: RiMoneyDollarCircleFill },
];

export function TrustBar() {
    return (
        <section className="border-y border-border bg-secondary/30">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map(({ value, label, icon: Icon }) => (
                        <div key={label} className="flex items-center gap-3">
                            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                                <Icon className="size-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-mono text-2xl font-bold tracking-tight text-foreground">
                                    {value}
                                </p>
                                <p className="text-xs text-muted-foreground">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}