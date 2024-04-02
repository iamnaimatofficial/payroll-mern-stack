import "./App.css";
import { Route, Routes } from "react-router-dom";
import RootLayout from "./_root/RootLayout";
import Dashboard from "./_root/pages/Dashboard";
import AuthLayout from "./_auth/AuthLayout";
import SignupForm from "./_auth/forms/SigupForm";
import SigninForm from "./_auth/forms/SiginForm";

function App() {
	return (
		<>
			<main className="">
				<Routes>
					{/* Public Routes */}
					<Route element={<AuthLayout />}>
						<Route path="/sign-up" element={<SignupForm />} />
						<Route path="/sign-in" element={<SigninForm />} />
					</Route>

					{/* Private Routes */}
					<Route element={<RootLayout />}>
						<Route path="/" element={<Dashboard />} />
					</Route>
				</Routes>
			</main>
		</>
	);
}

export default App;
