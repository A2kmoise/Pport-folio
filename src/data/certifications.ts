import { Shield, Award, Lock, Eye, ShieldCheck, type LucideIcon } from "lucide-react";
import introCyberImg from "@/assets/intro-Cyber.png";

export interface CertificationItem {
  id: string;
  icon: LucideIcon;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  verified: boolean;
  featured?: boolean;
  image?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cisco-intro-cyber",
    icon: ShieldCheck,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "2025",
    description:
      "Foundational cybersecurity principles, threat landscapes, network defense, and ethical security practices.",
    skills: ["Threat Analysis", "Network Defense", "Cyber Ethics", "Security Fundamentals"],
    verified: true,
    featured: true,
    image: introCyberImg,
  },
  {
    id: "ceh",
    icon: Shield,
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "2024",
    description:
      "Advanced penetration testing methodologies, offensive security tactics, and vulnerability assessment.",
    skills: ["Penetration Testing", "Vulnerability Assessment", "Network Security", "Web App Security"],
    verified: true,
    featured: true,
  },
  {
    id: "security-plus",
    icon: Lock,
    title: "CompTIA Security+",
    issuer: "CompTIA",
    date: "2023",
    description:
      "Core cybersecurity operations, applied cryptography, identity governance, and risk mitigation.",
    skills: ["Risk Management", "Cryptography", "Identity Management", "Network Security"],
    verified: true,
    featured: true,
  },
  {
    id: "cissp-assoc",
    icon: Eye,
    title: "CISSP Associate",
    issuer: "(ISC)²",
    date: "2024",
    description:
      "Enterprise security architecture, asset protection, and engineering governance across critical systems.",
    skills: ["Security Architecture", "Asset Security", "Security Engineering", "Risk Assessment"],
    verified: true,
    featured: true,
  },
  {
    id: "aws-security",
    icon: Award,
    title: "AWS Security Specialty",
    issuer: "Amazon Web Services",
    date: "2024",
    description:
      "Cloud infrastructure hardening, IAM policy architecture, data encryption, and automated incident response.",
    skills: ["Cloud Security", "AWS IAM", "Data Protection", "Incident Response"],
    verified: true,
    featured: false,
  },
];
