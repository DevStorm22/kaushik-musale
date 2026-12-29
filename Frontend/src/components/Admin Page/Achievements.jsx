import AchievementFilters from "./Achievements/AchievementFilter";
import AchievementHeader from "./Achievements/AchievementHeader";
import AchievementListing from "./Achievements/AchievementListing";
import AchievementPagination from "./Achievements/AchievementPagination";
import AchievementStatistics from "./Achievements/AchievementStatistics";

function Achievements() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <AchievementHeader />
            <AchievementStatistics />
            <AchievementFilters />
            <AchievementListing />
            <AchievementPagination />
        </div>
    );
}
export default Achievements;