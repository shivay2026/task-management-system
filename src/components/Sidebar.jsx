import { Link } from "react-router-dom";
import {
  FaHome,
  FaTasks,
  FaProjectDiagram,
  FaUsers,
FaClipboardCheck,
FaFolderPlus,
  
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">TaskFlow</h2>

      <ul>
        <li>
          <Link to="/">
            <FaHome /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/projects">
            <FaFolderPlus />Create Projects
          </Link>
        </li>

        <li>
          <Link to="/projects">
            <FaClipboardCheck />Assign Projects
          </Link>
        </li>

        <li>
          <Link to="/projects">
            <FaProjectDiagram /> Projects
          </Link>
        </li>

        <li>
          <Link to="/tasks">
            <FaTasks /> Tasks
          </Link>
        </li>

        <li>
          <Link to="/users">
            <FaUsers /> Users
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;