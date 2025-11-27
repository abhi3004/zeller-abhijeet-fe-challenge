import React, { CSSProperties } from "react";
import PropTypes from "prop-types";
import { theme } from "../theme/theme";

interface Customer {
    id: string;
    name: string;
    role: string;
}

interface ListItemProps {
    customer: Customer;
}

const ListItem = ({ customer }: ListItemProps) => {
    const wrapperStyle: CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        paddingTop: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
    };

    const avatarStyle: CSSProperties = {
        width: '2.5rem',
        height: '2.5rem',
        borderRadius: '0.25rem',
        backgroundColor: theme.colors.blue50,
        color: theme.colors.blue600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 500,
        fontSize: '1.125rem',
        flexShrink: 0,
    };

    const infoStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
    };

    const nameStyle: CSSProperties = {
        color: theme.colors.gray900,
        fontWeight: 500,
        lineHeight: 1,
    };

    const roleStyle: CSSProperties = {
        color: theme.colors.gray500,
        fontSize: '0.875rem',
        marginTop: '0.25rem',
        textTransform: 'capitalize',
    };

    return (
        <div style={wrapperStyle}>
            <div style={avatarStyle}>{customer.name[0].toUpperCase()}</div>
            <div style={infoStyle}>
                <span style={nameStyle}>{customer.name}</span>
                <span style={roleStyle}>{customer.role.charAt(0).toUpperCase() + customer.role.slice(1).toLowerCase()}</span>
            </div>
        </div>
    );
}
ListItem.prototype = {
    customer: PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        role: PropTypes.string.isRequired,
    }).isRequired,
};
export default ListItem;