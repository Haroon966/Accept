import { KeyIcon } from "@heroicons/react/24/outline";
import { OnboardingModes } from "core/protocol/core";
import OllamaLogo from "../../svg/OllamaLogo";

interface OnboardingCardTabsProps {
  activeTab: OnboardingModes;
  onTabClick: (tabName: OnboardingModes) => void;
}

const renderTabButton = (
  tabTitle: OnboardingModes,
  index: number,
  activeTab: OnboardingModes,
  onTabClick: (tabName: OnboardingModes) => void,
) => {
  const isActive = activeTab === tabTitle;
  const baseButtonClass = `text-foreground -mb-px cursor-pointer rounded-t-md border-none bg-transparent py-2.5 px-4 font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
    isActive ? "text-primary" : "brightness-90 hover:brightness-100"
  }`;

  if (tabTitle === OnboardingModes.API_KEY) {
    return (
      <button
        className={baseButtonClass}
        key={tabTitle}
        onClick={() => onTabClick(tabTitle as OnboardingModes)}
        data-testid={`onboarding-tab-${tabTitle}`}
      >
        <KeyIcon className="-mb-0.5 mr-2 h-4 w-4" />
        {tabTitle}
      </button>
    );
  }

  if (tabTitle === OnboardingModes.LOCAL) {
    return (
      <button
        className={baseButtonClass}
        key={tabTitle}
        onClick={() => onTabClick(tabTitle as OnboardingModes)}
        data-testid={`onboarding-tab-${tabTitle}`}
      >
        <OllamaLogo width={18} height={18} className="-mb-0.5 mr-2" />
        {tabTitle}
      </button>
    );
  }

  return null;
};

/**
 * Tab navigation component for onboarding modes with responsive design
 */
export function OnboardingCardTabs({
  activeTab,
  onTabClick,
}: OnboardingCardTabsProps) {
  // Show Models Add-On (Credits) first as the primary option
  const tabs = [OnboardingModes.API_KEY, OnboardingModes.LOCAL];
  return (
    <div className="animate-fade-in">
      <div className="hidden sm:block">
        <div className="border-border flex gap-1 border-b border-solid">
          {tabs.map((tabTitle, index) => (
            <div key={tabTitle} className="relative">
              {renderTabButton(tabTitle, index, activeTab, onTabClick)}
              {activeTab === tabTitle && (
                <div
                  className="bg-primary absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="block sm:hidden">
        <select
          className="text-foreground border-border bg-input focus:ring-primary focus:ring-offset-background mt-4 w-full cursor-pointer rounded-md border p-3 text-base transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"
          value={activeTab}
          onChange={(e) => onTabClick(e.target.value as OnboardingModes)}
        >
          {tabs.map((tabTitle) => {
            return (
              <option key={tabTitle} value={tabTitle}>
                {tabTitle}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
}
