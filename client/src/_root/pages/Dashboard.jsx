import OverviewCard from "../../components/OverviewCard";

const Dashboard = () => {
	return (
		<div className="mt-2 px-4 py-2 flex flex-wrap gap-x-40 justify-center align-middle">
			<OverviewCard />
			<OverviewCard />
			<OverviewCard />
			<OverviewCard />
		</div>
	);
};

export default Dashboard;
