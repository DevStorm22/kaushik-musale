function PortfolioSettings() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">03. Portfolio Settings</h1>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">Website Name :</p>
                <input type="text" placeholder="Website Name" value="Kaushik Musale" />
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">Website Title :</p>
                <input type="text" placeholder="Website Title" value="Personal Portfolio" />
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">Contact Email :</p>
                <input type="text" placeholder="Contact Email" value="kaushikmusalework@gmail.com" />
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">LinkedIn Profile Link :</p>
                <input type="text" placeholder="LinkedIn Profile Link" value="https://linkedin.com/in/kaushik-musale/" />
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">GitHub URL :</p>
                <input type="text" placeholder="GitHub URL" value="https://github.com/DevStorm22/" />
            </div>
        </div>
    );
}

export default PortfolioSettings;