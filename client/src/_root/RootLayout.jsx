import { Outlet } from "react-router-dom";
import LeftSidebar from "../components/sidebar/LeftSidebar";
import { useGetAllowancesQuery } from "../query/services/allowancesApi";

const RootLayout = () => {
	const { data, isError, isLoading, error } = useGetAllowancesQuery({});

	const allowances = data?.doc || [];

	if (isLoading) return <div>Loading...</div>;
	if (isError) return <div>Error: {error.message}</div>;

	return (
		<div className="flex min-h-screen">
			<LeftSidebar />

			<section className="flex-1 overflow-y-auto mt-3 p-4">
				<Outlet />
				<div>
					<h1>Allowances</h1>
					{allowances && allowances.length > 0 ? (
						allowances.map((allowance) => (
							<div key={allowance._id}>
								<p>Name: {allowance.name}</p>
							</div>
						))
					) : (
						<p>No allownaces found</p>
					)}
				</div>
			</section>
		</div>
	);
};

export default RootLayout;
