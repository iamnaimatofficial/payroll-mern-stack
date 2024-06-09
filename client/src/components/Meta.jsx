import { Helmet } from "react-helmet";
import { PropTypes } from "prop-types";

const Meta = ({ title, description, keywords, url }) => {
	return (
		<Helmet>
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta name="keywords" content={keywords} />
			<meta name="viewport" content="width=device-width, initial-scale=1.0" />
			<meta name="theme-color" content="#ffffff" />

			<link rel="canonical" href={url} />
			<link
				rel="icon"
				type="image/svg+xml"
				href="/client/src/assets/bise-logo.png"
			/>
		</Helmet>
	);
};

Meta.propTypes = {
	title: PropTypes.string.isRequired,
	description: PropTypes.string.isRequired,
	keywords: PropTypes.string.isRequired,
	url: PropTypes.string.isRequired,
};

export default Meta;
