import React, { useState } from "react";
import "../../css/SideNavBar.css";
import { RxDashboard } from "react-icons/rx";
import { FiUsers } from "react-icons/fi";
import { AiOutlineTransaction } from "react-icons/ai";
import { RiLuggageDepositLine } from "react-icons/ri";
import { TbFileDollar } from "react-icons/tb";
import { BsCreditCard } from "react-icons/bs"
import { RiLogoutBoxLine } from "react-icons/ri";
import { TbReportSearch } from "react-icons/tb";
import { MdOutlineRequestPage } from "react-icons/md";



const SideNavBar = () => {
    const [isExpanded, setExpendState] = useState(false);
    const menuItems = [
        {
            text: "Dashboard",
            icon: <RxDashboard/>,
            link: "/admin-dashboard"
        },
        {
            text: "View Users",
            icon: <FiUsers/>,
            link: "/all-users"
        },
        {
            text: "Transactions",
            icon: <AiOutlineTransaction/>,
            link: "/all-transactions"
        },
        {
            text: "Offline Transactions",
            icon: <AiOutlineTransaction/>,
            link: "/all-offline-transactions"
        },
        {
            text: "Deposit Amount",
            icon: <RiLuggageDepositLine/>,
            link: "/deposit"
        },
        {
            text: "Card Requests",
            icon: <BsCreditCard/>,
            link: "/appl-request"
        },
        {
            text: "Cheque Requests",
            icon: <TbFileDollar/>,
            link: "/customer-view-cheque"
        },
        {
            text: "loan Requests",
            icon: <MdOutlineRequestPage/>,
            link: "/view-loan-reqs"
        },
        {
            text: "Customer Report",
            icon: <TbReportSearch/>,
            link: "/users-branch"
        },
        {
            text: "Logout",
            icon: <RiLogoutBoxLine/>,
            link: "/admin-login",
        },
    ];
    return (
        <div
            className={
                isExpanded
                    ? "side-nav-container"
                    : "side-nav-container side-nav-container-NX"
            }
        >
            <div className="nav-upper">
                <div className="nav-heading">
                    {isExpanded && (
                        <div className="nav-brand">
                            <h3>Welcome</h3>
                        </div>
                    )}
                    <button
                        className={
                            isExpanded ? "hamburger hamburger-in" : "hamburger hamburger-out"
                        }
                        onClick={() => setExpendState(!isExpanded)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
                <div className="nav-menu">
                    {menuItems.map(({text, icon, link}) => (
                        <a
                            className={isExpanded ? "menu-item" : "menu-item menu-item-NX"}
                            href="#"
                            onClick={()=>{window.location.pathname=link}}
                        >
                            <div className="icons">{icon}</div>
                            {isExpanded && <p className="text">{text}</p>}
                        </a>
                    ))}
                </div>
            </div>
            <div className="nav-footer">
				{isExpanded && (
					<div className="nav-details">
						<img
							className="nav-footer-avatar"
							src="icons/admin-avatar.svg"
							alt=""
							srcset=""
						/>
						<div className="nav-footer-info">
                            <p className="nav-footer-user-position">Adarsh</p>
							<p className="nav-footer-user-position">ADMIN</p>
						</div>
					</div>
				)}
			</div>
        </div>
    );
};

export default SideNavBar;