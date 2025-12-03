"use client";

import { useContextStore } from "@/features/store/sideBarStore";

const SettingsPage = () => {
  const showSideBar = useContextStore((state) => state.showSideBar);
  const closeSideBar = useContextStore((state) => state.closeSideBar);

  return (
    <div>
      SettingsPage
      <button
        onClick={showSideBar}
        className="px-4 py-2 bg-blue-500 rounded-lg text-white"
      >
        Show Full screen
      </button>
      <button
        onClick={closeSideBar}
        className="px-4 py-2 bg-blue-500 rounded-lg text-white"
      >
        Hide Full shcreen
      </button>
    </div>
  );
};

export default SettingsPage;
