"use client";

import { type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

type TabItem = {
  label: string;
  value: string;
  content: ReactNode;
};

type GenericTabsProps = {
  tabs: TabItem[];
  defaultTab?: string;
  subHeader?: ReactNode;
};

export const GenericTabs = ({ tabs, defaultTab, subHeader }: GenericTabsProps) => {
  return (
    <Tabs defaultValue={defaultTab ?? tabs[0]?.value} className="w-full">
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {subHeader && <div className="mt-6">{subHeader}</div>}
      <div className="mt-6 space-y-3">
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.content}
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
};
