import ProfileSetting from "./Settings/ProfileSetting";
import SettingHeader from "./Settings/SettingsHeader";
function Settings() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <SettingHeader />
            <ProfileSetting />
        </div>
    );
}
export default Settings;