function SystemInformation() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">05. System Information</h1>
            <div className="flex flex-col gap-3 p-3">
                <div className="flex text-xl justify-between">
                    <h2>Frontend</h2>
                    <p className="font-bold">React JS</p>
                </div>
                <div className="flex text-xl justify-between">
                    <h2>Backend</h2>
                    <p className="font-bold">Node.js + Express</p>
                </div>
                <div className="flex text-xl justify-between">
                    <h2>Database</h2>
                    <p className="font-bold">MongoDB</p>
                </div>
                <div className="flex text-xl justify-between">
                    <h2>Media Storage</h2>
                    <p className="font-bold">Cloudinary</p>
                </div>
                <div className="flex text-xl justify-between">
                    <h2>Version</h2>
                    <p className="font-bold">1.0.0</p>
                </div>
            </div>
        </div>
    );
}

export default SystemInformation;