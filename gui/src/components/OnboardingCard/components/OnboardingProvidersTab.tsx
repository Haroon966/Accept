import { OnboardingModes } from "core/protocol/core";
import { FormProvider, useForm } from "react-hook-form";
import { AddModelForm } from "../../../forms/AddModelForm";
import { providers } from "../../../pages/AddNewModel/configs/providers";
import { useAppDispatch } from "../../../redux/hooks";
import { setDialogMessage, setShowDialog } from "../../../redux/slices/uiSlice";
import { Button, Input } from "../../index";
import { useSubmitOnboarding } from "../hooks/useSubmitOnboarding";

interface OnboardingProvidersTabProps {
  /** Whether this is being shown in a dialog context */
  isDialog?: boolean;
}

export function OnboardingProvidersTab({
  isDialog,
}: OnboardingProvidersTabProps) {
  const formMethods = useForm();
  const dispatch = useAppDispatch();
  const { submitOnboarding } = useSubmitOnboarding(
    OnboardingModes.API_KEY,
    isDialog,
  );

  const providerConfigs = [
    providers["openai"],
    providers["anthropic"],
    providers["gemini"],
    providers["groq"],
  ];

  const handleFormSubmit = () => {
    // Find the first provider with an API key entered
    for (const config of providerConfigs) {
      const apiKey = formMethods.watch(`${config?.provider}_apiKey`);
      if (apiKey?.trim()) {
        submitOnboarding(config?.provider, apiKey);
        return;
      }
    }
  };

  const handleClickMoreProviders = () => {
    dispatch(setShowDialog(true));
    dispatch(
      setDialogMessage(
        <AddModelForm
          onDone={() => {
            dispatch(setShowDialog(false));
            submitOnboarding();
          }}
        />,
      ),
    );
  };

  const hasAnyApiKey = providerConfigs.some((config) => {
    const apiKey = formMethods.watch(`${config?.provider}_apiKey`);
    return apiKey?.trim();
  });

  return (
    <div className="flex h-full w-full items-center justify-center px-2">
      <div className="animate-fade-in-up w-full max-w-md">
        <FormProvider {...formMethods}>
          <div className="mt-6 space-y-6">
            <div className="space-y-5">
              {providerConfigs.map((config, i) => (
                <div
                  key={config?.provider}
                  className="border-border bg-background/50 rounded-lg border p-4 transition-colors duration-200"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <label className="text-foreground mb-2 flex items-center gap-2.5 text-sm font-medium">
                    {window.vscMediaUrl && (
                      <img
                        src={`${window.vscMediaUrl}/logos/${config?.icon}`}
                        alt=""
                        className="h-5 w-5 object-contain"
                      />
                    )}
                    {config?.title}
                  </label>
                  <Input
                    id={`${config?.provider}_apiKey`}
                    type="password"
                    placeholder={`Enter your ${config?.title} API key`}
                    className="w-full"
                    {...formMethods.register(`${config?.provider}_apiKey`)}
                  />
                  <span className="text-description-muted mt-1.5 block text-xs">
                    <a
                      href={config?.apiKeyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link cursor-pointer underline decoration-from-font underline-offset-2 transition-opacity hover:opacity-80"
                    >
                      Get API key
                    </a>{" "}
                    from {config?.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-2">
              <Button
                type="button"
                onClick={handleFormSubmit}
                disabled={!hasAnyApiKey}
                className="w-full cursor-pointer"
              >
                Connect
              </Button>

              <p className="text-description-muted text-center text-sm">
                <button
                  type="button"
                  className="text-link cursor-pointer underline decoration-from-font underline-offset-2 transition-opacity hover:opacity-80"
                  onClick={handleClickMoreProviders}
                >
                  More providers
                </button>
              </p>
            </div>
          </div>
        </FormProvider>
      </div>
    </div>
  );
}
