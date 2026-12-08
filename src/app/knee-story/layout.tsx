import AdSenseScript from "@/components/AdSenseScript";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdSenseScript />
      {children}
    </>
  );
}
