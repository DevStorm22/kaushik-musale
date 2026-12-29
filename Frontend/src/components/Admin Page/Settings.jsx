import AccountAndSecurity from "./Settings/AccountAndSecurity";
import NotificationPreference from "./Settings/NotificationPreference";
import PortfolioSettings from "./Settings/PortfolioSettings";
import ProfileSetting from "./Settings/ProfileSetting";
import SettingsFooter from "./Settings/SettingsFooter";
import SettingHeader from "./Settings/SettingsHeader";
import SystemInformation from "./Settings/SystemInformation";
function Settings() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <SettingHeader />
            <ProfileSetting />
            <AccountAndSecurity />
            <PortfolioSettings />
            <NotificationPreference />
            <SystemInformation />
            <SettingsFooter />
        </div>
    );
}
export default Settings;