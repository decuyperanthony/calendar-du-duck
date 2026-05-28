import { FullScreenImage } from "@/components/common/full-screen-image";
import { GenericTabs } from "@/components/common/generic-tabs";
import { WeekBadge } from "@/components/common/week-badge";
import { familyConfig } from "@/lib/family-config";

const tabs = [
  {
    label: familyConfig.childA,
    value: "child-a",
    content: (
      <FullScreenImage image="planning-child-a" alt={`Planning ${familyConfig.childA}`} />
    ),
  },
  {
    label: familyConfig.childB,
    value: "child-b",
    content: <FullScreenImage image="planning-child-b" alt={`Planning ${familyConfig.childB}`} />,
  },
];

const Page = () => (
  <GenericTabs
    tabs={tabs}
    defaultTab="child-a"
    subHeader={
      <div className="flex justify-center">
        <WeekBadge />
      </div>
    }
  />
);

export default Page;
