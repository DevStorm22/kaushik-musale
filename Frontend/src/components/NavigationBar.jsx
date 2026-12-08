function NavigationBar() {
    return (
        <nav>
            <ul className="flex justify-end items-center gap-4 p-4 text-2xl text-white">
                <li><a className="delay-100 easy-in hover:text-[#084ba5] p-4 m-2 hover:border-none hover:rounded-lg hover:bg-white" href="/">Home</a></li>
                <li><a className="delay-100 easy-in hover:text-[#084ba5] p-4 m-2 hover:border-none hover:rounded-lg hover:bg-white" href="/about">About</a></li>
                <li><a className="delay-100 easy-in hover:text-[#084ba5] p-4 m-2 hover:border-none hover:rounded-lg hover:bg-white" href="/contact">Contact</a></li>
                <li><a className="delay-100 easy-in hover:text-[#084ba5] p-4 m-2 hover:border-none hover:rounded-lg hover:bg-white" href="/achievements">Achievements</a></li>
                <li><a className="delay-100 easy-in hover:text-[#084ba5] p-4 m-2 hover:border-none hover:rounded-lg hover:bg-white" href="/work">Work</a></li>
                <li><a className="delay-100 easy-in hover:text-[#084ba5] p-4 m-2 hover:border-none hover:rounded-lg hover:bg-white" href="/devstorm">Devstorm</a></li>
            </ul>
        </nav>
    );
}

export default NavigationBar;