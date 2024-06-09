import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../query/slices/authSlice";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRegisterMutation } from "../../query/services/usersApi";
import { FaInfo } from "react-icons/fa";

const SignUpForm = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const [register, { isLoading }] = useRegisterMutation();

	const { search } = useLocation();
	const sp = new URLSearchParams(search);
	const redirect = sp.get("redirect") || "/";

	const schema = yup.object().shape({
		name: yup.string().required("Name is required"),
		email: yup
			.string()
			.email("Invalid email format")
			.required("Email is required"),
		password: yup
			.string()
			.min(6, "Password must be at least 6 characters")
			.required("Password is required"),
	});

	const {
		register: reg,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	const handleLogin = async (data) => {
		try {
			const res = await register(data).unwrap();
			dispatch(setCredentials({ ...res }));
			toast.success("Signup successfully...");
			navigate(redirect);
		} catch (err) {
			console.error("Error: ", err);
			toast.error(err?.data?.message || "Signup failed");
		}
	};

	return (
		<>
			<div className="bg-white rounded-lg shadow-lg w-full">
				<div className="py-6 px-8">
					<div className="mb-6 text-2xl font-bold">
						<h2>Create your new account</h2>
					</div>
					<form onSubmit={handleSubmit(handleLogin)}>
						<div className="mb-4">
							<label
								htmlFor="name"
								className="block text-gray-700 text-sm font-bold mb-2"
							>
								Name
							</label>
							<input
								type="name"
								id="name"
								{...reg("name")}
								className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 ${
									errors.name ? "border-red-500 focus:ring-red-500" : ""
								}`}
								placeholder="Enter your name"
							/>
							{errors.name && (
								<p className="text-red-500 text-sm">{errors.name.message}</p>
							)}
						</div>
						<div className="mb-4">
							<label
								htmlFor="email"
								className="block text-gray-700 text-sm font-bold mb-2"
							>
								Email
							</label>
							<input
								type="email"
								id="email"
								{...reg("email")}
								className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 ${
									errors.email ? "border-red-500 focus:ring-red-500" : ""
								}`}
								placeholder="Enter your email"
							/>
							{errors.email && (
								<p className="text-red-500 text-sm">{errors.email.message}</p>
							)}
						</div>
						<div className="mb-4">
							<label
								htmlFor="password"
								className="block text-gray-700 text-sm font-bold mb-2"
							>
								Password
							</label>
							<input
								type="password"
								id="password"
								{...reg("password")}
								className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-500 ${
									errors.password ? "border-red-500 focus:ring-red-500" : ""
								}`}
								placeholder="Enter your password"
							/>
							{errors.password ? (
								<p className="text-red-500 text-sm">
									{errors.password.message}
								</p>
							) : (
								<p className="text-sm text-gray-500 flex items-center p-1">
									<FaInfo />
									Password must be at least 6 characters.
								</p>
							)}
						</div>
						<div className="flex items-center justify-between mb-4">
							<div>
								<input type="checkbox" id="rememberMe" className="mr-2" />
								<label
									htmlFor="rememberMe"
									className="text-sm text-gray-600 cursor-pointer"
								>
									Remember me
								</label>
							</div>
							<Link to="/forgot-password" className="text-sm text-green-500">
								Forgot Password?
							</Link>
						</div>
						<button
							type="submit"
							className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition duration-200"
							disabled={isLoading}
						>
							{isLoading ? "Loading..." : "Sign Up"}
						</button>
					</form>
					<div className="mt-4 text-center">
						<span className="text-gray-600">Do you have account? </span>
						<Link to="/auth/sign-in" className="text-green-500">
							Sign In
						</Link>
					</div>
				</div>
			</div>
		</>
	);
};

export default SignUpForm;
