import CityMap from "@/components/modules/homepage/CityMap";
import CommunityCta from "@/components/modules/homepage/CommunityCta";
import Hero from "@/components/modules/homepage/Hero";
import HowItWorks from "@/components/modules/homepage/HowItWorks";
import ImpactStats from "@/components/modules/homepage/ImpactStats";
import RecentReports from "@/components/modules/homepage/RecentReports";
import ReportCategories from "@/components/modules/homepage/ReportCategories";
import WhyChooseCityFix from "@/components/modules/homepage/WhyChooseCityFix";

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <ReportCategories />
      <HowItWorks />
      <CityMap />
      <WhyChooseCityFix />
      <RecentReports />
      <CommunityCta />
    </>
  );
}
