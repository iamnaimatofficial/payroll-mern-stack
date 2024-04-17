import { Spinner } from "@material-tailwind/react";

const Loader = () => {
	return (
		<div className="flex items-center justify-center h-screen w-full">
			<Spinner className="h-10 w-10" color="green" />
		</div>
	);
};

export default Loader;
