import { Card, Input, Button, Typography } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const SigninForm = () => {
	return (
		<Card color="white" shadow={true} className="rounded p-4 ">
			<Typography variant="h4" color="blue-gray">
				Sign In
			</Typography>
			<Typography color="gray" className="mt-1 font-normal">
				Welcome Back!
			</Typography>
			<form className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
				<div className="mb-1 flex flex-col gap-6">
					<Typography variant="h6" color="blue-gray" className="-mb-3">
						Email
					</Typography>
					<Input
						size="lg"
						placeholder="name@mail.com"
						className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
						labelProps={{
							className: "before:content-none after:content-none",
						}}
					/>
					<Typography variant="h6" color="blue-gray" className="-mb-3">
						Password
					</Typography>
					<Input
						type="password"
						size="lg"
						placeholder="********"
						className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
						labelProps={{
							className: "before:content-none after:content-none",
						}}
					/>
				</div>

				<Button className="btn primary-btn mt-6" fullWidth>
					Sign in
				</Button>
				<Typography color="gray" className="mt-4 text-center font-normal">
					Don not have an account?{" "}
					<Link to="/sign-up" className="font-medium text-gray-900">
						Sign Up
					</Link>
				</Typography>
			</form>
		</Card>
	);
};

export default SigninForm;
