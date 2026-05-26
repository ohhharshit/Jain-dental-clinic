"use client";

import { useState } from "react";
import { FaLinkedinIn, FaTwitter, FaBehance, FaInstagram } from "react-icons/fa";
import { cn } from "@/lib/utils";

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    image: string;
    social?: {
        twitter?: string;
        linkedin?: string;
        instagram?: string;
        behance?: string;
    };
}

const DEFAULT_MEMBERS: TeamMember[] = [
    {
        id: "1",
        name: "Dr. Geetika Jain",
        role: "Dental Surgeon & Cosmetologist",
        image: "/images/gallery/dr geetika.webp",
    },
    {
        id: "2",
        name: "Dr. Prajesh Dubey",
        role: "MDS Oral & Maxillofacial Surgeon",
        image: "/images/dr-prajesh.webp",
    },
    {
        id: "3",
        name: "Dr. Preeti Dubey",
        role: "MDS Endodontist",
        image: "/images/dr-preeti.webp",
    },
    {
        id: "4",
        name: "Dr. Shobhana Mishra",
        role: "MDS Periodontist",
        image: "/images/dr-shobhana.webp",
    },
    {
        id: "5",
        name: "Dr. Vaibhav Mishra",
        role: "MDS Orthodontist",
        image: "/images/dr-vaibhav.webp",
    },
];

interface TeamShowcaseProps {
    members?: TeamMember[];
}

export default function TeamShowcase({
    members = DEFAULT_MEMBERS,
}: TeamShowcaseProps) {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const col1 = members.filter((_, i) => i % 3 === 0);
    const col2 = members.filter((_, i) => i % 3 === 1);
    const col3 = members.filter((_, i) => i % 3 === 2);

    return (
        <div className="flex flex-col md:flex-row gap-10 max-w-5xl mx-auto py-10 px-4">
            {/* LEFT GRID */}
            <div className="flex gap-3 overflow-x-auto">
                {[col1, col2, col3].map((col, idx) => (
                    <div key={idx} className="flex flex-col gap-3">
                        {col.map((member) => (
                            <div
                                key={member.id}
                                onMouseEnter={() => setHoveredId(member.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={cn(
                                    "rounded-xl overflow-hidden cursor-pointer transition",
                                    hoveredId && hoveredId !== member.id && "opacity-50"
                                )}
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    loading="lazy"
                                    decoding="async"
                                    width={150}
                                    height={160}
                                    className="w-[150px] h-[160px] object-cover"
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* RIGHT TEXT */}
            <div className="flex flex-col gap-5 flex-1">
                {members.map((member) => (
                    <div
                        key={member.id}
                        onMouseEnter={() => setHoveredId(member.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className={cn(
                            "cursor-pointer transition",
                            hoveredId && hoveredId !== member.id && "opacity-50"
                        )}
                    >
                        <h3 className="text-lg font-semibold">{member.name}</h3>
                        <p className="text-sm text-gray-500 uppercase tracking-widest">
                            {member.role}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}