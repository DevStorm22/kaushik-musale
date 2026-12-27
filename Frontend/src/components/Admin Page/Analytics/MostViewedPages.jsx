function MostViewedPages() {
    return (
        <div className="flex flex-col p-3 gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Most Viewed Pages</h1>
            <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xl border-2 border-[#084ba5] p-3 rounded-lg">
                    <h2>Home</h2>
                    <p>20 Views</p>
                </div>
                <div className="flex justify-between text-xl border-2 border-[#084ba5] p-3 rounded-lg">
                    <h2>About</h2>
                    <p>30 Views</p>
                </div>
                <div className="flex justify-between text-xl border-2 border-[#084ba5] p-3 rounded-lg">
                    <h2>Work</h2>
                    <p>40 Views</p>
                </div>
                <div className="flex justify-between text-xl border-2 border-[#084ba5] p-3 rounded-lg">
                    <h2>DevStorm</h2>
                    <p>50 Views</p>
                </div>
                <div className="flex justify-between text-xl border-2 border-[#084ba5] p-3 rounded-lg">
                    <h2>Contact</h2>
                    <p>60 Views</p>
                </div>
            </div>
        </div>
    );
}

export default MostViewedPages;