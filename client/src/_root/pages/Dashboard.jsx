import OverviewCard from "../../components/OverviewCard";
import { useGetEmployeesQuery } from "../../query/services/employeesApi";
import { useGetSectionsQuery } from "../../query/services/sectionApi";

const Dashboard = () => {
	const { data: employees } = useGetEmployeesQuery();
	const { data: sections } = useGetSectionsQuery();

	console.log(employees?.doc?.length);
	console.log(sections?.doc?.length);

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
