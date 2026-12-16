import MotionProvider from "@/components/motion/motion-provider";

export const metadata = {
  title: "FOSS Hack | The FOSS Club",
  description: "Explore FOSS Hack editions from 2024, 2025 and 2026.",
};

export default function FosshackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionProvider>{children}</MotionProvider>;
}
