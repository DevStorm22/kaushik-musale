
import Chart from "react-apexcharts";

function TrafficLineChart({ trafficData = [], dateRange }) {

    // Extract dates for the X-axis
    const categories = trafficData.map((item) => item.date);

    // Prepare the three traffic series
    const series = [
        {
            name: "Visits",
            data: trafficData.map((item) => item.visits)
        },
        {
            name: "Unique Visitors",
            data: trafficData.map((item) => item.uniqueVisitors)
        },
        {
            name: "Page Views",
            data: trafficData.map((item) => item.pageViews)
        }
    ];

    // ApexCharts configuration
    const options = {
        chart: {
            type: "line",
            toolbar: {
                show: true
            },
            zoom: {
                enabled: true
            },
            fontFamily: "inherit"
        },

        stroke: {
            curve: "smooth",
            width: 3
        },

        xaxis: {
            categories,
            title: {
                text: `Website Traffic - ${
                    dateRange === "1"
                        ? "Today"
                        : dateRange === "7"
                        ? "Last 7 Days"
                        : dateRange === "30"
                        ? "Last 30 Days"
                        : "This Year"
                }`
            },
            labels: {
                rotate: -45
            }
        },

        yaxis: {
            min: 0,
            title: {
                text: "Traffic Count"
            },
            forceNiceScale: true
        },

        dataLabels: {
            enabled: false
        },

        tooltip: {
            shared: true,
            intersect: false
        },

        legend: {
            position: "top"
        },

        noData: {
            text: "No traffic data available"
        },

        responsive: [
            {
                breakpoint: 640,
                options: {
                    chart: {
                        height: 300
                    },
                    legend: {
                        position: "bottom"
                    }
                }
            }
        ]
    };

    return (
        <div className="w-full">
            <Chart
                options={options}
                series={series}
                type="line"
                height={380}
                width="100%"
            />
        </div>
    );
}

export default TrafficLineChart;