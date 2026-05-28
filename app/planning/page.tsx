import { FullScreenImage } from "@/components/common/full-screen-image";
import { GenericTabs } from "@/components/common/generic-tabs";
import { WeekBadge } from "@/components/common/week-badge";
import { familyConfig } from "@/lib/family-config";

const tabs = [
  {
    label: familyConfig.childA,
    value: "child-a",
    content: (
      <div className="space-y-4">
        <div className="flex justify-center">
          <WeekBadge />
        </div>
        <FullScreenImage image="planning-child-a" alt={`Planning ${familyConfig.childA}`} />
      </div>
    ),
  },
  {
    label: familyConfig.childB,
    value: "child-b",
    content: (
      <div className="space-y-4">
        <div className="flex justify-center">
          <WeekBadge />
        </div>
        <FullScreenImage image="planning-child-b" alt={`Planning ${familyConfig.childB}`} />
      </div>
    ),
  },
];

const Page = () => <GenericTabs tabs={tabs} defaultTab="child-a" />;

export default Page;
