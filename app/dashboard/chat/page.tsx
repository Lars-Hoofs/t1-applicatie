"use client";

import {
  SettingsPanelProvider,
  SettingsPanel,
} from "@/components/settings-panel";
import Chat from "@/components/chat";

export default function ChatPage() {
  return (
    <SettingsPanelProvider>
      <>
        <Chat />
        <SettingsPanel />
      </>
    </SettingsPanelProvider>
  );
}
