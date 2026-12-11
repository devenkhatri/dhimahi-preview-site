import type { AboutContent } from "@/lib/content";

type CertificationsProps = NonNullable<AboutContent["certifications"]>;

function formatMonthYear(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
}

export default function Certifications({ title, intro, items }: CertificationsProps) {
    return (
        <section className="py-16 md:py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">{title}</h2>
                    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">{intro}</p>
                    <ul className="grid md:grid-cols-2 gap-8">
                        {items.map((item) => (
                            <li
                                key={item.verifyUrl}
                                className="flex flex-col items-center text-center bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100"
                            >
                                {item.image && (
                                    <img
                                        src={item.image}
                                        alt={`${item.name} badge`}
                                        width={144}
                                        height={144}
                                        loading="lazy"
                                        className="w-36 h-36 object-contain mb-6"
                                    />
                                )}
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                                <p className="text-[#215b6f] font-semibold">{item.issuer}</p>
                                <p className="text-sm text-gray-500 mb-4">
                                    {item.type} · Issued {formatMonthYear(item.issued)}
                                </p>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6">{item.summary}</p>
                                <a
                                    href={item.verifyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Verify ${item.name} on Credly (opens in a new tab)`}
                                    className="mt-auto inline-block border-2 border-[#215b6f] text-[#215b6f] px-6 py-2 rounded-xl font-semibold hover:bg-[#215b6f] hover:text-white transition-colors duration-200"
                                >
                                    Verify on Credly ↗
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
