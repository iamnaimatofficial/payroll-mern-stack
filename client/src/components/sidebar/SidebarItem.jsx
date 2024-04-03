import { ListItem, ListItemPrefix } from "@material-tailwind/react";
import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";

const SidebarItem = (props) => {
	const { to, icon: Icon, text } = props;
	return (
		<NavLink to={to} className="nav-link" activeClassName="active">
			<ListItem>
				<ListItemPrefix>
					<Icon className="h-5 w-5" />
				</ListItemPrefix>
				{text}
			</ListItem>
		</NavLink>
	);
};

SidebarItem.propTypes = {
	to: PropTypes.string.isRequired,
	icon: PropTypes.elementType.isRequired,
	text: PropTypes.string.isRequired,
};

export default SidebarItem;
